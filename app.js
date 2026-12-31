/* MalPop Italian v2.1 — app logic (16,000 items · lazy vocab chunks 2–14 + patterns ext 2 packs + survival ext 2 packs + business/humor/literal/glue)
   Pure vanilla JS. No external requests, no CDN (Web Speech API only).
   Data files: data-pron.js (45) · data-vocab.js (500 base · 36 categories meta · 14 chunks = 6,600) · data-vibe.js (100) · data-rizz.js (200) ·
   data-patterns.js (300 = 3 levels × 100 · 600 examples) · data-survival.js (1,300, 11 situations) + data-survival-2.js lazy (1,000, 10 more situations) + data-survival-3.js lazy (200, 2 more situations) ·
   data-regional.js (100, Standard Italian vs Rome · Milan · Naples · Sicily) · data-textbook.js (60) · data-connectors-100.js lazy (100) ·
   TTS: v2.1 MP3-first — 369 free-sample clips (audio/sample/*.mp3 · 24 kHz mono 48 kbps · loudnorm −16 LUFS · Kore) = 169 (v2.1) + 200 core-200 (Survival 100 · Patterns 100) for first-exposure Sounds/Vocab/Survival/Patterns/Vibe/Rizz/Regional/Textbook/Glue cards (playbackRate 1.0x / 0.8x / 0.75x) → Web Speech API fallback (it-IT smart voice picker + 10 UI-locale voices for hands-free meanings). */
   /* ☁️ +10,570 PRO clips (2026-12-30/31 → 2027-01-01 · 1호기 500 + 2호기 1,000 + 3호기 70 Rizz + 4호기 1,000 + 5호기 1,000 + 6호기 1,000 + 7호기 1,000 + 8호기 1,000 + 9호기 1,000 + 10호기 1,000 + 11호기 1,000 + 12호기 1,000) live on Backblaze B2 → see B2_AUDIO_MAP below (local audio/sample first → B2 stream → smart it-IT TTS). */
(function () {
  'use strict';

  /* ═══════════════ i18n — 10 learner UI languages: en · ko · ja · zh · es · vi · th · fr · de · pt ═══════════════ */
  var I18N = {
    "en": {"wpText": "it.malpop.com · v2.1", "langAria": "Learner language", "searchBtn": "Search", "searchAria": "Search all tabs", "streakOne": "🔥 Day 1 streak", "streakMany": "🔥 {n}-day streak", "heroTitle": "Speak real Italian,<br>one pop at a time.", "heroSub": "{pron} sounds · {voc} vocab · {vb} vibe · {rz} rizz · {pat} patterns · {surv} survival · {rg} regional · {tb} textbook vs real · {bz} business · {hm} humor · {lt} natural · {gw} glue words", "phonTitle": "Easy Phonetic", "phonSample": "« bwon-JOR-no » style", "phonAria": "Easy Phonetic", "tabPron": "🔤 Sounds ({pron})", "tabVocab": "📚 Vocab ({voc})", "tabVibe": "🌡️ Vibe ({vb})", "tabPatterns": "🧩 Patterns ({pat})", "tabSurvival": "🧳 Survival ({surv})", "tabRegional": "🌍 Standard vs Regional ({rg})", "tabTextbook": "📚 Textbook vs Real ({tb})", "tabQuiz": "🎮 Quiz · 5 LV", "tabAria": "Modes", "pronTitle": "Pronunciation, stress & double consonants — {pron} sounds", "pronSub": "C / G · GN · GLI · SC · doppie · stress & accents — with 1.0x / 0.8x / 🔁 3x TTS.", "pronAll": "All · {n}", "pronIpa": "IPA", "pronSay": "Say it", "pronTip": "How to make the sound", "pronEx": "Example sentences", "pronPick": "Tap a sound tile to hear it.", "pronFoot": "Tip: don't try to say every word perfectly — link the words together like a native. Tap any tile to hear it at 1.0x or 0.8x, or loop it 3 times.", "pronG": "Sound group", "vocTitle": "Vocab — {voc} essential words", "vocSub": "{voc} high-frequency words in 36 categories. Tap 🔊 to hear the word, then the example at 1.0x or 0.8x. ⭐ saves for later.", "vocSearch": "Search Italian or your language…", "vocAll": "All · {n}", "vocSaved": "⭐ Saved · {n}", "vocCount": "{n} words", "vocCountOne": "1 word", "vocExLabel": "EXAMPLE", "vocEmptySearch": "No words match your search. Try another word.", "vocEmptySaved": "No saved words yet — tap ⭐ on any word to keep it here.", "vocEmptyCat": "No words in this category yet.", "metaHint": "{s} SAMPLE · {p} PRO · tap 🔊 to hear it", "sample": "SAMPLE", "pro": "PRO", "tipTag": "TIP", "noteTag": "NOTE", "vibeTag": "VIBE", "listen": "Listen 1.0x", "slow": "Slow 0.8x", "survLock": "🔒 Unlock with MalPop Pro", "survSavedOn": "Saved to your list ⭐", "survSavedOff": "Removed from saved", "survMore": "Show more · {n} left", "starAria": "Save", "starAriaOn": "Remove from saved", "catAllDesc": "Every category in one list — filter by situation or search in your language.", "catSavedDesc": "Your starred items stay on this device (localStorage).", "vibeTitle": "Vibe Slider — {vb} temperature trios", "vibeSub": "One situation at three temperatures: casual → polite → formal. Drag the slider and hear the difference.", "vibeSegAria": "Vibe section", "vibeSegSlider": "🌡️ Slider · {vb}", "vibeSegRizz": "💘 Rizz · {rz}", "rizzChip": "💘 Rizz · {rz}", "vibeCount": "{n} situations", "vibeCountOne": "1 situation", "vibeEmpty": "No situations in this category yet.", "vibeLvCasual": "Lv 1 · Casual", "vibeLvPolite": "Lv 2 · Polite", "vibeLvFormal": "Lv 3 · Formal", "vibeLvCasualSub": "friends · relaxed", "vibeLvPoliteSub": "polite · everyday", "vibeLvFormalSub": "formal · business", "vibeSliderAria": "Temperature: casual, polite or formal", "rizzTitle": "💘 Compliments & Openers — {rz} lines", "rizzSub": "Wholesome compliments and openers in 3 vibes: cute · smooth · classy. Each card tells you when to use it.", "rizzAll": "All · {n}", "rizzSaved": "⭐ Saved · {n}", "rizzCount": "{n} lines", "rizzCountOne": "1 line", "rizzTip": "WHEN TO USE", "rizzEmpty": "No lines in this vibe yet.", "vibeLabBtn": "🌡️ Vibe Lab Quiz", "patTitle": "Core Patterns — {pat} formulas", "patSub": "14 levels — beginner, travel, polite, money & banking, home & housing, clinic & visits, beach & seaside, orders & delivery, pets, social media, sport & fitness, weather, study, papers & offices ({pat} formulas). Swap the slots and speak — every pattern comes with two plug-and-play examples.", "patPillAll": "All · {n}", "patSearch": "Search patterns or examples…", "patCount": "{n} patterns", "patCountOne": "1 pattern", "patSlotTag": "SLOT", "patNuanceTag": "NUANCE", "patAllDesc": "All three levels in one list — filter by level, or search in Italian or your language.", "patEmptySearch": "No patterns match your search. Try another word.", "survTitle": "Travel Survival — {surv} phrases", "survSub": "{surv} phrases in 23 real-life situations — airport, immigration, hotel, restaurant, taxi, café, shopping, hospital, emergency, transport, phone, bank, sightseeing, car rental, lost & found, long stay, nightlife, post office, tickets, salon, gym, beach, delivery. Tap 🔊 to listen, 🐢 for slow, ⭐ to save.", "survAll": "All · {n}", "survSaved": "⭐ Saved · {n}", "survSearch": "Search Italian or your language…", "survClear": "Clear search", "survCount": "{n} phrases", "survCountOne": "1 phrase", "survEmptySearch": "No phrases match your search. Try another word.", "survEmptySaved": "No saved phrases yet — tap ⭐ on any phrase to keep it here.", "survEmptyCat": "No phrases in this category yet.", "dialTitle": "Standard Italian vs Rome · Milan · Naples · Sicily — {rg} comparisons", "dialSub": "Standard Italian vs Rome · Milan · Naples · Sicily. Same meaning, different words — and sounds.", "dialAll": "All · {n}", "dialMeaning": "What it means", "dialEmpty": "No comparisons in this region yet.", "dialUs": "Standard", "textbookTitle": "Textbook vs Real Italian — {tb} cards", "textbookSub": "What the textbook teaches… and what native speakers actually say. Original lines only.", "textbookTextbook": "Textbook", "textbookReal": "Real life", "quizTitle": "5-Level Survival Quiz", "quizSub": "Five levels, 8 questions each: vocab → café & shopping → travel & hotel → regional Italian → textbook vs real. Instant feedback and a shareable result card.", "quizLvBadge": "LV {n}", "quizLv1Name": "Vocabulary", "quizLv2Name": "Café & Shopping", "quizLv3Name": "Travel & Hotels", "quizLv4Name": "Regional Italian", "quizLv5Name": "Textbook vs Real", "quizLv1Desc": "8 questions · what does this word mean?", "quizLv2Desc": "8 questions · order, pay and shop", "quizLv3Desc": "8 questions · airports, hotels and taxis", "quizLv4Desc": "8 questions · what would a local say?", "quizLv5Desc": "8 questions · what would a native really say?", "quizStart": "Start", "quizBest": "Best {s}/{n}", "quizNoBest": "Not played yet", "quizBack": "Back to levels", "quizQof": "{i} / {n}", "quizScore": "Score {s}", "quizPromptMeaning": "What does this mean?", "quizPromptPhrase": "Which phrase do you use here?", "quizPromptWord": "Which word means “{m}”?", "quizPromptRegional": "How would a {r} speaker say this?", "quizPromptTextbook": "What would a native speaker really say?", "quizCorrect": "Correct! 🎉", "quizWrong": "Not quite — the answer is highlighted.", "quizNext": "Next →", "quizSeeResult": "See result →", "quizResultTitle": "Level complete!", "quizResultScore": "{s} / {n} correct", "quizResultPerfect": "Flawless! You speak like a local.", "quizResultGreat": "Great — your Italian is really growing.", "quizResultGood": "Nice work — review the SAMPLE cards and try again.", "quizResultTry": "Good start — browse the tab and come back stronger.", "quizShare": "Share result", "quizShareCopied": "Copied to clipboard!", "quizPlayAgain": "Play again", "quizNextLevel": "Next level →", "quizAllLevels": "← All levels", "quizShareTitle": "MalPop Italian — Survival Quiz", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "Perfect Score", "quizRankGreat": "Almost Perfect", "quizRankGood": "Travel Ready", "quizRankLow": "Rookie Explorer", "proTitle": "MalPop Pro", "proSub": "Unlock every PRO word, phrase, pattern, regional card, textbook-vs-real card, vibe set and rizz line.", "priceMonthly": "Monthly", "priceMonthlySub": "Cancel anytime", "priceYearly": "Yearly", "priceYearlySub": "7-day trial at launch · $4.17/mo", "saveBadge": "SAVE 40%", "priceLifetime": "Launch Lifetime", "priceLifetimeSub": "Launch price · keep forever", "perMo": "/mo", "perYr": "/yr", "once": "once", "proCta": "Pro opens at Google Play launch", "proFine": "This web preview is open to browse. Pro unlocks with Google Play billing when the app launches.", "proNoteGeneric": "PRO items unlock with MalPop Pro at launch. Everything marked SAMPLE is yours to explore now.", "qaUnlock": "QA preview: unlock everything on this device", "qaLock": "QA preview: lock again", "proUnlockedToast": "Pro preview is on — every PRO item is unlocked.", "proLockedToast": "Pro preview off — SAMPLE limits restored.", "soonToast": "Pro opens at launch — enjoy the SAMPLE items for now.", "close": "Close", "footTerms": "Terms: educational preview. SAMPLE items are open to browse; PRO items unlock with MalPop Pro. All phrases are original content, not copied from textbooks, shows or any publisher.", "footPrivacy": "Privacy Policy", "footContact": "Contact", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Italian v2.1", "ttsUnsupported": "Speech is not available on this browser — read the phonetic guide aloud instead.", "ttsNoVoice": "🔈 No voice for this language on this device yet — using the default. Add voices in your device's text-to-speech settings.", "loop3": "🔁 3x", "loop3Aria": "Play 3 times: 1.0x, 0.8x, 1.0x", "loopStopAria": "Stop repeat", "gsearchTitle": "🔍 Search everything", "gsearchPh": "Search Italian or your language…", "gsearchHint": "{n} matches across all tabs", "gsearchEmpty": "No matches — try another word.", "gsearchStart": "Search all {all} items across every tab — type a word in Italian or your language.", "gsearchGo": "Open tab", "gsPron": "🔤 Sounds", "gsVocab": "📚 Vocab", "gsVibe": "🌡️ Vibe", "gsRizz": "💘 Rizz", "gsPatterns": "🧩 Patterns", "gsSurvival": "🧳 Survival", "gsRegional": "🌍 Standard vs Regional", "gsTextbook": "📚 Textbook vs Real", "srcPron": "Sounds", "srcVocab": "Vocab", "srcSurvival": "Survival", "srcPatterns": "Patterns", "srcVibe": "Vibe", "srcRizz": "Rizz", "srcRegional": "Standard vs Regional", "srcTextbook": "Textbook vs Real", "srcQuiz": "Quiz", "proNoteVocab": "PRO words ({vocP} of {voc}) unlock with MalPop Pro. {vocS} SAMPLE words are open now.", "proNoteVibe": "PRO vibe sets ({vbP} of {vb}) unlock with MalPop Pro. {vbS} SAMPLE sets — the first in every category — are open now.", "proNoteRizz": "PRO rizz lines ({rzP} of {rz}) open with MalPop Pro. The {rzS} SAMPLE lines (2 per group) are open right now.", "proNotePatterns": "PRO patterns ({patP} of {pat}) unlock with MalPop Pro. {patS} SAMPLE patterns are open now.", "proNoteSurvival": "PRO phrases ({survP} of {surv}) unlock with MalPop Pro. {survS} SAMPLE phrases — 5–6 in every category — are open now.", "proNoteRegional": "PRO regional cards ({rgP} of {rg}) unlock with MalPop Pro. {rgS} SAMPLE cards — 6 in every region — are open now.", "proNoteTextbook": "PRO textbook-vs-real cards ({tbP} of {tb}) unlock with MalPop Pro. {tbS} SAMPLE cards are open now.", "proF8t": "Vocabulary · Patterns · Survival · Regional · Textbook vs Real — every PRO card", "proF8s": "SAMPLE items are open now", "emgTitle": "Emergency numbers — tap to call", "emg911": "US · Police · Fire · Ambulance", "emg999": "UK · Emergency (Police · Fire · Ambulance)", "emg112": "Europe · Emergency (all services)", "emgNote": "Tap to call from your phone. If you are in danger right now, call the local emergency number first.", "ewTitle": "9:16 travel emergency wallpaper", "ewSub": "Lock-screen size (1080×1920) with the emergency numbers, your allergies and your hotel address — saved as a PNG.", "ewPeanut": "No peanuts", "ewPork": "No pork", "ewShellfish": "No shellfish", "ewMild": "Mild · not spicy", "ewVeg": "Vegetarian", "ewPlacePh": "Hotel or address (optional)", "ewGen": "Generate wallpaper · save PNG", "ewPreviewAlt": "Emergency wallpaper preview", "ewSavedToast": "Emergency wallpaper PNG saved.", "ewDownload": "Download PNG", "ewShare": "Share", "ewShareTitle": "Share travel emergency wallpaper", "pronCount": "{n} sounds", "pronCountOne": "1 sound", "questAria": "Daily 3-minute quest", "questTitle": "🔥 Daily 3-Min Quest", "questProgress": "{n} / 3 done", "questListen": "Listen 3 times", "questSave": "Save 1 bookmark", "questQuiz": "Finish 1 quiz", "questDoneMsg": "🎉 Malpopi: today's 3-minute course is done! See you tomorrow.", "questStreak": "🔥 {n}-day streak", "questStreakZero": "🔥 Start today", "questFreezeTitle": "Weekly flame freeze — refills every Monday, used automatically if you miss a day", "questWeekAria": "This week's flame calendar", "questDays": "Mon,Tue,Wed,Thu,Fri,Sat,Sun", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 Review", "questSrsDue": "Due today: {n}", "questNoDue": "Nothing due today", "srsKicker": "🔁 REVIEW NOTEBOOK · 1 · 3 · 7 · 14 DAYS", "srsTitle": "Meet it again", "srsSub": "Cards you miss or save come back on the right day — 1, 3, 7 and 14 days later.", "srsEmptyTitle": "No cards to review yet", "srsEmptyBody": "Tap ＋ Review on a card or miss a quiz question and it lands here automatically.", "srsDue": "Due today: {n}", "srsTotal": "{n} in your notebook", "srsProgress": "{i} / {n}", "srsShow": "Show meaning", "srsGood": "I remembered ✓", "srsForgot": "Still fuzzy ✗", "srsNext": "Next review in {n} days", "srsWrongNote": "It's okay — see you again tomorrow.", "srsDoneTitle": "Review complete!", "srsDoneBody": "You reviewed {n} cards today.", "srsClose": "Done", "srsMore": "Review more", "srsLimit": "Today's {n} reviews are done — Pro is unlimited.", "srsAdd": "＋ Review", "srsAdded": "✓ Review", "srsAddAria": "Add to Review Notebook", "srsToast": "Added to your Review Notebook — first review in 1 day.", "srsAlready": "Already in your Review Notebook.", "srsStep": "Step {b}/4 · next in {d} days", "srsFront": "Try to recall the meaning", "proNoteSrs": "Review Notebook: try 10 cards a day — Pro is unlimited.", "proF9t": "Review Notebook (1 · 3 · 7 · 14 days) — unlimited", "proF9s": "10 reviews a day to try · Pro unlimited", "tqLaunch": "🌡️ Vibe Lab Quiz", "tqKicker": "🌡️ VIBE LAB · TEMPERATURE QUIZ", "tqTitle": "Which temperature is right?", "tqSub": "Read the situation, pick the right Italian — misses go straight to your Review Notebook.", "tqQTemp": "What temperature is this line?", "tqQPick": "Pick the Italian line that fits this temperature", "tqSituation": "Situation", "tqCorrect": "Correct!", "tqWrong": "Not quite — the answer is highlighted.", "tqWhy": "👃 Vibe note", "tqCompare": "Compare the three temperatures", "tqSaveSet": "⭐ Save this set", "tqSavedSet": "✓ Saved to review", "tqNext": "Next →", "tqSeeResult": "See result", "tqDoneTitle": "Vibe Lab complete!", "tqDoneScore": "{s} of {n} correct", "tqDoneBest": "Today's best: {n} / 5", "tqPractice": "5 more questions (Pro)", "tqClose": "Done", "tqDaily": "Today: {n} / 5 answered · Pro unlimited", "tqLimitTitle": "You've finished today's 5 questions", "tqLimitBody": "Pro lets you practise unlimited on all {vb} situations.", "tqWrongAdded": "Added to your Review Notebook.", "tqSayIn": "How would you say it {level}?", "tqProgress": "{i} / {n}", "tqSaveToast": "Saved to your Review Notebook.", "proNoteToneQuiz": "Vibe Lab: 5 questions a day to try — Pro is unlimited across all {vb} sets.", "proF10t": "Vibe Lab Quiz — unlimited", "proF10s": "5 questions a day · {vb} situations · Pro unlimited", "micAria": "Voice search", "micStopAria": "Stop the mic", "micHint": "🎙️ Tap the mic and say a word", "micListening": "Listening…", "micUnsupported": "Voice search is not supported on this browser — type your search instead.", "micDenied": "Microphone access was blocked — allow the mic or type your search.", "micError": "Couldn’t hear that — please try again or type your search.", "micNoSpeech": "Didn't catch that — try again.", "micResultToast": "Voice search: “{q}”", "handsfreeBtn": "🎧 Handsfree listening", "handsfreeStop": "Stop handsfree", "handsfreeNow": "Now playing · {i}/{n}", "handsfreeNextAria": "Next line", "handsfreeCloseAria": "Close player", "handsfreeDone": "Handsfree done! Nice work.", "handsfreeEmpty": "No lines to listen to in this list.", "handsfreeTrialToast": "You've heard the 3-line handsfree taste — Pro is unlimited.", "proNoteMic": "🎙️ Voice search is a MalPop Pro feature. Unlock it with MalPop Pro at launch.", "proNoteHandsfree": "🎧 Handsfree listening is unlimited with Pro — without Pro, a 3-line taste opens the Pro note.", "klookTitle": "🎟️ Travel tickets & tours · Klook", "klookSub": "Trenitalia & airport trains, attraction tickets, day tours and eSIM — book ahead on Klook.", "klookBtn": "🎟️ Book on Klook ↗", "klookNote": "Affiliate link: we may earn a small commission at no extra cost to you.", "vocLoading": "Loading words…", "tabBusiness": "💼 Business ({bz})", "tabHumor": "😂 Humor ({hm})", "tabLiteral": "🔄 Literal→Natural ({lt})", "tabConnectors": "🔗 Glue Words ({gw})", "bizTitle": "Business Italian — {bz} lines", "bizSub": "Email & messages, meetings & presentations, scheduling & requests, negotiation & titles — 5 categories × 28. Listen, save and review.", "bizTipTag": "How to use it", "proNoteBusiness": "PRO business lines ({bzP} of {bz}) open with MalPop Pro. The {bzS} SAMPLE lines (4 per category) are open right now.", "humTitle": "Humor & Hidden Meaning — {hm}", "humSub": "What they say vs what they really mean — soft no, understatement, irony, banter and idioms, with a nunchi tip.", "humSaid": "What they say", "humLiteral": "Literal", "humReal": "Real meaning", "humNunchi": "Nunchi tip", "proNoteHumor": "PRO humor cards ({hmP} of {hm}) open with MalPop Pro. The {hmS} SAMPLE cards (5 per category) are open right now.", "litTitle": "Literal → Natural — {lt} pairs", "litSub": "❌ literal or textbook Italian → ✅ the natural Italian natives actually use, with a one-line reason.", "litWrong": "Literal (awkward)", "litRight": "Natural Italian", "litWhy": "Why", "litCount": "{n} pairs", "litCountOne": "1 pair", "proNoteLiteral": "PRO natural pairs ({ltP} of {lt}) open with MalPop Pro. The {ltS} SAMPLE pairs (4 per category) are open right now.", "connTitle": "Glue Words — {gw} pack", "connSub": "allora · quindi · boh · dai · comunque · figurati · tu vuoi / Lei vuole… {gw} sentence glue words with a beginner one-line meaning and one example.", "connGuideTitle": "🔗 What are glue words?", "connGuideBody": "They're the « glue » words that join sentences together. Learn just one and your speech sounds far more natural.", "connEasy": "Easy meaning", "connExample": "Example", "gwCount": "{n} words", "gwCountOne": "1 word", "proNoteConnectors": "PRO glue words ({gwP} of {gw}) open with MalPop Pro. The {gwS} SAMPLE words (3 per category) are open right now.", "gsBusiness": "💼 Business", "gsHumor": "😂 Humor", "gsLiteral": "🔄 Natural", "gsConnectors": "🔗 Glue Words", "srcBusiness": "Business", "srcHumor": "Humor", "srcLiteral": "Natural", "srcConnectors": "Glue words", "emg113": "Police · State Police (113)", "emg118": "Ambulance · Medical emergency (118)"},
    "ko": {"wpText": "it.malpop.com · v2.1", "langAria": "학습자 언어", "searchBtn": "검색", "searchAria": "전체 탭 검색", "streakOne": "🔥 1일 연속", "streakMany": "🔥 {n}일 연속", "heroTitle": "진짜 이탈리아어로 말해요,<br>한 입씩 팝처럼.", "heroSub": "{pron} 소리 · {voc} 어휘 · {vb} 분위기 · {rz} rizz · {pat} 패턴 · {surv} 생존 · {rg} 지역 · {tb} 교과서 대 실제 · {bz} 비즈니스 · {hm} 유머 · {lt} 자연 · {gw} 글루 단어", "phonTitle": "이지 포네틱", "phonSample": "« bwon-JOR-no » 스타일", "phonAria": "이지 포네틱", "tabPron": "🔤 발음 ({pron})", "tabVocab": "📚 단어 ({voc})", "tabVibe": "🌡️ 바이브 ({vb})", "tabPatterns": "🧩 패턴 ({pat})", "tabSurvival": "🧳 생존 ({surv})", "tabRegional": "🌍 표준 vs 지역 ({rg})", "tabTextbook": "📚 교과서 vs 현실 ({tb})", "tabQuiz": "🎮 퀴즈 · 5단계", "tabAria": "모드", "pronTitle": "발음·강세·겹자음 치트시트 — {pron}개 소리", "pronSub": "C/G · GN · GLI · SC · 겹자음(doppie) · 강세·악센트 — 1.0x / 0.8x / 🔁 3회 TTS.", "pronAll": "전체 · {n}", "pronIpa": "IPA", "pronSay": "이렇게 발음", "pronTip": "소리 내는 법", "pronEx": "예문", "pronPick": "소리 타일을 눌러 들어 보세요.", "pronFoot": "팁: 모든 단어를 완벽하게 발음하려 하지 말고 원어민처럼 이어서 말해 보세요. 타일을 누르면 1.0x/0.8x로 듣고, 3회 반복도 할 수 있어요.", "pronG": "소리 그룹", "vocTitle": "단어 — 필수 {voc}개", "vocSub": "36개 카테고리의 {voc} 빈도가 높은 단어입니다. 🔊을 탭하여 단어를 듣고 예를 1.0x 또는 0.8x로 들어보세요. ⭐ 나중을 위해 저장합니다.", "vocSearch": "이탈리아어 또는 내 언어로 검색…", "vocAll": "전체 · {n}", "vocSaved": "⭐ 저장됨 · {n}", "vocCount": "{n}개 단어", "vocCountOne": "1개 단어", "vocExLabel": "예문", "vocEmptySearch": "검색과 맞는 단어가 없어요. 다른 단어로 해 보세요.", "vocEmptySaved": "저장한 단어가 아직 없어요 — 단어의 ⭐를 누르면 여기 모여요.", "vocEmptyCat": "이 카테고리에는 아직 단어가 없어요.", "metaHint": "{s} SAMPLE · {p} PRO · 🔊 눌러 듣기", "sample": "SAMPLE", "pro": "PRO", "tipTag": "팁", "noteTag": "노트", "vibeTag": "바이브", "listen": "듣기 1.0x", "slow": "천천히 0.8x", "survLock": "🔒 MalPop Pro로 열기", "survSavedOn": "내 목록에 저장 ⭐", "survSavedOff": "저장을 취소했어요", "survMore": "더 보기 · {n}개 남음", "starAria": "저장", "starAriaOn": "저장 취소", "catAllDesc": "모든 카테고리를 한 목록에 — 상황으로 걸러 보거나 내 언어로 검색하세요.", "catSavedDesc": "⭐ 저장한 항목은 이 기기에 남습니다(localStorage).", "vibeTitle": "Vibe 슬라이더 — {vb}개 온도 세트", "vibeSub": "같은 상황을 세 가지 온도로: 캐주얼 → 공손 → 포멀. 슬라이더를 밀고 차이를 들어 보세요.", "vibeSegAria": "바이브 구역", "vibeSegSlider": "🌡️ 슬라이더 · {vb}", "vibeSegRizz": "💘 리즈 · {rz}", "rizzChip": "💘 리즈 · {rz}", "vibeCount": "{n}개 상황", "vibeCountOne": "1개 상황", "vibeEmpty": "이 카테고리에는 아직 상황이 없어요.", "vibeLvCasual": "1단계 · 캐주얼", "vibeLvPolite": "2단계 · 공손", "vibeLvFormal": "3단계 · 포멀", "vibeLvCasualSub": "친구 · 편하게", "vibeLvPoliteSub": "공손 · 일상", "vibeLvFormalSub": "격식 · 비즈니스", "vibeSliderAria": "온도: 캐주얼, 공손 또는 포멀", "rizzTitle": "💘 칭찬 & 오프너 — {rz}문장", "rizzSub": "건전한 칭찬과 오프너를 3가지 바이브로: 귀여운 칭찬 · 스무스한 한마디 · 진심 어린 칭찬. 카드마다 언제 쓰면 되는지 알려 줘요.", "rizzAll": "전체 · {n}", "rizzSaved": "⭐ 저장됨 · {n}", "rizzCount": "{n}문장", "rizzCountOne": "1문장", "rizzTip": "이럴 때 사용", "rizzEmpty": "이 바이브에는 아직 문장이 없어요.", "vibeLabBtn": "🌡️ Vibe Lab 퀴즈", "patTitle": "핵심 패턴 — {pat}개 공식", "patSub": "14단계 — 입문, 여행, 공손, 돈·은행, 집·주거, 병원·진료, 해변·바다, 주문·배송, 반려동물, SNS, 운동·헬스, 날씨, 공부, 서류·관공서 ({pat}개 공식). 빈칸에 단어를 끼워 바로 말해 보세요 — 패턴마다 활용 예문이 2개씩 있어요.", "patPillAll": "전체 · {n}", "patSearch": "패턴이나 예문 검색…", "patCount": "{n}개 패턴", "patCountOne": "1개 패턴", "patSlotTag": "빈칸", "patNuanceTag": "뉘앙스", "patAllDesc": "세 단계를 한 목록에 — 단계로 걸러 보거나 이탈리아어·내 언어로 검색하세요.", "patEmptySearch": "검색과 맞는 패턴이 없어요. 다른 단어로 해 보세요.", "survTitle": "여행 생존 회화 — {surv}문장", "survSub": "공항, 출입국 관리, 호텔, 레스토랑, 택시, 카페, 쇼핑, 병원, 응급 상황, 교통, 전화, 은행, 관광, 렌터카, 분실·신고, 장기 숙소, 나이트라이프, 우체국, 티켓, 미용실, 헬스장, 해변, 배달 등 23가지 실제 상황에 대한 {surv} 문구. 들으려면 🔊, 천천히 들으려면 🐢, 저장하려면 ⭐를 탭하세요.", "survAll": "전체 · {n}", "survSaved": "⭐ 저장됨 · {n}", "survSearch": "이탈리아어 또는 내 언어로 검색…", "survClear": "검색 지우기", "survCount": "{n}문장", "survCountOne": "1문장", "survEmptySearch": "검색과 맞는 문장이 없어요. 다른 단어로 해 보세요.", "survEmptySaved": "저장한 문장이 아직 없어요 — 문장의 ⭐를 누르면 여기 모여요.", "survEmptyCat": "이 카테고리에는 아직 문장이 없어요.", "dialTitle": "표준 이탈리아어 vs 로마·밀라노·나폴리·시칠리아 — {rg}개 비교", "dialSub": "표준 이탈리아어 vs 로마 · 밀라노 · 나폴리 · 시칠리아. 같은 뜻인데 단어도 소리도 달라요.", "dialAll": "전체 · {n}", "dialMeaning": "뜻", "dialEmpty": "이 지역에는 아직 비교가 없어요.", "dialUs": "표준", "textbookTitle": "교과서 vs 현실 이탈리아어 — {tb}장", "textbookSub": "교과서가 가르치는 말… 그리고 원어민이 실제로 쓰는 말. 전부 오리지널 문장.", "textbookTextbook": "교과서", "textbookReal": "현실", "quizTitle": "5단계 생존 퀴즈", "quizSub": "다섯 단계, 각 8문제: 단어 → 카페·쇼핑 → 여행·호텔 → 지역 이탈리아어 → 교과서 vs 현실. 즉시 피드백과 공유 결과 카드.", "quizLvBadge": "LV {n}", "quizLv1Name": "단어", "quizLv2Name": "카페 & 쇼핑", "quizLv3Name": "여행 & 호텔", "quizLv4Name": "지역 이탈리아어", "quizLv5Name": "교과서 vs 현실", "quizLv1Desc": "8문제 · 이 단어 무슨 뜻?", "quizLv2Desc": "8문제 · 주문하고 결제하고 쇼핑", "quizLv3Desc": "8문제 · 공항, 호텔, 택시", "quizLv4Desc": "8문제 · 현지인이라면 뭐라고 할까?", "quizLv5Desc": "8문제 · 원어민은 정말 뭐라고 할까?", "quizStart": "시작", "quizBest": "최고 {s}/{n}", "quizNoBest": "아직 안 풀었어요", "quizBack": "단계로 돌아가기", "quizQof": "{i} / {n}", "quizScore": "점수 {s}", "quizPromptMeaning": "무슨 뜻일까요?", "quizPromptPhrase": "이 상황에서 쓰는 문장은?", "quizPromptWord": "“{m}”에 해당하는 단어는?", "quizPromptRegional": "{r} 사람은 이걸 어떻게 말할까요?", "quizPromptTextbook": "원어민은 정말 뭐라고 말할까요?", "quizCorrect": "정답! 🎉", "quizWrong": "아쉬워요 — 정답을 표시했어요.", "quizNext": "다음 →", "quizSeeResult": "결과 보기 →", "quizResultTitle": "단계 완료!", "quizResultScore": "{s} / {n} 정답", "quizResultPerfect": "완벽해요! 원어민 같아요.", "quizResultGreat": "훌륭해요 — 이탈리아어가 정말 늘고 있어요.", "quizResultGood": "잘했어요 — SAMPLE 카드를 훑고 다시 도전해요.", "quizResultTry": "좋은 시작이에요 — 탭을 둘러보고 더 강해져서 돌아와요.", "quizShare": "결과 공유", "quizShareCopied": "클립보드에 복사했어요!", "quizPlayAgain": "다시 풀기", "quizNextLevel": "다음 단계 →", "quizAllLevels": "← 전체 단계", "quizShareTitle": "MalPop Italian — 생존 퀴즈", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "퍼펙트 스코어", "quizRankGreat": "거의 완벽", "quizRankGood": "여행 준비 완료", "quizRankLow": "루키 탐험가", "proTitle": "MalPop Pro", "proSub": "모든 PRO 단어·문장·패턴·지역 카드·교과서 vs 현실 카드·바이브 세트·리즈 문장을 열어요.", "priceMonthly": "월간", "priceMonthlySub": "언제든 해지", "priceYearly": "연간", "priceYearlySub": "출시 시 7일 체험 · 월 $4.17", "saveBadge": "40% 할인", "priceLifetime": "출시 평생권", "priceLifetimeSub": "출시 가격 · 영구 보관", "perMo": "/월", "perYr": "/년", "once": "1회", "proCta": "Pro는 Google Play 출시 때 열려요", "proFine": "이 웹 미리보기는 탐색용으로 열려 있어요. 앱 출시 때 Google Play 결제로 Pro가 열립니다.", "proNoteGeneric": "PRO 항목은 출시 때 MalPop Pro로 열립니다. SAMPLE 표시 항목은 지금 바로 볼 수 있어요.", "qaUnlock": "QA 미리보기: 이 기기에서 전부 열기", "qaLock": "QA 미리보기: 다시 잠그기", "proUnlockedToast": "Pro 미리보기 켜짐 — 모든 PRO 항목이 열렸어요.", "proLockedToast": "Pro 미리보기 꺼짐 — SAMPLE 제한이 돌아왔어요.", "soonToast": "Pro는 출시 때 열려요 — 지금은 SAMPLE 항목을 즐겨요.", "close": "닫기", "footTerms": "약관: 교육용 미리보기. SAMPLE 항목은 자유롭게 보고, PRO 항목은 MalPop Pro로 열립니다. 모든 문장은 교과서·방송·출판사의 내용을 옮기지 않은 오리지널 콘텐츠입니다.", "footPrivacy": "개인정보처리방침", "footContact": "문의", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Italian v2.1", "ttsUnsupported": "이 브라우저에서는 음성이 지원되지 않아요 — 발음 가이드를 소리 내어 읽어 보세요.", "ttsNoVoice": "🔈 이 기기에 이 언어의 음성이 아직 없어요 — 기본 음성으로 재생해요. 기기 설정의 텍스트 읽어주기에서 음성을 추가할 수 있어요.", "loop3": "🔁 3회", "loop3Aria": "3번 듣기: 1.0x, 0.8x, 1.0x", "loopStopAria": "반복 멈추기", "gsearchTitle": "🔍 전부 검색", "gsearchPh": "이탈리아어 또는 내 언어로 검색…", "gsearchHint": "전체 탭에서 {n}개 일치", "gsearchEmpty": "일치하는 항목이 없어요 — 다른 단어로 해 보세요.", "gsearchStart": "모든 탭에서 모든 {all} 항목을 검색하세요. 이탈리아어나 귀하의 언어로 단어를 입력하세요.", "gsearchGo": "탭 열기", "gsPron": "🔤 발음", "gsVocab": "📚 단어", "gsVibe": "🌡️ 바이브", "gsRizz": "💘 리즈", "gsPatterns": "🧩 패턴", "gsSurvival": "🧳 생존", "gsRegional": "🌍 표준 vs 지역", "gsTextbook": "📚 교과서 vs 현실", "srcPron": "발음", "srcVocab": "단어", "srcSurvival": "생존", "srcPatterns": "패턴", "srcVibe": "바이브", "srcRizz": "리즈", "srcRegional": "표준 vs 지역", "srcTextbook": "교과서 vs 현실", "srcQuiz": "퀴즈", "proNoteVocab": "PRO 단어({voc}개 중 {vocP}개)는 MalPop Pro로 열립니다. SAMPLE 단어 {vocS}개는 지금 바로 볼 수 있어요.", "proNoteVibe": "PRO 바이브 세트({vb}개 중 {vbP}개)는 MalPop Pro로 열립니다. SAMPLE 세트 {vbS}개(카테고리별 첫 세트)는 지금 바로 볼 수 있어요.", "proNoteRizz": "PRO 리즈 문장({rz}개 중 {rzP}개)은 MalPop Pro로 열립니다. SAMPLE 문장 {rzS}개(그룹별 2개)는 지금 바로 볼 수 있어요.", "proNotePatterns": "PRO 패턴({pat}개 중 {patP}개)은 MalPop Pro로 열립니다. SAMPLE 패턴 {patS}개는 지금 바로 볼 수 있어요.", "proNoteSurvival": "PRO 문장({surv}개 중 {survP}개)은 MalPop Pro로 열립니다. SAMPLE 문장 {survS}개(카테고리별 5~6개)는 지금 바로 볼 수 있어요.", "proNoteRegional": "PRO 지역 카드({rg}개 중 {rgP}개)는 MalPop Pro로 열립니다. SAMPLE 카드 {rgS}개(지역별 6개)는 지금 바로 볼 수 있어요.", "proNoteTextbook": "PRO 교과서 vs 현실 카드({tb}개 중 {tbP}개)는 MalPop Pro로 열립니다. SAMPLE 카드 {tbS}개는 지금 바로 볼 수 있어요.", "proF8t": "단어 · 패턴 · 생존 · 지역 · 교과서 vs 현실 — 모든 PRO 카드", "proF8s": "SAMPLE 항목은 지금 바로 볼 수 있어요", "emgTitle": "긴급 전화번호 — 누르면 바로 연결", "emg911": "미국 · 경찰 · 소방 · 구급차", "emg999": "영국 · 긴급 (경찰 · 소방 · 구급차)", "emg112": "유럽 · 통합 긴급 (112)", "emgNote": "휴대폰에서 누르면 바로 전화가 연결됩니다. 지금 위험한 상황이라면 현지 긴급 번호로 먼저 전화하세요.", "ewTitle": "9:16 여행 비상 배경화면", "ewSub": "잠금화면 크기(1080×1920)에 긴급 번호, 알레르기, 호텔 주소를 담아 PNG로 저장해요.", "ewPeanut": "땅콩 없음", "ewPork": "돼지고기 없음", "ewShellfish": "갑각류 없음", "ewMild": "덜 맵게", "ewVeg": "채식", "ewPlacePh": "호텔·주소 (선택)", "ewGen": "배경화면 만들기 · PNG 저장", "ewPreviewAlt": "긴급 배경화면 미리보기", "ewSavedToast": "비상 배경화면 PNG를 저장했어요.", "ewDownload": "PNG 저장", "ewShare": "공유", "ewShareTitle": "여행 비상 배경화면 공유", "pronCount": "{n}개 소리", "pronCountOne": "1개 소리", "questAria": "매일 3분 코스", "questTitle": "🔥 오늘의 3분 코스", "questProgress": "{n} / 3 완료", "questListen": "3번 듣기", "questSave": "북마크 또는 복습 1회", "questQuiz": "퀴즈 1회", "questDoneMsg": "🎉 말팝이: 오늘의 3분 코스 완료! 내일 또 만나요.", "questStreak": "🔥 {n}일 연속", "questStreakZero": "🔥 오늘 시작", "questFreezeTitle": "주 1회 불꽃 냉동권 — 매주 월요일 충전, 하루 빠지면 자동 사용", "questWeekAria": "이번 주 불꽃 달력", "questDays": "월,화,수,목,금,토,일", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 복습", "questSrsDue": "오늘 복습: {n}개", "questNoDue": "오늘 복습 없음", "srsKicker": "🔁 다시 만날 날 · 1 · 3 · 7 · 14일", "srsTitle": "또 만나요", "srsSub": "틀리거나 저장한 카드가 1·3·7·14일 뒤 가장 좋은 날에 돌아옵니다.", "srsEmptyTitle": "아직 복습할 카드가 없어요", "srsEmptyBody": "카드의 ＋복습을 누르거나 퀴즈에서 틀리면 여기에 자동으로 모입니다.", "srsDue": "오늘 복습: {n}개", "srsTotal": "노트에 {n}개", "srsProgress": "{i} / {n}", "srsShow": "뜻 보기", "srsGood": "기억했어요 ✓", "srsForgot": "아직 헷갈려요 ✗", "srsNext": "다음 복습: {n}일 뒤", "srsWrongNote": "괜찮아요 — 내일 다시 만나요.", "srsDoneTitle": "복습 완료!", "srsDoneBody": "오늘 {n}장 복습했어요.", "srsClose": "완료", "srsMore": "더 복습하기", "srsLimit": "오늘 복습 {n}장을 마쳤어요 — Pro는 무제한.", "srsAdd": "＋ 복습", "srsAdded": "✓ 복습", "srsAddAria": "복습 노트에 담기", "srsToast": "복습 노트에 담았어요 — 첫 복습은 1일 뒤.", "srsAlready": "이미 복습 노트에 있어요.", "srsStep": "단계 {b}/4 · 다음은 {d}일 뒤", "srsFront": "뜻을 떠올려 보세요", "proNoteSrs": "복습 노트: 하루 10장까지 체험 — Pro는 무제한.", "proF9t": "복습 노트 (1 · 3 · 7 · 14일) — 무제한", "proF9s": "하루 10장 복습 체험 · Pro는 무제한", "tqLaunch": "🌡️ Vibe Lab 퀴즈", "tqKicker": "🌡️ VIBE LAB · 온도 퀴즈", "tqTitle": "이 표현, 몇 도일까요?", "tqSub": "상황을 읽고 맞는 이탈리아어를 고르세요 — 틀린 문장은 복습 노트로 자동 저장.", "tqQTemp": "이 문장은 어떤 온도일까요?", "tqQPick": "이 온도에 맞는 이탈리아어를 고르세요", "tqSituation": "상황", "tqCorrect": "정답!", "tqWrong": "아쉬워요 — 정답을 표시했어요.", "tqWhy": "👃 뉘앙스 포인트", "tqCompare": "세 가지 온도 비교", "tqSaveSet": "⭐ 이 세트 담기", "tqSavedSet": "✓ 복습에 담김", "tqNext": "다음 →", "tqSeeResult": "결과 보기", "tqDoneTitle": "Vibe Lab 완료!", "tqDoneScore": "{n}문제 중 {s}문제 정답", "tqDoneBest": "오늘 최고: {n} / 5", "tqPractice": "5문제 더 풀기 (Pro)", "tqClose": "완료", "tqDaily": "오늘: {n} / 5 답함 · Pro 무제한", "tqLimitTitle": "오늘의 5문제를 다 풀었어요", "tqLimitBody": "Pro는 {vb}개 상황 전체에서 무제한으로 연습할 수 있어요.", "tqWrongAdded": "복습 노트에 담았어요.", "tqSayIn": "{level}로 말하면?", "tqProgress": "{i} / {n}", "tqSaveToast": "복습 노트에 저장했어요.", "proNoteToneQuiz": "Vibe Lab: 하루 5문제 체험 — Pro는 {vb}개 세트 전체 무제한.", "proF10t": "Vibe Lab 퀴즈 — 무제한", "proF10s": "하루 5문제 · {vb}개 상황 · Pro는 무제한", "micAria": "마이크로 찾기", "micStopAria": "마이크 끄기", "micHint": "🎙️ 마이크로 말해 보세요", "micListening": "듣는 중… 말해 보세요", "micUnsupported": "이 브라우저는 음성 검색을 지원하지 않아요.", "micDenied": "마이크 권한이 거부됐어요.", "micError": "마이크 오류 — 다시 해 보세요.", "micNoSpeech": "잘 안 들렸어요 — 다시 말해 보세요.", "micResultToast": "음성 검색: “{q}”", "handsfreeBtn": "🎧 핸즈프리 연속 듣기", "handsfreeStop": "핸즈프리 멈추기", "handsfreeNow": "지금 듣는 중 · {i}/{n}", "handsfreeNextAria": "다음 문장", "handsfreeCloseAria": "플레이어 닫기", "handsfreeDone": "연속 듣기 끝! 수고했어요.", "handsfreeEmpty": "이 목록에는 들을 문장이 없어요.", "handsfreeTrialToast": "핸즈프리 맛보기 3문장을 다 들었어요 — Pro는 무제한이에요.", "proNoteMic": "🎙️ 마이크 음성 검색은 MalPop Pro 전용이에요 — 말한 단어를 10개 언어 음성 인식으로 찾아 검색창에 바로 넣어요.", "proNoteHandsfree": "🎧 핸즈프리 연속 듣기는 Pro 무제한이에요 — 비Pro는 3문장 맛보기 후 Pro 안내가 열려요.", "klookTitle": "🎟️ 여행 티켓 & 투어 · 클룩(Klook)", "klookSub": "트레니탈리아·공항 열차, 명소 입장권, 일일 투어, eSIM까지 — 클룩에서 미리 예약하세요.", "klookBtn": "🎟️ 클룩에서 예약 ↗", "klookNote": "제휴 링크: 추가 비용 없이 소액의 수수료를 받을 수 있어요.", "vocLoading": "단어를 불러오는 중…", "tabBusiness": "💼 비즈니스 ({bz})", "tabHumor": "😂 유머·속뜻 ({hm})", "tabLiteral": "🔄 직역→자연 ({lt})", "tabConnectors": "🔗 연결어·추임새 ({gw})", "bizTitle": "비즈니스 이탈리아어 — {bz} 줄", "bizSub": "이메일 및 메시지, 회의 및 프리젠테이션, 일정 및 요청, 협상 및 제목 — 5개 카테고리 × 28. 듣고, 저장하고, 검토하세요.", "bizTipTag": "이렇게 쓰세요", "proNoteBusiness": "PRO 비즈니스 문장({bz}개 중 {bzP}개)은 MalPop Pro로 열립니다. SAMPLE {bzS}개(카테고리별 4개)는 지금 바로 볼 수 있어요.", "humTitle": "유머 & 속뜻 — {hm}개", "humSub": "그들이 말하는 것과 그들이 실제로 의미하는 것 - 부드러운 아니오, 절제된 표현, 아이러니, 농담, 숙어, 눈치 팁.", "humSaid": "이렇게 말해요", "humLiteral": "겉뜻", "humReal": "진짜 뜻", "humNunchi": "눈치 팁", "proNoteHumor": "PRO 유머·속뜻({hm}개 중 {hmP}개)은 MalPop Pro로 열립니다. SAMPLE {hmS}개(카테고리별 5개)는 지금 바로 볼 수 있어요.", "litTitle": "직역 → 자연스러운 이탈리아어 — {lt}쌍", "litSub": "❌ 리터럴 또는 교과서 이탈리아어 → ✅ 자연스러운 이탈리아 원주민이 실제로 사용하는 한 줄 이유.", "litWrong": "직역 (어색해요)", "litRight": "자연스러운 이탈리아어", "litWhy": "이유", "litCount": "{n}쌍", "litCountOne": "1쌍", "proNoteLiteral": "PRO 자연 영어({lt}쌍 중 {ltP}쌍)는 MalPop Pro로 열립니다. SAMPLE {ltS}쌍(카테고리별 4쌍)은 지금 바로 볼 수 있어요.", "connTitle": "연결어·추임새 — {gw}팩", "connSub": "allora · quindi · boh · dai · comunque · figurati · tu vuoi / Lei vuole… {gw} 초보자 한 줄 의미와 한 예가 포함된 문장 연결 단어입니다.", "connGuideTitle": "🔗 연결어가 뭐예요?", "connGuideBody": "문장과 문장을 이어 주는 ‘풀’ 같은 말이에요. 하나만 알아도 말이 훨씬 자연스러워져요.", "connEasy": "쉬운 뜻", "connExample": "예문", "gwCount": "{n}개", "gwCountOne": "1개", "proNoteConnectors": "PRO 연결어({gw}개 중 {gwP}개)는 MalPop Pro로 열립니다. SAMPLE {gwS}개(카테고리별 3개)는 지금 바로 볼 수 있어요.", "gsBusiness": "💼 비즈니스", "gsHumor": "😂 유머·속뜻", "gsLiteral": "🔄 자연 영어", "gsConnectors": "🔗 연결어", "srcBusiness": "비즈니스", "srcHumor": "유머·속뜻", "srcLiteral": "자연 영어", "srcConnectors": "연결어", "emg113": "경찰 (113)", "emg118": "구급 · 의료 긴급 (118)"},
    "ja": {"wpText": "it.malpop.com · v2.1", "langAria": "学習者の言語", "searchBtn": "検索", "searchAria": "全タブを検索", "streakOne": "🔥 1日連続", "streakMany": "🔥 {n}日連続", "heroTitle": "本物のイタリア語を、<br>ひとつずつポップに。", "heroSub": "{pron} サウンド · {voc} 語彙 · {vb} 雰囲気 · {rz} リズ · {pat} パターン · {surv} サバイバル · {rg} 地域 · {tb} 教科書と現実 · {bz} ビジネス · {hm} ユーモア · {lt} ナチュラル · {gw} 接着剤の言葉", "phonTitle": "イージー・フォネティック", "phonSample": "« bwon-JOR-no » 風", "phonAria": "イージー・フォネティック", "tabPron": "🔤 発音 ({pron})", "tabVocab": "📚 単語 ({voc})", "tabVibe": "🌡️ バイブ ({vb})", "tabPatterns": "🧩 パターン ({pat})", "tabSurvival": "🧳 サバイバル ({surv})", "tabRegional": "🌍 標準 vs 地域 ({rg})", "tabTextbook": "📚 教科書 vs リアル ({tb})", "tabQuiz": "🎮 クイズ · 5段", "tabAria": "モード", "pronTitle": "発音・アクセント・二重子音チートシート — {pron} 音", "pronSub": "C/G · GN · GLI · SC · 二重子音（ドッピェ） · アクセント — 1.0x / 0.8x / 🔁 3回 TTS。", "pronAll": "すべて · {n}", "pronIpa": "IPA", "pronSay": "こう言う", "pronTip": "音の出し方", "pronEx": "例文", "pronPick": "音のタイルをタップして聞いてみましょう。", "pronFoot": "ヒント: すべての単語を完璧に言おうとせず、ネイティブのように音をつなげてみましょう。タイルを押すと1.0x/0.8xで聞け、3回ループもできます。", "pronG": "音のグループ", "vocTitle": "単語 — 必須 {voc} 語", "vocSub": "{voc} の高頻度単語を 36 のカテゴリーに分類。 🔊 をタップして単語を聞いてから、1.0x または 0.8x で例を聞きます。 ⭐ 後で使用するために保存します。", "vocSearch": "イタリア語または自分の言語で検索…", "vocAll": "すべて · {n}", "vocSaved": "⭐ 保存済み · {n}", "vocCount": "{n}語", "vocCountOne": "1語", "vocExLabel": "例文", "vocEmptySearch": "検索に合う単語がありません。別の単語で試してください。", "vocEmptySaved": "保存した単語はまだありません — 単語の⭐を押すとここに集まります。", "vocEmptyCat": "このカテゴリーにはまだ単語がありません。", "metaHint": "{s} SAMPLE · {p} PRO · 🔊で聞く", "sample": "SAMPLE", "pro": "PRO", "tipTag": "ヒント", "noteTag": "メモ", "vibeTag": "バイブ", "listen": "1.0xで聞く", "slow": "ゆっくり 0.8x", "survLock": "🔒 MalPop Proで解放", "survSavedOn": "リストに保存 ⭐", "survSavedOff": "保存を解除しました", "survMore": "もっと見る · 残り{n}", "starAria": "保存", "starAriaOn": "保存を解除", "catAllDesc": "全カテゴリーを1つのリストに — 状況で絞るか、自分の言語で検索。", "catSavedDesc": "⭐を付けた項目はこの端末に残ります(localStorage)。", "vibeTitle": "Vibeスライダー — {vb}セット", "vibeSub": "同じ場面を3つの温度で: カジュアル → 丁寧 → フォーマル。スライダーを動かして違いを聞きましょう。", "vibeSegAria": "バイブのセクション", "vibeSegSlider": "🌡️ スライダー · {vb}", "vibeSegRizz": "💘 リズ · {rz}", "rizzChip": "💘 リズ · {rz}", "vibeCount": "{n}場面", "vibeCountOne": "1場面", "vibeEmpty": "このカテゴリーにはまだ場面がありません。", "vibeLvCasual": "Lv 1 · カジュアル", "vibeLvPolite": "Lv 2 · 丁寧", "vibeLvFormal": "Lv 3 · フォーマル", "vibeLvCasualSub": "友達 · くだけた", "vibeLvPoliteSub": "丁寧 · 日常", "vibeLvFormalSub": "フォーマル · ビジネス", "vibeSliderAria": "温度: カジュアル、丁寧、フォーマル", "rizzTitle": "💘 褒め言葉＆オープナー — {rz}フレーズ", "rizzSub": "健全な褒め言葉とオープナーを3つのバイブで：キュート · スマート · 誠実。各カードに使う場面を紹介。", "rizzAll": "すべて · {n}", "rizzSaved": "⭐ 保存済み · {n}", "rizzCount": "{n}フレーズ", "rizzCountOne": "1フレーズ", "rizzTip": "使う場面", "rizzEmpty": "このバイブにはまだフレーズがありません。", "vibeLabBtn": "🌡️ Vibe Lab クイズ", "patTitle": "コアパターン — {pat}公式", "patSub": "14レベル — 入門、旅行、丁寧、お金・銀行、住まい・住宅、病院・診察、ビーチ・海辺、注文・配送、ペット、SNS、スポーツ・フィットネス、天気、勉強、書類・役所（{pat}個の公式）。空欄に単語を入れてすぐ話せます — 各パターンに実用例文が2つ付きます。", "patPillAll": "すべて · {n}", "patSearch": "パターンや例文を検索…", "patCount": "{n}パターン", "patCountOne": "1パターン", "patSlotTag": "空欄", "patNuanceTag": "ニュアンス", "patAllDesc": "3レベルを1つのリストに — レベルで絞るか、イタリア語・自分の言語で検索。", "patEmptySearch": "検索に合うパターンがありません。別の単語で試してください。", "survTitle": "旅のサバイバル — {surv}フレーズ", "survSub": "空港、入国管理、ホテル、レストラン、タクシー、カフェ、ショッピング、病院、緊急事態、交通機関、電話、銀行、観光、レンタカー、紛失・警察、長期滞在、ナイトライフ、郵便局、チケット、美容室、ジム、ビーチ、宅配便など、23 の実際の状況での {surv} フレーズ。 🔊をタップして聞く、🐢をタップするとゆっくり、⭐をタップして保存します。", "survAll": "すべて · {n}", "survSaved": "⭐ 保存済み · {n}", "survSearch": "イタリア語または自分の言語で検索…", "survClear": "検索を消す", "survCount": "{n}フレーズ", "survCountOne": "1フレーズ", "survEmptySearch": "検索に合うフレーズがありません。別の単語で試してください。", "survEmptySaved": "保存したフレーズはまだありません — フレーズの⭐を押すとここに集まります。", "survEmptyCat": "このカテゴリーにはまだフレーズがありません。", "dialTitle": "標準イタリア語 vs ローマ・ミラノ・ナポリ・シチリア — {rg} 比較", "dialSub": "標準イタリア語 vs ローマ · ミラノ · ナポリ · シチリア。同じ意味でも言葉も音も違います。", "dialAll": "すべて · {n}", "dialMeaning": "意味", "dialEmpty": "この地域にはまだ比較がありません。", "dialUs": "標準", "textbookTitle": "教科書 vs リアル・イタリア語 — {tb} 枚", "textbookSub": "教科書が教える言い方… そしてネイティブが実際に使う言い方。すべてオリジナル。", "textbookTextbook": "教科書", "textbookReal": "リアル", "quizTitle": "5段階サバイバルクイズ", "quizSub": "5レベル、各8問：単語 → カフェ・買い物 → 旅行・ホテル → 地域イタリア語 → 教科書 vs リアル。即時フィードバックと共有できる結果カード。", "quizLvBadge": "LV {n}", "quizLv1Name": "単語", "quizLv2Name": "カフェ＆買い物", "quizLv3Name": "旅行＆ホテル", "quizLv4Name": "地域イタリア語", "quizLv5Name": "教科書 vs リアル", "quizLv1Desc": "8問 · この単語の意味は？", "quizLv2Desc": "8問 · 注文・支払い・買い物", "quizLv3Desc": "8問 · 空港・ホテル・タクシー", "quizLv4Desc": "8問 · 地元の人は何と言う？", "quizLv5Desc": "8問 · ネイティブは本当に何と言う？", "quizStart": "スタート", "quizBest": "ベスト {s}/{n}", "quizNoBest": "まだ未挑戦", "quizBack": "レベルへ戻る", "quizQof": "{i} / {n}", "quizScore": "スコア {s}", "quizPromptMeaning": "どういう意味？", "quizPromptPhrase": "この場面で使うフレーズは？", "quizPromptWord": "“{m}”を表す単語は？", "quizPromptRegional": "{r}の人はこれを何と言う？", "quizPromptTextbook": "ネイティブは本当に何と言う？", "quizCorrect": "正解！🎉", "quizWrong": "おしい — 正解をハイライトしました。", "quizNext": "次へ →", "quizSeeResult": "結果を見る →", "quizResultTitle": "レベルクリア！", "quizResultScore": "{s} / {n} 正解", "quizResultPerfect": "完璧！ネイティブみたいです。", "quizResultGreat": "すごい — イタリア語が本当に身についてきています。", "quizResultGood": "よくできました — SAMPLEカードを見直してもう一度。", "quizResultTry": "いいスタート — タブを見て、もっと強くなって戻ってきましょう。", "quizShare": "結果をシェア", "quizShareCopied": "クリップボードにコピーしました！", "quizPlayAgain": "もう一度", "quizNextLevel": "次のレベル →", "quizAllLevels": "← 全レベル", "quizShareTitle": "MalPop Italian — サバイバルクイズ", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "パーフェクト", "quizRankGreat": "ほぼ完璧", "quizRankGood": "旅の準備OK", "quizRankLow": "ルーキー探検家", "proTitle": "MalPop Pro", "proSub": "すべてのPRO単語・フレーズ・パターン・地域カード・教科書vsリアルカード・バイブセット・リズフレーズを解放。", "priceMonthly": "月額", "priceMonthlySub": "いつでも解約", "priceYearly": "年額", "priceYearlySub": "リリース時7日間トライアル · 月$4.17", "saveBadge": "40% OFF", "priceLifetime": "リリース限定 生涯版", "priceLifetimeSub": "リリース価格 · ずっと使える", "perMo": "/月", "perYr": "/年", "once": "一回", "proCta": "ProはGoogle Play公開時に解放", "proFine": "このウェブプレビューは閲覧用に開放されています。アプリ公開時にGoogle Playの課金でProが解放されます。", "proNoteGeneric": "PRO項目は公開時にMalPop Proで解放されます。SAMPLE表示の項目は今すぐ見られます。", "qaUnlock": "QAプレビュー: この端末ですべて解放", "qaLock": "QAプレビュー: もう一度ロック", "proUnlockedToast": "ProプレビューON — すべてのPRO項目が解放されました。", "proLockedToast": "ProプレビューOFF — SAMPLEの制限に戻りました。", "soonToast": "Proは公開時に解放 — 今はSAMPLE項目をお楽しみください。", "close": "閉じる", "footTerms": "規約: 教育用プレビュー。SAMPLE項目は自由に閲覧でき、PRO項目はMalPop Proで解放されます。すべてのフレーズは教科書・番組・出版社の内容を写さないオリジナルです。", "footPrivacy": "プライバシーポリシー", "footContact": "お問い合わせ", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Italian v2.1", "ttsUnsupported": "このブラウザでは音声が使えません — 発音ガイドを声に出して読んでみてください。", "ttsNoVoice": "🔈 この端末にはこの言語の音声がまだありません — 既定の音声で再生します。端末の設定で音声を追加できます。", "loop3": "🔁 3回", "loop3Aria": "3回再生: 1.0x, 0.8x, 1.0x", "loopStopAria": "リピート停止", "gsearchTitle": "🔍 ぜんぶ検索", "gsearchPh": "イタリア語または自分の言語で検索…", "gsearchHint": "全タブで{n}件一致", "gsearchEmpty": "一致なし — 別の単語で試してください。", "gsearchStart": "すべてのタブですべての {all} アイテムを検索します。イタリア語またはお使いの言語で単語を入力します。", "gsearchGo": "タブを開く", "gsPron": "🔤 発音", "gsVocab": "📚 単語", "gsVibe": "🌡️ バイブ", "gsRizz": "💘 リズ", "gsPatterns": "🧩 パターン", "gsSurvival": "🧳 サバイバル", "gsRegional": "🌍 標準 vs 地域", "gsTextbook": "📚 教科書 vs リアル", "srcPron": "発音", "srcVocab": "単語", "srcSurvival": "サバイバル", "srcPatterns": "パターン", "srcVibe": "バイブ", "srcRizz": "リズ", "srcRegional": "標準 vs 地域", "srcTextbook": "教科書 vs リアル", "srcQuiz": "クイズ", "proNoteVocab": "PRO単語（{voc}語中{vocP}語）はMalPop Proで解放。SAMPLE単語{vocS}語は今すぐ見られます。", "proNoteVibe": "PROバイブセット（{vb}中{vbP}）はMalPop Proで解放。SAMPLEセット{vbS}（各カテゴリーの最初の1つ）は今すぐ見られます。", "proNoteRizz": "PROリズフレーズ（{rz}中{rzP}）はMalPop Proで解放。SAMPLEフレーズ{rzS}（各グループ2つ）は今すぐ見られます。", "proNotePatterns": "PROパターン（{pat}中{patP}）はMalPop Proで解放。SAMPLEパターン{patS}は今すぐ見られます。", "proNoteSurvival": "PROフレーズ（{surv}中{survP}）はMalPop Proで解放。SAMPLEフレーズ{survS}（各カテゴリー5〜6つ）は今すぐ見られます。", "proNoteRegional": "PRO地域カード（{rg}中{rgP}）はMalPop Proで解放。SAMPLEカード{rgS}（各地域6つ）は今すぐ見られます。", "proNoteTextbook": "PRO教科書vsリアルカード（{tb}中{tbP}）はMalPop Proで解放。SAMPLEカード{tbS}は今すぐ見られます。", "proF8t": "単語・パターン・サバイバル・地域・教科書 vs リアル — すべてのPROカード", "proF8s": "SAMPLE項目は今すぐ見られます", "emgTitle": "緊急電話番号 — タップで発信", "emg911": "米国・警察・消防・救急車", "emg999": "イギリス・緊急事態（警察・消防・救急車）", "emg112": "ヨーロッパ · 統合緊急 (112)", "emgNote": "スマホでタップするとすぐ発信できます。今まさに危険なときは、現地の緊急番号に先に電話してください。", "ewTitle": "9:16 旅行緊急壁紙", "ewSub": "ロック画面サイズ（1080×1920）に緊急番号・アレルギー・ホテル住所を入れてPNGで保存。", "ewPeanut": "ピーナッツなし", "ewPork": "豚肉なし", "ewShellfish": "甲殻類なし", "ewMild": "辛くしないで", "ewVeg": "ベジタリアン", "ewPlacePh": "ホテル・住所（任意）", "ewGen": "壁紙を作成・PNG保存", "ewPreviewAlt": "緊急壁紙のプレビュー", "ewSavedToast": "緊急壁紙のPNGを保存しました。", "ewDownload": "PNG保存", "ewShare": "シェア", "ewShareTitle": "旅行緊急壁紙をシェア", "pronCount": "{n}音", "pronCountOne": "1音", "questAria": "毎日3分コース", "questTitle": "🔥 今日の3分コース", "questProgress": "{n} / 3 完了", "questListen": "3回聞く", "questSave": "ブックマーク・復習 1回", "questQuiz": "クイズ1回", "questDoneMsg": "🎉 マルポピ：今日の3分コース完了！また明日。", "questStreak": "🔥 {n}日連続", "questStreakZero": "🔥 今日からスタート", "questFreezeTitle": "週1回の連続フリーズ — 毎週月曜に補充、1日空くと自動で使われます", "questWeekAria": "今週のフレームカレンダー", "questDays": "月,火,水,木,金,土,日", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 復習", "questSrsDue": "今日の復習：{n}枚", "questNoDue": "今日の復習なし", "srsKicker": "🔁 復習ノート · 1 · 3 · 7 · 14日", "srsTitle": "また会いましょう", "srsSub": "間違えたカードや保存したカードが、1・3・7・14日後のベストな日に戻ってきます。", "srsEmptyTitle": "復習するカードはまだありません", "srsEmptyBody": "カードの「＋復習」を押すか、クイズで間違えると、ここに自動でたまります。", "srsDue": "今日の復習：{n}枚", "srsTotal": "ノートに{n}枚", "srsProgress": "{i} / {n}", "srsShow": "意味を見る", "srsGood": "覚えてた ✓", "srsForgot": "あいまい ✗", "srsNext": "次の復習：{n}日後", "srsWrongNote": "大丈夫 — 明日また会いましょう。", "srsDoneTitle": "復習完了！", "srsDoneBody": "今日は{n}枚復習しました。", "srsClose": "完了", "srsMore": "もっと復習する", "srsLimit": "今日の復習は{n}枚完了 — Proなら無制限です。", "srsAdd": "＋復習", "srsAdded": "✓復習", "srsAddAria": "復習ノートに追加", "srsToast": "復習ノートに追加 — 初回の復習は1日後です。", "srsAlready": "すでに復習ノートに入っています。", "srsStep": "ステップ {b}/4 · 次は{d}日後", "srsFront": "意味を思い出してみましょう", "proNoteSrs": "復習ノート：1日10枚まで復習できます — Proは無制限。", "proF9t": "復習ノート（1・3・7・14日）— 無制限", "proF9s": "1日10枚の復習がお試し · Proで無制限", "tqLaunch": "🌡️ Vibe Lab クイズ", "tqKicker": "🌡️ Vibe Lab · 温度クイズ", "tqTitle": "この温度、どれ？", "tqSub": "場面を読んで正しいイタリア語を選びましょう — 間違えた文は復習ノートに自動登録。", "tqQTemp": "この文はどの温度？", "tqQPick": "この温度に合うイタリア語を選ぼう", "tqSituation": "場面", "tqCorrect": "正解！", "tqWrong": "おしい — 正解をハイライトしました。", "tqWhy": "👃 バイブのポイント", "tqCompare": "3つの温度をくらべる", "tqSaveSet": "⭐ このセットを保存", "tqSavedSet": "✓ 復習に保存済み", "tqNext": "次へ →", "tqSeeResult": "結果を見る", "tqDoneTitle": "Vibe Lab完了！", "tqDoneScore": "{n}問中 {s}問正解", "tqDoneBest": "今日のベスト：{n} / 5", "tqPractice": "もう5問（Pro）", "tqClose": "完了", "tqDaily": "今日：{n} / 5 回答済み · Proは無制限", "tqLimitTitle": "今日の5問が終わりました", "tqLimitBody": "Proなら{vb}すべての場面で無制限に練習できます。", "tqWrongAdded": "復習ノートに追加しました。", "tqSayIn": "{level}で言うと？", "tqProgress": "{i} / {n}", "tqSaveToast": "復習ノートに保存しました。", "proNoteToneQuiz": "Vibe Lab：1日5問お試し — Proは{vb}セットすべてで無制限。", "proF10t": "Vibe Lab クイズ — 無制限", "proF10s": "1日5問・{vb}場面 · Proで無制限", "micAria": "マイクで検索", "micStopAria": "マイクを止める", "micHint": "🎙️ マイクに向かって話してね", "micListening": "聞いています…話してください", "micUnsupported": "このブラウザは音声検索に対応していません。", "micDenied": "マイクの許可が拒否されました。", "micError": "マイクのエラー — もう一度お試しください。", "micNoSpeech": "聞き取れませんでした — もう一度話してください。", "micResultToast": "音声検索: “{q}”", "handsfreeBtn": "🎧 ハンズフリー連続再生", "handsfreeStop": "ハンズフリー停止", "handsfreeNow": "再生中 · {i}/{n}", "handsfreeNextAria": "次のフレーズ", "handsfreeCloseAria": "プレーヤーを閉じる", "handsfreeDone": "連続再生おわり！お疲れさま。", "handsfreeEmpty": "このリストに再生できるフレーズがありません。", "handsfreeTrialToast": "ハンズフリーお試し3フレーズが終わりました — Proは無制限です。", "proNoteMic": "🎙️ マイク音声検索はMalPop Pro専用 — 話した単語を10言語の音声認識で検索欄にすぐ入れます。", "proNoteHandsfree": "🎧 ハンズフリー連続再生はProで無制限 — 非Proは3フレーズのお試し後にProのご案内が開きます。", "klookTitle": "🎟️ 旅行チケット＆ツアー · Klook", "klookSub": "トレニタリア・空港列車、観光スポットのチケット、日帰りツアー、eSIM — Klookで事前予約。", "klookBtn": "🎟️ Klookで予約 ↗", "klookNote": "アフィリエイトリンク：追加費用なしで少額の手数料を受け取る場合があります。", "vocLoading": "単語を読み込み中…", "tabBusiness": "💼 ビジネス ({bz})", "tabHumor": "😂 ユーモア・本音 ({hm})", "tabLiteral": "🔄 直訳→自然 ({lt})", "tabConnectors": "🔗 つなぎ言葉 ({gw})", "bizTitle": "ビジネスイタリア語 — {bz} 行", "bizSub": "メールとメッセージ、会議とプレゼンテーション、スケジュールとリクエスト、交渉とタイトル — 5 カテゴリ × 28。聞いて、保存して、確認します。", "bizTipTag": "使い方", "proNoteBusiness": "PROビジネスフレーズ（{bz}中{bzP}）はMalPop Proで解放。SAMPLE {bzS}つ（各カテゴリー4つ）は今すぐ見られます。", "humTitle": "ユーモア＆本音 — {hm}本", "humSub": "彼らの言うことと彼らの本当の意味 - ソフトなノー、控えめな表現、皮肉、冗談、慣用句をヌンチのヒントとともに。", "humSaid": "こう言う", "humLiteral": "建前・表面の意味", "humReal": "本音・本当の意味", "humNunchi": "空気を読むヒント", "proNoteHumor": "PROユーモア・本音（{hm}中{hmP}）はMalPop Proで解放。SAMPLE {hmS}つ（各カテゴリー5つ）は今すぐ見られます。", "litTitle": "直訳→自然なイタリア語 — {lt}組", "litSub": "❌ 文字通りまたは教科書的なイタリア語 → ✅ イタリア語ネイティブが実際に使用する、たった 1 行の理由付きの自然なイタリア語。", "litWrong": "直訳（不自然）", "litRight": "自然なイタリア語", "litWhy": "理由", "litCount": "{n}組", "litCountOne": "1組", "proNoteLiteral": "PRO自然英語（{lt}組中{ltP}組）はMalPop Proで解放。SAMPLE {ltS}組（各カテゴリー4組）は今すぐ見られます。", "connTitle": "つなぎ言葉・口癖 — {gw}パック", "connSub": "allora · quindi · boh · dai · comunque · figurati · tu vuoi / Lei vuole… {gw} 文の接着剤の単語を初心者向けの 1 行の意味と 1 つの例で説明します。", "connGuideTitle": "🔗 つなぎ言葉って？", "connGuideBody": "文と文をくっつける「のり」のような言葉。ひとつ覚えるだけでぐっと自然になります。", "connEasy": "やさしい意味", "connExample": "例文", "gwCount": "{n}個", "gwCountOne": "1個", "proNoteConnectors": "PROつなぎ言葉（{gw}中{gwP}）はMalPop Proで解放。SAMPLE {gwS}個（各カテゴリー3個）は今すぐ見られます。", "gsBusiness": "💼 ビジネス", "gsHumor": "😂 ユーモア・本音", "gsLiteral": "🔄 自然なイタリア語", "gsConnectors": "🔗 つなぎ言葉", "srcBusiness": "ビジネス", "srcHumor": "ユーモア・本音", "srcLiteral": "自然なイタリア語", "srcConnectors": "つなぎ言葉", "emg113": "警察 (113)", "emg118": "救急 · 医療緊急 (118)"},
    "zh": {"wpText": "it.malpop.com · v2.1", "langAria": "学习者语言", "searchBtn": "搜索", "searchAria": "搜索所有标签页", "streakOne": "🔥 连续 1 天", "streakMany": "🔥 连续 {n} 天", "heroTitle": "说真正的意大利语，<br>像汽水一样一口一个。", "heroSub": "{pron} 声音 · {voc} 词汇 · {vb} 氛围 · {rz} rizz · {pat} 模式 · {surv} 生存 · {rg} 地区性 · {tb} 教科书与真实 · {bz} 商业 · {hm} 幽默 · {lt} 自然 · {gw} 胶水词", "phonTitle": "简易音标", "phonSample": "« bwon-JOR-no » 风格", "phonAria": "简易音标", "tabPron": "🔤 发音 ({pron})", "tabVocab": "📚 单词 ({voc})", "tabVibe": "🌡️ 语气 ({vb})", "tabPatterns": "🧩 句型 ({pat})", "tabSurvival": "🧳 生存 ({surv})", "tabRegional": "🌍 标准 vs 地区 ({rg})", "tabTextbook": "📚 课本 vs 现实 ({tb})", "tabQuiz": "🎮 测验 · 5 级", "tabAria": "模式", "pronTitle": "发音、重音与双辅音小抄 — {pron} 个音", "pronSub": "C/G · GN · GLI · SC · 双辅音 · 重音与重音符号 — 支持 1.0x / 0.8x / 🔁 3x TTS。", "pronAll": "全部 · {n}", "pronIpa": "IPA", "pronSay": "这样读", "pronTip": "怎么发音", "pronEx": "例句", "pronPick": "点一下音块就能听。", "pronFoot": "提示：不要每个词都追求完美，像母语者一样把词连起来说。点任意音块可以用 1.0x / 0.8x 听，也可以循环 3 次。", "pronG": "发音组", "vocTitle": "词汇 — 必学 {voc} 词", "vocSub": "{voc} 36类高频词。点按 🔊 收听单词，然后点按 1.0x 或 0.8x 的示例。 ⭐ 保存以供日后使用。", "vocSearch": "搜意大利语或你的语言…", "vocAll": "全部 · {n}", "vocSaved": "⭐ 已收藏 · {n}", "vocCount": "{n} 个词", "vocCountOne": "1 个词", "vocExLabel": "例句", "vocEmptySearch": "没有匹配的单词，换一个词试试。", "vocEmptySaved": "还没有收藏的单词 — 点任意单词的 ⭐ 就会留在这里。", "vocEmptyCat": "这个类别还没有单词。", "metaHint": "{s} SAMPLE · {p} PRO · 点 🔊 听", "sample": "SAMPLE", "pro": "PRO", "tipTag": "提示", "noteTag": "注释", "vibeTag": "语气", "listen": "听 1.0x", "slow": "慢速 0.8x", "survLock": "🔒 用 MalPop Pro 解锁", "survSavedOn": "已加入收藏 ⭐", "survSavedOff": "已取消收藏", "survMore": "再看 · 还剩 {n} 个", "starAria": "收藏", "starAriaOn": "取消收藏", "catAllDesc": "所有类别在一个列表里 — 按情境筛选，或用你的语言搜索。", "catSavedDesc": "⭐ 收藏的项目保存在这台设备上(localStorage)。", "vibeTitle": "Vibe 滑杆 — {vb} 组温度", "vibeSub": "同一个情境，三种温度：随意 → 礼貌 → 正式。拖动滑杆听听区别。", "vibeSegAria": "语气分区", "vibeSegSlider": "🌡️ 滑杆 · {vb}", "vibeSegRizz": "💘 撩人句 · {rz}", "rizzChip": "💘 撩人句 · {rz}", "vibeCount": "{n} 个情境", "vibeCountOne": "1 个情境", "vibeEmpty": "这个类别还没有情境。", "vibeLvCasual": "Lv 1 · 随意", "vibeLvPolite": "Lv 2 · 礼貌", "vibeLvFormal": "Lv 3 · 正式", "vibeLvCasualSub": "朋友 · 放松", "vibeLvPoliteSub": "礼貌 · 日常", "vibeLvFormalSub": "正式 · 商务", "vibeSliderAria": "温度：随意、礼貌或正式", "rizzTitle": "💘 夸人与开场 — {rz} 句", "rizzSub": "健康得体的夸奖和开场，三种气质：可爱 · 自信 · 真诚。每张卡都告诉你什么时候用。", "rizzAll": "全部 · {n}", "rizzSaved": "⭐ 已收藏 · {n}", "rizzCount": "{n} 句", "rizzCountOne": "1 句", "rizzTip": "什么时候用", "rizzEmpty": "这种气质还没有句子。", "vibeLabBtn": "🌡️ Vibe Lab 测验", "patTitle": "核心句型 — {pat} 个公式", "patSub": "14个级别 — 入门、旅行、礼貌、金钱与银行、住房与居家、医院与就诊、海滩与海边、订单与配送、宠物、社交媒体、运动与健身、天气、学习、证件与办事（{pat} 个公式）。换掉空格里的词就能开口说 — 每个句型都配两个即用例句。", "patPillAll": "全部 · {n}", "patSearch": "搜句型或例句…", "patCount": "{n} 个句型", "patCountOne": "1 个句型", "patSlotTag": "空格", "patNuanceTag": "语气", "patAllDesc": "三个级别在一个列表里 — 按级别筛选，或搜意大利语或你的语言。", "patEmptySearch": "没有匹配的句型，换一个词试试。", "survTitle": "旅行生存 — {surv} 句", "survSub": "23 种现实生活中的 {surv} 短语 - 机场、移民、酒店、餐厅、出租车、咖啡馆、购物、医院、紧急情况、交通、电话、银行、观光、租车、失物招领、长租公寓、夜生活、邮局、门票、美发、健身房、海滩、外卖。点击 🔊 收听，🐢 慢速播放，⭐ 保存。", "survAll": "全部 · {n}", "survSaved": "⭐ 已收藏 · {n}", "survSearch": "搜意大利语或你的语言…", "survClear": "清除搜索", "survCount": "{n} 句", "survCountOne": "1 句", "survEmptySearch": "没有匹配的句子，换一个词试试。", "survEmptySaved": "还没有收藏的句子 — 点任意句子的 ⭐ 就会留在这里。", "survEmptyCat": "这个类别还没有句子。", "dialTitle": "标准意大利语 vs 罗马 · 米兰 · 那不勒斯 · 西西里 — {rg} 个比较", "dialSub": "标准意大利语 vs 罗马 · 米兰 · 那不勒斯 · 西西里。意思一样，词和发音都不同。", "dialAll": "全部 · {n}", "dialMeaning": "意思", "dialEmpty": "这个地区还没有对比。", "dialUs": "标准", "textbookTitle": "课本 vs 现实意大利语 — {tb} 张", "textbookSub": "课本教你怎么说… 母语者实际上怎么说。全部原创句子。", "textbookTextbook": "课本", "textbookReal": "现实", "quizTitle": "5 级生存测验", "quizSub": "五个级别，各 8 题：单词 → 咖啡与购物 → 旅行与酒店 → 地区意大利语 → 课本 vs 现实。即时反馈和可分享的成绩卡。", "quizLvBadge": "LV {n}", "quizLv1Name": "单词", "quizLv2Name": "咖啡与购物", "quizLv3Name": "旅行与酒店", "quizLv4Name": "地区意大利语", "quizLv5Name": "课本 vs 现实", "quizLv1Desc": "8 题 · 这个词什么意思？", "quizLv2Desc": "8 题 · 点单、付款、购物", "quizLv3Desc": "8 题 · 机场、酒店、出租车", "quizLv4Desc": "8 题 · 当地人怎么说？", "quizLv5Desc": "8 题 · 母语者真的怎么说？", "quizStart": "开始", "quizBest": "最好 {s}/{n}", "quizNoBest": "还没玩过", "quizBack": "回到级别", "quizQof": "{i} / {n}", "quizScore": "得分 {s}", "quizPromptMeaning": "这是什么意思？", "quizPromptPhrase": "这个情境用哪一句？", "quizPromptWord": "“{m}”对应哪个单词？", "quizPromptRegional": "{r} 人这句话怎么说？", "quizPromptTextbook": "母语者真的会怎么说？", "quizCorrect": "答对了！🎉", "quizWrong": "差一点 — 已高亮正确答案。", "quizNext": "下一题 →", "quizSeeResult": "看结果 →", "quizResultTitle": "过关！", "quizResultScore": "{s} / {n} 正确", "quizResultPerfect": "完美！你说得像本地人。", "quizResultGreat": "很棒 — 你的意大利语真的在进步。", "quizResultGood": "做得不错 — 复习一下 SAMPLE 卡片再来一次。", "quizResultTry": "好的开始 — 逛逛标签页，变强了再回来。", "quizShare": "分享结果", "quizShareCopied": "已复制到剪贴板！", "quizPlayAgain": "再玩一次", "quizNextLevel": "下一级 →", "quizAllLevels": "← 全部级别", "quizShareTitle": "MalPop Italian — 生存测验", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "满分", "quizRankGreat": "近乎完美", "quizRankGood": "旅行就绪", "quizRankLow": "新手探险家", "proTitle": "MalPop Pro", "proSub": "解锁所有 PRO 单词、句子、句型、地区卡、课本vs现实卡、语气组和撩人句。", "priceMonthly": "月付", "priceMonthlySub": "随时取消", "priceYearly": "年付", "priceYearlySub": "发布时 7 天试用 · 每月 $4.17", "saveBadge": "省 40%", "priceLifetime": "发布期终身版", "priceLifetimeSub": "发布价 · 永久使用", "perMo": "/月", "perYr": "/年", "once": "一次", "proCta": "Pro 将在 Google Play 发布时开放", "proFine": "这个网页预览开放浏览。应用发布时通过 Google Play 付费解锁 Pro。", "proNoteGeneric": "PRO 项目将在发布时用 MalPop Pro 解锁。标有 SAMPLE 的内容现在就能看。", "qaUnlock": "QA 预览：在这台设备上全部解锁", "qaLock": "QA 预览：重新锁定", "proUnlockedToast": "Pro 预览已开启 — 所有 PRO 项目已解锁。", "proLockedToast": "Pro 预览已关闭 — SAMPLE 限制恢复。", "soonToast": "Pro 发布时开放 — 先享受 SAMPLE 内容吧。", "close": "关闭", "footTerms": "条款：教育预览。SAMPLE 内容可自由浏览，PRO 内容用 MalPop Pro 解锁。所有句子均为原创，不摘自任何课本、节目或出版社。", "footPrivacy": "隐私政策", "footContact": "联系", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Italian v2.1", "ttsUnsupported": "这个浏览器不支持语音 — 请把发音指南大声读出来。", "ttsNoVoice": "🔈 此设备还没有该语言的语音 — 使用默认语音播放。可在系统设置中添加语音。", "loop3": "🔁 3 次", "loop3Aria": "播放 3 次：1.0x、0.8x、1.0x", "loopStopAria": "停止重复", "gsearchTitle": "🔍 搜索全部", "gsearchPh": "搜意大利语或你的语言…", "gsearchHint": "所有标签页共 {n} 个匹配", "gsearchEmpty": "没有匹配 — 换一个词试试。", "gsearchStart": "搜索每个选项卡中的所有 {all} 项目 - 用意大利语或您的语言输入单词。", "gsearchGo": "打开标签页", "gsPron": "🔤 发音", "gsVocab": "📚 单词", "gsVibe": "🌡️ 语气", "gsRizz": "💘 撩人句", "gsPatterns": "🧩 句型", "gsSurvival": "🧳 生存", "gsRegional": "🌍 标准 vs 地区", "gsTextbook": "📚 课本 vs 现实", "srcPron": "发音", "srcVocab": "单词", "srcSurvival": "生存", "srcPatterns": "句型", "srcVibe": "语气", "srcRizz": "撩人句", "srcRegional": "标准 vs 地区", "srcTextbook": "课本 vs 现实", "srcQuiz": "测验", "proNoteVocab": "PRO 单词（{voc} 个中的 {vocP} 个）用 MalPop Pro 解锁。SAMPLE 单词 {vocS} 个现在可看。", "proNoteVibe": "PRO 语气组（{vb} 组中的 {vbP} 组）用 MalPop Pro 解锁。SAMPLE 组 {vbS}（每类第一组）现在可看。", "proNoteRizz": "PRO 情话（{rz} 句中 {rzP} 句）用 MalPop Pro 解锁。{rzS} 句 SAMPLE（每组 2 句）现在就能看。", "proNotePatterns": "PRO 句型（{pat} 个中的 {patP} 个）用 MalPop Pro 解锁。SAMPLE 句型 {patS} 个现在可看。", "proNoteSurvival": "PRO 句子（{surv} 句中的 {survP} 句）用 MalPop Pro 解锁。SAMPLE 句 {survS}（每类 5–6 句）现在可看。", "proNoteRegional": "PRO 地区卡（{rg} 张中的 {rgP} 张）用 MalPop Pro 解锁。SAMPLE 卡 {rgS}（每区 6 张）现在可看。", "proNoteTextbook": "PRO 课本vs现实卡（{tb} 张中的 {tbP} 张）用 MalPop Pro 解锁。SAMPLE 卡 {tbS} 张现在可看。", "proF8t": "单词 · 句型 · 生存 · 地区 · 课本 vs 现实 — 所有 PRO 卡", "proF8s": "SAMPLE 内容现在可看", "emgTitle": "紧急电话 — 点击直接拨打", "emg911": "美国·警察·消防·救护车", "emg999": "英国·紧急情况（警察·消防·救护车）", "emg112": "欧洲 · 综合紧急 (112)", "emgNote": "在手机上点击即可直接拨打。如果你现在正处于危险中，请先拨打当地紧急号码。", "ewTitle": "9:16 旅行紧急壁纸", "ewSub": "锁屏尺寸（1080×1920），包含紧急号码、过敏信息和酒店地址，保存为 PNG。", "ewPeanut": "不要花生", "ewPork": "不要猪肉", "ewShellfish": "不要贝类", "ewMild": "不辣", "ewVeg": "素食", "ewPlacePh": "酒店或地址（选填）", "ewGen": "生成壁纸 · 保存 PNG", "ewPreviewAlt": "紧急壁纸预览", "ewSavedToast": "已保存紧急壁纸 PNG。", "ewDownload": "保存 PNG", "ewShare": "分享", "ewShareTitle": "分享旅行紧急壁纸", "pronCount": "{n} 个音", "pronCountOne": "1 个音", "questAria": "每日3分钟课程", "questTitle": "🔥 今日3分钟课程", "questProgress": "{n} / 3 完成", "questListen": "听3次", "questSave": "收藏或复习 1次", "questQuiz": "完成1次测验", "questDoneMsg": "🎉 马尔波比：今天的3分钟课程完成！明天见。", "questStreak": "🔥 连续 {n} 天", "questStreakZero": "🔥 今天开始", "questFreezeTitle": "每周1次连续冻结 — 每周一自动补充，漏掉一天时自动使用", "questWeekAria": "本周火焰日历", "questDays": "一,二,三,四,五,六,日", "questToneBtn": "🌡️ 语气实验室", "questSrsBtn": "🔁 复习", "questSrsDue": "今日复习：{n} 张", "questNoDue": "今日无需复习", "srsKicker": "🔁 复习笔记本 · 1 · 3 · 7 · 14 天", "srsTitle": "再次相见", "srsSub": "答错或收藏的卡片会在 1、3、7、14 天后准时回来。", "srsEmptyTitle": "还没有要复习的卡片", "srsEmptyBody": "点击卡片上的「＋复习」，或者测验答错，就会自动收录在这里。", "srsDue": "今日复习：{n} 张", "srsTotal": "笔记本共 {n} 张", "srsProgress": "{i} / {n}", "srsShow": "显示意思", "srsGood": "记住了 ✓", "srsForgot": "有点模糊 ✗", "srsNext": "下次复习：{n} 天后", "srsWrongNote": "没关系 — 明天再见一次。", "srsDoneTitle": "复习完成！", "srsDoneBody": "今天复习了 {n} 张卡片。", "srsClose": "完成", "srsMore": "继续复习", "srsLimit": "今天已复习 {n} 张 — Pro 可无限复习。", "srsAdd": "＋复习", "srsAdded": "✓复习", "srsAddAria": "加入复习笔记本", "srsToast": "已加入复习笔记本 — 1 天后第一次复习。", "srsAlready": "已经在复习笔记本里了。", "srsStep": "阶段 {b}/4 · 下次 {d} 天后", "srsFront": "回想一下意思", "proNoteSrs": "复习笔记本：每天可复习 10 张 — Pro 无限。", "proF9t": "复习笔记本（1 · 3 · 7 · 14 天）— 无限", "proF9s": "每天可试 10 张 · Pro 无限", "tqLaunch": "🌡️ 语气实验室测验", "tqKicker": "🌡️ 语气实验室 · 温度测验", "tqTitle": "这句话是几度？", "tqSub": "读懂情境，选出正确的意大利语 — 答错的句子会自动存入复习笔记。", "tqQTemp": "这句话是什么温度？", "tqQPick": "选出适合这个温度的意大利语句子", "tqSituation": "情境", "tqCorrect": "答对了！", "tqWrong": "差一点 — 已高亮正确答案。", "tqWhy": "👃 语感要点", "tqCompare": "三种温度对比", "tqSaveSet": "⭐ 收藏这一组", "tqSavedSet": "✓ 已存到复习", "tqNext": "下一题 →", "tqSeeResult": "查看结果", "tqDoneTitle": "语气实验室完成！", "tqDoneScore": "{n} 题答对 {s} 题", "tqDoneBest": "今日最佳：{n} / 5", "tqPractice": "再练 5 题（Pro）", "tqClose": "完成", "tqDaily": "今天：{n} / 5 已答 · Pro 无限", "tqLimitTitle": "今天的 5 题已完成", "tqLimitBody": "Pro 可在全部 {vb} 个情境中无限练习。", "tqWrongAdded": "已加入复习笔记本。", "tqSayIn": "用「{level}」怎么说？", "tqProgress": "{i} / {n}", "tqSaveToast": "已保存到复习笔记本。", "proNoteToneQuiz": "语气实验室：每天 5 题 — Pro 可在 {vb} 组全部无限练习。", "proF10t": "语气实验室测验 — 无限", "proF10s": "每天 5 题 · {vb} 个情境 · Pro 无限", "micAria": "语音搜索", "micStopAria": "停止语音", "micHint": "🎙️ 对着麦克风说", "micListening": "正在听…请说", "micUnsupported": "此浏览器不支持语音搜索。", "micDenied": "麦克风权限被拒绝。", "micError": "麦克风出错 — 请重试。", "micNoSpeech": "没听清 — 请再说一次。", "micResultToast": "语音搜索：“{q}”", "handsfreeBtn": "🎧 免提连续听", "handsfreeStop": "停止免提播放", "handsfreeNow": "正在播放 · {i}/{n}", "handsfreeNextAria": "下一句", "handsfreeCloseAria": "关闭播放器", "handsfreeDone": "连续听结束！辛苦了。", "handsfreeEmpty": "这个列表里没有可播放的句子。", "handsfreeTrialToast": "免提试用 3 句已听完 — Pro 可无限畅听。", "proNoteMic": "🎙️ 麦克风语音搜索是 MalPop Pro 专属 — 用 10 种语言的语音识别把你说的话填进搜索框。", "proNoteHandsfree": "🎧 免提连续听在 Pro 中无限畅听 — 非 Pro 用户试听 3 句后会弹出 Pro 提示。", "klookTitle": "🎟️ 旅行门票与一日游 · Klook", "klookSub": "Trenitalia 与机场列车、景点门票、一日游、eSIM — 在 Klook 提前预订。", "klookBtn": "🎟️ 在 Klook 预订 ↗", "klookNote": "联盟推广链接：我们可能获得少量佣金，您无需额外付费。", "vocLoading": "正在加载单词…", "tabBusiness": "💼 商务 ({bz})", "tabHumor": "😂 幽默·潜台词 ({hm})", "tabLiteral": "🔄 直译→自然 ({lt})", "tabConnectors": "🔗 粘合词 ({gw})", "bizTitle": "商务意大利语 — {bz} 行", "bizSub": "电子邮件和消息、会议和演示、日程安排和请求、谈判和标题 — 5 个类别 × 28。聆听、保存和查看。", "bizTipTag": "用法", "proNoteBusiness": "PRO 商务句子（{bz} 句中 {bzP} 句）用 MalPop Pro 解锁。SAMPLE {bzS} 句（每类 4 句）现在就能看。", "humTitle": "幽默与潜台词 — {hm} 条", "humSub": "他们所说的与他们真正的意思——软弱的不、轻描淡写、讽刺、戏谑和习语，还有一个小技巧。", "humSaid": "他们会说", "humLiteral": "字面意思", "humReal": "真实含义", "humNunchi": "察言观色小贴士", "proNoteHumor": "PRO 幽默与潜台词（{hm} 条中 {hmP} 条）用 MalPop Pro 解锁。SAMPLE {hmS} 条（每类 5 条）现在就能看。", "litTitle": "直译→自然意大利语 — {lt} 对", "litSub": "❌ 字面意思或教科书意大利语→ ✅ 自然的意大利人实际使用的，有一行理由。", "litWrong": "直译（别扭）", "litRight": "自然意大利语", "litWhy": "原因", "litCount": "{n} 对", "litCountOne": "1 对", "proNoteLiteral": "PRO 自然意大利语（{lt} 对中 {ltP} 对）用 MalPop Pro 解锁。SAMPLE {ltS} 对（每类 4 对）现在就能看。", "connTitle": "粘合词 — {gw} 包", "connSub": "allora · quindi · boh · dai · comunque · Figurati · tu vuoi / Lei vuole… {gw} 句子粘合单词，具有初学者的单行含义和一个示例。", "connGuideTitle": "🔗 什么是粘合词？", "connGuideBody": "它们是把句子连在一起的「胶水」词。只要学会一个，说话就会自然得多。", "connEasy": "简单解释", "connExample": "例句", "gwCount": "{n} 个", "gwCountOne": "1 个", "proNoteConnectors": "PRO 粘合词（{gw} 个中 {gwP} 个）用 MalPop Pro 解锁。{gwS} 个 SAMPLE（每类 3 个）现在就能看。", "gsBusiness": "💼 商务", "gsHumor": "😂 幽默·潜台词", "gsLiteral": "🔄 自然意大利语", "gsConnectors": "🔗 粘合词", "srcBusiness": "商务", "srcHumor": "幽默·潜台词", "srcLiteral": "自然意大利语", "srcConnectors": "粘合词", "emg113": "警察 (113)", "emg118": "急救 · 医疗紧急 (118)"},
    "es": {"wpText": "it.malpop.com · v2.1", "langAria": "Idioma del aprendiz", "searchBtn": "Buscar", "searchAria": "Buscar en todas las pestañas", "streakOne": "🔥 Racha de 1 día", "streakMany": "🔥 Racha de {n} días", "heroTitle": "Habla italiano de verdad,<br>un pop a la vez.", "heroSub": "{pron} sonidos · {voc} vocabulario · {vb} vibra · {rz} rizz · {pat} patrones · {surv} supervivencia · {rg} regional · {tb} libro de texto vs real · {bz} negocios · {hm} humor · {lt} natural · {gw} palabras adhesivas", "phonTitle": "Fonética fácil", "phonSample": "Estilo «bwon-JOR-no»", "phonAria": "Fonética fácil", "tabPron": "🔤 Sonidos ({pron})", "tabVocab": "📚 Vocab ({voc})", "tabVibe": "🌡️ Vibe ({vb})", "tabPatterns": "🧩 Patrones ({pat})", "tabSurvival": "🧳 Supervivencia ({surv})", "tabRegional": "🌍 Estándar vs regional ({rg})", "tabTextbook": "📚 Libro vs Real ({tb})", "tabQuiz": "🎮 Quiz · 5 NV", "tabAria": "Modos", "pronTitle": "Pronunciación, acento y consonantes dobles: {pron} sonidos", "pronSub": "C/G · GN · GLI · SC · consonantes dobles · acento — con 1.0x / 0.8x / 🔁 3x TTS.", "pronAll": "Todos · {n}", "pronIpa": "IPA", "pronSay": "Dilo así", "pronTip": "Cómo hacer el sonido", "pronEx": "Frases de ejemplo", "pronPick": "Toca un azulejo de sonido para oírlo.", "pronFoot": "Consejo: no intentes decir cada palabra perfecta — une las palabras como un nativo. Toca cualquier azulejo para oírlo a 1.0x u 0.8x, o repítelo 3 veces.", "pronG": "Grupo de sonidos", "vocTitle": "Vocab — {voc} palabras esenciales", "vocSub": "{voc} palabras de alta frecuencia en 36 categorías. Toca 🔊 para escuchar la palabra y luego el ejemplo en 1,0x o 0,8x. ⭐ guarda para más tarde.", "vocSearch": "Busca italiano o tu idioma…", "vocAll": "Todas · {n}", "vocSaved": "⭐ Guardadas · {n}", "vocCount": "{n} palabras", "vocCountOne": "1 palabra", "vocExLabel": "EJEMPLO", "vocEmptySearch": "Ninguna palabra coincide. Prueba otra.", "vocEmptySaved": "Aún no hay palabras guardadas — toca ⭐ en cualquier palabra.", "vocEmptyCat": "Aún no hay palabras en esta categoría.", "metaHint": "{s} SAMPLE · {p} PRO · toca 🔊 para oírlo", "sample": "SAMPLE", "pro": "PRO", "tipTag": "TIP", "noteTag": "NOTA", "vibeTag": "VIBE", "listen": "Escuchar 1.0x", "slow": "Lento 0.8x", "survLock": "🔒 Desbloquea con MalPop Pro", "survSavedOn": "Guardado en tu lista ⭐", "survSavedOff": "Quitado de guardados", "survMore": "Ver más · quedan {n}", "starAria": "Guardar", "starAriaOn": "Quitar de guardados", "catAllDesc": "Todas las categorías en una lista — filtra por situación o busca en tu idioma.", "catSavedDesc": "Tus elementos con ⭐ se quedan en este dispositivo (localStorage).", "vibeTitle": "Vibe Slider — {vb} tríos de temperatura", "vibeSub": "Una situación en tres temperaturas: casual → educado → formal. Mueve el deslizador y oye la diferencia.", "vibeSegAria": "Sección Vibe", "vibeSegSlider": "🌡️ Deslizador · {vb}", "vibeSegRizz": "💘 Rizz · {rz}", "rizzChip": "💘 Rizz · {rz}", "vibeCount": "{n} situaciones", "vibeCountOne": "1 situación", "vibeEmpty": "Aún no hay situaciones en esta categoría.", "vibeLvCasual": "Nv 1 · Casual", "vibeLvPolite": "Nv 2 · Educado", "vibeLvFormal": "Nv 3 · Formal", "vibeLvCasualSub": "amigos · relajado", "vibeLvPoliteSub": "educado · diario", "vibeLvFormalSub": "formal · negocios", "vibeSliderAria": "Temperatura: casual, educado o formal", "rizzTitle": "💘 Halagos y aperturas — {rz} frases", "rizzSub": "Elogios y abridores saludables en 3 vibraciones: lindo · suave · elegante. Cada tarjeta te indica cuándo usarla.", "rizzAll": "Todas · {n}", "rizzSaved": "⭐ Guardadas · {n}", "rizzCount": "{n} frases", "rizzCountOne": "1 frase", "rizzTip": "CUÁNDO USARLO", "rizzEmpty": "Aún no hay frases en este vibe.", "vibeLabBtn": "🌡️ Quiz de Vibe Lab", "patTitle": "Patrones clave — {pat} fórmulas", "patSub": "14 niveles — principiante, viajes, cortesía, dinero y banca, hogar y vivienda, clínica y visitas, playa y mar, pedidos y entrega, mascotas, redes sociales, deporte y fitness, clima, estudio, trámites y papeles ({pat} fórmulas). Cambia las palabras de los huecos y habla — cada patrón trae dos ejemplos listos para usar.", "patPillAll": "Todos · {n}", "patSearch": "Busca patrones o ejemplos…", "patCount": "{n} patrones", "patCountOne": "1 patrón", "patSlotTag": "HUECO", "patNuanceTag": "MATIZ", "patAllDesc": "Los tres niveles en una lista: filtre por nivel o busque en italiano o en su idioma.", "patEmptySearch": "Ningún patrón coincide. Prueba otra palabra.", "survTitle": "Supervivencia viajera — {surv} frases", "survSub": "Frases {surv} en 23 situaciones de la vida real: aeropuerto, inmigración, hotel, restaurante, taxi, cafetería, compras, hospital, emergencia, transporte, teléfono, banco, turismo, coche, objetos perdidos, piso, vida nocturna, correos, entradas, peluquería, gimnasio, playa, reparto. Toca 🔊 para escuchar, 🐢 para lento, ⭐ para guardar.", "survAll": "Todas · {n}", "survSaved": "⭐ Guardadas · {n}", "survSearch": "Busca italiano o tu idioma…", "survClear": "Borrar búsqueda", "survCount": "{n} frases", "survCountOne": "1 frase", "survEmptySearch": "Ninguna frase coincide. Prueba otra palabra.", "survEmptySaved": "Aún no hay frases guardadas — toca ⭐ en cualquier frase.", "survEmptyCat": "Aún no hay frases en esta categoría.", "dialTitle": "Italiano estándar vs Roma · Milán · Nápoles · Sicilia — {rg} comparaciones", "dialSub": "Italiano estándar vs Roma · Milán · Nápoles · Sicilia. Mismo significado, diferentes palabras y sonidos.", "dialAll": "Todas · {n}", "dialMeaning": "Qué significa", "dialEmpty": "Aún no hay comparaciones en esta región.", "dialUs": "Estándar", "textbookTitle": "Libro vs italiano real — {tb} tarjetas", "textbookSub": "Lo que enseña el libro… y lo que dicen de verdad los nativos. Solo frases originales.", "textbookTextbook": "Libro", "textbookReal": "Vida real", "quizTitle": "Quiz de supervivencia · 5 niveles", "quizSub": "Cinco niveles, 8 preguntas cada uno: vocabulario → café y compras → viajes y hotel → italiano regional → libro de texto versus real. Comentarios instantáneos y una tarjeta de resultados que se puede compartir.", "quizLvBadge": "NV {n}", "quizLv1Name": "Vocabulario", "quizLv2Name": "Café y compras", "quizLv3Name": "Viaje y hoteles", "quizLv4Name": "Italiano regional", "quizLv5Name": "Libro vs Real", "quizLv1Desc": "8 preguntas · ¿qué significa esta palabra?", "quizLv2Desc": "8 preguntas · pedir, pagar y comprar", "quizLv3Desc": "8 preguntas · aeropuertos, hoteles y taxis", "quizLv4Desc": "8 preguntas · ¿Qué diría un local?", "quizLv5Desc": "8 preguntas · ¿qué diría de verdad un nativo?", "quizStart": "Empezar", "quizBest": "Mejor {s}/{n}", "quizNoBest": "Sin jugar aún", "quizBack": "Volver a niveles", "quizQof": "{i} / {n}", "quizScore": "Puntos {s}", "quizPromptMeaning": "¿Qué significa?", "quizPromptPhrase": "¿Qué frase usas aquí?", "quizPromptWord": "¿Qué palabra significa “{m}”?", "quizPromptRegional": "¿Cómo diría esto alguien de {r}?", "quizPromptTextbook": "¿Qué diría realmente un nativo?", "quizCorrect": "¡Correcto! 🎉", "quizWrong": "Casi — la respuesta correcta está resaltada.", "quizNext": "Siguiente →", "quizSeeResult": "Ver resultado →", "quizResultTitle": "¡Nivel completado!", "quizResultScore": "{s} / {n} correctas", "quizResultPerfect": "¡Perfecto! Hablas como un local.", "quizResultGreat": "Genial, tu italiano está realmente mejorando.", "quizResultGood": "Buen trabajo — repasa las tarjetas SAMPLE e inténtalo otra vez.", "quizResultTry": "Buen comienzo — mira la pestaña y vuelve más fuerte.", "quizShare": "Compartir resultado", "quizShareCopied": "¡Copiado al portapapeles!", "quizPlayAgain": "Jugar otra vez", "quizNextLevel": "Siguiente nivel →", "quizAllLevels": "← Todos los niveles", "quizShareTitle": "MalPop Italian — Quiz de supervivencia", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "Puntuación perfecta", "quizRankGreat": "Casi perfecto", "quizRankGood": "Listo para viajar", "quizRankLow": "Explorador novato", "proTitle": "MalPop Pro", "proSub": "Desbloquea cada palabra, frase, patrón, tarjeta regional, tarjeta libro-vs-real, set de vibe y frase rizz PRO.", "priceMonthly": "Mensual", "priceMonthlySub": "Cancela cuando quieras", "priceYearly": "Anual", "priceYearlySub": "Prueba de 7 días al lanzar · $4.17/mes", "saveBadge": "AHORRA 40%", "priceLifetime": "Lanzamiento vitalicio", "priceLifetimeSub": "Precio de lanzamiento · para siempre", "perMo": "/mes", "perYr": "/año", "once": "una vez", "proCta": "Pro se abre en el lanzamiento en Google Play", "proFine": "Esta vista web está abierta para navegar. Pro se desbloquea con el pago de Google Play cuando se lance la app.", "proNoteGeneric": "Los elementos PRO se desbloquean con MalPop Pro al lanzar. Todo lo marcado SAMPLE es tuyo para explorar ahora.", "qaUnlock": "Vista QA: desbloquear todo en este dispositivo", "qaLock": "Vista QA: bloquear de nuevo", "proUnlockedToast": "Vista Pro activada — todo lo PRO está desbloqueado.", "proLockedToast": "Vista Pro desactivada — límites SAMPLE restaurados.", "soonToast": "Pro se abre al lanzar — disfruta de los SAMPLE por ahora.", "close": "Cerrar", "footTerms": "Términos: vista educativa. Los elementos SAMPLE están abiertos; los PRO se desbloquean con MalPop Pro. Todas las frases son originales, no copiadas de libros, programas ni editoriales.", "footPrivacy": "Política de privacidad", "footContact": "Contacto", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Italian v2.1", "ttsUnsupported": "La voz no está disponible en este navegador — lee en voz alta la guía de pronunciación.", "ttsNoVoice": "🔈 Aún no hay voz para este idioma en este dispositivo — se usa la voz predeterminada. Puedes añadir voces en los ajustes del dispositivo.", "loop3": "🔁 3x", "loop3Aria": "Reproducir 3 veces: 1.0x, 0.8x, 1.0x", "loopStopAria": "Detener repetición", "gsearchTitle": "🔍 Buscar todo", "gsearchPh": "Busca italiano o tu idioma…", "gsearchHint": "{n} coincidencias en todas las pestañas", "gsearchEmpty": "Sin coincidencias — prueba otra palabra.", "gsearchStart": "Busque todos los {all} elementos en cada pestaña: escriba una palabra en italiano o en su idioma.", "gsearchGo": "Abrir pestaña", "gsPron": "🔤 Sonidos", "gsVocab": "📚 Vocab", "gsVibe": "🌡️ Vibe", "gsRizz": "💘 Rizz", "gsPatterns": "🧩 Patrones", "gsSurvival": "🧳 Supervivencia", "gsRegional": "🌍 Estándar vs regional", "gsTextbook": "📚 Libro vs Real", "srcPron": "Sonidos", "srcVocab": "Vocab", "srcSurvival": "Supervivencia", "srcPatterns": "Patrones", "srcVibe": "Vibe", "srcRizz": "Rizz", "srcRegional": "Estándar vs regional", "srcTextbook": "Libro vs Real", "srcQuiz": "Quiz", "proNoteVocab": "Las palabras PRO ({vocP} de {voc}) se desbloquean con MalPop Pro. {vocS} palabras SAMPLE están abiertas ahora.", "proNoteVibe": "Los sets de vibe PRO ({vbP} de {vb}) se desbloquean con MalPop Pro. {vbS} sets SAMPLE — el primero de cada categoría — están abiertos ahora.", "proNoteRizz": "Las líneas PRO rizz ({rzP} de {rz}) se abren con MalPop Pro. Las líneas {rzS} SAMPLE (2 por grupo) están abiertas ahora mismo.", "proNotePatterns": "Los patrones PRO ({patP} de {pat}) se desbloquean con MalPop Pro. {patS} patrones SAMPLE están abiertos ahora.", "proNoteSurvival": "Las frases PRO ({survP} de {surv}) se desbloquean con MalPop Pro. {survS} frases SAMPLE — 5–6 por categoría — están abiertas ahora.", "proNoteRegional": "Las tarjetas regionales PRO ({rgP} de {rg}) se desbloquean con MalPop Pro. {rgS} tarjetas SAMPLE — 6 por región — están abiertas ahora.", "proNoteTextbook": "Las tarjetas libro-vs-real PRO ({tbP} de {tb}) se desbloquean con MalPop Pro. {tbS} tarjetas SAMPLE están abiertas ahora.", "proF8t": "Vocab · Patrones · Supervivencia · Regional · Libro vs Real — cada tarjeta PRO", "proF8s": "Los elementos SAMPLE están abiertos ahora", "emgTitle": "Números de emergencia — toca para llamar", "emg911": "Estados Unidos · Policía · Bomberos · Ambulancia", "emg999": "Reino Unido · Emergencia (Policía · Bomberos · Ambulancia)", "emg112": "Europa · Emergencias (112)", "emgNote": "Toca para llamar desde tu teléfono. Si estás en peligro ahora mismo, llama primero al número local de emergencias.", "ewTitle": "Fondo de pantalla de emergencia de viaje 9:16", "ewSub": "Tamaño de pantalla de bloqueo (1080×1920) con los números de emergencia, tus alergias y la dirección del hotel, guardado como PNG.", "ewPeanut": "Sin cacahuetes", "ewPork": "Sin cerdo", "ewShellfish": "Sin mariscos", "ewMild": "Poco picante", "ewVeg": "Vegetariano", "ewPlacePh": "Hotel o dirección (opcional)", "ewGen": "Crear fondo · guardar PNG", "ewPreviewAlt": "Vista previa del fondo de emergencia", "ewSavedToast": "Fondo de emergencia PNG guardado.", "ewDownload": "Guardar PNG", "ewShare": "Compartir", "ewShareTitle": "Compartir fondo de emergencia de viaje", "pronCount": "{n} sonidos", "pronCountOne": "1 sonido", "questAria": "Curso diario de 3 minutos", "questTitle": "🔥 Curso de 3 minutos de hoy", "questProgress": "{n} / 3 hechas", "questListen": "Escuchar 3 veces", "questSave": "Guardar o repasar 1", "questQuiz": "Completar 1 quiz", "questDoneMsg": "🎉 Malpopi: ¡curso de 3 minutos completado! Nos vemos mañana.", "questStreak": "🔥 Racha de {n} días", "questStreakZero": "🔥 Empieza hoy", "questFreezeTitle": "Congelación semanal de racha — se recarga cada lunes y se usa sola si te saltas un día", "questWeekAria": "Calendario de llamas de esta semana", "questDays": "L,M,X,J,V,S,D", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 Repaso", "questSrsDue": "Repaso de hoy: {n}", "questNoDue": "Sin repasos pendientes", "srsKicker": "🔁 CUADERNO DE REPASO · 1 · 3 · 7 · 14 DÍAS", "srsTitle": "Nos vemos otra vez", "srsSub": "Las tarjetas que falles o guardes vuelven en el día justo: 1, 3, 7 y 14 días después.", "srsEmptyTitle": "Aún no hay nada para repasar", "srsEmptyBody": "Pulsa ＋ Repaso en cualquier tarjeta o falla una pregunta del quiz — aparecerá aquí sola.", "srsDue": "Repaso de hoy: {n}", "srsTotal": "{n} en tu cuaderno", "srsProgress": "{i} / {n}", "srsShow": "Ver significado", "srsGood": "Lo recordé ✓", "srsForgot": "Aún no ✗", "srsNext": "Próximo repaso: en {n} día(s)", "srsWrongNote": "Sin problema — la veremos otra vez mañana.", "srsDoneTitle": "¡Repaso completo!", "srsDoneBody": "{n} tarjetas repasadas hoy.", "srsClose": "Listo", "srsMore": "Repasar más", "srsLimit": "Hoy ya repasaste {n} tarjetas — con Pro es ilimitado.", "srsAdd": "＋ Repaso", "srsAdded": "✓ Repaso", "srsAddAria": "Añadir al cuaderno de repaso", "srsToast": "Añadida al cuaderno de repaso — primer repaso en 1 día.", "srsAlready": "Ya está en tu cuaderno de repaso.", "srsStep": "Etapa {b}/4 · próximo en {d} días", "srsFront": "Recuerda el significado", "proNoteSrs": "Cuaderno de repaso: hasta 10 repasos al día — con Pro son ilimitados.", "proF9t": "Cuaderno de repaso (1 · 3 · 7 · 14 días) — ilimitado", "proF9s": "10 repasos al día de prueba · ilimitado con Pro", "tqLaunch": "🌡️ Quiz de Vibe Lab", "tqKicker": "🌡️ LAB DE TONO · QUIZ DE TEMPERATURA", "tqTitle": "¿A qué temperatura va?", "tqSub": "Lea la situación, elija el italiano correcto; los errores van directamente a su Cuaderno de revisión.", "tqQTemp": "¿Qué temperatura tiene esta frase?", "tqQPick": "Elige la línea italiana que se adapta a esta temperatura", "tqSituation": "Situación", "tqCorrect": "¡Correcto!", "tqWrong": "Casi — la respuesta correcta está resaltada.", "tqWhy": "👃 Punto de matiz", "tqCompare": "Las 3 temperaturas", "tqSaveSet": "⭐ Guardar este set", "tqSavedSet": "✓ Guardado en Repaso", "tqNext": "Siguiente →", "tqSeeResult": "Ver resultado", "tqDoneTitle": "¡Vibe Lab completo!", "tqDoneScore": "{s} de {n} correctas", "tqDoneBest": "Mejor de hoy: {n} / 5", "tqPractice": "Practicar 5 más (Pro)", "tqClose": "Listo", "tqDaily": "Hoy: {n} / 5 respondidas · Pro ilimitado", "tqLimitTitle": "Has terminado las 5 preguntas de hoy", "tqLimitBody": "Pro desbloquea rondas ilimitadas en las {vb} situaciones.", "tqWrongAdded": "Añadida a tu cuaderno de repaso.", "tqSayIn": "¿Cómo se dice en {level}?", "tqProgress": "{i} / {n}", "tqSaveToast": "Guardada en tu cuaderno de repaso.", "proNoteToneQuiz": "Tone Lab: 5 preguntas al día — Pro añade práctica ilimitada en los {vb} sets.", "proF10t": "Tone Lab Quiz — práctica ilimitada", "proF10s": "5 preguntas al día · {vb} situaciones · ilimitado con Pro", "micAria": "Buscar con micrófono", "micStopAria": "Detener micrófono", "micHint": "🎙️ Habla al micrófono", "micListening": "Escuchando… habla ahora", "micUnsupported": "Este navegador no admite búsqueda por voz.", "micDenied": "Se denegó el permiso del micrófono.", "micError": "Error de micrófono: inténtalo de nuevo.", "micNoSpeech": "No te escuché — intenta otra vez.", "micResultToast": "Búsqueda por voz: «{q}»", "handsfreeBtn": "🎧 Escucha manos libres", "handsfreeStop": "Detener manos libres", "handsfreeNow": "Reproduciendo · {i}/{n}", "handsfreeNextAria": "Siguiente", "handsfreeCloseAria": "Cerrar reproductor", "handsfreeDone": "¡Fin de la escucha! Buen trabajo.", "handsfreeEmpty": "No hay frases para reproducir en esta lista.", "handsfreeTrialToast": "Terminaste las 3 frases de prueba — con Pro es ilimitado.", "proNoteMic": "🎙️ La búsqueda por voz es exclusiva de MalPop Pro: reconoce lo que dices en 10 idiomas y lo escribe en el buscador.", "proNoteHandsfree": "🎧 La escucha manos libres es ilimitada con Pro — sin Pro se escuchan 3 frases de prueba y se abre el aviso de Pro.", "klookTitle": "🎟️ Boletos de viaje y tours · Klook", "klookSub": "Trenes Trenitalia y del aeropuerto, entradas, excursiones y eSIM: reserva en Klook.", "klookBtn": "🎟️ Reserva en Klook ↗", "klookNote": "Enlace de afiliado: podemos ganar una pequeña comisión sin coste adicional para ti.", "vocLoading": "Cargando palabras…", "tabBusiness": "💼 Negocios ({bz})", "tabHumor": "😂 Humor ({hm})", "tabLiteral": "🔄 Literal→Natural ({lt})", "tabConnectors": "🔗 Palabras de enlace ({gw})", "bizTitle": "Italiano comercial: {bz} líneas", "bizSub": "Correo electrónico y mensajes, reuniones y presentaciones, programación y solicitudes, negociación y títulos: 5 categorías × 28. Escuche, guarde y revise.", "bizTipTag": "Cómo usarlo", "proNoteBusiness": "Las frases PRO de negocios ({bzP} de {bz}) se abren con MalPop Pro. Las {bzS} SAMPLE (4 por categoría) ya se ven.", "humTitle": "Humor y doble sentido — {hm}", "humSub": "Lo que dicen frente a lo que realmente quieren decir: no suave, eufemismo, ironía, bromas y modismos, con un toque de nunchi.", "humSaid": "Así lo dicen", "humLiteral": "Literal", "humReal": "Lo que de verdad significa", "humNunchi": "Clave para leerlo", "proNoteHumor": "Las entradas PRO ({hmP} de {hm}) se abren con MalPop Pro. Las {hmS} SAMPLE (5 por categoría) ya se ven.", "litTitle": "Literal → natural — {lt} pares", "litSub": "❌ Italiano literal o de libro de texto → ✅ los nativos italianos naturales realmente lo usan, con una razón de una sola línea.", "litWrong": "Literal (suena raro)", "litRight": "Italiano natural", "litWhy": "Por qué", "litCount": "{n} pares", "litCountOne": "1 par", "proNoteLiteral": "Los pares PRO ({ltP} de {lt}) se abren con MalPop Pro. Los {ltS} SAMPLE (4 por categoría) ya se ven.", "connTitle": "Palabras adhesivas — paquete {gw}", "connSub": "allora · quindi · boh · dai · comunque · figurati · tu vuoi / Lei vuole… {gw} frase pega palabras con un significado de una línea para principiantes y un ejemplo.", "connGuideTitle": "🔗 ¿Qué son las palabras adhesivas?", "connGuideBody": "Son las palabras que «pegan» las frases. Aprenda solo uno y su discurso sonará mucho más natural.", "connEasy": "En simple", "connExample": "Ejemplo", "gwCount": "{n}", "gwCountOne": "1", "proNoteConnectors": "Las palabras adhesivas PRO ({gwP} de {gw}) se abren con MalPop Pro. Las palabras de MUESTRA {gwS} (3 por categoría) están abiertas ahora mismo.", "gsBusiness": "💼 Negocios", "gsHumor": "😂 Humor", "gsLiteral": "🔄 Italiano natural", "gsConnectors": "🔗 Pegar palabras", "srcBusiness": "Negocios", "srcHumor": "Humor", "srcLiteral": "Italiano natural", "srcConnectors": "Pegar palabras", "emg113": "Policía (113)", "emg118": "Ambulancia · Urgencias médicas (118)"},
    "vi": {"wpText": "it.malpop.com · v2.1", "langAria": "Ngôn ngữ người học", "searchBtn": "Tìm", "searchAria": "Tìm trong mọi tab", "streakOne": "🔥 Chuỗi 1 ngày", "streakMany": "🔥 Chuỗi {n} ngày", "heroTitle": "Nói tiếng Ý thật sự,<br>từng pop một.", "heroSub": "{pron} âm thanh · {voc} vocab · {vb} rung cảm · {rz} rizz · {pat} mẫu · {surv} Survival · {rg} khu vực · {tb} sách giáo khoa so với thực tế · {bz} kinh doanh · {hm} hài hước · {lt} tự nhiên · {gw} keo từ", "phonTitle": "Phiên âm dễ", "phonSample": "phong cách « bwon-JOR-no »", "phonAria": "Phiên âm dễ", "tabPron": "🔤 Âm ({pron})", "tabVocab": "📚 Từ vựng ({voc})", "tabVibe": "🌡️ Sắc thái ({vb})", "tabPatterns": "🧩 Mẫu câu ({pat})", "tabSurvival": "🧳 Sinh tồn ({surv})", "tabRegional": "🌍 Chuẩn vs vùng ({rg})", "tabTextbook": "📚 Sách vs Thực tế ({tb})", "tabQuiz": "🎮 Quiz · 5 cấp", "tabAria": "Chế độ", "pronTitle": "Phát âm, trọng âm và phụ âm đôi — {pron} âm", "pronSub": "C/G · GN · GLI · SC · phụ âm đôi · trọng âm — 1.0x / 0.8x / 🔁 3x TTS.", "pronAll": "Tất cả · {n}", "pronIpa": "IPA", "pronSay": "Đọc thế này", "pronTip": "Cách tạo âm", "pronEx": "Câu ví dụ", "pronPick": "Chạm vào ô âm thanh để nghe.", "pronFoot": "Mẹo: đừng cố nói hoàn hảo từng từ — hãy nối các từ lại như người bản xứ. Chạm ô bất kỳ để nghe 1.0x hoặc 0.8x, hoặc lặp 3 lần.", "pronG": "Nhóm âm", "vocTitle": "Từ vựng — {voc} từ cần thiết", "vocSub": "{voc} từ có tần số cao trong 36 danh mục. Nhấn 🔊 để nghe từ, sau đó nhấn vào ví dụ ở mức 1,0x hoặc 0,8x. ⭐ lưu lại sau.", "vocSearch": "Tìm kiếm tiếng Ý hoặc ngôn ngữ của bạn…", "vocAll": "Tất cả · {n}", "vocSaved": "⭐ Đã lưu · {n}", "vocCount": "{n} từ", "vocCountOne": "1 từ", "vocExLabel": "VÍ DỤ", "vocEmptySearch": "Không có từ nào khớp. Thử từ khác nhé.", "vocEmptySaved": "Chưa lưu từ nào — chạm ⭐ ở bất kỳ từ nào để giữ ở đây.", "vocEmptyCat": "Chủ đề này chưa có từ nào.", "metaHint": "{s} SAMPLE · {p} PRO · chạm 🔊 để nghe", "sample": "SAMPLE", "pro": "PRO", "tipTag": "MẸO", "noteTag": "GHI CHÚ", "vibeTag": "SẮC THÁI", "listen": "Nghe 1.0x", "slow": "Chậm 0.8x", "survLock": "🔒 Mở bằng MalPop Pro", "survSavedOn": "Đã lưu vào danh sách ⭐", "survSavedOff": "Đã bỏ lưu", "survMore": "Xem thêm · còn {n}", "starAria": "Lưu", "starAriaOn": "Bỏ lưu", "catAllDesc": "Mọi chủ đề trong một danh sách — lọc theo tình huống hoặc tìm bằng ngôn ngữ của bạn.", "catSavedDesc": "Mục ⭐ của bạn ở lại thiết bị này (localStorage).", "vibeTitle": "Vibe Slider — {vb} bộ ba sắc thái", "vibeSub": "Một tình huống ở ba nhiệt độ: thân mật → lịch sự → trang trọng. Kéo thanh trượt và nghe khác biệt.", "vibeSegAria": "Mục sắc thái", "vibeSegSlider": "🌡️ Thanh trượt · {vb}", "vibeSegRizz": "💘 Rizz · {rz}", "rizzChip": "💘 Rizz · {rz}", "vibeCount": "{n} tình huống", "vibeCountOne": "1 tình huống", "vibeEmpty": "Chủ đề này chưa có tình huống nào.", "vibeLvCasual": "Cấp 1 · Thân mật", "vibeLvPolite": "Cấp 2 · Lịch sự", "vibeLvFormal": "Cấp 3 · Trang trọng", "vibeLvCasualSub": "bạn bè · thoải mái", "vibeLvPoliteSub": "lịch sự · hằng ngày", "vibeLvFormalSub": "trang trọng · công việc", "vibeSliderAria": "Nhiệt độ: thân mật, lịch sự hoặc trang trọng", "rizzTitle": "💘 Lời khen & câu mở chuyện — {rz} câu", "rizzSub": "Những lời khen và mở đầu lành mạnh với 3 cảm xúc: dễ thương · mượt mà · sang trọng. Mỗi thẻ sẽ cho bạn biết khi nào nên sử dụng nó.", "rizzAll": "Tất cả · {n}", "rizzSaved": "⭐ Đã lưu · {n}", "rizzCount": "{n} câu", "rizzCountOne": "1 câu", "rizzTip": "KHI NÀO DÙNG", "rizzEmpty": "Sắc thái này chưa có câu nào.", "vibeLabBtn": "🌡️ Quiz Vibe Lab", "patTitle": "Mẫu câu cốt lõi — {pat} công thức", "patSub": "14 cấp — nhập môn, du lịch, lịch sự, tiền & ngân hàng, nhà cửa & chỗ ở, phòng khám & khám bệnh, bãi biển & biển, đặt hàng & giao hàng, thú cưng, mạng xã hội, thể thao & fitness, thời tiết, học tập, giấy tờ & thủ tục ({pat} công thức). Đổi từ trong chỗ trống là nói được ngay — mỗi mẫu có hai câu ví dụ dùng được liền.", "patPillAll": "Tất cả · {n}", "patSearch": "Tìm mẫu câu hoặc ví dụ…", "patCount": "{n} mẫu câu", "patCountOne": "1 mẫu câu", "patSlotTag": "CHỖ TRỐNG", "patNuanceTag": "SẮC THÁI", "patAllDesc": "Tất cả ba cấp độ trong một danh sách — lọc theo cấp độ hoặc tìm kiếm bằng tiếng Ý hoặc ngôn ngữ của bạn.", "patEmptySearch": "Không có mẫu câu nào khớp. Thử từ khác nhé.", "survTitle": "Sinh tồn du lịch — {surv} câu", "survSub": "Các cụm từ {surv} trong 23 tình huống thực tế — sân bay, nhập cư, khách sạn, nhà hàng, taxi, quán cà phê, mua sắm, bệnh viện, cấp cứu, vận chuyển, điện thoại, ngân hàng, tham quan, thuê xe, thất lạc, lưu trú dài hạn, cuộc sống về đêm, bưu điện, vé, tiệm làm tóc, phòng gym, bãi biển, giao hàng. Nhấn 🔊 để nghe, 🐢 để chậm, ⭐ để lưu.", "survAll": "Tất cả · {n}", "survSaved": "⭐ Đã lưu · {n}", "survSearch": "Tìm kiếm tiếng Ý hoặc ngôn ngữ của bạn…", "survClear": "Xóa tìm kiếm", "survCount": "{n} câu", "survCountOne": "1 câu", "survEmptySearch": "Không có câu nào khớp. Thử từ khác nhé.", "survEmptySaved": "Chưa lưu câu nào — chạm ⭐ ở bất kỳ câu nào để giữ ở đây.", "survEmptyCat": "Chủ đề này chưa có câu nào.", "dialTitle": "Tiếng Ý chuẩn vs Roma · Milano · Napoli · Sicilia — {rg} so sánh", "dialSub": "Tiếng Ý tiêu chuẩn vs Rome · Milan · Naples · Sicily. Cùng một ý nghĩa, các từ khác nhau - và âm thanh.", "dialAll": "Tất cả · {n}", "dialMeaning": "Nghĩa là gì", "dialEmpty": "Vùng này chưa có so sánh nào.", "dialUs": "Tiêu chuẩn", "textbookTitle": "Sách vs tiếng Ý thực tế — {tb} thẻ", "textbookSub": "Sách dạy thế nào… và người bản xứ thật sự nói gì. Toàn bộ câu đều nguyên bản.", "textbookTextbook": "Sách", "textbookReal": "Thực tế", "quizTitle": "Quiz sinh tồn 5 cấp", "quizSub": "Năm cấp độ, mỗi cấp độ 8 câu hỏi: từ vựng → quán cà phê & mua sắm → du lịch & khách sạn → tiếng Ý địa phương → sách giáo khoa so với thực tế. Phản hồi tức thì và thẻ kết quả có thể chia sẻ.", "quizLvBadge": "CẤP {n}", "quizLv1Name": "Từ vựng", "quizLv2Name": "Cà phê & mua sắm", "quizLv3Name": "Du lịch & khách sạn", "quizLv4Name": "Tiếng Ý khu vực", "quizLv5Name": "Sách vs Thực tế", "quizLv1Desc": "8 câu · từ này nghĩa là gì?", "quizLv2Desc": "8 câu · gọi món, thanh toán, mua sắm", "quizLv3Desc": "8 câu · sân bay, khách sạn, taxi", "quizLv4Desc": "8 câu hỏi · người dân địa phương sẽ nói gì?", "quizLv5Desc": "8 câu · người bản xứ thật sự nói gì?", "quizStart": "Bắt đầu", "quizBest": "Tốt nhất {s}/{n}", "quizNoBest": "Chưa chơi", "quizBack": "Về các cấp", "quizQof": "{i} / {n}", "quizScore": "Điểm {s}", "quizPromptMeaning": "Nghĩa là gì?", "quizPromptPhrase": "Tình huống này dùng câu nào?", "quizPromptWord": "Từ nào có nghĩa “{m}”?", "quizPromptRegional": "Người {r} sẽ nói câu này thế nào?", "quizPromptTextbook": "Người bản xứ thật sự sẽ nói gì?", "quizCorrect": "Chính xác! 🎉", "quizWrong": "Chưa đúng — đáp án đúng đã được tô sáng.", "quizNext": "Tiếp →", "quizSeeResult": "Xem kết quả →", "quizResultTitle": "Hoàn thành cấp!", "quizResultScore": "Đúng {s} / {n}", "quizResultPerfect": "Hoàn hảo! Bạn nói như người bản xứ.", "quizResultGreat": "Tuyệt vời — tiếng Ý của bạn đang thực sự phát triển.", "quizResultGood": "Làm tốt — xem lại thẻ SAMPLE và thử lại.", "quizResultTry": "Khởi đầu tốt — xem qua tab rồi quay lại mạnh hơn.", "quizShare": "Chia sẻ kết quả", "quizShareCopied": "Đã sao chép!", "quizPlayAgain": "Chơi lại", "quizNextLevel": "Cấp tiếp theo →", "quizAllLevels": "← Tất cả cấp", "quizShareTitle": "MalPop Italian — Quiz sinh tồn", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "Điểm tuyệt đối", "quizRankGreat": "Gần hoàn hảo", "quizRankGood": "Sẵn sàng du lịch", "quizRankLow": "Nhà thám hiểm tập sự", "proTitle": "MalPop Pro", "proSub": "Mở khóa mọi từ, câu, mẫu câu, thẻ vùng miền, thẻ sách-vs-thực tế, bộ sắc thái và câu rizz PRO.", "priceMonthly": "Hàng tháng", "priceMonthlySub": "Hủy bất cứ lúc nào", "priceYearly": "Hàng năm", "priceYearlySub": "Dùng thử 7 ngày khi ra mắt · $4.17/tháng", "saveBadge": "TIẾT KIỆM 40%", "priceLifetime": "Trọn đời ra mắt", "priceLifetimeSub": "Giá ra mắt · giữ mãi mãi", "perMo": "/tháng", "perYr": "/năm", "once": "một lần", "proCta": "Pro mở khi ra mắt trên Google Play", "proFine": "Bản xem trước web này mở để xem. Pro mở khóa bằng thanh toán Google Play khi ứng dụng ra mắt.", "proNoteGeneric": "Mục PRO mở khóa với MalPop Pro khi ra mắt. Mọi thứ ghi SAMPLE bạn xem được ngay.", "qaUnlock": "Xem QA: mở khóa tất cả trên thiết bị này", "qaLock": "Xem QA: khóa lại", "proUnlockedToast": "Đã bật xem Pro — mọi mục PRO đã mở.", "proLockedToast": "Đã tắt xem Pro — khôi phục giới hạn SAMPLE.", "soonToast": "Pro mở khi ra mắt — hãy tận hưởng các mục SAMPLE trước nhé.", "close": "Đóng", "footTerms": "Điều khoản: bản xem trước giáo dục. Mục SAMPLE xem tự do; mục PRO mở bằng MalPop Pro. Mọi câu đều là nội dung nguyên bản, không sao chép từ sách giáo khoa, chương trình hay nhà xuất bản.", "footPrivacy": "Chính sách quyền riêng tư", "footContact": "Liên hệ", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Italian v2.1", "ttsUnsupported": "Trình duyệt này không có giọng đọc — hãy đọc to hướng dẫn phát âm nhé.", "ttsNoVoice": "🔈 Thiết bị chưa có giọng đọc cho ngôn ngữ này — đang dùng giọng mặc định. Bạn có thể thêm giọng trong cài đặt thiết bị.", "loop3": "🔁 3 lần", "loop3Aria": "Phát 3 lần: 1.0x, 0.8x, 1.0x", "loopStopAria": "Dừng lặp", "gsearchTitle": "🔍 Tìm tất cả", "gsearchPh": "Tìm kiếm tiếng Ý hoặc ngôn ngữ của bạn…", "gsearchHint": "{n} kết quả trong mọi tab", "gsearchEmpty": "Không có kết quả — thử từ khác nhé.", "gsearchStart": "Tìm kiếm tất cả {all} mục trên mọi tab — nhập một từ bằng tiếng Ý hoặc ngôn ngữ của bạn.", "gsearchGo": "Mở tab", "gsPron": "🔤 Âm", "gsVocab": "📚 Từ vựng", "gsVibe": "🌡️ Sắc thái", "gsRizz": "💘 Rizz", "gsPatterns": "🧩 Mẫu câu", "gsSurvival": "🧳 Sinh tồn", "gsRegional": "🌍 Chuẩn vs vùng", "gsTextbook": "📚 Sách vs Thực tế", "srcPron": "Âm", "srcVocab": "Từ vựng", "srcSurvival": "Sinh tồn", "srcPatterns": "Mẫu câu", "srcVibe": "Sắc thái", "srcRizz": "Rizz", "srcRegional": "Chuẩn vs vùng", "srcTextbook": "Sách vs Thực tế", "srcQuiz": "Quiz", "proNoteVocab": "Từ PRO ({vocP} / {voc}) mở bằng MalPop Pro. {vocS} từ SAMPLE đang mở.", "proNoteVibe": "Bộ sắc thái PRO ({vbP} / {vb}) mở bằng MalPop Pro. {vbS} bộ SAMPLE — bộ đầu mỗi chủ đề — đang mở.", "proNoteRizz": "Dòng rizz PRO ({rzP} của {rz}) mở bằng MalPop Pro. Các dòng MẪU {rzS} (2 mỗi nhóm) hiện đang mở.", "proNotePatterns": "Mẫu câu PRO ({patP} / {pat}) mở bằng MalPop Pro. {patS} mẫu câu SAMPLE đang mở.", "proNoteSurvival": "Câu PRO ({survP} / {surv}) mở bằng MalPop Pro. {survS} câu SAMPLE — 5–6 mỗi chủ đề — đang mở.", "proNoteRegional": "Thẻ vùng miền PRO ({rgP} / {rg}) mở bằng MalPop Pro. {rgS} thẻ SAMPLE — 6 mỗi vùng — đang mở.", "proNoteTextbook": "Thẻ sách-vs-thực tế PRO ({tbP} / {tb}) mở bằng MalPop Pro. {tbS} thẻ SAMPLE đang mở.", "proF8t": "Từ vựng · Mẫu câu · Sinh tồn · Vùng miền · Sách vs Thực tế — mọi thẻ PRO", "proF8s": "Mục SAMPLE đang mở", "emgTitle": "Số khẩn cấp — chạm để gọi", "emg911": "Hoa Kỳ · Cảnh sát · Cứu hỏa · Xe cứu thương", "emg999": "Vương quốc Anh · Trường hợp khẩn cấp (Cảnh sát · Cứu hỏa · Xe cứu thương)", "emg112": "Châu Âu · Khẩn cấp (112)", "emgNote": "Chạm để gọi ngay trên điện thoại. Nếu bạn đang gặp nguy hiểm ngay lúc này, hãy gọi số khẩn cấp địa phương trước.", "ewTitle": "Hình nền khẩn cấp du lịch 9:16", "ewSub": "Kích thước màn hình khóa (1080×1920) với số khẩn cấp, dị ứng của bạn và địa chỉ khách sạn — lưu thành PNG.", "ewPeanut": "Không đậu phộng", "ewPork": "Không thịt lợn", "ewShellfish": "Không hải sản có vỏ", "ewMild": "Ít cay", "ewVeg": "Ăn chay", "ewPlacePh": "Khách sạn hoặc địa chỉ (tùy chọn)", "ewGen": "Tạo hình nền · lưu PNG", "ewPreviewAlt": "Xem trước hình nền khẩn cấp", "ewSavedToast": "Đã lưu PNG hình nền khẩn cấp.", "ewDownload": "Lưu PNG", "ewShare": "Chia sẻ", "ewShareTitle": "Chia sẻ hình nền khẩn cấp du lịch", "pronCount": "{n} âm", "pronCountOne": "1 âm", "questAria": "Khóa học 3 phút hằng ngày", "questTitle": "🔥 Khóa 3 phút hôm nay", "questProgress": "{n} / 3 xong", "questListen": "Nghe 3 lần", "questSave": "Lưu hoặc ôn 1 lần", "questQuiz": "Xong 1 bài quiz", "questDoneMsg": "🎉 Malpopi: khóa 3 phút hôm nay hoàn thành! Hẹn gặp lại ngày mai.", "questStreak": "🔥 Chuỗi {n} ngày", "questStreakZero": "🔥 Bắt đầu hôm nay", "questFreezeTitle": "Đóng băng chuỗi hằng tuần — nạp lại mỗi thứ Hai, tự dùng khi bạn nghỉ một ngày", "questWeekAria": "Lịch ngọn lửa tuần này", "questDays": "T2,T3,T4,T5,T6,T7,CN", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 Ôn tập", "questSrsDue": "Ôn hôm nay: {n}", "questNoDue": "Không có bài ôn", "srsKicker": "🔁 SỔ ÔN TẬP · 1 · 3 · 7 · 14 NGÀY", "srsTitle": "Gặp lại nhau nhé", "srsSub": "Thẻ bạn làm sai hoặc lưu sẽ quay lại đúng ngày — 1, 3, 7 và 14 ngày sau.", "srsEmptyTitle": "Chưa có gì để ôn", "srsEmptyBody": "Nhấn ＋ Ôn tập trên bất kỳ thẻ nào, hoặc sai một câu quiz — thẻ sẽ tự vào đây.", "srsDue": "Ôn hôm nay: {n}", "srsTotal": "{n} thẻ trong sổ", "srsProgress": "{i} / {n}", "srsShow": "Xem nghĩa", "srsGood": "Nhớ rồi ✓", "srsForgot": "Chưa nhớ ✗", "srsNext": "Lần ôn tới: sau {n} ngày", "srsWrongNote": "Không sao — mai gặp lại nhé.", "srsDoneTitle": "Ôn tập xong!", "srsDoneBody": "Hôm nay ôn {n} thẻ.", "srsClose": "Xong", "srsMore": "Ôn thêm", "srsLimit": "Hôm nay bạn đã ôn {n} thẻ — Pro thì không giới hạn.", "srsAdd": "＋ Ôn tập", "srsAdded": "✓ Ôn tập", "srsAddAria": "Thêm vào Sổ ôn tập", "srsToast": "Đã vào Sổ ôn tập — lần ôn đầu sau 1 ngày.", "srsAlready": "Thẻ này đã có trong Sổ ôn tập.", "srsStep": "Bậc {b}/4 · lần tới sau {d} ngày", "srsFront": "Nhớ lại nghĩa", "proNoteSrs": "Sổ ôn tập: tối đa 10 thẻ mỗi ngày — Pro không giới hạn.", "proF9t": "Sổ ôn tập (1 · 3 · 7 · 14 ngày) — không giới hạn", "proF9s": "10 thẻ ôn mỗi ngày để thử · không giới hạn với Pro", "tqLaunch": "🌡️ Quiz Vibe Lab", "tqKicker": "🌡️ LAB GIỌNG · QUIZ NHIỆT ĐỘ", "tqTitle": "Câu này ở mức nào?", "tqSub": "Đọc tình huống, chọn từ tiếng Ý phù hợp — nếu sai hãy vào thẳng Sổ ôn tập của bạn.", "tqQTemp": "Câu này có nhiệt độ nào?", "tqQPick": "Chọn dòng Ý phù hợp với nhiệt độ này", "tqSituation": "Tình huống", "tqCorrect": "Chính xác!", "tqWrong": "Chưa đúng — đáp án đúng đã được tô sáng.", "tqWhy": "👃 Điểm sắc thái", "tqCompare": "Cả 3 nhiệt độ", "tqSaveSet": "⭐ Lưu bộ này", "tqSavedSet": "✓ Đã lưu vào Ôn tập", "tqNext": "Tiếp →", "tqSeeResult": "Xem kết quả", "tqDoneTitle": "Hoàn thành Vibe Lab!", "tqDoneScore": "Đúng {s} / {n}", "tqDoneBest": "Tốt nhất hôm nay: {n} / 5", "tqPractice": "Luyện thêm 5 câu (Pro)", "tqClose": "Xong", "tqDaily": "Hôm nay: {n} / 5 câu · Pro không giới hạn", "tqLimitTitle": "Bạn đã làm xong 5 câu hôm nay", "tqLimitBody": "Pro mở khóa luyện tập không giới hạn ở cả {vb} tình huống.", "tqWrongAdded": "Đã thêm vào Sổ ôn tập.", "tqSayIn": "Nói bằng {level} thì sao?", "tqProgress": "{i} / {n}", "tqSaveToast": "Đã lưu vào Sổ ôn tập.", "proNoteToneQuiz": "Tone Lab: 5 câu mỗi ngày — Pro thêm luyện tập không giới hạn ở {vb} bộ.", "proF10t": "Quiz Vibe Lab — không giới hạn", "proF10s": "5 câu mỗi ngày · {vb} tình huống · không giới hạn với Pro", "micAria": "Tìm bằng micrô", "micStopAria": "Tắt micrô", "micHint": "🎙️ Nói vào micrô", "micListening": "Đang nghe… hãy nói", "micUnsupported": "Trình duyệt này không hỗ trợ tìm kiếm bằng giọng nói.", "micDenied": "Quyền micrô đã bị từ chối.", "micError": "Lỗi micrô — hãy thử lại.", "micNoSpeech": "Không nghe rõ — thử nói lại nhé.", "micResultToast": "Tìm bằng giọng nói: “{q}”", "handsfreeBtn": "🎧 Nghe rảnh tay", "handsfreeStop": "Dừng nghe rảnh tay", "handsfreeNow": "Đang phát · {i}/{n}", "handsfreeNextAria": "Câu tiếp theo", "handsfreeCloseAria": "Đóng trình phát", "handsfreeDone": "Hết chuỗi nghe rồi! Giỏi lắm.", "handsfreeEmpty": "Danh sách này không có câu nào để nghe.", "handsfreeTrialToast": "Đã hết 3 câu dùng thử — Pro nghe không giới hạn.", "proNoteMic": "🎙️ Tìm kiếm bằng giọng nói chỉ có ở MalPop Pro — nhận dạng giọng nói 10 ngôn ngữ và điền ngay vào ô tìm kiếm.", "proNoteHandsfree": "🎧 Nghe rảnh tay không giới hạn với Pro — bản thường nghe thử 3 câu rồi mở thông báo Pro.", "klookTitle": "🎟️ Vé du lịch & tour · Klook", "klookSub": "Trenitalia & tàu sân bay, vé tham quan, tour trong ngày và eSIM — đặt trước trên Klook.", "klookBtn": "🎟️ Đặt trên Klook ↗", "klookNote": "Liên kết tiếp thị: chúng tôi có thể nhận hoa hồng nhỏ mà bạn không phải trả thêm.", "vocLoading": "Đang tải từ…", "tabBusiness": "💼 Công sở ({bz})", "tabHumor": "😂 Hài hước ({hm})", "tabLiteral": "🔄 Dịch thô→Tự nhiên ({lt})", "tabConnectors": "🔗 Từ nối ({gw})", "bizTitle": "Tiếng Ý thương mại — {bz} dòng", "bizSub": "Email & tin nhắn, cuộc họp & thuyết trình, lên lịch & yêu cầu, đàm phán & tiêu đề — 5 danh mục × 28. Nghe, lưu và xem lại.", "bizTipTag": "Cách dùng", "proNoteBusiness": "Câu PRO ({bzP}/{bz}) mở khóa với MalPop Pro. {bzS} câu SAMPLE (4 mỗi nhóm) xem ngay.", "humTitle": "Hài hước & ý ngầm — {hm}", "humSub": "Những gì họ nói so với những gì họ thực sự muốn nói - không nhẹ nhàng, nói nhẹ nhàng, mỉa mai, đùa cợt và thành ngữ, với một mẹo nhỏ như côn nhị khúc.", "humSaid": "Họ nói thế này", "humLiteral": "Nghĩa đen", "humReal": "Ý thật", "humNunchi": "Mẹo đọc tình huống", "proNoteHumor": "Mục PRO ({hmP}/{hm}) mở khóa với MalPop Pro. {hmS} mục SAMPLE (5 mỗi nhóm) xem ngay.", "litTitle": "Dịch thô → tự nhiên — {lt} cặp", "litSub": "❌ Tiếng Ý theo nghĩa đen hoặc sách giáo khoa → ✅ người Ý bản xứ thực sự sử dụng, với lý do một dòng.", "litWrong": "Dịch thô (nghe gượng)", "litRight": "Tiếng Ý tự nhiên", "litWhy": "Vì sao", "litCount": "{n} cặp", "litCountOne": "1 cặp", "proNoteLiteral": "Cặp PRO ({ltP}/{lt}) mở khóa với MalPop Pro. {ltS} cặp SAMPLE (4 mỗi nhóm) xem ngay.", "connTitle": "Từ keo - gói {gw}", "connSub": "allora · quindi · boh · dai · comunque · figurati · tu vuoi / Lei vuole… {gw} câu kết dính các từ với ý nghĩa một dòng dành cho người mới bắt đầu và một ví dụ.", "connGuideTitle": "🔗 Lời nói keo dính là gì?", "connGuideBody": "Chúng là những từ “keo” nối các câu lại với nhau. Chỉ cần học một và bài phát biểu của bạn nghe tự nhiên hơn nhiều.", "connEasy": "Nghĩa dễ hiểu", "connExample": "Ví dụ", "gwCount": "{n} mục", "gwCountOne": "1 mục", "proNoteConnectors": "Các từ keo PRO ({gwP} của {gw}) mở bằng MalPop Pro. Các từ MẪU {gwS} (3 từ mỗi danh mục) hiện đang mở.", "gsBusiness": "💼 Công sở", "gsHumor": "😂 Hài hước", "gsLiteral": "🔄 Tiếng Ý tự nhiên", "gsConnectors": "🔗 Keo dán từ", "srcBusiness": "Công sở", "srcHumor": "Hài hước", "srcLiteral": "Tiếng Ý tự nhiên", "srcConnectors": "Keo dán chữ", "emg113": "Cảnh sát (113)", "emg118": "Xe cứu thương · Cấp cứu (118)"},
    "th": {"wpText": "it.malpop.com · v2.1", "langAria": "ภาษาของผู้เรียน", "searchBtn": "ค้นหา", "searchAria": "ค้นหาทุกแท็บ", "streakOne": "🔥 ต่อเนื่อง 1 วัน", "streakMany": "🔥 ต่อเนื่อง {n} วัน", "heroTitle": "พูดภาษาอิตาลีจริง ๆ<br>ทีละป๊อป", "heroSub": "{pron} เสียง · {voc} คำศัพท์ · {vb} บรรยากาศ · {rz} rizz · {pat} รูปแบบ · {surv} การอยู่รอด · {rg} ภูมิภาค · {tb} หนังสือเรียนเทียบกับของจริง · {bz} ธุรกิจ · {hm} อารมณ์ขัน · {lt} เป็นธรรมชาติ · {gw} คำกาว", "phonTitle": "ออกเสียงแบบง่าย", "phonSample": "« บวอน-จอร์-โน » สไตล์", "phonAria": "ออกเสียงแบบง่าย", "tabPron": "🔤 เสียง ({pron})", "tabVocab": "📚 คำศัพท์ ({voc})", "tabVibe": "🌡️ โทน ({vb})", "tabPatterns": "🧩 แพตเทิร์น ({pat})", "tabSurvival": "🧳 เอาตัวรอด ({surv})", "tabRegional": "🌍 มาตรฐาน vs ภูมิภาค ({rg})", "tabTextbook": "📚 ตำรา vs จริง ({tb})", "tabQuiz": "🎮 ควิซ · 5 ระดับ", "tabAria": "โหมด", "pronTitle": "การออกเสียง การเน้นเสียง และพยัญชนะซ้อน — {pron} เสียง", "pronSub": "C/G · GN · GLI · SC · พยัญชนะซ้อน · การเน้นเสียง — 1.0x / 0.8x / 🔁 3x TTS", "pronAll": "ทั้งหมด · {n}", "pronIpa": "IPA", "pronSay": "ออกเสียงแบบนี้", "pronTip": "วิธีออกเสียง", "pronEx": "ประโยคตัวอย่าง", "pronPick": "แตะช่องเสียงเพื่อฟัง", "pronFoot": "เคล็ดลับ: ไม่ต้องออกเสียงทุกคำให้สมบูรณ์แบบ — เชื่อมคำเหมือนเจ้าของภาษา แตะช่องใดก็ได้เพื่อฟังที่ 1.0x หรือ 0.8x หรือเล่นซ้ำ 3 รอบ", "pronG": "กลุ่มเสียง", "vocTitle": "คำศัพท์ — {voc} คำสำคัญ", "vocSub": "{voc} คำที่มีความถี่สูงใน 36 หมวดหมู่ แตะ 🔊 เพื่อฟังคำนั้น จากนั้นตัวอย่างที่ 1.0x หรือ 0.8x ⭐ บันทึกไว้ใช้ภายหลัง", "vocSearch": "ค้นหาภาษาอิตาลีหรือภาษาของคุณ...", "vocAll": "ทั้งหมด · {n}", "vocSaved": "⭐ บันทึกแล้ว · {n}", "vocCount": "{n} คำ", "vocCountOne": "1 คำ", "vocExLabel": "ตัวอย่าง", "vocEmptySearch": "ไม่พบคำที่ค้นหา ลองคำอื่นดู", "vocEmptySaved": "ยังไม่มีคำที่บันทึก — แตะ ⭐ ที่คำใดก็ได้", "vocEmptyCat": "หมวดนี้ยังไม่มีคำ", "metaHint": "{s} SAMPLE · {p} PRO · แตะ 🔊 เพื่อฟัง", "sample": "SAMPLE", "pro": "PRO", "tipTag": "เคล็ดลับ", "noteTag": "หมายเหตุ", "vibeTag": "โทน", "listen": "ฟัง 1.0x", "slow": "ช้า 0.8x", "survLock": "🔒 ปลดล็อกด้วย MalPop Pro", "survSavedOn": "บันทึกในรายการแล้ว ⭐", "survSavedOff": "ยกเลิกการบันทึก", "survMore": "ดูเพิ่ม · เหลือ {n}", "starAria": "บันทึก", "starAriaOn": "ยกเลิกบันทึก", "catAllDesc": "ทุกหมวดในรายการเดียว — กรองตามสถานการณ์หรือค้นหาภาษาของคุณ", "catSavedDesc": "รายการ ⭐ ของคุณเก็บอยู่ในอุปกรณ์นี้ (localStorage)", "vibeTitle": "Vibe Slider — {vb} ชุดระดับความสุภาพ", "vibeSub": "สถานการณ์เดียวใน 3 ระดับ: สบายๆ → สุภาพ → เป็นทางการ เลื่อนแถบแล้วฟังความต่าง", "vibeSegAria": "ส่วนโทน", "vibeSegSlider": "🌡️ สไลเดอร์ · {vb}", "vibeSegRizz": "💘 ริซ · {rz}", "rizzChip": "💘 ริซ · {rz}", "vibeCount": "{n} สถานการณ์", "vibeCountOne": "1 สถานการณ์", "vibeEmpty": "หมวดนี้ยังไม่มีสถานการณ์", "vibeLvCasual": "Lv 1 · สบายๆ", "vibeLvPolite": "Lv 2 · สุภาพ", "vibeLvFormal": "Lv 3 · เป็นทางการ", "vibeLvCasualSub": "เพื่อน · ผ่อนคลาย", "vibeLvPoliteSub": "สุภาพ · ทั่วไป", "vibeLvFormalSub": "ทางการ · ธุรกิจ", "vibeSliderAria": "ระดับ: สบายๆ สุภาพ หรือเป็นทางการ", "rizzTitle": "💘 คำชม & ประโยคเปิด — {rz} ประโยค", "rizzSub": "คำชมและคำเปิดที่ดีต่อสุขภาพใน 3 ความรู้สึก: น่ารัก · นุ่มนวล · มีระดับ การ์ดแต่ละใบจะบอกคุณว่าควรใช้เมื่อใด", "rizzAll": "ทั้งหมด · {n}", "rizzSaved": "⭐ บันทึกแล้ว · {n}", "rizzCount": "{n} ประโยค", "rizzCountOne": "1 ประโยค", "rizzTip": "ใช้เมื่อไหร่", "rizzEmpty": "โทนนี้ยังไม่มีประโยค", "vibeLabBtn": "🌡️ ควิซ Vibe Lab", "patTitle": "แพตเทิร์นหลัก — {pat} สูตร", "patSub": "14 ระดับ — เริ่มต้น ท่องเที่ยว สุภาพ เงินและธนาคาร บ้านและที่อยู่อาศัย คลินิกและการตรวจ ชายหาดและทะเล การสั่งและการส่ง สัตว์เลี้ยง โซเชียลมีเดีย กีฬาและฟิตเนส อากาศ การเรียน เอกสารและหน่วยงาน ({pat} รูปประโยค) เปลี่ยนคำในช่องว่างแล้วพูดได้เลย — ทุกแพตเทิร์นมีตัวอย่างใช้งาน 2 ประโยค", "patPillAll": "ทั้งหมด · {n}", "patSearch": "ค้นหาแพตเทิร์นหรือตัวอย่าง…", "patCount": "{n} แพตเทิร์น", "patCountOne": "1 แพตเทิร์น", "patSlotTag": "ช่องว่าง", "patNuanceTag": "ความหมายแฝง", "patAllDesc": "ทั้งสามระดับในรายการเดียว — กรองตามระดับ หรือค้นหาในภาษาอิตาลีหรือภาษาของคุณ", "patEmptySearch": "ไม่พบแพตเทิร์นที่ค้นหา ลองคำอื่นดู", "survTitle": "ท่องเที่ยวเอาตัวรอด — {surv} ประโยค", "survSub": "{surv} วลีใน 23 สถานการณ์ในชีวิตจริง — สนามบิน การเข้าเมือง โรงแรม ร้านอาหาร แท็กซี่ คาเฟ่ ช็อปปิ้ง โรงพยาบาล เหตุฉุกเฉิน การเดินทาง โทรศัพท์ ธนาคาร เที่ยวชม รถเช่า ของหาย ที่พักระยะยาว ไนต์ไลฟ์ ไปรษณีย์ ตั๋ว ร้านเสริมสวย ยิม ชายหาด บริการส่ง แตะ 🔊 เพื่อฟัง 🐢 เพื่อช้า ⭐ เพื่อบันทึก", "survAll": "ทั้งหมด · {n}", "survSaved": "⭐ บันทึกแล้ว · {n}", "survSearch": "ค้นหาภาษาอิตาลีหรือภาษาของคุณ...", "survClear": "ล้างการค้นหา", "survCount": "{n} ประโยค", "survCountOne": "1 ประโยค", "survEmptySearch": "ไม่พบประโยคที่ค้นหา ลองคำอื่นดู", "survEmptySaved": "ยังไม่มีประโยคที่บันทึก — แตะ ⭐ ที่ประโยคใดก็ได้", "survEmptyCat": "หมวดนี้ยังไม่มีประโยค", "dialTitle": "อิตาลีมาตรฐาน vs โรม · มิลาน · เนเปิลส์ · ซิซิลี — {rg} การเปรียบเทียบ", "dialSub": "อิตาลีมาตรฐานกับโรม · มิลาน · เนเปิลส์ · ซิซิลี ความหมายเดียวกัน คำพูดและเสียงต่างกัน", "dialAll": "ทั้งหมด · {n}", "dialMeaning": "ความหมาย", "dialEmpty": "ภูมิภาคนี้ยังไม่มีการเปรียบเทียบ", "dialUs": "มาตรฐาน", "textbookTitle": "ตำรา vs อิตาลีจริง — {tb} การ์ด", "textbookSub": "สิ่งที่ตำราสอน… และสิ่งที่เจ้าของภาษาพูดจริง ทุกประโยคเป็นต้นฉบับ", "textbookTextbook": "ตำรา", "textbookReal": "ชีวิตจริง", "quizTitle": "ควิซเอาตัวรอด 5 ระดับ", "quizSub": "ห้าระดับ แต่ละคำถาม 8 ข้อ: คำศัพท์ → คาเฟ่ & ช้อปปิ้ง → การเดินทางและโรงแรม → ภาษาอิตาลีในภูมิภาค → หนังสือเรียน vs ของจริง ข้อเสนอแนะทันทีและการ์ดผลลัพธ์ที่แชร์ได้", "quizLvBadge": "LV {n}", "quizLv1Name": "คำศัพท์", "quizLv2Name": "คาเฟ่ & ช้อปปิ้ง", "quizLv3Name": "ท่องเที่ยว & โรงแรม", "quizLv4Name": "ภาษาอิตาลีระดับภูมิภาค", "quizLv5Name": "ตำรา vs จริง", "quizLv1Desc": "8 ข้อ · คำนี้แปลว่าอะไร?", "quizLv2Desc": "8 ข้อ · สั่ง จ่าย ช้อปปิ้ง", "quizLv3Desc": "8 ข้อ · สนามบิน โรงแรม แท็กซี่", "quizLv4Desc": "คำถาม 8 ข้อ · คนในพื้นที่จะว่าอย่างไร?", "quizLv5Desc": "8 ข้อ · เจ้าของภาษาพูดจริงว่าอะไร?", "quizStart": "เริ่ม", "quizBest": "ดีที่สุด {s}/{n}", "quizNoBest": "ยังไม่ได้เล่น", "quizBack": "กลับไปหน้าระดับ", "quizQof": "{i} / {n}", "quizScore": "คะแนน {s}", "quizPromptMeaning": "แปลว่าอะไร?", "quizPromptPhrase": "สถานการณ์นี้ใช้ประโยคใด?", "quizPromptWord": "คำใดหมายถึง “{m}”?", "quizPromptRegional": "คน{r}จะพูดประโยคนี้ว่าอะไร?", "quizPromptTextbook": "เจ้าของภาษาจะพูดจริงว่าอะไร?", "quizCorrect": "ถูกต้อง! 🎉", "quizWrong": "เกือบถูก — ไฮไลต์คำตอบที่ถูกแล้ว", "quizNext": "ถัดไป →", "quizSeeResult": "ดูผลลัพธ์ →", "quizResultTitle": "ผ่านระดับแล้ว!", "quizResultScore": "ถูก {s} / {n}", "quizResultPerfect": "สมบูรณ์แบบ! พูดเหมือนคนท้องถิ่น", "quizResultGreat": "เยี่ยมเลย ภาษาอิตาลีของคุณกำลังเติบโตจริงๆ", "quizResultGood": "ทำได้ดี — ทบทวนการ์ด SAMPLE แล้วลองอีกครั้ง", "quizResultTry": "เริ่มต้นได้ดี — ดูแท็บอื่นแล้วกลับมาแข็งแกร่งขึ้น", "quizShare": "แชร์ผลลัพธ์", "quizShareCopied": "คัดลอกแล้ว!", "quizPlayAgain": "เล่นอีกครั้ง", "quizNextLevel": "ระดับถัดไป →", "quizAllLevels": "← ทุกระดับ", "quizShareTitle": "MalPop Italian — ควิซเอาตัวรอด", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "คะแนนเต็ม", "quizRankGreat": "เกือบสมบูรณ์แบบ", "quizRankGood": "พร้อมเที่ยว", "quizRankLow": "นักสำรวจมือใหม่", "proTitle": "MalPop Pro", "proSub": "ปลดล็อกทุกคำ ประโยค แพตเทิร์น การ์ดภูมิภาค การ์ดตำรา-vs-จริง ชุดโทน และประโยคริซแบบ PRO", "priceMonthly": "รายเดือน", "priceMonthlySub": "ยกเลิกได้ทุกเมื่อ", "priceYearly": "รายปี", "priceYearlySub": "ทดลอง 7 วันตอนเปิดตัว · $4.17/เดือน", "saveBadge": "ประหยัด 40%", "priceLifetime": "ตลอดชีพตอนเปิดตัว", "priceLifetimeSub": "ราคาเปิดตัว · เก็บไว้ตลอด", "perMo": "/เดือน", "perYr": "/ปี", "once": "ครั้งเดียว", "proCta": "Pro จะเปิดตอนเปิดตัวบน Google Play", "proFine": "หน้าเว็บตัวอย่างนี้เปิดให้ชม Pro จะปลดล็อกด้วยการชำระเงิน Google Play เมื่อแอปเปิดตัว", "proNoteGeneric": "รายการ PRO จะปลดล็อกด้วย MalPop Pro ตอนเปิดตัว ทุกอย่างที่ติด SAMPLE ดูได้เลยตอนนี้", "qaUnlock": "ดูตัวอย่าง QA: ปลดล็อกทั้งหมดในอุปกรณ์นี้", "qaLock": "ดูตัวอย่าง QA: ล็อกอีกครั้ง", "proUnlockedToast": "เปิดดูตัวอย่าง Pro แล้ว — ทุกอย่าง PRO ปลดล็อก", "proLockedToast": "ปิดดูตัวอย่าง Pro — กลับสู่ขีดจำกัด SAMPLE", "soonToast": "Pro จะเปิดตอนเปิดตัว — สนุกกับรายการ SAMPLE ไปก่อนนะ", "close": "ปิด", "footTerms": "เงื่อนไข: ตัวอย่างเพื่อการศึกษา รายการ SAMPLE เปิดให้ดู; PRO ปลดล็อกด้วย MalPop Pro ทุกประโยคเป็นเนื้อหาต้นฉบับ ไม่คัดลอกจากตำรา รายการ หรือสำนักพิมพ์ใด", "footPrivacy": "นโยบายความเป็นส่วนตัว", "footContact": "ติดต่อ", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Italian v2.1", "ttsUnsupported": "เบราว์เซอร์นี้ไม่รองรับเสียง — อ่านคู่มือออกเสียงออกเสียงดูนะ", "ttsNoVoice": "🔈 อุปกรณ์นี้ยังไม่มีเสียงสำหรับภาษานี้ — ใช้เสียงเริ่มต้นแทน เพิ่มเสียงได้ในการตั้งค่าอุปกรณ์", "loop3": "🔁 3 รอบ", "loop3Aria": "เล่น 3 ครั้ง: 1.0x, 0.8x, 1.0x", "loopStopAria": "หยุดเล่นซ้ำ", "gsearchTitle": "🔍 ค้นหาทั้งหมด", "gsearchPh": "ค้นหาภาษาอิตาลีหรือภาษาของคุณ...", "gsearchHint": "ตรงกัน {n} รายการในทุกแท็บ", "gsearchEmpty": "ไม่พบรายการ — ลองคำอื่นดู", "gsearchStart": "ค้นหาทั้งหมด {all} รายการในทุกแท็บ — พิมพ์คำในภาษาอิตาลีหรือภาษาของคุณ", "gsearchGo": "เปิดแท็บ", "gsPron": "🔤 เสียง", "gsVocab": "📚 คำศัพท์", "gsVibe": "🌡️ โทน", "gsRizz": "💘 ริซ", "gsPatterns": "🧩 แพตเทิร์น", "gsSurvival": "🧳 เอาตัวรอด", "gsRegional": "🌍 มาตรฐาน vs ภูมิภาค", "gsTextbook": "📚 ตำรา vs จริง", "srcPron": "เสียง", "srcVocab": "คำศัพท์", "srcSurvival": "เอาตัวรอด", "srcPatterns": "แพตเทิร์น", "srcVibe": "โทน", "srcRizz": "ริซ", "srcRegional": "มาตรฐาน vs ภูมิภาค", "srcTextbook": "ตำรา vs จริง", "srcQuiz": "ควิซ", "proNoteVocab": "คำ PRO ({vocP} จาก {voc}) ปลดล็อกด้วย MalPop Pro คำ SAMPLE {vocS} คำเปิดดูได้เลย", "proNoteVibe": "ชุดโทน PRO ({vbP} จาก {vb}) ปลดล็อกด้วย MalPop Pro ชุด SAMPLE {vbS} ชุด (ชุดแรกของแต่ละหมวด) เปิดดูได้เลย", "proNoteRizz": "เส้น Rizz PRO ({rzP} จาก {rz}) เปิดด้วย MalPop Pro {rzS} SAMPLE บรรทัด (2 ต่อกลุ่ม) เปิดอยู่ในขณะนี้", "proNotePatterns": "แพตเทิร์น PRO ({patP} จาก {pat}) ปลดล็อกด้วย MalPop Pro แพตเทิร์น SAMPLE {patS} เปิดดูได้เลย", "proNoteSurvival": "ประโยค PRO ({survP} จาก {surv}) ปลดล็อกด้วย MalPop Pro ประโยค SAMPLE {survS} (5–6 ต่อหมวด) เปิดดูได้เลย", "proNoteRegional": "การ์ดภูมิภาค PRO ({rgP} จาก {rg}) ปลดล็อกด้วย MalPop Pro การ์ด SAMPLE {rgS} (6 ต่อภูมิภาค) เปิดดูได้เลย", "proNoteTextbook": "การ์ดตำรา-vs-จริง PRO ({tbP} จาก {tb}) ปลดล็อกด้วย MalPop Pro การ์ด SAMPLE {tbS} เปิดดูได้เลย", "proF8t": "คำศัพท์ · แพตเทิร์น · เอาตัวรอด · ภูมิภาค · ตำรา vs จริง — ทุกการ์ด PRO", "proF8s": "รายการ SAMPLE เปิดดูได้เลย", "emgTitle": "หมายเลขฉุกเฉิน — แตะเพื่อโทร", "emg911": "สหรัฐอเมริกา · ตำรวจ · ดับเพลิง · รถพยาบาล", "emg999": "สหราชอาณาจักร · เหตุฉุกเฉิน (ตำรวจ · ดับเพลิง · รถพยาบาล)", "emg112": "ยุโรป · ฉุกเฉิน (112)", "emgNote": "แตะเพื่อโทรออกจากมือถือทันที หากคุณกำลังตกอยู่ในอันตราย ให้โทรหมายเลขฉุกเฉินในพื้นที่ก่อน", "ewTitle": "วอลเปเปอร์ฉุกเฉินสำหรับท่องเที่ยว 9:16", "ewSub": "ขนาดหน้าจอล็อก (1080×1920) มีหมายเลขฉุกเฉิน ข้อมูลแพ้อาหาร และที่อยู่โรงแรม บันทึกเป็น PNG", "ewPeanut": "ไม่ใส่ถั่วลิสง", "ewPork": "ไม่ใส่หมู", "ewShellfish": "ไม่ใส่อาหารทะเลมีเปลือก", "ewMild": "ไม่เผ็ด", "ewVeg": "มังสวิรัติ", "ewPlacePh": "โรงแรมหรือที่อยู่ (ไม่บังคับ)", "ewGen": "สร้างวอลเปเปอร์ · บันทึก PNG", "ewPreviewAlt": "ตัวอย่างวอลเปเปอร์ฉุกเฉิน", "ewSavedToast": "บันทึก PNG วอลเปเปอร์ฉุกเฉินแล้ว", "ewDownload": "บันทึก PNG", "ewShare": "แชร์", "ewShareTitle": "แชร์วอลเปเปอร์ฉุกเฉินสำหรับท่องเที่ยว", "pronCount": "{n} เสียง", "pronCountOne": "1 เสียง", "questAria": "คอร์สวันละ 3 นาที", "questTitle": "🔥 คอร์ส 3 นาทีวันนี้", "questProgress": "{n} / 3 เสร็จแล้ว", "questListen": "ฟัง 3 ครั้ง", "questSave": "บุ๊กมาร์กหรือทบทวน 1", "questQuiz": "ทำควิซ 1 ชุด", "questDoneMsg": "🎉 มาลป็อปปี้: คอร์ส 3 นาทีของวันนี้เสร็จแล้ว! เจอกันพรุ่งนี้", "questStreak": "🔥 ต่อเนื่อง {n} วัน", "questStreakZero": "🔥 เริ่มวันนี้", "questFreezeTitle": "ตั๋วแช่แข็งสตรีคสัปดาห์ละ 1 ครั้ง — เติมทุกวันจันทร์ และใช้ให้เองเมื่อขาด 1 วัน", "questWeekAria": "ปฏิทินเปลวไฟสัปดาห์นี้", "questDays": "จ,อ,พ,พฤ,ศ,ส,อา", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 ทบทวน", "questSrsDue": "ทบทวนวันนี้: {n}", "questNoDue": "ไม่มีทบทวนวันนี้", "srsKicker": "🔁 สมุดทบทวน · 1 · 3 · 7 · 14 วัน", "srsTitle": "เจอกันอีกครั้ง", "srsSub": "การ์ดที่ตอบผิดหรือบันทึกไว้จะกลับมาอีกครั้งในวันที่ مناسب — 1, 3, 7 และ 14 วันถัดไป", "srsEmptyTitle": "ยังไม่มีอะไรต้องทบทวน", "srsEmptyBody": "กด ＋ ทบทวนบนการ์ดใดก็ได้ หรือตอบควิซผิด — จะเข้ามาที่นี่อัตโนมัติ", "srsDue": "ทบทวนวันนี้: {n}", "srsTotal": "ในสมุดมี {n} ใบ", "srsProgress": "{i} / {n}", "srsShow": "ดูความหมาย", "srsGood": "จำได้ ✓", "srsForgot": "ยังไม่แน่ใจ ✗", "srsNext": "ทบทวนครั้งต่อไป: อีก {n} วัน", "srsWrongNote": "ไม่เป็นไร — พรุ่งนี้เจอกันอีก", "srsDoneTitle": "ทบทวนครบแล้ว!", "srsDoneBody": "วันนี้ทบทวน {n} ใบ", "srsClose": "เสร็จ", "srsMore": "ทบทวนต่อ", "srsLimit": "วันนี้ทบทวนไปแล้ว {n} ใบ — Pro ไม่จำกัด", "srsAdd": "＋ ทบทวน", "srsAdded": "✓ ทบทวน", "srsAddAria": "เพิ่มในสมุดทบทวน", "srsToast": "เพิ่มในสมุดทบทวนแล้ว — ทบทวนครั้งแรกใน 1 วัน", "srsAlready": "การ์ดนี้อยู่ในสมุดทบทวนแล้ว", "srsStep": "ขั้น {b}/4 · ครั้งต่อไปอีก {d} วัน", "srsFront": "นึกถึงความหมาย", "proNoteSrs": "สมุดทบทวน: ทบทวนได้สูงสุด 10 ใบ/วัน — Pro ไม่จำกัด", "proF9t": "สมุดทบทวน (1 · 3 · 7 · 14 วัน) — ไม่จำกัด", "proF9s": "ทบทวนได้ 10 ใบ/วัน · ไม่จำกัดด้วย Pro", "tqLaunch": "🌡️ ควิซ Vibe Lab", "tqKicker": "🌡️ Vibe Lab · ควิซระดับความสุภาพ", "tqTitle": "ประโยคนี้อยู่ระดับไหน?", "tqSub": "อ่านสถานการณ์ เลือกภาษาอิตาลีที่เหมาะสม — ผู้พลาดไปที่สมุดบันทึกทบทวนของคุณโดยตรง", "tqQTemp": "ประโยคนี้เป็นระดับไหน?", "tqQPick": "เลือกเส้นอิตาลีที่เหมาะกับอุณหภูมินี้", "tqSituation": "สถานการณ์", "tqCorrect": "ถูกต้อง!", "tqWrong": "เกือบถูก — ไฮไลต์คำตอบที่ถูกแล้ว", "tqWhy": "👃 จุดน้ำเสียง", "tqCompare": "ทั้ง 3 ระดับ", "tqSaveSet": "⭐ บันทึกชุดนี้", "tqSavedSet": "✓ บันทึกในทบทวนแล้ว", "tqNext": "ถัดไป →", "tqSeeResult": "ดูผลลัพธ์", "tqDoneTitle": "จบVibe Lab!", "tqDoneScore": "ถูก {s} จาก {n}", "tqDoneBest": "ดีที่สุดวันนี้: {n} / 5", "tqPractice": "ฝึกอีก 5 ข้อ (Pro)", "tqClose": "เสร็จ", "tqDaily": "วันนี้: {n} / 5 ข้อ · Pro ไม่จำกัด", "tqLimitTitle": "ทำครบ 5 ข้อของวันนี้แล้ว", "tqLimitBody": "Pro ปลดล็อกการฝึกไม่จำกัดในทั้ง {vb} สถานการณ์", "tqWrongAdded": "เพิ่มในสมุดทบทวนแล้ว", "tqSayIn": "พูดแบบ{level}ยังไง?", "tqProgress": "{i} / {n}", "tqSaveToast": "บันทึกในสมุดทบทวนแล้ว", "proNoteToneQuiz": "Tone Lab: วันละ 5 ข้อ — Pro ฝึกได้ไม่จำกัดในทั้ง {vb} ชุด", "proF10t": "ควิซ Vibe Lab — ไม่จำกัด", "proF10s": "วันละ 5 ข้อ · {vb} สถานการณ์ · ไม่จำกัดด้วย Pro", "micAria": "ค้นหาด้วยไมโครโฟน", "micStopAria": "หยุดไมโครโฟน", "micHint": "🎙️ พูดใส่ไมโครโฟนได้เลย", "micListening": "กำลังฟัง… พูดได้เลย", "micUnsupported": "เบราว์เซอร์นี้ไม่รองรับการค้นหาด้วยเสียง", "micDenied": "สิทธิ์ไมโครโฟนถูกปฏิเสธ", "micError": "ไมโครโฟนขัดข้อง — ลองอีกครั้ง", "micNoSpeech": "ฟังไม่ชัด — พูดใหม่อีกครั้ง", "micResultToast": "ค้นหาด้วยเสียง: “{q}”", "handsfreeBtn": "🎧 ฟังต่อเนื่องแบบแฮนด์ฟรี", "handsfreeStop": "หยุดโหมดแฮนด์ฟรี", "handsfreeNow": "กำลังเล่น · {i}/{n}", "handsfreeNextAria": "ประโยคถัดไป", "handsfreeCloseAria": "ปิดเครื่องเล่น", "handsfreeDone": "ฟังต่อเนื่องจบแล้ว! เก่งมาก", "handsfreeEmpty": "ไม่มีประโยคให้ฟังในรายการนี้", "handsfreeTrialToast": "ฟังตัวอย่าง 3 ประโยคครบแล้ว — Pro ฟังได้ไม่จำกัด", "proNoteMic": "🎙️ ค้นหาด้วยเสียงไมโครโฟนเป็นของ MalPop Pro — รองรับการรู้จำเสียง 10 ภาษาและเติมคำลงช่องค้นหาให้ทันที", "proNoteHandsfree": "🎧 ฟังต่อเนื่องแบบแฮนด์ฟรีไม่จำกัดใน Pro — รุ่น 일반ฟังตัวอย่าง 3 ประโยคแล้วเปิดแจ้งเตือน Pro", "klookTitle": "🎟️ ตั๋วท่องเที่ยวและทัวร์ · Klook", "klookSub": "รถไฟ Trenitalia และสนามบิน ตั๋วสถานที่ท่องเที่ยว ทัวร์แบบไปเช้าเย็นกลับ และ eSIM — จองล่วงหน้ากับ Klook", "klookBtn": "🎟️ จองผ่าน Klook ↗", "klookNote": "ลิงก์พันธมิตร: เราอาจได้รับค่าคอมมิชชั่นเล็กน้อยโดยคุณไม่ต้องจ่ายเพิ่ม", "vocLoading": "กำลังโหลดคำศัพท์…", "tabBusiness": "💼 ธุรกิจ ({bz})", "tabHumor": "😂 อารมณ์ขัน ({hm})", "tabLiteral": "🔄 แปลตรง→เป็นธรรมชาติ ({lt})", "tabConnectors": "🔗 คำเชื่อม ({gw})", "bizTitle": "ภาษาอิตาลีธุรกิจ — {bz} บรรทัด", "bizSub": "อีเมลและข้อความ การประชุมและการนำเสนอ การกำหนดเวลาและคำขอ การเจรจาต่อรองและชื่อเรื่อง — 5 หมวดหมู่ × 28 ฟัง บันทึก และทบทวน", "bizTipTag": "วิธีใช้", "proNoteBusiness": "ประโยค PRO ({bzP} จาก {bz}) ปลดล็อกด้วย MalPop Pro · SAMPLE {bzS} ประโยค (หมวดละ 4) ดูได้เลย", "humTitle": "อารมณ์ขันและความหมายแฝง — {hm}", "humSub": "สิ่งที่พวกเขาพูดเทียบกับสิ่งที่พวกเขาหมายถึงจริงๆ — ไม่เบา, พูดน้อย, ประชด, หยอกล้อและสำนวนพร้อมเคล็ดลับแบบ nunchi", "humSaid": "เขาพูดแบบนี้", "humLiteral": "ความหมายตรงตัว", "humReal": "ความหมายจริง", "humNunchi": "ทิปอ่านใจ", "proNoteHumor": "รายการ PRO ({hmP} จาก {hm}) ปลดล็อกด้วย MalPop Pro · SAMPLE {hmS} รายการ (หมวดละ 5) ดูได้เลย", "litTitle": "แปลตรง→ภาษาอิตาลีธรรมชาติ — {lt} คู่", "litSub": "❌ ตามตัวอักษรหรือตามตำราเรียนภาษาอิตาลี → ✅ ชาวอิตาลีโดยกำเนิดใช้จริงโดยมีเหตุผลบรรทัดเดียว", "litWrong": "แปลตรงตัว (ฟังดูแปลก)", "litRight": "ภาษาอิตาลีธรรมชาติ", "litWhy": "เหตุผล", "litCount": "{n} คู่", "litCountOne": "1 คู่", "proNoteLiteral": "คู่ PRO ({ltP} จาก {lt}) ปลดล็อกด้วย MalPop Pro · SAMPLE {ltS} คู่ (หมวดละ 4) ดูได้เลย", "connTitle": "คำกาว — {gw} แพ็ค", "connSub": "allora · quindi · boh · dai · comunque · figurati · tu vuoi / Lei vuole… {gw} ประโยคกาวคำที่มีความหมายบรรทัดเดียวเริ่มต้นและหนึ่งตัวอย่าง", "connGuideTitle": "🔗 คำกาวคืออะไร?", "connGuideBody": "เป็นคำ \"กาว\" ที่เชื่อมประโยคเข้าด้วยกัน เรียนรู้เพียงอย่างเดียวและคำพูดของคุณฟังดูเป็นธรรมชาติมากขึ้น", "connEasy": "ความหมายง่าย ๆ", "connExample": "ตัวอย่าง", "gwCount": "{n} คำ", "gwCountOne": "1 คำ", "proNoteConnectors": "คำกาว PRO ({gwP} จาก {gw}) เปิดด้วย MalPop Pro {gwS} คำตัวอย่าง (3 คำต่อหมวดหมู่) เปิดอยู่ในขณะนี้", "gsBusiness": "💼 ธุรกิจ", "gsHumor": "😂 อารมณ์ขัน", "gsLiteral": "🔄 ภาษาอิตาลีธรรมชาติ", "gsConnectors": "🔗 คำกาว", "srcBusiness": "ธุรกิจ", "srcHumor": "อารมณ์ขัน", "srcLiteral": "ภาษาอิตาลีธรรมชาติ", "srcConnectors": "กาวคำ", "emg113": "ตำรวจ (113)", "emg118": "รถพยาบาล · ฉุกเฉินทางการแพทย์ (118)"},
    "fr": {"wpText": "it.malpop.com · v2.1", "langAria": "Langue de l'apprenant", "searchBtn": "Rechercher", "searchAria": "Rechercher dans tous les onglets", "streakOne": "🔥 Série de 1 jour", "streakMany": "🔥 Série de {n} jours", "heroTitle": "Parlez un vrai italien,<br>une bulle à la fois.", "heroSub": "{pron} sons · {voc} vocabulaire · {vb} vibe · {rz} rizz · {pat} modèles · {surv} survie · {rg} régional · {tb} manuel vs réel · {bz} business · {hm} humour · {lt} naturel · {gw} mots collés", "phonTitle": "Phonétique facile", "phonSample": "Style « bwon-JOR-non »", "phonAria": "Phonétique facile", "tabPron": "🔤 Sons ({pron})", "tabVocab": "📚 Vocab ({voc})", "tabVibe": "🌡️ Vibe ({vb})", "tabPatterns": "🧩 Structures ({pat})", "tabSurvival": "🧳 Survie ({surv})", "tabRegional": "🌍 Standard vs régional ({rg})", "tabTextbook": "📚 Manuel vs Réel ({tb})", "tabQuiz": "🎮 Quiz · 5 NV", "tabAria": "Modes", "pronTitle": "Prononciation, accent et consonnes doubles — {pron} sons", "pronSub": "C/G · GN · GLI · SC · consonnes doubles · accent — avec 1.0x / 0.8x / 🔁 3x TTS.", "pronAll": "Tous · {n}", "pronIpa": "API", "pronSay": "Dis-le ainsi", "pronTip": "Comment faire le son", "pronEx": "Phrases d'exemple", "pronPick": "Touche une tuile de son pour l'entendre.", "pronFoot": "Astuce : n'essaie pas de dire chaque mot parfaitement — lie les mots comme un natif. Touche une tuile pour l'entendre à 1.0x ou 0.8x, ou en boucle 3 fois.", "pronG": "Groupe de sons", "vocTitle": "Vocabulaire - {voc} mots essentiels", "vocSub": "{voc} mots à haute fréquence dans 36 catégories. Appuyez sur 🔊 pour entendre le mot, puis l'exemple à 1,0x ou 0,8x. ⭐ enregistre pour plus tard.", "vocSearch": "Recherchez l'italien ou votre langue…", "vocAll": "Tous · {n}", "vocSaved": "⭐ Enregistrés · {n}", "vocCount": "{n} mots", "vocCountOne": "1 mot", "vocExLabel": "EXEMPLE", "vocEmptySearch": "Aucun mot ne correspond. Essaie un autre mot.", "vocEmptySaved": "Pas encore de mots enregistrés — touche ⭐ sur n'importe quel mot.", "vocEmptyCat": "Pas encore de mots dans cette catégorie.", "metaHint": "{s} SAMPLE · {p} PRO · touche 🔊 pour entendre", "sample": "SAMPLE", "pro": "PRO", "tipTag": "ASTUCE", "noteTag": "NOTE", "vibeTag": "VIBE", "listen": "Écouter 1.0x", "slow": "Lent 0.8x", "survLock": "🔒 Débloque avec MalPop Pro", "survSavedOn": "Enregistré dans ta liste ⭐", "survSavedOff": "Retiré des enregistrés", "survMore": "Voir plus · {n} restants", "starAria": "Enregistrer", "starAriaOn": "Retirer des enregistrés", "catAllDesc": "Toutes les catégories en une liste — filtre par situation ou cherche dans ta langue.", "catSavedDesc": "Tes éléments ⭐ restent sur cet appareil (localStorage).", "vibeTitle": "Vibe Slider — {vb} trios de température", "vibeSub": "Une situation à trois températures : décontracté → poli → formel. Fais glisser le curseur et écoute la différence.", "vibeSegAria": "Section Vibe", "vibeSegSlider": "🌡️ Curseur · {vb}", "vibeSegRizz": "💘 Rizz · {rz}", "rizzChip": "💘 Rizz · {rz}", "vibeCount": "{n} situations", "vibeCountOne": "1 situation", "vibeEmpty": "Pas encore de situations dans cette catégorie.", "vibeLvCasual": "Nv 1 · Décontracté", "vibeLvPolite": "Nv 2 · Poli", "vibeLvFormal": "Nv 3 · Formel", "vibeLvCasualSub": "amis · détendu", "vibeLvPoliteSub": "poli · quotidien", "vibeLvFormalSub": "formel · affaires", "vibeSliderAria": "Température : décontracté, poli ou formel", "rizzTitle": "💘 Compliments & ouvertures — {rz} phrases", "rizzSub": "Des compliments sains et des ouvertures en 3 ambiances : mignon · doux · chic. Chaque carte vous indique quand l'utiliser.", "rizzAll": "Toutes · {n}", "rizzSaved": "⭐ Enregistrées · {n}", "rizzCount": "{n} phrases", "rizzCountOne": "1 phrase", "rizzTip": "QUAND L'UTILISER", "rizzEmpty": "Pas encore de phrases dans cette vibe.", "vibeLabBtn": "🌡️ Quiz Vibe Lab", "patTitle": "Structures clés — {pat} formules", "patSub": "14 niveaux — débutant, voyage, politesse, argent et banque, logement et réparations, clinique et rendez-vous, plage et bord de mer, commandes et livraison, animaux, réseaux sociaux, sport et fitness, météo, études, papiers et démarches ({pat} formules). Changez le mot du creux et parlez — chaque structure vient avec deux exemples prêts à l'emploi.", "patPillAll": "Toutes · {n}", "patSearch": "Cherche une structure ou un exemple…", "patCount": "{n} structures", "patCountOne": "1 structure", "patSlotTag": "CASE", "patNuanceTag": "NUANCE", "patAllDesc": "Les trois niveaux dans une seule liste : filtrez par niveau ou effectuez une recherche en italien ou dans votre langue.", "patEmptySearch": "Aucune structure ne correspond. Essaie un autre mot.", "survTitle": "Survie en voyage — {surv} phrases", "survSub": "{surv} phrases dans 23 situations réelles : aéroport, immigration, hôtel, restaurant, taxi, café, shopping, hôpital, urgence, transport, téléphone, banque, visites, voiture, objets perdus, long séjour, vie nocturne, poste, billets, salon, salle de sport, plage, livraison. Appuyez sur 🔊 pour écouter, 🐢 pour ralentir, ⭐ pour enregistrer.", "survAll": "Toutes · {n}", "survSaved": "⭐ Enregistrées · {n}", "survSearch": "Recherchez l'italien ou votre langue…", "survClear": "Effacer la recherche", "survCount": "{n} phrases", "survCountOne": "1 phrase", "survEmptySearch": "Aucune phrase ne correspond. Essaie un autre mot.", "survEmptySaved": "Pas encore de phrases enregistrées — touche ⭐ sur n'importe quelle phrase.", "survEmptyCat": "Pas encore de phrases dans cette catégorie.", "dialTitle": "Italien standard vs Rome · Milan · Naples · Sicile — {rg} comparaisons", "dialSub": "Standard italien contre Rome · Milan · Naples · Sicile. Même sens, mots et sons différents.", "dialAll": "Toutes · {n}", "dialMeaning": "Ce que ça veut dire", "dialEmpty": "Pas encore de comparaisons dans cette région.", "dialUs": "Norme", "textbookTitle": "Manuel vs italien réel — {tb} cartes", "textbookSub": "Ce que le manuel enseigne… et ce que disent vraiment les natifs. Uniquement des phrases originales.", "textbookTextbook": "Manuel", "textbookReal": "Vie réelle", "quizTitle": "Quiz de survie · 5 niveaux", "quizSub": "Cinq niveaux, 8 questions chacun : vocabulaire → café et shopping → voyage et hôtel → italien régional → manuel vs réel. Commentaires instantanés et carte de résultats partageable.", "quizLvBadge": "NV {n}", "quizLv1Name": "Vocabulaire", "quizLv2Name": "Café et achats", "quizLv3Name": "Voyage et hôtels", "quizLv4Name": "Italien régional", "quizLv5Name": "Manuel vs Réel", "quizLv1Desc": "8 questions · que veut dire ce mot ?", "quizLv2Desc": "8 questions · commander, payer, acheter", "quizLv3Desc": "8 questions · aéroports, hôtels et taxis", "quizLv4Desc": "8 questions · que dirait un local ?", "quizLv5Desc": "8 questions · que dirait vraiment un natif ?", "quizStart": "Commencer", "quizBest": "Meilleur {s}/{n}", "quizNoBest": "Pas encore joué", "quizBack": "Retour aux niveaux", "quizQof": "{i} / {n}", "quizScore": "Score {s}", "quizPromptMeaning": "Qu'est-ce que ça veut dire ?", "quizPromptPhrase": "Quelle phrase utilises-tu ici ?", "quizPromptWord": "Quel mot veut dire « {m} » ?", "quizPromptRegional": "Comment dirait quelqu'un de {r} ?", "quizPromptTextbook": "Que dirait vraiment un natif ?", "quizCorrect": "Correct ! 🎉", "quizWrong": "Presque — la bonne réponse est surlignée.", "quizNext": "Suivant →", "quizSeeResult": "Voir le résultat →", "quizResultTitle": "Niveau terminé !", "quizResultScore": "{s} / {n} correctes", "quizResultPerfect": "Parfait ! Tu parles comme un local.", "quizResultGreat": "Super, votre italien grandit vraiment.", "quizResultGood": "Bien joué — revois les cartes SAMPLE et réessaie.", "quizResultTry": "Bon début — explore l'onglet et reviens plus fort.", "quizShare": "Partager le résultat", "quizShareCopied": "Copié dans le presse-papiers !", "quizPlayAgain": "Rejouer", "quizNextLevel": "Niveau suivant →", "quizAllLevels": "← Tous les niveaux", "quizShareTitle": "MalPop Italian — Quiz de survie", "quizShareLine": "{lv} {name} : {s}/{n}", "quizRankPerfect": "Score parfait", "quizRankGreat": "Presque parfait", "quizRankGood": "Prêt pour le voyage", "quizRankLow": "Explorateur débutant", "proTitle": "MalPop Pro", "proSub": "Débloque chaque mot, phrase, structure, carte régionale, carte manuel-vs-réel, set de vibe et phrase rizz PRO.", "priceMonthly": "Mensuel", "priceMonthlySub": "Résiliable à tout moment", "priceYearly": "Annuel", "priceYearlySub": "Essai 7 jours au lancement · 4,17 $/mois", "saveBadge": "ÉCONOMISE 40 %", "priceLifetime": "À vie au lancement", "priceLifetimeSub": "Prix de lancement · pour toujours", "perMo": "/mois", "perYr": "/an", "once": "une fois", "proCta": "Pro s'ouvre au lancement sur Google Play", "proFine": "Cet aperçu web est ouvert à la navigation. Pro se débloque avec le paiement Google Play au lancement de l'app.", "proNoteGeneric": "Les éléments PRO se débloquent avec MalPop Pro au lancement. Tout ce qui est marqué SAMPLE est à explorer dès maintenant.", "qaUnlock": "Aperçu QA : tout débloquer sur cet appareil", "qaLock": "Aperçu QA : verrouiller à nouveau", "proUnlockedToast": "Aperçu Pro activé — tous les éléments PRO sont débloqués.", "proLockedToast": "Aperçu Pro désactivé — limites SAMPLE rétablies.", "soonToast": "Pro s'ouvre au lancement — profite des SAMPLE pour l'instant.", "close": "Fermer", "footTerms": "Conditions : aperçu éducatif. Les éléments SAMPLE sont ouverts ; les PRO se débloquent avec MalPop Pro. Toutes les phrases sont originales, non copiées de manuels, d'émissions ou d'éditeurs.", "footPrivacy": "Politique de confidentialité", "footContact": "Contact", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Italian v2.1", "ttsUnsupported": "La voix n'est pas disponible sur ce navigateur — lis le guide de prononciation à voix haute.", "ttsNoVoice": "🔈 Aucune voix pour cette langue sur cet appareil pour l'instant — la voix par défaut est utilisée. Tu peux ajouter des voix dans les réglages de l'appareil.", "loop3": "🔁 3x", "loop3Aria": "Lire 3 fois : 1.0x, 0.8x, 1.0x", "loopStopAria": "Arrêter la répétition", "gsearchTitle": "🔍 Chercher partout", "gsearchPh": "Recherchez l'italien ou votre langue…", "gsearchHint": "{n} résultats dans tous les onglets", "gsearchEmpty": "Aucun résultat — essaie un autre mot.", "gsearchStart": "Recherchez tous les {all} éléments dans chaque onglet : saisissez un mot en italien ou dans votre langue.", "gsearchGo": "Ouvrir l'onglet", "gsPron": "🔤 Sons", "gsVocab": "📚 Vocab", "gsVibe": "🌡️ Vibe", "gsRizz": "💘 Rizz", "gsPatterns": "🧩 Structures", "gsSurvival": "🧳 Survie", "gsRegional": "🌍 Standard vs régional", "gsTextbook": "📚 Manuel vs Réel", "srcPron": "Sons", "srcVocab": "Vocab", "srcSurvival": "Survie", "srcPatterns": "Structures", "srcVibe": "Vibe", "srcRizz": "Rizz", "srcRegional": "Standard vs régional", "srcTextbook": "Manuel vs Réel", "srcQuiz": "Quiz", "proNoteVocab": "Les mots PRO ({vocP} sur {voc}) se débloquent avec MalPop Pro. {vocS} mots SAMPLE sont ouverts maintenant.", "proNoteVibe": "Les sets de vibe PRO ({vbP} sur {vb}) se débloquent avec MalPop Pro. {vbS} sets SAMPLE — le premier de chaque catégorie — sont ouverts maintenant.", "proNoteRizz": "Les lignes PRO rizz ({rzP} de {rz}) s'ouvrent avec MalPop Pro. Les lignes d'échantillons {rzS} (2 par groupe) sont ouvertes en ce moment.", "proNotePatterns": "Les structures PRO ({patP} sur {pat}) se débloquent avec MalPop Pro. {patS} structures SAMPLE sont ouvertes maintenant.", "proNoteSurvival": "Les phrases PRO ({survP} sur {surv}) se débloquent avec MalPop Pro. {survS} phrases SAMPLE — 5–6 par catégorie — sont ouvertes maintenant.", "proNoteRegional": "Les cartes régionales PRO ({rgP} sur {rg}) se débloquent avec MalPop Pro. {rgS} cartes SAMPLE — 6 par région — sont ouvertes maintenant.", "proNoteTextbook": "Les cartes manuel-vs-réel PRO ({tbP} sur {tb}) se débloquent avec MalPop Pro. {tbS} cartes SAMPLE sont ouvertes maintenant.", "proF8t": "Vocab · Structures · Survie · Régions · Manuel vs Réel — chaque carte PRO", "proF8s": "Les éléments SAMPLE sont ouverts maintenant", "emgTitle": "Numéros d'urgence — touchez pour appeler", "emg911": "États-Unis · Police · Pompiers · Ambulance", "emg999": "Royaume-Uni · Urgence (Police · Pompiers · Ambulance)", "emg112": "Europe · Urgences (112)", "emgNote": "Touchez pour appeler depuis votre téléphone. Si vous êtes en danger maintenant, appelez d'abord le numéro d'urgence local.", "ewTitle": "Fond d'écran d'urgence de voyage 9:16", "ewSub": "Format écran de verrouillage (1080×1920) avec les numéros d'urgence, vos allergies et l'adresse de l'hôtel — enregistré en PNG.", "ewPeanut": "Sans arachides", "ewPork": "Sans porc", "ewShellfish": "Sans crustacés", "ewMild": "Peu épicé", "ewVeg": "Végétarien", "ewPlacePh": "Hôtel ou adresse (facultatif)", "ewGen": "Créer le fond · enregistrer PNG", "ewPreviewAlt": "Aperçu du fond d'urgence", "ewSavedToast": "Fond d'urgence PNG enregistré.", "ewDownload": "Enregistrer PNG", "ewShare": "Partager", "ewShareTitle": "Partager le fond d'urgence de voyage", "pronCount": "{n} sons", "pronCountOne": "1 son", "questAria": "Cours quotidien de 3 minutes", "questTitle": "🔥 Cours de 3 minutes du jour", "questProgress": "{n} / 3 terminés", "questListen": "Écouter 3×", "questSave": "Favori ou révision 1", "questQuiz": "Terminer 1 quiz", "questDoneMsg": "🎉 Malpopi : cours de 3 minutes terminé ! À demain.", "questStreak": "🔥 Série de {n} jours", "questStreakZero": "🔥 Commence aujourd'hui", "questFreezeTitle": "Gel hebdomadaire de série — rechargé chaque lundi, utilisé automatiquement si tu manques un jour", "questWeekAria": "Calendrier des flammes de la semaine", "questDays": "L,M,M,J,V,S,D", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 Révision", "questSrsDue": "Révision du jour : {n}", "questNoDue": "Rien à réviser", "srsKicker": "🔁 CARNET DE RÉVISION · 1 · 3 · 7 · 14 JOURS", "srsTitle": "On se revoit", "srsSub": "Les cartes ratées ou enregistrées reviennent le bon jour — 1, 3, 7 et 14 jours après.", "srsEmptyTitle": "Rien à réviser pour l'instant", "srsEmptyBody": "Appuie sur ＋ Révision sur une carte, ou rate une question de quiz — ça arrive ici tout seul.", "srsDue": "Révision du jour : {n}", "srsTotal": "{n} dans ton carnet", "srsProgress": "{i} / {n}", "srsShow": "Voir le sens", "srsGood": "Je m'en souviens ✓", "srsForgot": "Pas encore ✗", "srsNext": "Prochaine révision : dans {n} jour(s)", "srsWrongNote": "Pas grave — on se revoit demain.", "srsDoneTitle": "Révision terminée !", "srsDoneBody": "{n} cartes révisées aujourd'hui.", "srsClose": "Terminé", "srsMore": "Réviser encore", "srsLimit": "Tu as révisé {n} cartes aujourd'hui — avec Pro, c'est illimité.", "srsAdd": "＋ Révision", "srsAdded": "✓ Révision", "srsAddAria": "Ajouter au carnet de révision", "srsToast": "Ajouté au carnet de révision — première révision dans 1 jour.", "srsAlready": "Cette carte est déjà dans ton carnet de révision.", "srsStep": "Étape {b}/4 · prochaine dans {d} jours", "srsFront": "Rappelle-toi le sens", "proNoteSrs": "Carnet de révision : jusqu'à 10 révisions par jour — illimité avec Pro.", "proF9t": "Carnet de révision (1 · 3 · 7 · 14 jours) — illimité", "proF9s": "10 révisions par jour à essayer · illimité avec Pro", "tqLaunch": "🌡️ Quiz du Vibe Lab", "tqKicker": "🌡️ LABO TON · QUIZ DE TEMPÉRATURE", "tqTitle": "À quelle température ?", "tqSub": "Lisez la situation, choisissez le bon italien – les échecs vont directement dans votre carnet de révision.", "tqQTemp": "Quelle est la température de cette phrase ?", "tqQPick": "Choisissez la ligne italienne qui correspond à cette température", "tqSituation": "Situation", "tqCorrect": "Correct !", "tqWrong": "Presque — la bonne réponse est surlignée.", "tqWhy": "👃 Point nuance", "tqCompare": "Les 3 températures", "tqSaveSet": "⭐ Enregistrer ce trio", "tqSavedSet": "✓ Enregistré en révision", "tqNext": "Suivant →", "tqSeeResult": "Voir le résultat", "tqDoneTitle": "Vibe Lab terminé !", "tqDoneScore": "{s} / {n} correctes", "tqDoneBest": "Meilleur du jour : {n} / 5", "tqPractice": "S'entraîner sur 5 de plus (Pro)", "tqClose": "Terminé", "tqDaily": "Aujourd'hui : {n} / 5 répondues · Pro illimité", "tqLimitTitle": "Tu as terminé les 5 questions du jour", "tqLimitBody": "Pro débloque des séries illimitées sur les {vb} situations.", "tqWrongAdded": "Ajouté à ton carnet de révision.", "tqSayIn": "On le dit comment en {level} ?", "tqProgress": "{i} / {n}", "tqSaveToast": "Enregistré dans le carnet de révision.", "proNoteToneQuiz": "Tone Lab : 5 questions par jour — Pro ajoute un entraînement illimité sur les {vb} séries.", "proF10t": "Quiz du Vibe Lab — entraînement illimité", "proF10s": "5 questions par jour · {vb} situations · illimité avec Pro", "micAria": "Rechercher au micro", "micStopAria": "Arrêter le micro", "micHint": "🎙️ Parlez au micro", "micListening": "J'écoute… parlez", "micUnsupported": "Ce navigateur ne prend pas en charge la recherche vocale.", "micDenied": "L'accès au micro a été refusé.", "micError": "Erreur de micro — réessayez.", "micNoSpeech": "Je n'ai rien entendu — réessayez.", "micResultToast": "Recherche vocale : « {q} »", "handsfreeBtn": "🎧 Écoute mains libres", "handsfreeStop": "Arrêter mains libres", "handsfreeNow": "Lecture en cours · {i}/{n}", "handsfreeNextAria": "Suivant", "handsfreeCloseAria": "Fermer le lecteur", "handsfreeDone": "Écoute terminée ! Bravo.", "handsfreeEmpty": "Aucune phrase à écouter dans cette liste.", "handsfreeTrialToast": "Les 3 phrases d'essai sont finies — Pro, c'est illimité.", "proNoteMic": "🎙️ La recherche vocale est réservée à MalPop Pro — la reconnaissance vocale en 10 langues remplit le champ de recherche.", "proNoteHandsfree": "🎧 L'écoute mains libres est illimitée avec Pro — sans Pro, 3 phrases d'essai puis l'annonce Pro s'ouvre.", "klookTitle": "🎟️ Billets de voyage et circuits · Klook", "klookSub": "Trains Trenitalia et aéroport, billets d’attractions, excursions et eSIM — réservez sur Klook.", "klookBtn": "🎟️ Réservez sur Klook ↗", "klookNote": "Lien d'affiliation : nous pouvons percevoir une petite commission sans surcoût pour vous.", "vocLoading": "Chargement des mots…", "tabBusiness": "💼 Affaires ({bz})", "tabHumor": "😂 Humour ({hm})", "tabLiteral": "🔄 Littéral→Naturel ({lt})", "tabConnectors": "🔗 Mots de liaison ({gw})", "bizTitle": "Italien des affaires — lignes {bz}", "bizSub": "E-mails et messages, réunions et présentations, planification et demandes, négociation et titres — 5 catégories × 28. Écoutez, enregistrez et révisez.", "bizTipTag": "Mode d'emploi", "proNoteBusiness": "Les phrases PRO ({bzP} sur {bz}) s'ouvrent avec MalPop Pro. Les {bzS} SAMPLE (4 par catégorie) sont visibles.", "humTitle": "Humour et sous-entendus — {hm}", "humSub": "Ce qu'ils disent par rapport à ce qu'ils veulent vraiment dire : non doux, euphémisme, ironie, plaisanteries et expressions idiomatiques, avec une pointe de nunchi.", "humSaid": "Ils disent", "humLiteral": "Sens littéral", "humReal": "Vrai sens", "humNunchi": "Clé de lecture", "proNoteHumor": "Les fiches PRO ({hmP} sur {hm}) s'ouvrent avec MalPop Pro. Les {hmS} SAMPLE (5 par catégorie) sont visibles.", "litTitle": "Littéral → naturel — {lt} paires", "litSub": "❌ l'italien littéral ou manuel → ✅ que les italiens naturels utilisent réellement, avec une raison d'une seule ligne.", "litWrong": "Littéral (bizarre)", "litRight": "Italien naturel", "litWhy": "Pourquoi", "litCount": "{n} paires", "litCountOne": "1 paire", "proNoteLiteral": "Les paires PRO ({ltP} sur {lt}) s'ouvrent avec MalPop Pro. Les {ltS} SAMPLE (4 par catégorie) sont visibles.", "connTitle": "Mots à coller — pack {gw}", "connSub": "allora · quindi · boh · dai · comunque · figurati · tu vuoi / Lei vuole… {gw} phrase colle des mots avec un sens débutant sur une ligne et un exemple.", "connGuideTitle": "🔗 Que sont les mots collants ?", "connGuideBody": "Ce sont les mots « colles » qui relient les phrases entre elles. Apprenez-en un seul et votre discours semble beaucoup plus naturel.", "connEasy": "En clair", "connExample": "Exemple", "gwCount": "{n}", "gwCountOne": "1", "proNoteConnectors": "Les mots de colle PRO ({gwP} sur {gw}) s'ouvrent avec MalPop Pro. Les exemples de mots {gwS} (3 par catégorie) sont ouverts en ce moment.", "gsBusiness": "💼 Affaires", "gsHumor": "😂 Humour", "gsLiteral": "🔄 Italien naturel", "gsConnectors": "🔗 Coller des mots", "srcBusiness": "Affaires", "srcHumor": "Humour", "srcLiteral": "Italien naturel", "srcConnectors": "Coller des mots", "emg113": "Police (113)", "emg118": "Ambulance · Urgences médicales (118)"},
    "de": {"wpText": "it.malpop.com · v2.1", "langAria": "Lernsprache", "searchBtn": "Suchen", "searchAria": "Alle Tabs durchsuchen", "streakOne": "🔥 1 Tag in Folge", "streakMany": "🔥 {n} Tage in Folge", "heroTitle": "Sprich echtes Italienisch,<br>ein Pop nach dem anderen.", "heroSub": "{pron} klingt · {voc} vocab · {vb} vibe · {rz} rizz · {pat} patterns · {surv} überleben · {rg} regional · {tb} textbook vs real · {bz} business · {hm} humor · {lt} natürlich · {gw} klebewörter", "phonTitle": "Einfache Lautschrift", "phonSample": "„bwon-JOR-no“-Stil", "phonAria": "Einfache Lautschrift", "tabPron": "🔤 Laute ({pron})", "tabVocab": "📚 Vokabeln ({voc})", "tabVibe": "🌡️ Vibe ({vb})", "tabPatterns": "🧩 Muster ({pat})", "tabSurvival": "🧳 Überleben ({surv})", "tabRegional": "🌍 Standard vs regional ({rg})", "tabTextbook": "📚 Lehrbuch vs Realität ({tb})", "tabQuiz": "🎮 Quiz · 5 Stufen", "tabAria": "Modi", "pronTitle": "Aussprache, Betonung & Doppelkonsonanten – {pron} Laute", "pronSub": "C/G · GN · GLI · SC · Doppelkonsonanten · Betonung – mit 1.0x / 0.8x / 🔁 3x TTS.", "pronAll": "Alle · {n}", "pronIpa": "IPA", "pronSay": "So sprichst du es", "pronTip": "Wie der Laut entsteht", "pronEx": "Beispielsätze", "pronPick": "Tippe auf eine Lautkachel, um sie zu hören.", "pronFoot": "Tipp: Versuche nicht jedes Wort perfekt zu sagen — verbinde die Wörter wie ein Muttersprachler. Tippe eine Kachel an, um sie bei 1.0x oder 0.8x zu hören, oder 3× in Schleife.", "pronG": "Lautgruppe", "vocTitle": "Vokabeln – {voc} wesentliche Wörter", "vocSub": "{voc} hochfrequente Wörter in 36 Kategorien. Tippen Sie auf 🔊, um das Wort zu hören, und dann auf das Beispiel mit 1,0x oder 0,8x. ⭐ speichert für später.", "vocSearch": "Suchen Sie Italienisch oder Ihre Sprache…", "vocAll": "Alle · {n}", "vocSaved": "⭐ Gespeichert · {n}", "vocCount": "{n} Wörter", "vocCountOne": "1 Wort", "vocExLabel": "BEISPIEL", "vocEmptySearch": "Keine Wörter gefunden. Versuche ein anderes Wort.", "vocEmptySaved": "Noch keine gespeicherten Wörter — tippe bei einem Wort auf ⭐.", "vocEmptyCat": "Noch keine Wörter in dieser Kategorie.", "metaHint": "{s} SAMPLE · {p} PRO · 🔊 antippen zum Hören", "sample": "SAMPLE", "pro": "PRO", "tipTag": "TIPP", "noteTag": "NOTIZ", "vibeTag": "VIBE", "listen": "Hören 1.0x", "slow": "Langsam 0.8x", "survLock": "🔒 Mit MalPop Pro freischalten", "survSavedOn": "In deiner Liste gespeichert ⭐", "survSavedOff": "Aus Gespeichertem entfernt", "survMore": "Mehr zeigen · {n} übrig", "starAria": "Speichern", "starAriaOn": "Aus Gespeichertem entfernen", "catAllDesc": "Alle Kategorien in einer Liste — filtere nach Situation oder suche in deiner Sprache.", "catSavedDesc": "Deine ⭐-Einträge bleiben auf diesem Gerät (localStorage).", "vibeTitle": "Vibe Slider — {vb} Temperatur-Trios", "vibeSub": "Eine Situation in drei Temperaturen: locker → höflich → formell. Ziehe den Regler und höre den Unterschied.", "vibeSegAria": "Vibe-Bereich", "vibeSegSlider": "🌡️ Regler · {vb}", "vibeSegRizz": "💘 Rizz · {rz}", "rizzChip": "💘 Rizz · {rz}", "vibeCount": "{n} Situationen", "vibeCountOne": "1 Situation", "vibeEmpty": "Noch keine Situationen in dieser Kategorie.", "vibeLvCasual": "Stufe 1 · Locker", "vibeLvPolite": "Stufe 2 · Höflich", "vibeLvFormal": "Stufe 3 · Formell", "vibeLvCasualSub": "Freunde · entspannt", "vibeLvPoliteSub": "höflich · Alltag", "vibeLvFormalSub": "formell · Business", "vibeSliderAria": "Temperatur: locker, höflich oder formell", "rizzTitle": "💘 Komplimente & Opener — {rz} Zeilen", "rizzSub": "Wholesome compliments and openers in 3 vibes: cute · smooth · classy. Auf jeder Karte erfahren Sie, wann Sie sie verwenden müssen.", "rizzAll": "Alle · {n}", "rizzSaved": "⭐ Gespeichert · {n}", "rizzCount": "{n} Zeilen", "rizzCountOne": "1 Zeile", "rizzTip": "WANN NUTZEN", "rizzEmpty": "Noch keine Zeilen in diesem Vibe.", "vibeLabBtn": "🌡️ Vibe-Lab-Quiz", "patTitle": "Kernmuster — {pat} Formeln", "patSub": "14 Stufen — Anfänger, Reisen, höflich, Geld & Bank, Wohnen & Reparaturen, Praxis & Arztbesuch, Strand & Meer, Bestellung & Lieferung, Haustiere, Soziale Medien, Sport & Fitness, Wetter, Lernen, Dokumente & Ämter ({pat} Formeln). Setze die Wörter in die Lücken und sprich — jede Formel kommt mit zwei einsatzbereiten Beispielen.", "patPillAll": "Alle · {n}", "patSearch": "Muster oder Beispiele suchen…", "patCount": "{n} Muster", "patCountOne": "1 Muster", "patSlotTag": "LÜCKE", "patNuanceTag": "NUANCE", "patAllDesc": "Alle drei Ebenen in einer Liste – filtern Sie nach Ebene oder suchen Sie auf Italienisch oder Ihrer Sprache.", "patEmptySearch": "Keine Muster gefunden. Versuche ein anderes Wort.", "survTitle": "Reise-Überleben — {surv} Sätze", "survSub": "{surv}-Sätze in 23 realen Situationen – Flughafen, Einwanderung, Hotel, Restaurant, Taxi, Café, Einkaufen, Krankenhaus, Notfall, Transport, Telefon, Bank, Besichtigung, Mietwagen, Fundbüro, Langzeitaufenthalt, Nachtleben, Post, Tickets, Salon, Fitnessstudio, Strand, Lieferung. Tippen Sie zum Anhören auf 🔊, zum Langsamhören auf 🐢 und zum Speichern auf ⭐.", "survAll": "Alle · {n}", "survSaved": "⭐ Gespeichert · {n}", "survSearch": "Suchen Sie Italienisch oder Ihre Sprache…", "survClear": "Suche löschen", "survCount": "{n} Sätze", "survCountOne": "1 Satz", "survEmptySearch": "Keine Sätze gefunden. Versuche ein anderes Wort.", "survEmptySaved": "Noch keine gespeicherten Sätze — tippe bei einem Satz auf ⭐.", "survEmptyCat": "Noch keine Sätze in dieser Kategorie.", "dialTitle": "Standarditalienisch vs Rom · Mailand · Neapel · Sizilien – {rg} Vergleiche", "dialSub": "Standard Italienisch gegen Rom · Mailand · Neapel · Sizilien. Gleiche Bedeutung, unterschiedliche Wörter – und Klänge.", "dialAll": "Alle · {n}", "dialMeaning": "Was es bedeutet", "dialEmpty": "Noch keine Vergleiche in dieser Region.", "dialUs": "Standard", "textbookTitle": "Lehrbuch vs echtes Italienisch – {tb} Karten", "textbookSub": "Was das Lehrbuch lehrt… und was Muttersprachler wirklich sagen. Nur eigene Sätze.", "textbookTextbook": "Lehrbuch", "textbookReal": "Echte Welt", "quizTitle": "Überlebens-Quiz · 5 Stufen", "quizSub": "Fünf Niveaus, jeweils 8 Fragen: Vokabeln → Café & Einkaufen → Reisen & Hotel → regionales Italienisch → Lehrbuch vs. Real. Sofortiges Feedback und eine gemeinsam nutzbare Ergebniskarte.", "quizLvBadge": "STUFE {n}", "quizLv1Name": "Wortschatz", "quizLv2Name": "Café & Einkaufen", "quizLv3Name": "Reise & Hotels", "quizLv4Name": "Regionales Italienisch", "quizLv5Name": "Lehrbuch vs Realität", "quizLv1Desc": "8 Fragen · was bedeutet dieses Wort?", "quizLv2Desc": "8 Fragen · bestellen, zahlen, einkaufen", "quizLv3Desc": "8 Fragen · Flughäfen, Hotels und Taxis", "quizLv4Desc": "8 Fragen · Was würde ein Einheimischer sagen?", "quizLv5Desc": "8 Fragen · was würde ein Muttersprachler wirklich sagen?", "quizStart": "Start", "quizBest": "Bestes {s}/{n}", "quizNoBest": "Noch nicht gespielt", "quizBack": "Zurück zu den Stufen", "quizQof": "{i} / {n}", "quizScore": "Punkte {s}", "quizPromptMeaning": "Was bedeutet das?", "quizPromptPhrase": "Welchen Satz nutzt du hier?", "quizPromptWord": "Welches Wort bedeutet „{m}“?", "quizPromptRegional": "Wie würde jemand aus {r} das sagen?", "quizPromptTextbook": "Was würde ein Muttersprachler wirklich sagen?", "quizCorrect": "Richtig! 🎉", "quizWrong": "Fast — die richtige Antwort ist markiert.", "quizNext": "Weiter →", "quizSeeResult": "Ergebnis ansehen →", "quizResultTitle": "Stufe geschafft!", "quizResultScore": "{s} / {n} richtig", "quizResultPerfect": "Perfekt! Du sprichst wie ein Einheimischer.", "quizResultGreat": "Großartig – Ihr Italienisch wächst wirklich.", "quizResultGood": "Gut gemacht — schau dir die SAMPLE-Karten an und versuche es noch einmal.", "quizResultTry": "Guter Start — schau dich im Tab um und komm stärker zurück.", "quizShare": "Ergebnis teilen", "quizShareCopied": "In die Zwischenablage kopiert!", "quizPlayAgain": "Nochmal spielen", "quizNextLevel": "Nächste Stufe →", "quizAllLevels": "← Alle Stufen", "quizShareTitle": "MalPop Italian — Survival-Quiz", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "Perfekte Punktzahl", "quizRankGreat": "Fast perfekt", "quizRankGood": "Reisebereit", "quizRankLow": "Neuling-Entdecker", "proTitle": "MalPop Pro", "proSub": "Schalte jedes PRO-Wort, jeden Satz, jedes Muster, jede Regionskarte, Lehrbuch-vs-Realität-Karte, jedes Vibe-Set und jede Rizz-Zeile frei.", "priceMonthly": "Monatlich", "priceMonthlySub": "Jederzeit kündbar", "priceYearly": "Jährlich", "priceYearlySub": "7 Tage Test zum Start · 4,17 $/Monat", "saveBadge": "40 % SPAREN", "priceLifetime": "Start-Lebenslang", "priceLifetimeSub": "Startpreis · für immer behalten", "perMo": "/Monat", "perYr": "/Jahr", "once": "einmalig", "proCta": "Pro öffnet zum Start auf Google Play", "proFine": "Diese Web-Vorschau ist zum Stöbern offen. Pro wird beim App-Start über Google Play bezahlt freigeschaltet.", "proNoteGeneric": "PRO-Elemente werden zum Start mit MalPop Pro freigeschaltet. Alles mit SAMPLE ist jetzt für dich offen.", "qaUnlock": "QA-Vorschau: alles auf diesem Gerät freischalten", "qaLock": "QA-Vorschau: wieder sperren", "proUnlockedToast": "Pro-Vorschau an — alle PRO-Elemente sind frei.", "proLockedToast": "Pro-Vorschau aus — SAMPLE-Grenzen wiederhergestellt.", "soonToast": "Pro öffnet zum Start — genieße bis dahin die SAMPLE-Elemente.", "close": "Schließen", "footTerms": "Bedingungen: Bildungsvorschau. SAMPLE-Elemente sind offen; PRO-Elemente werden mit MalPop Pro freigeschaltet. Alle Sätze sind eigene Inhalte, nicht aus Lehrbüchern, Sendungen oder Verlagen kopiert.", "footPrivacy": "Datenschutzerklärung", "footContact": "Kontakt", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Italian v2.1", "ttsUnsupported": "Sprachausgabe ist in diesem Browser nicht verfügbar — lies den Aussprache-Guide laut vor.", "ttsNoVoice": "🔈 Auf diesem Gerät gibt es noch keine Stimme für diese Sprache — die Standardstimme wird verwendet. Stimmen kannst du in den Geräteeinstellungen hinzufügen.", "loop3": "🔁 3×", "loop3Aria": "3× abspielen: 1.0x, 0.8x, 1.0x", "loopStopAria": "Wiederholung stoppen", "gsearchTitle": "🔍 Alles durchsuchen", "gsearchPh": "Suchen Sie Italienisch oder Ihre Sprache…", "gsearchHint": "{n} Treffer in allen Tabs", "gsearchEmpty": "Keine Treffer — versuche ein anderes Wort.", "gsearchStart": "Durchsuchen Sie alle {all} Elemente auf jeder Registerkarte – geben Sie ein Wort auf Italienisch oder Ihrer Sprache ein.", "gsearchGo": "Tab öffnen", "gsPron": "🔤 Laute", "gsVocab": "📚 Vokabeln", "gsVibe": "🌡️ Vibe", "gsRizz": "💘 Rizz", "gsPatterns": "🧩 Muster", "gsSurvival": "🧳 Überleben", "gsRegional": "🌍 Standard vs regional", "gsTextbook": "📚 Lehrbuch vs Realität", "srcPron": "Laute", "srcVocab": "Vokabeln", "srcSurvival": "Überleben", "srcPatterns": "Muster", "srcVibe": "Vibe", "srcRizz": "Rizz", "srcRegional": "Standard vs regional", "srcTextbook": "Lehrbuch vs Realität", "srcQuiz": "Quiz", "proNoteVocab": "PRO-Wörter ({vocP} von {voc}) werden mit MalPop Pro freigeschaltet. {vocS} SAMPLE-Wörter sind jetzt offen.", "proNoteVibe": "PRO-Vibe-Sets ({vbP} von {vb}) werden mit MalPop Pro freigeschaltet. {vbS} SAMPLE-Sets — das erste pro Kategorie — sind jetzt offen.", "proNoteRizz": "PRO-Rizz-Linien ({rzP} von {rz}) werden mit MalPop Pro geöffnet. Die {rzS} SAMPLE-Zeilen (2 pro Gruppe) sind derzeit geöffnet.", "proNotePatterns": "PRO-Muster ({patP} von {pat}) werden mit MalPop Pro freigeschaltet. {patS} SAMPLE-Muster sind jetzt offen.", "proNoteSurvival": "PRO-Sätze ({survP} von {surv}) werden mit MalPop Pro freigeschaltet. {survS} SAMPLE-Sätze — 5–6 pro Kategorie — sind jetzt offen.", "proNoteRegional": "PRO-Regionskarten ({rgP} von {rg}) werden mit MalPop Pro freigeschaltet. {rgS} SAMPLE-Karten — 6 pro Region — sind jetzt offen.", "proNoteTextbook": "PRO-Lehrbuch-vs-Realität-Karten ({tbP} von {tb}) werden mit MalPop Pro freigeschaltet. {tbS} SAMPLE-Karten sind jetzt offen.", "proF8t": "Vokabeln · Muster · Überleben · Regionen · Lehrbuch vs Realität — jede PRO-Karte", "proF8s": "SAMPLE-Elemente sind jetzt offen", "emgTitle": "Notrufnummern — tippen zum Anrufen", "emg911": "USA · Polizei · Feuerwehr · Krankenwagen", "emg999": "Großbritannien · Notfall (Polizei · Feuerwehr · Krankenwagen)", "emg112": "Europa · Notruf (112)", "emgNote": "Tippen zum direkten Anrufen auf dem Handy. Wenn du gerade in Gefahr bist, rufe zuerst die örtliche Notrufnummer an.", "ewTitle": "9:16-Reise-Notfall-Hintergrund", "ewSub": "Sperrbildschirm-Größe (1080×1920) mit Notrufnummern, deinen Allergien und deiner Hoteladresse — als PNG gespeichert.", "ewPeanut": "Keine Erdnüsse", "ewPork": "Kein Schweinefleisch", "ewShellfish": "Keine Krustentiere", "ewMild": "Nicht scharf", "ewVeg": "Vegetarisch", "ewPlacePh": "Hotel oder Adresse (optional)", "ewGen": "Hintergrund erstellen · PNG speichern", "ewPreviewAlt": "Vorschau des Notfall-Hintergrunds", "ewSavedToast": "Notfall-Hintergrund als PNG gespeichert.", "ewDownload": "PNG speichern", "ewShare": "Teilen", "ewShareTitle": "Reise-Notfall-Hintergrund teilen", "pronCount": "{n} Laute", "pronCountOne": "1 Laut", "questAria": "Täglicher 3-Minuten-Kurs", "questTitle": "🔥 Heutiger 3-Minuten-Kurs", "questProgress": "{n} / 3 erledigt", "questListen": "3× hören", "questSave": "Lesezeichen oder Wiederholung 1", "questQuiz": "1 Quiz abschließen", "questDoneMsg": "🎉 Malpopi: Heutiger 3-Minuten-Kurs geschafft! Bis morgen.", "questStreak": "🔥 {n} Tage in Folge", "questStreakZero": "🔥 Heute starten", "questFreezeTitle": "Wöchentlicher Serien-Frost — wird jeden Montag aufgefüllt und greift automatisch, wenn du einen Tag auslässt", "questWeekAria": "Flammenkalender dieser Woche", "questDays": "M,D,M,D,F,S,S", "questToneBtn": "🌡️ Vibe-Labor", "questSrsBtn": "🔁 Wiederholung", "questSrsDue": "Heute zu wiederholen: {n}", "questNoDue": "Nichts zu wiederholen", "srsKicker": "🔁 WIEDERHOLUNGSHEFT · 1 · 3 · 7 · 14 TAGE", "srsTitle": "Wir sehen uns wieder", "srsSub": "Karten, die du verpasst oder speicherst, kommen am richtigen Tag zurück — nach 1, 3, 7 und 14 Tagen.", "srsEmptyTitle": "Noch nichts zu wiederholen", "srsEmptyBody": "Tippe auf ＋ Wiederholung bei einer Karte oder verpasse eine Quizfrage — sie landet automatisch hier.", "srsDue": "Heute zu wiederholen: {n}", "srsTotal": "{n} in deinem Heft", "srsProgress": "{i} / {n}", "srsShow": "Bedeutung zeigen", "srsGood": "Gemerkt ✓", "srsForgot": "Noch nicht ✗", "srsNext": "Nächste Wiederholung: in {n} Tag(en)", "srsWrongNote": "Kein Problem — wir sehen uns morgen wieder.", "srsDoneTitle": "Wiederholung fertig!", "srsDoneBody": "Heute {n} Karten wiederholt.", "srsClose": "Fertig", "srsMore": "Mehr wiederholen", "srsLimit": "Heute hast du {n} Karten wiederholt — mit Pro unbegrenzt.", "srsAdd": "＋ Wiederholung", "srsAdded": "✓ Wiederholung", "srsAddAria": "Zum Wiederholungsheft hinzufügen", "srsToast": "Zum Wiederholungsheft hinzugefügt — erste Wiederholung in 1 Tag.", "srsAlready": "Diese Karte ist schon im Wiederholungsheft.", "srsStep": "Stufe {b}/4 · nächste in {d} Tagen", "srsFront": "Erinnere dich an die Bedeutung", "proNoteSrs": "Wiederholungsheft: bis zu 10 Wiederholungen pro Tag — mit Pro unbegrenzt.", "proF9t": "Wiederholungsheft (1 · 3 · 7 · 14 Tage) — unbegrenzt", "proF9s": "10 Karten-Wiederholungen pro Tag zum Testen · mit Pro unbegrenzt", "tqLaunch": "🌡️ Vibe-Lab-Quiz", "tqKicker": "🌡️ TON-LABOR · TEMPERATUR-QUIZ", "tqTitle": "Welche Temperatur passt?", "tqSub": "Lesen Sie die Situation, wählen Sie das richtige Italienisch – Fehlschläge landen direkt in Ihrem Bewertungsnotizbuch.", "tqQTemp": "Welche Temperatur hat dieser Satz?", "tqQPick": "Wählen Sie die italienische Linie, die zu dieser Temperatur passt", "tqSituation": "Situation", "tqCorrect": "Richtig!", "tqWrong": "Fast — die richtige Antwort ist markiert.", "tqWhy": "👃 Gefühl-Punkt", "tqCompare": "Alle 3 Temperaturen", "tqSaveSet": "⭐ Dieses Set speichern", "tqSavedSet": "✓ In Wiederholung gespeichert", "tqNext": "Weiter →", "tqSeeResult": "Ergebnis ansehen", "tqDoneTitle": "Vibe-Labor geschafft!", "tqDoneScore": "{s} von {n} richtig", "tqDoneBest": "Bestes heute: {n} / 5", "tqPractice": "5 weitere üben (Pro)", "tqClose": "Fertig", "tqDaily": "Heute: {n} / 5 beantwortet · Pro unbegrenzt", "tqLimitTitle": "Du hast die 5 Fragen von heute geschafft", "tqLimitBody": "Pro öffnet unbegrenzte Runden in allen {vb} Situationen.", "tqWrongAdded": "Zum Wiederholungsheft hinzugefügt.", "tqSayIn": "Wie sagt man das in {level}?", "tqProgress": "{i} / {n}", "tqSaveToast": "Im Wiederholungsheft gespeichert.", "proNoteToneQuiz": "Tone Lab: 5 Fragen pro Tag — Pro ergänzt unbegrenztes Üben in allen {vb} Sets.", "proF10t": "Vibe-Lab-Quiz — unbegrenzt üben", "proF10s": "5 Fragen pro Tag · {vb} Situationen · mit Pro unbegrenzt", "micAria": "Mit Mikrofon suchen", "micStopAria": "Mikrofon stoppen", "micHint": "🎙️ Sprich ins Mikrofon", "micListening": "Ich höre zu… sprich", "micUnsupported": "Dieser Browser unterstützt keine Sprachsuche.", "micDenied": "Mikrofon-Berechtigung wurde abgelehnt.", "micError": "Mikrofonfehler — versuche es erneut.", "micNoSpeech": "Nichts gehört — versuch es noch einmal.", "micResultToast": "Sprachsuche: „{q}“", "handsfreeBtn": "🎧 Freihändig hören", "handsfreeStop": "Freihändig stoppen", "handsfreeNow": "Läuft gerade · {i}/{n}", "handsfreeNextAria": "Weiter", "handsfreeCloseAria": "Player schließen", "handsfreeDone": "Durchgehört! Gut gemacht.", "handsfreeEmpty": "In dieser Liste gibt es nichts zum Anhören.", "handsfreeTrialToast": "Die 3 Probefragen sind durch — mit Pro unbegrenzt.", "proNoteMic": "🎙️ Die Sprachsuche per Mikrofon gibt es nur mit MalPop Pro – Spracherkennung in 10 Sprachen trägt deine Worte direkt ins Suchfeld ein.", "proNoteHandsfree": "🎧 Freihändiges Dauerhören ist mit Pro unbegrenzt – ohne Pro gibt es 3 Probefragen, danach öffnet sich der Pro-Hinweis.", "klookTitle": "🎟️ Reisetickets und Touren · Klook", "klookSub": "Trenitalia und Flughafenzüge, Eintrittskarten für Attraktionen, Tagestouren und eSIM – buchen Sie im Voraus auf Klook.", "klookBtn": "🎟️ Auf Klook buchen ↗", "klookNote": "Affiliate-Link: Wir erhalten ggf. eine kleine Provision – ohne Mehrkosten für dich.", "vocLoading": "Wörter werden geladen…", "tabBusiness": "💼 Business ({bz})", "tabHumor": "😂 Humor ({hm})", "tabLiteral": "🔄 Wörtlich→Natürlich ({lt})", "tabConnectors": "🔗 Klebewörter ({gw})", "bizTitle": "Geschäftsitalienisch – {bz} Zeilen", "bizSub": "E-Mail und Nachrichten, Besprechungen und Präsentationen, Terminplanung und Anfragen, Verhandlung und Titel – 5 Kategorien × 28. Anhören, speichern und überprüfen.", "bizTipTag": "So geht's", "proNoteBusiness": "PRO-Sätze ({bzP} von {bz}) öffnen mit MalPop Pro. {bzS} SAMPLE (4 je Kategorie) sind sofort sichtbar.", "humTitle": "Humor & Zwischentöne — {hm}", "humSub": "Was sie sagen und was sie wirklich meinen – sanftes Nein, Untertreibung, Ironie, Scherze und Redewendungen, mit einem Nunchi-Tipp.", "humSaid": "So sagen sie es", "humLiteral": "Wörtlich", "humReal": "Eigentlich gemeint", "humNunchi": "Lese-Tipp", "proNoteHumor": "PRO-Einträge ({hmP} von {hm}) öffnen mit MalPop Pro. {hmS} SAMPLE (5 je Kategorie) sind sofort sichtbar.", "litTitle": "Wörtlich → natürlich — {lt} Paare", "litSub": "❌ wörtliches oder lehrbuchmäßiges Italienisch → ✅ die natürliche italienische Sprache, die die Muttersprachler tatsächlich verwenden, mit einer einzeiligen Begründung.", "litWrong": "Wörtlich (klingt komisch)", "litRight": "Natürliches Italienisch", "litWhy": "Warum", "litCount": "{n} Paare", "litCountOne": "1 Paar", "proNoteLiteral": "PRO-Paare ({ltP} von {lt}) öffnen mit MalPop Pro. {ltS} SAMPLE (4 je Kategorie) sind sofort sichtbar.", "connTitle": "Klebewörter – {gw}-Paket", "connSub": "allora · quindi · boh · dai · comunque · figurati · tu vuoi / Lei vuole… {gw} Satzklebewörter mit einer einzeiligen Bedeutung für Anfänger und einem Beispiel.", "connGuideTitle": "🔗 Was sind Klebewörter?", "connGuideBody": "Sie sind die „Kleber“-Wörter, die Sätze zusammenhalten. Lernen Sie nur eine davon und Ihre Sprache klingt viel natürlicher.", "connEasy": "Einfach erklärt", "connExample": "Beispiel", "gwCount": "{n}", "gwCountOne": "1", "proNoteConnectors": "PRO-Klebewörter ({gwP} von {gw}) werden mit MalPop Pro geöffnet. Die {gwS} SAMPLE-Wörter (3 pro Kategorie) sind derzeit geöffnet.", "gsBusiness": "💼 Business", "gsHumor": "😂 Humor", "gsLiteral": "🔄 Natürliches Italienisch", "gsConnectors": "🔗 Klebewörter", "srcBusiness": "Business", "srcHumor": "Humor", "srcLiteral": "Natürliches Italienisch", "srcConnectors": "Kleben Sie Wörter", "emg113": "Polizei (113)", "emg118": "Krankenwagen · Medizinischer Notfall (118)"},
    "pt": {"wpText": "it.malpop.com · v2.1", "langAria": "Idioma do aprendiz", "searchBtn": "Buscar", "searchAria": "Buscar em todas as abas", "streakOne": "🔥 Sequência de 1 dia", "streakMany": "🔥 Sequência de {n} dias", "heroTitle": "Fale italiano de verdade,<br>um pop de cada vez.", "heroSub": "{pron} sons · {voc} vocabulário · {vb} vibração · {rz} rizz · {pat} padrões · {surv} sobrevivência · {rg} regional · {tb} livro didático vs real · {bz} negócios · {hm} humor · {lt} natural · {gw} palavras de cola", "phonTitle": "Fonética fácil", "phonSample": "estilo «bwon-JOR-no»", "phonAria": "Fonética fácil", "tabPron": "🔤 Sons ({pron})", "tabVocab": "📚 Vocab ({voc})", "tabVibe": "🌡️ Vibe ({vb})", "tabPatterns": "🧩 Padrões ({pat})", "tabSurvival": "🧳 Sobrevivência ({surv})", "tabRegional": "🌍 Padrão vs regional ({rg})", "tabTextbook": "📚 Livro vs Real ({tb})", "tabQuiz": "🎮 Quiz · 5 NV", "tabAria": "Modos", "pronTitle": "Pronúncia, acento e consoantes duplas — {pron} sons", "pronSub": "C/G · GN · GLI · SC · consoantes duplas · acento — com 1.0x / 0.8x / 🔁 3x TTS.", "pronAll": "Todos · {n}", "pronIpa": "AFI", "pronSay": "Diga assim", "pronTip": "Como fazer o som", "pronEx": "Frases de exemplo", "pronPick": "Toque num bloco de som para ouvir.", "pronFoot": "Dica: não tente dizer cada palavra perfeita — conecte as palavras como um nativo. Toque em qualquer bloco para ouvir a 1.0x ou 0.8x, ou repita 3 vezes.", "pronG": "Grupo de sons", "vocTitle": "Vocab — {voc} palavras essenciais", "vocSub": "{voc} palavras de alta frequência em 36 categorias. Toque em 🔊 para ouvir a palavra e depois o exemplo em 1,0x ou 0,8x. ⭐ salva para depois.", "vocSearch": "Pesquise italiano ou seu idioma…", "vocAll": "Todas · {n}", "vocSaved": "⭐ Salvas · {n}", "vocCount": "{n} palavras", "vocCountOne": "1 palavra", "vocExLabel": "EXEMPLO", "vocEmptySearch": "Nenhuma palavra corresponde. Tente outra.", "vocEmptySaved": "Ainda não há palavras salvas — toque ⭐ em qualquer palavra.", "vocEmptyCat": "Ainda não há palavras nesta categoria.", "metaHint": "{s} SAMPLE · {p} PRO · toque 🔊 para ouvir", "sample": "SAMPLE", "pro": "PRO", "tipTag": "DICA", "noteTag": "NOTA", "vibeTag": "VIBE", "listen": "Ouvir 1.0x", "slow": "Lento 0.8x", "survLock": "🔒 Desbloqueie com MalPop Pro", "survSavedOn": "Salvo na sua lista ⭐", "survSavedOff": "Removido dos salvos", "survMore": "Ver mais · {n} restantes", "starAria": "Salvar", "starAriaOn": "Remover dos salvos", "catAllDesc": "Todas as categorias numa lista — filtre por situação ou busque no seu idioma.", "catSavedDesc": "Seus itens ⭐ ficam neste aparelho (localStorage).", "vibeTitle": "Vibe Slider — {vb} trios de temperatura", "vibeSub": "Uma situação em três temperaturas: casual → educado → formal. Arraste o controle e ouça a diferença.", "vibeSegAria": "Seção Vibe", "vibeSegSlider": "🌡️ Controle · {vb}", "vibeSegRizz": "💘 Rizz · {rz}", "rizzChip": "💘 Rizz · {rz}", "vibeCount": "{n} situações", "vibeCountOne": "1 situação", "vibeEmpty": "Ainda não há situações nesta categoria.", "vibeLvCasual": "Nv 1 · Casual", "vibeLvPolite": "Nv 2 · Educado", "vibeLvFormal": "Nv 3 · Formal", "vibeLvCasualSub": "amigos · relaxado", "vibeLvPoliteSub": "educado · dia a dia", "vibeLvFormalSub": "formal · negócios", "vibeSliderAria": "Temperatura: casual, educado ou formal", "rizzTitle": "💘 Elogios e aberturas — {rz} frases", "rizzSub": "Elogios saudáveis e aberturas em 3 vibrações: fofo · suave · elegante. Cada cartão informa quando usá-lo.", "rizzAll": "Todas · {n}", "rizzSaved": "⭐ Salvas · {n}", "rizzCount": "{n} frases", "rizzCountOne": "1 frase", "rizzTip": "QUANDO USAR", "rizzEmpty": "Ainda não há frases nesta vibe.", "vibeLabBtn": "🌡️ Quiz do Vibe Lab", "patTitle": "Padrões essenciais — {pat} fórmulas", "patSub": "14 níveis — iniciante, viagem, cortesia, dinheiro e banco, casa e reparos, clínica e consultas, praia e beira-mar, pedidos e entrega, pets, redes sociais, esporte e fitness, clima, estudo, documentos e repartições ({pat} fórmulas). Troque as palavras das lacunas e fale — cada padrão vem com dois exemplos prontos.", "patPillAll": "Todos · {n}", "patSearch": "Busque padrões ou exemplos…", "patCount": "{n} padrões", "patCountOne": "1 padrão", "patSlotTag": "LACUNA", "patNuanceTag": "NUANCE", "patAllDesc": "Todos os três níveis em uma lista — filtre por nível ou pesquise em italiano ou no seu idioma.", "patEmptySearch": "Nenhum padrão corresponde. Tente outra palavra.", "survTitle": "Sobrevivência em viagem — {surv} frases", "survSub": "{surv} frases em 23 situações da vida real – aeroporto, imigração, hotel, restaurante, táxi, café, compras, hospital, emergência, transporte, telefone, banco, turismo, carro, achados e perdidos, estadia longa, vida noturna, correios, ingressos, salão, academia, praia, entrega. Toque em 🔊 para ouvir, 🐢 para devagar, ⭐ para salvar.", "survAll": "Todas · {n}", "survSaved": "⭐ Salvas · {n}", "survSearch": "Pesquise italiano ou seu idioma…", "survClear": "Limpar busca", "survCount": "{n} frases", "survCountOne": "1 frase", "survEmptySearch": "Nenhuma frase corresponde. Tente outra palavra.", "survEmptySaved": "Ainda não há frases salvas — toque ⭐ em qualquer frase.", "survEmptyCat": "Ainda não há frases nesta categoria.", "dialTitle": "Italiano padrão vs Roma · Milão · Nápoles · Sicília — {rg} comparações", "dialSub": "Standard Italiano vs Roma · Milão · Nápoles · Sicília. Mesmo significado, palavras diferentes – e sons.", "dialAll": "Todas · {n}", "dialMeaning": "O que significa", "dialEmpty": "Ainda não há comparações nesta região.", "dialUs": "Padrão", "textbookTitle": "Livro vs italiano real — {tb} cartões", "textbookSub": "O que o livro ensina… e o que os nativos dizem de verdade. Só frases originais.", "textbookTextbook": "Livro", "textbookReal": "Vida real", "quizTitle": "Quiz de sobrevivência · 5 níveis", "quizSub": "Cinco níveis, 8 perguntas cada: vocabulário → café e compras → viagens e hotéis → italiano regional → livro didático vs real. Feedback instantâneo e um cartão de resultados compartilhável.", "quizLvBadge": "NV {n}", "quizLv1Name": "Vocabulário", "quizLv2Name": "Café e compras", "quizLv3Name": "Viagem e hotéis", "quizLv4Name": "Italiano regional", "quizLv5Name": "Livro vs Real", "quizLv1Desc": "8 perguntas · o que esta palavra significa?", "quizLv2Desc": "8 perguntas · pedir, pagar e comprar", "quizLv3Desc": "8 perguntas · aeroportos, hotéis e táxis", "quizLv4Desc": "8 perguntas · o que um morador diria?", "quizLv5Desc": "8 perguntas · o que um nativo diria de verdade?", "quizStart": "Começar", "quizBest": "Melhor {s}/{n}", "quizNoBest": "Ainda não jogou", "quizBack": "Voltar aos níveis", "quizQof": "{i} / {n}", "quizScore": "Pontos {s}", "quizPromptMeaning": "O que significa?", "quizPromptPhrase": "Qual frase você usa aqui?", "quizPromptWord": "Qual palavra significa “{m}”?", "quizPromptRegional": "Como alguém de {r} diria isso?", "quizPromptTextbook": "O que um nativo diria de verdade?", "quizCorrect": "Certo! 🎉", "quizWrong": "Quase — a resposta certa está destacada.", "quizNext": "Próxima →", "quizSeeResult": "Ver resultado →", "quizResultTitle": "Nível concluído!", "quizResultScore": "{s} / {n} certas", "quizResultPerfect": "Perfeito! Você fala como um local.", "quizResultGreat": "Ótimo – seu italiano está realmente crescendo.", "quizResultGood": "Bom trabalho — revise os cartões SAMPLE e tente de novo.", "quizResultTry": "Bom começo — explore a aba e volte mais forte.", "quizShare": "Compartilhar resultado", "quizShareCopied": "Copiado para a área de transferência!", "quizPlayAgain": "Jogar de novo", "quizNextLevel": "Próximo nível →", "quizAllLevels": "← Todos os níveis", "quizShareTitle": "MalPop Italian — Quiz de sobrevivência", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "Pontuação perfeita", "quizRankGreat": "Quase perfeito", "quizRankGood": "Pronto para viajar", "quizRankLow": "Explorador iniciante", "proTitle": "MalPop Pro", "proSub": "Desbloqueie cada palavra, frase, padrão, cartão regional, cartão livro-vs-real, set de vibe e frase rizz PRO.", "priceMonthly": "Mensal", "priceMonthlySub": "Cancele quando quiser", "priceYearly": "Anual", "priceYearlySub": "Teste de 7 dias no lançamento · US$ 4,17/mês", "saveBadge": "ECONOMIZE 40%", "priceLifetime": "Vitalício de lançamento", "priceLifetimeSub": "Preço de lançamento · para sempre", "perMo": "/mês", "perYr": "/ano", "once": "uma vez", "proCta": "A Pro abre no lançamento no Google Play", "proFine": "Esta prévia web está aberta para navegar. A Pro é desbloqueada com o pagamento do Google Play quando o app for lançado.", "proNoteGeneric": "Os itens PRO são desbloqueados com o MalPop Pro no lançamento. Tudo marcado SAMPLE é seu para explorar agora.", "qaUnlock": "Prévia QA: desbloquear tudo neste aparelho", "qaLock": "Prévia QA: bloquear de novo", "proUnlockedToast": "Prévia Pro ligada — todo item PRO está desbloqueado.", "proLockedToast": "Prévia Pro desligada — limites SAMPLE restaurados.", "soonToast": "A Pro abre no lançamento — aproveite os itens SAMPLE por enquanto.", "close": "Fechar", "footTerms": "Termos: prévia educativa. Itens SAMPLE estão abertos; itens PRO são desbloqueados com o MalPop Pro. Todas as frases são conteúdo original, não copiadas de livros, programas ou editoras.", "footPrivacy": "Política de Privacidade", "footContact": "Contato", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Italian v2.1", "ttsUnsupported": "A voz não está disponível neste navegador — leia o guia de pronúncia em voz alta.", "ttsNoVoice": "🔈 Ainda não há voz para este idioma neste dispositivo — usando a voz padrão. Você pode adicionar vozes nas configurações do dispositivo.", "loop3": "🔁 3x", "loop3Aria": "Tocar 3 vezes: 1.0x, 0.8x, 1.0x", "loopStopAria": "Parar repetição", "gsearchTitle": "🔍 Buscar tudo", "gsearchPh": "Pesquise italiano ou seu idioma…", "gsearchHint": "{n} resultados em todas as abas", "gsearchEmpty": "Sem resultados — tente outra palavra.", "gsearchStart": "Pesquise todos os {all} itens em todas as guias — digite uma palavra em italiano ou no seu idioma.", "gsearchGo": "Abrir aba", "gsPron": "🔤 Sons", "gsVocab": "📚 Vocab", "gsVibe": "🌡️ Vibe", "gsRizz": "💘 Rizz", "gsPatterns": "🧩 Padrões", "gsSurvival": "🧳 Sobrevivência", "gsRegional": "🌍 Padrão vs regional", "gsTextbook": "📚 Livro vs Real", "srcPron": "Sons", "srcVocab": "Vocab", "srcSurvival": "Sobrevivência", "srcPatterns": "Padrões", "srcVibe": "Vibe", "srcRizz": "Rizz", "srcRegional": "Padrão vs regional", "srcTextbook": "Livro vs Real", "srcQuiz": "Quiz", "proNoteVocab": "As palavras PRO ({vocP} de {voc}) desbloqueiam com o MalPop Pro. {vocS} palavras SAMPLE estão abertas agora.", "proNoteVibe": "Os sets de vibe PRO ({vbP} de {vb}) desbloqueiam com o MalPop Pro. {vbS} sets SAMPLE — o primeiro de cada categoria — estão abertos agora.", "proNoteRizz": "Linhas PRO Rizz ({rzP} de {rz}) abertas com MalPop Pro. As linhas {rzS} SAMPLE (2 por grupo) estão abertas agora.", "proNotePatterns": "Os padrões PRO ({patP} de {pat}) desbloqueiam com o MalPop Pro. {patS} padrões SAMPLE estão abertos agora.", "proNoteSurvival": "As frases PRO ({survP} de {surv}) desbloqueiam com o MalPop Pro. {survS} frases SAMPLE — 5–6 por categoria — estão abertas agora.", "proNoteRegional": "Os cartões regionais PRO ({rgP} de {rg}) desbloqueiam com o MalPop Pro. {rgS} cartões SAMPLE — 6 por região — estão abertos agora.", "proNoteTextbook": "Os cartões livro-vs-real PRO ({tbP} de {tb}) desbloqueiam com o MalPop Pro. {tbS} cartões SAMPLE estão abertos agora.", "proF8t": "Vocab · Padrões · Sobrevivência · Regiões · Livro vs Real — cada cartão PRO", "proF8s": "Itens SAMPLE estão abertos agora", "emgTitle": "Números de emergência — toque para ligar", "emg911": "EUA · Polícia · Bombeiros · Ambulância", "emg999": "Reino Unido · Emergência (Polícia · Bombeiros · Ambulância)", "emg112": "Europa · Emergências (112)", "emgNote": "Toque para ligar direto do celular. Se você estiver em perigo agora, ligue primeiro para o número de emergência local.", "ewTitle": "Papel de parede de emergência de viagem 9:16", "ewSub": "Tamanho de tela de bloqueio (1080×1920) com os números de emergência, suas alergias e o endereço do hotel — salvo em PNG.", "ewPeanut": "Sem amendoim", "ewPork": "Sem carne de porco", "ewShellfish": "Sem frutos do mar", "ewMild": "Pouco apimentado", "ewVeg": "Vegetariano", "ewPlacePh": "Hotel ou endereço (opcional)", "ewGen": "Criar papel de parede · salvar PNG", "ewPreviewAlt": "Prévia do papel de parede de emergência", "ewSavedToast": "Papel de parede de emergência PNG salvo.", "ewDownload": "Salvar PNG", "ewShare": "Compartilhar", "ewShareTitle": "Compartilhar papel de parede de emergência de viagem", "pronCount": "{n} sons", "pronCountOne": "1 som", "questAria": "Curso diário de 3 minutos", "questTitle": "🔥 Curso de 3 minutos de hoje", "questProgress": "{n} / 3 feitos", "questListen": "Ouvir 3×", "questSave": "Salvar ou revisar 1", "questQuiz": "Completar 1 quiz", "questDoneMsg": "🎉 Malpopi: curso de 3 minutos de hoje concluído! Até amanhã.", "questStreak": "🔥 Sequência de {n} dias", "questStreakZero": "🔥 Comece hoje", "questFreezeTitle": "Congelamento semanal da sequência — recarrega toda segunda-feira e é usado sozinho se você faltar um dia", "questWeekAria": "Calendário de chamas desta semana", "questDays": "S,T,Q,Q,S,S,D", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 Revisão", "questSrsDue": "Revisão de hoje: {n}", "questNoDue": "Nada para revisar", "srsKicker": "🔁 CADERNO DE REVISÃO · 1 · 3 · 7 · 14 DIAS", "srsTitle": "Vamos nos ver de novo", "srsSub": "Os cards que você errar ou salvar voltam no dia certo — 1, 3, 7 e 14 dias depois.", "srsEmptyTitle": "Nada para revisar ainda", "srsEmptyBody": "Toque em ＋ Revisão em qualquer card ou erre uma questão do quiz — aparece aqui automaticamente.", "srsDue": "Revisão de hoje: {n}", "srsTotal": "{n} no seu caderno", "srsProgress": "{i} / {n}", "srsShow": "Ver significado", "srsGood": "Lembrei ✓", "srsForgot": "Ainda não ✗", "srsNext": "Próxima revisão: em {n} dia(s)", "srsWrongNote": "Sem problema — nos vemos de novo amanhã.", "srsDoneTitle": "Revisão concluída!", "srsDoneBody": "{n} cards revisados hoje.", "srsClose": "Concluir", "srsMore": "Revisar mais", "srsLimit": "Hoje você já revisou {n} cards — com Pro é ilimitado.", "srsAdd": "＋ Revisão", "srsAdded": "✓ Revisão", "srsAddAria": "Adicionar ao caderno de revisão", "srsToast": "Adicionado ao caderno de revisão — primeira revisão em 1 dia.", "srsAlready": "Este card já está no caderno de revisão.", "srsStep": "Etapa {b}/4 · próxima em {d} dias", "srsFront": "Lembre o significado", "proNoteSrs": "Caderno de revisão: até 10 revisões por dia — com Pro é ilimitado.", "proF9t": "Caderno de revisão (1 · 3 · 7 · 14 dias) — ilimitado", "proF9s": "10 revisões por dia para testar · ilimitado com Pro", "tqLaunch": "🌡️ Quiz do Vibe Lab", "tqKicker": "🌡️ LAB DE TOM · QUIZ DE TEMPERATURA", "tqTitle": "Qual é a temperatura?", "tqSub": "Leia a situação, escolha o italiano certo – os erros vão direto para o seu Caderno de Revisão.", "tqQTemp": "Qual é a temperatura desta frase?", "tqQPick": "Escolha a linha italiana que se adapta a esta temperatura", "tqSituation": "Situação", "tqCorrect": "Certo!", "tqWrong": "Quase — a resposta certa está destacada.", "tqWhy": "👃 Ponto de nuance", "tqCompare": "As 3 temperaturas", "tqSaveSet": "⭐ Salvar este conjunto", "tqSavedSet": "✓ Salvo na Revisão", "tqNext": "Próxima →", "tqSeeResult": "Ver resultado", "tqDoneTitle": "Vibe Lab concluído!", "tqDoneScore": "{s} de {n} certas", "tqDoneBest": "Melhor de hoje: {n} / 5", "tqPractice": "Praticar mais 5 (Pro)", "tqClose": "Concluir", "tqDaily": "Hoje: {n} / 5 respondidas · Pro ilimitado", "tqLimitTitle": "Você terminou as 5 perguntas de hoje", "tqLimitBody": "O Pro libera rodadas ilimitadas nas {vb} situações.", "tqWrongAdded": "Adicionado ao seu caderno de revisão.", "tqSayIn": "Como dizer em {level}?", "tqProgress": "{i} / {n}", "tqSaveToast": "Salvo no caderno de revisão.", "proNoteToneQuiz": "Tone Lab: 5 perguntas por dia — Pro adiciona prática ilimitada nos {vb} conjuntos.", "proF10t": "Quiz do Vibe Lab — prática ilimitada", "proF10s": "5 perguntas por dia · {vb} situações · ilimitado com Pro", "micAria": "Buscar com microfone", "micStopAria": "Parar microfone", "micHint": "🎙️ Fale no microfone", "micListening": "Ouvindo… fale agora", "micUnsupported": "Este navegador não suporta busca por voz.", "micDenied": "A permissão do microfone foi negada.", "micError": "Erro no microfone — tente de novo.", "micNoSpeech": "Não ouvi direito — tente de novo.", "micResultToast": "Busca por voz: “{q}”", "handsfreeBtn": "🎧 Escuta mãos livres", "handsfreeStop": "Parar mãos livres", "handsfreeNow": "Tocando · {i}/{n}", "handsfreeNextAria": "Próximo", "handsfreeCloseAria": "Fechar player", "handsfreeDone": "Fim da escuta! Muito bem.", "handsfreeEmpty": "Não há frases para ouvir nesta lista.", "handsfreeTrialToast": "As 3 frases de teste acabaram — no Pro é ilimitado.", "proNoteMic": "🎙️ A busca por voz com microfone é exclusiva do MalPop Pro — o reconhecimento em 10 idiomas preenche a busca na hora.", "proNoteHandsfree": "🎧 A escuta mãos livres é ilimitada no Pro — sem Pro, você ouve 3 frases de teste e o aviso do Pro abre.", "klookTitle": "🎟️ Bilhetes de viagem e passeios · Klook", "klookSub": "Trens Trenitalia e do aeroporto, ingressos, passeios e eSIM — reserve no Klook.", "klookBtn": "🎟️ Reserve no Klook ↗", "klookNote": "Link de afiliado: podemos receber uma pequena comissão sem custo extra para você.", "vocLoading": "Carregando palavras…", "tabBusiness": "💼 Negócios ({bz})", "tabHumor": "😂 Humor ({hm})", "tabLiteral": "🔄 Literal→Natural ({lt})", "tabConnectors": "🔗 Palavras de ligação ({gw})", "bizTitle": "Italiano para negócios — {bz} linhas", "bizSub": "E-mail e mensagens, reuniões e apresentações, agendamento e solicitações, negociação e títulos — 5 categorias × 28. Ouça, salve e revise.", "bizTipTag": "Como usar", "proNoteBusiness": "As frases PRO ({bzP} de {bz}) abrem com o MalPop Pro. As {bzS} SAMPLE (4 por categoria) já aparecem.", "humTitle": "Humor e entrelinhas — {hm}", "humSub": "O que eles dizem versus o que realmente querem dizer - não suave, eufemismo, ironia, brincadeiras e expressões idiomáticas, com uma dica de nunchi.", "humSaid": "Eles dizem", "humLiteral": "Sentido literal", "humReal": "Sentido real", "humNunchi": "Dica para entender", "proNoteHumor": "As entradas PRO ({hmP} de {hm}) abrem com o MalPop Pro. As {hmS} SAMPLE (5 por categoria) já aparecem.", "litTitle": "Literal → natural — {lt} pares", "litSub": "❌ Italiano literal ou didático → ✅ os nativos italianos naturais realmente usam, com um motivo de uma linha.", "litWrong": "Literal (soa estranho)", "litRight": "Italiano natural", "litWhy": "Por quê", "litCount": "{n} pares", "litCountOne": "1 par", "proNoteLiteral": "Os pares PRO ({ltP} de {lt}) abrem com o MalPop Pro. Os {ltS} SAMPLE (4 por categoria) já aparecem.", "connTitle": "Palavras de cola - pacote {gw}", "connSub": "allora · quindi · boh · dai · comunque · figurati · tu vuoi / Lei vuole… {gw} frase cola palavras com significado de uma linha para iniciante e um exemplo.", "connGuideTitle": "🔗 O que são palavras-cola?", "connGuideBody": "São as palavras «cola» que unem as frases. Aprenda apenas um e sua fala soará muito mais natural.", "connEasy": "Em palavras simples", "connExample": "Exemplo", "gwCount": "{n}", "gwCountOne": "1", "proNoteConnectors": "Palavras cola PRO ({gwP} de {gw}) abertas com MalPop Pro. As palavras {gwS} AMOSTRA (3 por categoria) estão abertas agora.", "gsBusiness": "💼 Negócios", "gsHumor": "😂 Humor", "gsLiteral": "🔄 Italiano natural", "gsConnectors": "🔗 Colar palavras", "srcBusiness": "Negócios", "srcHumor": "Humor", "srcLiteral": "Italiano natural", "srcConnectors": "Cole palavras", "emg113": "Polícia (113)", "emg118": "Ambulância · Emergências médicas (118)"}
  };


  /* ═══════════════ Storage & state ═══════════════ */
  var LS = {
    lang: 'malpop_it_lang_v1', phon: 'malpop_it_phon_v1', pro: 'malpop_it_pro_v1',
    streak: 'malpop_it_streak_v1', saved: 'malpop_it_saved_v1', quiz: 'malpop_it_quiz_v1',
    quest: 'malpop_it_quest_v2', srs: 'malpop_it_srs_v1', tq: 'malpop_it_vibelab_v1',
    vocSaved: 'malpop_it_vocab_saved_v1', vibeSaved: 'malpop_it_vibe_saved_v1'
  };
  var store = {
    get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) {} },
    remove: function (k) { try { window.localStorage.removeItem(k); } catch (e) {} }
  };

  var LANGS = ['en', 'ko', 'ja', 'zh', 'es', 'vi', 'th', 'fr', 'de', 'pt'];
  var state = {
    lang: 'en', tab: 'pron', phon: true,
    prFilter: 'all', prSel: 'pr-th-01',
    patLevel: 'all', patQuery: '', patPage: 1,
    survCat: 'all', survQuery: '', survPage: 1,
    vocCat: 'all', vocQuery: '', vocPage: 1, vocSaved: {},
    vibeMode: 'slider', vibeCat: 'all', vibePage: 1, vibeSel: {}, vbSaved: {},
    rizzGroup: 'all', rizzPage: 1,
    dialRegion: 'all', dialOpen: null,
    bzCat: 'all', bzPage: 1, hmCat: 'all', hmPage: 1, ltCat: 'all', ltPage: 1, gwCat: 'all', gwPage: 1,
    saved: {},
    gsQuery: '',
    quiz: { view: 'levels', level: null, qs: [], idx: 0, score: 0, answered: false, chosen: -1 }
  };
  var PAGE = 12;
  var VOC_PAGE = 12;
  var VB_PAGE = 10;
  var RZ_PAGE = 12;
  var PAT_PAGE = 20;
  var BZ_PAGE = 12;
  var HM_PAGE = 12;
  var LT_PAGE = 12;
  var GW_PAGE = 12;

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function extend(a, b) { for (var k in b) if (Object.prototype.hasOwnProperty.call(b, k)) a[k] = b[k]; return a; }

  /* ═══════════════ i18n ═══════════════ */
  function t(key) {
    var d = I18N[state.lang] || I18N.ko;
    var v = d[key] != null ? d[key] : (I18N.ko[key] != null ? I18N.ko[key] : key);
    return fmtCounts(v);
  }
  function fmt(key, vars) {
    var s = t(key);
    for (var k in vars) s = s.split('{' + k + '}').join(String(vars[k]).replace(/\B(?=(\d{3})+(?!\d))/g, ','));
    return s;
  }
  function pickL(obj, base) {
    if (!obj) return '';
    var v = obj[base + '_' + state.lang];
    if (v != null && v !== '') return v;
    v = obj[base + '_ko'];
    return v != null ? v : '';
  }
  function pick(localized) { return localized && localized[state.lang] != null ? localized[state.lang] : (localized ? localized.ko : ''); }

  /* ═══════════════ Data access ═══════════════ */
  function pronData() { return window.MALPOP_IT_PRON || { groups: [], items: [] }; }
  function pronGroup(id) { var r = null; pronData().groups.forEach(function (g) { if (g.id === id) r = g; }); return r; }
  function pronById(id) { var r = null; pronData().items.forEach(function (x) { if (x.id === id) r = x; }); return r; }

  var survMerged = null, survFp = '';
  function survival() {
    var base = window.MALPOP_IT_SURVIVAL || { categories: [], items: [] };
    var packs = [];
    if (window.MALPOP_IT_SURVIVAL_2 && window.MALPOP_IT_SURVIVAL_2.items && window.MALPOP_IT_SURVIVAL_2.items.length) packs.push(window.MALPOP_IT_SURVIVAL_2);
    if (window.MALPOP_IT_SURVIVAL_3 && window.MALPOP_IT_SURVIVAL_3.items && window.MALPOP_IT_SURVIVAL_3.items.length) packs.push(window.MALPOP_IT_SURVIVAL_3);
    if (!packs.length) return base;
    var fp = packs.map(function (p) { return p.packId + ':' + p.items.length; }).join('|');
    if (!survMerged || survFp !== fp) {
      var cats = base.categories.slice(), items = base.items.slice();
      packs.forEach(function (pk) { cats = cats.concat(pk.categories || []); items = items.concat(pk.items || []); });
      survMerged = { version: 2, packId: 'survival-2500', total: items.length, categories: cats, items: items };
      survFp = fp;
    }
    return survMerged;
  }
  function survCat(id) { var r = null; survival().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }

  var regMerged = null;
  function regionalData() {
    var base = window.MALPOP_IT_REGIONAL || { regions: [], items: [] };
    var ext = window.MALPOP_IT_REGIONAL_2;
    if (!ext || !ext.items || !ext.items.length) return base;
    if (!regMerged) regMerged = { version: 1, packId: 'regional-200', total: base.items.length + ext.items.length, regions: base.regions.concat(ext.regions || []), items: base.items.concat(ext.items) };
    return regMerged;
  }
  function regionalRegion(id) { var r = null; regionalData().regions.forEach(function (x) { if (x.id === id) r = x; }); return r; }
  function regionLang(id) { return 'it-IT'; }

  function textbookData() { return window.MALPOP_IT_TEXTBOOK || { items: [] }; }

  function vocabData() { return window.MALPOP_IT_VOCAB || { categories: [], items: [] }; }
  function vocCat(id) { var r = null; vocabData().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  function vocById(id) { var r = null; vocabData().items.forEach(function (x) { if (x.id === id) r = x; }); return r; }

  /* Vocab lazy chunks — data-vocab.js ships the first 500 words; 6,100 more arrive via data-vocab-2.js … data-vocab-14.js (6,600 words · 36 categories) */
  var VOC_CHUNKS = ['data-vocab-2.js', 'data-vocab-3.js', 'data-vocab-4.js', 'data-vocab-5.js', 'data-vocab-6.js', 'data-vocab-7.js', 'data-vocab-8.js', 'data-vocab-9.js', 'data-vocab-10.js', 'data-vocab-11.js?v=16000', 'data-vocab-12.js?v=16000', 'data-vocab-13.js?v=16000', 'data-vocab-14.js?v=16000'];
  var vocChunkState = 0, vocChunkCbs = [];
  function vocabReady() {
    var V = window.MALPOP_IT_VOCAB;
    if (!V || !V._chunks) return true;
    return !!(V._loaded && V._loadedCount >= V._chunks) && V.items.length >= ((V.counts && V.counts.total) || 0);
  }
  function loadVocabChunks(cb) {
    if (vocabReady()) { if (cb) cb(); return; }
    if (cb) vocChunkCbs.push(cb);
    if (vocChunkState === 1) return;
    vocChunkState = 1;
    var left = VOC_CHUNKS.length;
    function done() {
      if (--left > 0) return;
      vocChunkState = 2;
      gsCache = null; gsFp = '';
      var cbs = vocChunkCbs; vocChunkCbs = [];
      cbs.forEach(function (fn) { try { fn(); } catch (e) {} });
    }
    VOC_CHUNKS.forEach(function (src) {
      var sc = document.createElement('script');
      sc.src = src; sc.async = true; sc.onload = done; sc.onerror = done;
      document.body.appendChild(sc);
    });
  }

  var vibeMerged = null;
  function vibeData() {
    var base = window.MALPOP_IT_VIBE || { categories: [], items: [] };
    var ext = window.MALPOP_IT_VIBE_2;
    if (!ext || !ext.items || !ext.items.length) return base;
    if (!vibeMerged) vibeMerged = { version: 1, packId: 'vibe-100', total: base.items.length + ext.items.length, categories: base.categories.concat(ext.categories || []), items: base.items.concat(ext.items) };
    return vibeMerged;
  }
  function vibeCat(id) { var r = null; vibeData().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  function vbById(id) { var r = null; vibeData().items.forEach(function (x) { if (x.id === id) r = x; }); return r; }

  function rizzData() { return window.MALPOP_IT_RIZZ || { groups: [], items: [] }; }
  function rizzGroup(id) { var r = null; rizzData().groups.forEach(function (g) { if (g.id === id) r = g; }); return r; }
  function rzById(id) { var r = null; rizzData().items.forEach(function (x) { if (x.id === id) r = x; }); return r; }

  var patMerged = null, patFp = '';
  function patternsData() {
    var base = window.MALPOP_IT_PATTERNS || { levels: [], items: [] };
    var packs = [];
    if (window.MALPOP_IT_PATTERNS_EXT && window.MALPOP_IT_PATTERNS_EXT.items && window.MALPOP_IT_PATTERNS_EXT.items.length) packs.push(window.MALPOP_IT_PATTERNS_EXT);
    if (window.MALPOP_IT_PATTERNS_EXT2 && window.MALPOP_IT_PATTERNS_EXT2.items && window.MALPOP_IT_PATTERNS_EXT2.items.length) packs.push(window.MALPOP_IT_PATTERNS_EXT2);
    if (!packs.length) return base;
    var fp = packs.map(function (p) { return p.packId + ':' + p.items.length; }).join('|');
    if (!patMerged || patFp !== fp) {
      var levels = base.levels.slice(), items = base.items.slice();
      packs.forEach(function (pk) { levels = levels.concat(pk.levels || []); items = items.concat(pk.items || []); });
      patMerged = { version: 2, packId: 'core-5200', levels: levels, counts: base.counts, items: items };
      patFp = fp;
    }
    return patMerged;
  }
  function patLevel(id) { var r = null; patternsData().levels.forEach(function (x) { if (x.id === id) r = x; }); return r; }
  function patById(id) { var r = null; patternsData().items.forEach(function (x) { if (x.id === id) r = x; }); return r; }

  /* ═══════════════ v2.0 packs — 💼 Business 140 · 😂 Humor 300 · 🔄 Literal 200 · 🔗 Glue Words 100 (lazy loaded) ═══════════════ */
  function businessData() { return window.MALPOP_IT_BUSINESS || { categories: [], items: [] }; }
  function bizCat(id) { var r = null; businessData().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  function humorData() { return window.MALPOP_IT_HUMOR || { categories: [], items: [] }; }
  function humCat(id) { var r = null; humorData().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  function literalData() { return window.MALPOP_IT_LITERAL || { categories: [], items: [] }; }
  function litCat(id) { var r = null; literalData().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  function connectorsData() { return window.MALPOP_IT_CONNECTORS || { categories: [], items: [] }; }
  function connCat(id) { var r = null; connectorsData().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  function connEasyText(it) {
    if (!it) return '';
    var v = it['easy_' + state.lang];
    if (v != null && String(v).trim()) return v;
    if (state.lang === 'ko' && it.ko) return it.ko;
    return it.easy || '';
  }

  var LAZY = {
    patx: { srcs: ['data-patterns-ext.js', 'data-patterns-ext2.js?v=16000'], src: 'data-patterns-ext.js',
           test: function () { return !!((window.MALPOP_IT_PATTERNS_EXT && window.MALPOP_IT_PATTERNS_EXT.items) && (window.MALPOP_IT_PATTERNS_EXT2 && window.MALPOP_IT_PATTERNS_EXT2.items)); } },
    biz: { src: 'data-business-140.js', test: function () { return !!(window.MALPOP_IT_BUSINESS && window.MALPOP_IT_BUSINESS.items); } },
    hum: { src: 'data-humor-100.js', test: function () { return !!(window.MALPOP_IT_HUMOR && window.MALPOP_IT_HUMOR.items); } },
    lit: { src: 'data-literal-100.js', test: function () { return !!(window.MALPOP_IT_LITERAL && window.MALPOP_IT_LITERAL.items); } },
    con: { src: 'data-connectors-100.js', test: function () { return !!(window.MALPOP_IT_CONNECTORS && window.MALPOP_IT_CONNECTORS.items); } },
    survx: { srcs: ['data-survival-2.js?v=16000', 'data-survival-3.js?v=16000'], src: 'data-survival-2.js?v=16000',
             test: function () { return !!((window.MALPOP_IT_SURVIVAL_2 && window.MALPOP_IT_SURVIVAL_2.items) && (window.MALPOP_IT_SURVIVAL_3 && window.MALPOP_IT_SURVIVAL_3.items)); } }
  };
  var lazyState = {}, lazyCbs = {};
  function lazyReady(key) { return !!(LAZY[key] && LAZY[key].test()); }
  function ensureData(key, cb) {
    if (!LAZY[key] || lazyReady(key)) { if (cb) cb(); return; }
    if (cb) { lazyCbs[key] = lazyCbs[key] || []; lazyCbs[key].push(cb); }
    if (lazyState[key] === 1) return;
    lazyState[key] = 1;
    var srcs = LAZY[key].srcs || [LAZY[key].src];
    var left = srcs.length;
    function packDone() { if (--left > 0) return;
      lazyState[key] = 2;
      patMerged = null; vibeMerged = null; regMerged = null; survMerged = null;
      gsCache = null; gsFp = '';
      afterDataLoaded(key);
      var cbs = lazyCbs[key] || []; lazyCbs[key] = [];
      cbs.forEach(function (fn) { try { fn(); } catch (e) {} });
    }
    srcs.forEach(function (src) {
      var sc = document.createElement('script');
      sc.src = src; sc.async = true;
      sc.onload = packDone;
      sc.onerror = function () { left = 1; console.error('MalPop Italian: ' + src + ' failed to load'); packDone(); };
      document.body.appendChild(sc);
    });
  }
  function afterDataLoaded(key) {
    applyStaticI18n();
    if (key === 'patx' && state.tab === 'patterns') renderPatterns();
    if (key === 'biz' && state.tab === 'business') renderBusiness();
    if (key === 'hum' && state.tab === 'humor') renderHumor();
    if (key === 'lit' && state.tab === 'literal') renderLiteral();
    if (key === 'con' && state.tab === 'connectors') renderConnectors();
    if (key === 'survx' && state.tab === 'survival') renderSurv();
    if ($('#gSearchModal') && !$('#gSearchModal').hidden) gsRender();
    if (hf.active) hfUpdateBar();
  }

  /* Live counts — every number shown in the UI is computed from the data files. */
  function tierCount(list) { var n = 0; list.forEach(function (x) { if (x.tier === 'sample') n++; }); return n; }
  function dataCounts() {
    var pr = pronData().items, sv = survival().items, pt = patternsData().items, rg = regionalData().items, tb = textbookData().items;
    var v = vocabData().items, vb = vibeData().items, rz = rizzData().items;
    var Pm = (window.MALPOP_IT_PATTERNS && window.MALPOP_IT_PATTERNS.counts) || {};
    var lv = { beginner: 0, travel: 0, polite: 0 };
    pt.forEach(function (x) { if (lv[x.level] != null) lv[x.level]++; });
    var pLv = Pm.levels || lv;
    var pat = Pm.total || pt.length;
    var patS = Pm.sample != null ? Pm.sample : tierCount(pt);
    var patP = Pm.pro != null ? Pm.pro : pat - patS;
    var bz = (window.MALPOP_IT_BUSINESS && window.MALPOP_IT_BUSINESS.counts) || { total: 140, sample: 20, pro: 120 };
    var hm = (window.MALPOP_IT_HUMOR && window.MALPOP_IT_HUMOR.counts) || { total: 100, sample: 20, pro: 80 };
    var lt = (window.MALPOP_IT_LITERAL && window.MALPOP_IT_LITERAL.counts) || { total: 100, sample: 20, pro: 80 };
    var gw = (window.MALPOP_IT_CONNECTORS && window.MALPOP_IT_CONNECTORS.counts) || { total: 315, sample: 15, pro: 300 };
    /* Travel Survival ships 1,300 phrases in the base file and +1,000 +200 in the lazy packs data-survival-2.js / data-survival-3.js.
       Show the full 2,500-item counts on first paint, before the lazy packs arrive. */
    var svN = Math.max(sv.length, 2500), svSN = Math.max(tierCount(sv), 114);
    return {
      pron: pr.length,
      pat: pat, patS: patS, patP: patP,
      patB: pLv.beginner || 0, patT: pLv.travel || 0, patE: pLv.polite || 0,
      surv: svN, survS: svSN, survP: svN - svSN,
      rg: rg.length, rgS: tierCount(rg), rgP: rg.length - tierCount(rg),
      tb: tb.length, tbS: tierCount(tb), tbP: tb.length - tierCount(tb),
      voc: (vocabData().counts && vocabData().counts.total) || v.length,
      vocS: (vocabData().counts && vocabData().counts.sample) || tierCount(v),
      vocP: (vocabData().counts && vocabData().counts.pro) || (v.length - tierCount(v)),
      vb: vb.length, vbS: tierCount(vb), vbP: vb.length - tierCount(vb),
      rz: rz.length, rzS: tierCount(rz), rzP: rz.length - tierCount(rz),
      bz: bz.total, bzS: bz.sample, bzP: bz.pro,
      hm: hm.total, hmS: hm.sample, hmP: hm.pro,
      lt: lt.total, ltS: lt.sample, ltP: lt.pro,
      gw: gw.total, gwS: gw.sample, gwP: gw.pro,
      all: pr.length + ((vocabData().counts && vocabData().counts.total) || v.length) + vb.length + rz.length + pat + svN + rg.length + tb.length + bz.total + hm.total + lt.total + gw.total
    };
  }
  function fmtCounts(str) {
    var c = dataCounts();
    return String(str).replace(/\{(pron|patB|patT|patE|patS|patP|pat|survS|survP|surv|rgS|rgP|rg|tbS|tbP|tb|voc|vocS|vocP|vb|vbS|vbP|rz|rzS|rzP|bz|bzS|bzP|hm|hmS|hmP|lt|ltS|ltP|gw|gwS|gwP|all)\}/g, function (m, k) {
      return c[k] != null ? String(c[k]).replace(/\B(?=(\d{3})+(?!\d))/g, ',') : m;
    });
  }

  /* ═══════════════ TTS (Web Speech API — smart voice ranking: exact locale › quality · safe fallback) ═══════════════ */
  var voiceCache = {};
  var voiceNoticeShown = false;
  var VOICE_FALLBACK = {
    en: ['en-us', 'en-gb', 'en-au', 'en-ca'], ko: ['ko-kr'], ja: ['ja-jp'], zh: ['zh-cn', 'zh-tw', 'zh-hk'],
    es: ['es-es', 'es-mx', 'es-419', 'es-us'], fr: ['fr-fr', 'fr-ca', 'fr-be', 'fr-ch'], de: ['de-de', 'de-at', 'de-ch'],
    it: ['it-it', 'it-ch'], vi: ['vi-vn'], th: ['th-th'], id: ['id-id'], pt: ['pt-br', 'pt-pt']
  };
  var VOICE_BAD = /espeak|compact|novelty|eloquence|albert|bad news|bahh|bells|boing|bubbles|cellos|fred|good news|hysterical|jester|junior|organ|superstar|trinoids|whisper|zarvox/i;
  function getVoices() {
    try { return window.speechSynthesis.getVoices() || []; } catch (e) { return []; }
  }
  /* 고품질·자연스러운 보이스 가산점 (Natural · Neural · Premium · Enhanced · Wavenet · Siri · Google · Online) · 로봇 보이스는 감점 */
  function voiceQuality(v) {
    var n = String((v && v.name) || '');
    if (VOICE_BAD.test(n)) return -200;
    var q = 0;
    if (/natural/i.test(n)) q += 60;
    if (/neural/i.test(n)) q += 55;
    if (/premium/i.test(n)) q += 50;
    if (/enhanced/i.test(n)) q += 45;
    if (/wavenet/i.test(n)) q += 45;
    if (/siri/i.test(n)) q += 40;
    if (/google/i.test(n)) q += 35;
    if (/online/i.test(n)) q += 25;
    if (v && v.localService === false) q += 10;
    if (v && v.default) q += 5;
    return q;
  }
  /* 점수 = 로케일 일치(요청 로케일 정확 100 > 같은 언어 우선 지역 70-… > 언어만 45 / 다른 지역 35) + 품질 가산점 */
  function pickVoice(vs, lang) {
    if (!vs || !vs.length) return null;
    var want = String(lang || 'it-IT').toLowerCase().replace(/_/g, '-');
    var base = want.split('-')[0];
    var pref = VOICE_FALLBACK[base] || [want];
    var best = null, bestScore = -1e9;
    for (var i = 0; i < vs.length; i++) {
      var v = vs[i];
      var vl = String((v && v.lang) || '').toLowerCase().replace(/_/g, '-');
      if (!vl || vl.split('-')[0] !== base) continue;
      var s = voiceQuality(v);
      if (vl === want) s += 100;
      else { var fi = pref.indexOf(vl); if (fi >= 0) s += 70 - fi * 3; else if (vl === base) s += 45; else s += 35; }
      if (s > bestScore) { bestScore = s; best = v; }
    }
    return best;
  }
  function voiceFor(lang) {
    if (voiceCache[lang] !== undefined) return voiceCache[lang];
    var v = pickVoice(getVoices(), lang);
    if (v) voiceCache[lang] = v;
    return v;
  }
  /* 요청한 언어 접두사 보이스가 아예 없을 때 — 세션당 1회만 가볍게 안내하고 기본 음성으로 계속 재생 */
  function notifyNoVoice() {
    if (voiceNoticeShown) return;
    voiceNoticeShown = true;
    try { showToast(t('ttsNoVoice')); } catch (e) {}
  }
  function applyVoice(u, lang) {
    var v = voiceFor(lang);
    if (v) { u.voice = v; return v; }
    notifyNoVoice();
    return null;
  }
  if ('speechSynthesis' in window) {
    try { window.speechSynthesis.addEventListener('voiceschanged', function () { voiceCache = {}; }); } catch (e) {}
  }
  /* ═══════════════ 🔊 Native sample MP3 — MP3-first playback + speechSynthesis fallback (v2.1 · 2026-12-30) ═══════════════ */
  var SAMPLE_AUDIO_MAP = {
    "ciao": "audio/sample/snd-pr-cg-01.mp3",
    "casa": "audio/sample/snd-pr-cg-02.mp3",
    "Ciao, come stai?": "audio/sample/snd-pr-cg-01-ex.mp3",
    "bagno": "audio/sample/snd-pr-gn-01.mp3",
    "signore": "audio/sample/snd-pr-gn-02.mp3",
    "Il bagno è al piano terra.": "audio/sample/snd-pr-gn-01-ex.mp3",
    "pala": "audio/sample/snd-pr-doppie-01.mp3",
    "La pala è in giardino.": "audio/sample/snd-pr-doppie-01-ex.mp3",
    "Passami la palla, per favore.": "audio/sample/snd-pr-doppie-01-ex2.mp3",
    "città": "audio/sample/snd-pr-stress-01.mp3",
    "caffè": "audio/sample/snd-pr-stress-02.mp3",
    "Questa città è bellissima.": "audio/sample/snd-pr-stress-01-ex.mp3",
    "pésca": "audio/sample/snd-pr-vowels-01.mp3",
    "bótte": "audio/sample/snd-pr-vowels-02.mp3",
    "Andiamo a pésca domani.": "audio/sample/snd-pr-vowels-01-ex.mp3",
    "La pèsca è dolce.": "audio/sample/snd-pr-vowels-01-ex2.mp3",
    "Ciao, che piacere vederti!": "audio/sample/voc-greet-01-ex.mp3",
    "lunedì": "audio/sample/voc-time-01.mp3",
    "Lunedì ricomincia la scuola.": "audio/sample/voc-time-01-ex.mp3",
    "pane": "audio/sample/voc-food-01.mp3",
    "Il pane è ancora caldo.": "audio/sample/voc-food-01-ex.mp3",
    "aeroporto": "audio/sample/voc-travel-01.mp3",
    "L'aeroporto è a trenta minuti dal centro.": "audio/sample/voc-travel-01-ex.mp3",
    "lavoro": "audio/sample/voc-work-01.mp3",
    "Il mio lavoro mi piace molto.": "audio/sample/voc-work-01-ex.mp3",
    "cellulare": "audio/sample/voc-tech-01.mp3",
    "Il mio cellulare è scarico.": "audio/sample/voc-tech-01-ex.mp3",
    "felice": "audio/sample/voc-feel-01.mp3",
    "Sono felice di vederti.": "audio/sample/voc-feel-01-ex.mp3",
    "Torno a casa alle sette.": "audio/sample/voc-home-01-ex.mp3",
    "testa": "audio/sample/voc-body-01.mp3",
    "Mi fa male la testa da stamattina.": "audio/sample/voc-body-01-ex.mp3",
    "essere": "audio/sample/voc-verb-01.mp3",
    "Sono italiano di adozione.": "audio/sample/voc-verb-01-ex.mp3",
    "padella antiaderente": "audio/sample/voc-cook-001.mp3",
    "Dov'è la padella antiaderente?": "audio/sample/voc-cook-001-ex.mp3",
    "cagnolino": "audio/sample/voc-pets-001.mp3",
    "«cagnolino» è un nome italiano molto usato.": "audio/sample/voc-pets-001-ex.mp3",
    "pioggerella": "audio/sample/voc-weather-001.mp3",
    "Dov'è la pioggerellina?": "audio/sample/voc-weather-001-ex.mp3",
    "acceleratore": "audio/sample/voc-drive-001.mp3",
    "Dov'è il pedale dell'acceleratore?": "audio/sample/voc-drive-001-ex.mp3",
    "flauto": "audio/sample/voc-music-001.mp3",
    "Dov'è il flauto?": "audio/sample/voc-music-001-ex.mp3",
    "rigore": "audio/sample/voc-sport-001.mp3",
    "Dov'è il calcio di rigore?": "audio/sample/voc-sport-001-ex.mp3",
    "petalo": "audio/sample/voc-garden-001.mp3",
    "Dov'è il petalo?": "audio/sample/voc-garden-001-ex.mp3",
    "elettrone": "audio/sample/voc-science-001.mp3",
    "Dov'è l'elettrone?": "audio/sample/voc-science-001-ex.mp3",
    "rossetto": "audio/sample/voc-beauty-001.mp3",
    "Dov'è il rossetto?": "audio/sample/voc-beauty-001-ex.mp3",
    "matita": "audio/sample/voc-school-001.mp3",
    "Dov'è la matita?": "audio/sample/voc-school-001-ex.mp3",
    "Dov'è il banco del check-in?": "audio/sample/sv-airport-01.mp3",
    "Ho un volo per Roma alle dieci.": "audio/sample/sv-airport-02.mp3",
    "Buongiorno, ecco il mio passaporto.": "audio/sample/sv-immigration-01.mp3",
    "Sono qui per turismo.": "audio/sample/sv-immigration-02.mp3",
    "Ho una prenotazione a nome Park.": "audio/sample/sv-hotel-01.mp3",
    "Vorrei fare il check-in, per favore.": "audio/sample/sv-hotel-02.mp3",
    "Avete un tavolo per due?": "audio/sample/sv-restaurant-01.mp3",
    "Vorrei prenotare un tavolo per stasera.": "audio/sample/sv-restaurant-02.mp3",
    "Un taxi per la stazione, per favore.": "audio/sample/sv-taxi-01.mp3",
    "Mi porta a questo indirizzo, per favore?": "audio/sample/sv-taxi-02.mp3",
    "Un caffè, per favore.": "audio/sample/sv-cafe-01.mp3",
    "Un cappuccino e un cornetto, per favore.": "audio/sample/sv-cafe-02.mp3",
    "Quanto costa questo?": "audio/sample/sv-shopping-01.mp3",
    "Posso provarlo?": "audio/sample/sv-shopping-02.mp3",
    "Non mi sento bene.": "audio/sample/sv-hospital-01.mp3",
    "Ho mal di testa.": "audio/sample/sv-hospital-02.mp3",
    "Aiuto!": "audio/sample/sv-emergency-01.mp3",
    "Chiamate un'ambulanza!": "audio/sample/sv-emergency-02.mp3",
    "Dov'è il bancomat più vicino?": "audio/sample/svx-bank-001.mp3",
    "Voglio cambiare dollari in euro.": "audio/sample/svx-bank-002.mp3",
    "Dove posso acquistare i biglietti per il museo?": "audio/sample/svx-tour-001.mp3",
    "Esiste una visita guidata in inglese?": "audio/sample/svx-tour-002.mp3",
    "Vorrei noleggiare un'auto.": "audio/sample/svx-car-001.mp3",
    "Avete auto disponibili per domani?": "audio/sample/svx-car-002.mp3",
    "Non trovo più il portafoglio.": "audio/sample/svx-lost-001.mp3",
    "Non riesco a trovare il mio cellulare.": "audio/sample/svx-lost-002.mp3",
    "Voglio affittare un appartamento per un mese.": "audio/sample/svx-rent-001.mp3",
    "Quanto costa l'affitto mensile?": "audio/sample/svx-rent-002.mp3",
    "Cosa c'è da fare stasera?": "audio/sample/svx-night-001.mp3",
    "Mi consigliate un bar da queste parti?": "audio/sample/svx-night-002.mp3",
    "Dove si trova l'ufficio postale più vicino?": "audio/sample/svx-post-001.mp3",
    "A che ora apre l'ufficio postale?": "audio/sample/svx-post-002.mp3",
    "Voglio due biglietti per la partita.": "audio/sample/svx-tickets-001.mp3",
    "Quanto costano i biglietti?": "audio/sample/svx-tickets-002.mp3",
    "Voglio fissare un appuntamento per i miei capelli.": "audio/sample/svx-salon-001.mp3",
    "Hai tempo per domani?": "audio/sample/svx-salon-002.mp3",
    "Quanto costa l'ingresso giornaliero?": "audio/sample/svx-gym-001.mp3",
    "Quanto costa l'abbonamento mensile?": "audio/sample/svx-gym-002.mp3",
    "Sono Anna.": "audio/sample/pt-b-01-ex1.mp3",
    "Sono stanco.": "audio/sample/pt-b-01-ex2.mp3",
    "Mi chiamo Marco.": "audio/sample/pt-b-02-ex1.mp3",
    "Mi chiamo Laura Bianchi.": "audio/sample/pt-b-02-ex2.mp3",
    "Sei italiano?": "audio/sample/pt-b-03-ex1.mp3",
    "Sei pronto?": "audio/sample/pt-b-03-ex2.mp3",
    "È il mio amico Paolo.": "audio/sample/pt-b-04-ex1.mp3",
    "È una buona idea.": "audio/sample/pt-b-04-ex2.mp3",
    "Scusi, dov'è la stazione?": "audio/sample/pt-t-01-ex1.mp3",
    "Scusi, sa dov'è il museo?": "audio/sample/pt-t-01-ex2.mp3",
    "Mi sa dire dove si trova il duomo?": "audio/sample/pt-t-02-ex1.mp3",
    "Mi sa dire quando apre il museo?": "audio/sample/pt-t-02-ex2.mp3",
    "Dov'è la fermata dei taxi, per favore?": "audio/sample/pt-t-03-ex1.mp3",
    "Dov'è l'ufficio postale, per favore?": "audio/sample/pt-t-03-ex2.mp3",
    "C'è una farmacia qui vicino?": "audio/sample/pt-t-04-ex1.mp3",
    "C'è un bancomat qui vicino?": "audio/sample/pt-t-04-ex2.mp3",
    "Potrebbe ripetere, per favore?": "audio/sample/pt-p-01-ex1.mp3",
    "Potrebbe aiutarmi, per favore?": "audio/sample/pt-p-01-ex2.mp3",
    "Mi potrebbe chiamare un taxi?": "audio/sample/pt-p-02-ex1.mp3",
    "Mi potrebbe portare il conto?": "audio/sample/pt-p-02-ex2.mp3",
    "Le dispiacerebbe aspettare un attimo?": "audio/sample/pt-p-03-ex1.mp3",
    "Le dispiacerebbe parlare più piano?": "audio/sample/pt-p-03-ex2.mp3",
    "Sarebbe possibile cambiare la data?": "audio/sample/pt-p-04-ex1.mp3",
    "Sarebbe possibile avere un altro tavolo?": "audio/sample/pt-p-04-ex2.mp3",
    "Ciao! Da quanto tempo!": "audio/sample/vb-greeting-01-casual.mp3",
    "Che piacere vederti! Come stai?": "audio/sample/vb-greeting-01-polite.mp3",
    "Buongiorno, che piacere rivederla!": "audio/sample/vb-greeting-01-formal.mp3",
    "Vorrei un caffè, per favore.": "audio/sample/vb-cafe-01-polite.mp3",
    "Desidererei un caffè, se possibile.": "audio/sample/vb-cafe-01-formal.mp3",
    "Il tuo sorriso mi illumina la giornata.": "audio/sample/rz-cute-01.mp3",
    "Sei la parte migliore della mia giornata.": "audio/sample/rz-cute-02.mp3",
    "Ci prendiamo un caffè uno di questi giorni?": "audio/sample/rz-smooth-01.mp3",
    "Hai programmi per questo fine settimana?": "audio/sample/rz-smooth-02.mp3",
    "È stata una serata splendida in sua compagnia.": "audio/sample/rz-classy-01.mp3",
    "Lei ha una mente molto vivace.": "audio/sample/rz-classy-02.mp3",
    "Dai, forza!": "audio/sample/rg-rome-01-us.mp3",
    "Daje!": "audio/sample/rg-rome-01-other.mp3",
    "Su, andiamo!": "audio/sample/rg-milan-01-us.mp3",
    "Andèmm!": "audio/sample/rg-milan-01-other.mp3",
    "Ehi, ragazzo!": "audio/sample/rg-naples-01-us.mp3",
    "Uagliò!": "audio/sample/rg-naples-01-other.mp3",
    "Dai, andiamo!": "audio/sample/rg-sicily-01-us.mp3",
    "Amunì!": "audio/sample/rg-sicily-01-other.mp3",
    "Buongiorno, come sta?": "audio/sample/tb-01-textbook.mp3",
    "Ciao, come va?": "audio/sample/tb-01-real.mp3",
    "Mi chiamo Kim. Sono studente.": "audio/sample/tb-02-textbook.mp3",
    "Io sono Kim, piacere.": "audio/sample/tb-02-real.mp3",
    "ma": "audio/sample/gw-001.mp3",
    "Vorrei venire, ma lavoro stasera.": "audio/sample/gw-001-ex.mp3",
    "molto": "audio/sample/gw-021.mp3",
    "È molto buono.": "audio/sample/gw-021-ex.mp3",
    "allora": "audio/sample/gw-041.mp3",
    "Allora, che si dice?": "audio/sample/gw-041-ex.mp3",
    "tu vuoi / Lei vuole": "audio/sample/gw-061.mp3",
    "Tu vuoi un caffè? · Lei vuole un caffè?": "audio/sample/gw-061-ex.mp3",
    "prima di tutto": "audio/sample/gw-081.mp3",
    "Prima di tutto, lasciami spiegare.": "audio/sample/gw-081-ex.mp3",
    "però": "audio/sample/gw-002.mp3",
    "È buono, però è caro.": "audio/sample/gw-002-ex.mp3",
    "quindi": "audio/sample/gw-003.mp3",
    "Piove, quindi restiamo a casa.": "audio/sample/gw-003-ex.mp3",
    "poco": "audio/sample/gw-022.mp3",
    "Parlo poco italiano.": "audio/sample/gw-022-ex.mp3",
    "tanto": "audio/sample/gw-023.mp3",
    "Ti voglio tanto bene.": "audio/sample/gw-023-ex.mp3",
    "niente": "audio/sample/gw-042.mp3",
    "Niente, lascia stare.": "audio/sample/gw-042-ex.mp3",
    "boh": "audio/sample/gw-043.mp3",
    "Boh, non lo so proprio.": "audio/sample/gw-043-ex.mp3",
    "tu sei / Lei è": "audio/sample/gw-062.mp3",
    "Tu sei pronto? · Lei è pronto?": "audio/sample/gw-062-ex.mp3",
    "tu hai / Lei ha": "audio/sample/gw-063.mp3",
    "Tu hai tempo? · Lei ha tempo?": "audio/sample/gw-063-ex.mp3",
    "innanzitutto": "audio/sample/gw-082.mp3",
    "Innanzitutto, benvenuto!": "audio/sample/gw-082-ex.mp3",
    "in primo luogo": "audio/sample/gw-083.mp3",
    "In primo luogo, dobbiamo prenotare.": "audio/sample/gw-083-ex.mp3",
    "Ecco il mio passaporto e il biglietto.": "audio/sample/sv-airport-03.mp3",
    "Vorrei un posto vicino al finestrino.": "audio/sample/sv-airport-04.mp3",
    "Vorrei un posto sul corridoio.": "audio/sample/sv-airport-05.mp3",
    "Quante valigie posso imbarcare?": "audio/sample/sv-airport-06.mp3",
    "Sono qui per lavoro.": "audio/sample/sv-immigration-03.mp3",
    "Resto una settimana.": "audio/sample/sv-immigration-04.mp3",
    "Alloggio in un hotel in centro.": "audio/sample/sv-immigration-05.mp3",
    "Ecco la prenotazione dell'hotel.": "audio/sample/sv-immigration-06.mp3",
    "Ecco il mio passaporto.": "audio/sample/sv-hotel-03.mp3",
    "A che ora è il check-out?": "audio/sample/sv-hotel-04.mp3",
    "La colazione è inclusa?": "audio/sample/sv-hotel-05.mp3",
    "A che ora si fa colazione?": "audio/sample/sv-hotel-06.mp3",
    "Il menù, per favore.": "audio/sample/sv-restaurant-03.mp3",
    "Cosa mi consiglia?": "audio/sample/sv-restaurant-04.mp3",
    "Qual è il piatto del giorno?": "audio/sample/sv-restaurant-05.mp3",
    "Io prendo la pasta alla carbonara.": "audio/sample/sv-restaurant-06.mp3",
    "Quanto costa fino all'aeroporto?": "audio/sample/sv-taxi-03.mp3",
    "Può accendere il tassametro?": "audio/sample/sv-taxi-04.mp3",
    "Può andare più veloce?": "audio/sample/sv-taxi-05.mp3",
    "Si fermi qui, per favore.": "audio/sample/sv-taxi-06.mp3",
    "Vorrei un caffè macchiato.": "audio/sample/sv-cafe-03.mp3",
    "Un caffè corretto, per favore.": "audio/sample/sv-cafe-04.mp3",
    "Un caffè decaffeinato, per favore.": "audio/sample/sv-cafe-05.mp3",
    "Vorrei un tè caldo al limone.": "audio/sample/sv-cafe-06.mp3",
    "Avete una taglia più grande?": "audio/sample/sv-shopping-03.mp3",
    "Avete una taglia più piccola?": "audio/sample/sv-shopping-04.mp3",
    "Posso provare queste scarpe?": "audio/sample/sv-shopping-05.mp3",
    "Che numero è questo?": "audio/sample/sv-shopping-06.mp3",
    "Ho la febbre.": "audio/sample/sv-hospital-03.mp3",
    "Ho mal di stomaco.": "audio/sample/sv-hospital-04.mp3",
    "Ho la nausea.": "audio/sample/sv-hospital-05.mp3",
    "Ho la diarrea.": "audio/sample/sv-hospital-06.mp3",
    "Chiamate la polizia!": "audio/sample/sv-emergency-03.mp3",
    "Chiamate i vigili del fuoco!": "audio/sample/sv-emergency-04.mp3",
    "C'è un incendio!": "audio/sample/sv-emergency-05.mp3",
    "Mi hanno rubato il portafoglio.": "audio/sample/sv-emergency-06.mp3",
    "Qual è il tasso di cambio oggi?": "audio/sample/svx-bank-003.mp3",
    "C'è qualche commissione per il cambio?": "audio/sample/svx-bank-004.mp3",
    "Accettate il pagamento con carta?": "audio/sample/svx-bank-005.mp3",
    "A che ora apre la cattedrale?": "audio/sample/svx-tour-003.mp3",
    "Quanto costa l'ingresso al museo?": "audio/sample/svx-tour-004.mp3",
    "C'è uno sconto per studenti?": "audio/sample/svx-tour-005.mp3",
    "Quanto costa noleggiare un'auto per tre giorni?": "audio/sample/svx-car-003.mp3",
    "L'assicurazione è inclusa?": "audio/sample/svx-car-004.mp3",
    "Cosa copre l’assicurazione?": "audio/sample/svx-car-005.mp3",
    "Dove si trova la stazione di polizia più vicina?": "audio/sample/svx-lost-003.mp3",
    "Voglio denunciare un furto.": "audio/sample/svx-lost-004.mp3",
    "La mia borsa è stata rubata.": "audio/sample/svx-lost-005.mp3",
    "L'affitto comprende le spese?": "audio/sample/svx-rent-003.mp3",
    "L'acqua è inclusa?": "audio/sample/svx-rent-004.mp3",
    "L'elettricità è inclusa?": "audio/sample/svx-rent-005.mp3",
    "Dove c'è una terrazza per bere qualcosa?": "audio/sample/svx-night-003.mp3",
    "A che ora aprono i bar?": "audio/sample/svx-night-004.mp3",
    "A che ora chiudono i bar in questa zona?": "audio/sample/svx-night-005.mp3",
    "A che ora chiude nel pomeriggio?": "audio/sample/svx-post-003.mp3",
    "Voglio spedire un pacco in Corea.": "audio/sample/svx-post-004.mp3",
    "Quanto costa spedire questo pacco?": "audio/sample/svx-post-005.mp3",
    "Ci sono i biglietti per stasera?": "audio/sample/svx-tickets-003.mp3",
    "Sono rimasti dei biglietti per sabato?": "audio/sample/svx-tickets-004.mp3",
    "Ci sono biglietti economici per gli studenti?": "audio/sample/svx-tickets-005.mp3",
    "Hai tempo questo pomeriggio?": "audio/sample/svx-salon-003.mp3",
    "Quanto costa un taglio di capelli?": "audio/sample/svx-salon-004.mp3",
    "Quanto costa taglio e styling?": "audio/sample/svx-salon-005.mp3",
    "Sono previsti sconti per gli studenti?": "audio/sample/svx-gym-003.mp3",
    "Posso provare un giorno senza pagare?": "audio/sample/svx-gym-004.mp3",
    "Quali sono gli orari della palestra?": "audio/sample/svx-gym-005.mp3",
    "Scusi, dove si trova la spiaggia comunale?": "audio/sample/svy-beach-001.mp3",
    "Quanto costa un ombrellone per oggi?": "audio/sample/svy-beach-002.mp3",
    "Vorrei due lettini vicino all'acqua.": "audio/sample/svy-beach-003.mp3",
    "La sdraio è libera?": "audio/sample/svy-beach-004.mp3",
    "C'è uno stabilimento qui vicino?": "audio/sample/svy-beach-005.mp3",
    "Vorrei ordinare una cena a domicilio.": "audio/sample/svy-delivery-001.mp3",
    "Consegnate in questa zona?": "audio/sample/svy-delivery-002.mp3",
    "Quanto costa la consegna?": "audio/sample/svy-delivery-003.mp3",
    "C'è un minimo d'ordine?": "audio/sample/svy-delivery-004.mp3",
    "Quanto tempo serve per la consegna?": "audio/sample/svy-delivery-005.mp3",
    "Devo imbarcare due bagagli.": "audio/sample/sv-airport-07.mp3",
    "Questa valigia è fuori misura?": "audio/sample/sv-airport-08.mp3",
    "Ho solo un bagaglio a mano.": "audio/sample/sv-airport-09.mp3",
    "Dov'è il controllo di sicurezza?": "audio/sample/sv-airport-10.mp3",
    "Devo togliere le scarpe?": "audio/sample/sv-airport-11.mp3",
    "Ho un computer nello zaino.": "audio/sample/sv-airport-12.mp3",
    "Dov'è il gate d'imbarco?": "audio/sample/sv-airport-13.mp3",
    "Il gate è cambiato?": "audio/sample/sv-airport-14.mp3",
    "A che ora inizia l'imbarco?": "audio/sample/sv-airport-15.mp3",
    "L'imbarco è in ritardo?": "audio/sample/sv-airport-16.mp3",
    "Il volo è in orario?": "audio/sample/sv-airport-17.mp3",
    "Il volo è cancellato?": "audio/sample/sv-airport-18.mp3",
    "Ho perso la carta d'imbarco.": "audio/sample/sv-airport-19.mp3",
    "Dov'è il ritiro bagagli?": "audio/sample/sv-airport-20.mp3",
    "Il mio bagaglio non è arrivato.": "audio/sample/sv-airport-21.mp3",
    "La mia valigia è danneggiata.": "audio/sample/sv-airport-22.mp3",
    "Dove posso denunciare lo smarrimento?": "audio/sample/sv-airport-23.mp3",
    "C'è un volo per Milano oggi?": "audio/sample/sv-airport-24.mp3",
    "Vorrei cambiare il volo.": "audio/sample/sv-airport-25.mp3",
    "Dov'è il bagno, per favore?": "audio/sample/sv-airport-26.mp3",
    "Dov'è la fermata dell'autobus per il centro?": "audio/sample/sv-airport-27.mp3",
    "Quanto costa il treno per la città?": "audio/sample/sv-airport-28.mp3",
    "C'è il wifi in aeroporto?": "audio/sample/sv-airport-29.mp3",
    "Dov'è la sala d'attesa?": "audio/sample/sv-airport-30.mp3",
    "Questo è il mio biglietto.": "audio/sample/pt-b-05-ex1.mp3",
    "Questo è il tuo posto?": "audio/sample/pt-b-05-ex2.mp3",
    "Quello è il duomo.": "audio/sample/pt-b-06-ex1.mp3",
    "Quello è il nostro treno.": "audio/sample/pt-b-06-ex2.mp3",
    "Ho un cane.": "audio/sample/pt-b-07-ex1.mp3",
    "Ho due biglietti.": "audio/sample/pt-b-07-ex2.mp3",
    "Ho trent'anni.": "audio/sample/pt-b-08-ex1.mp3",
    "Mio padre ha sessant'anni.": "audio/sample/pt-b-08-ex2.mp3",
    "Non ho tempo.": "audio/sample/pt-b-09-ex1.mp3",
    "Non ho la prenotazione.": "audio/sample/pt-b-09-ex2.mp3",
    "C'è un caffè qui vicino?": "audio/sample/pt-b-10-ex1.mp3",
    "C'è molto traffico.": "audio/sample/pt-b-10-ex2.mp3",
    "Ci sono due bagni.": "audio/sample/pt-b-11-ex1.mp3",
    "Ci sono molti turisti.": "audio/sample/pt-b-11-ex2.mp3",
    "Non c'è pane.": "audio/sample/pt-b-12-ex1.mp3",
    "Non c'è problema.": "audio/sample/pt-b-12-ex2.mp3",
    "Vorrei un caffè.": "audio/sample/pt-b-13-ex1.mp3",
    "Vorrei prenotare un tavolo.": "audio/sample/pt-b-13-ex2.mp3",
    "Voglio un gelato.": "audio/sample/pt-b-14-ex1.mp3",
    "Voglio andare a casa.": "audio/sample/pt-b-14-ex2.mp3",
    "Posso entrare?": "audio/sample/pt-b-15-ex1.mp3",
    "Posso aiutarla?": "audio/sample/pt-b-15-ex2.mp3",
    "Puoi ripetere?": "audio/sample/pt-b-16-ex1.mp3",
    "Puoi aspettarmi?": "audio/sample/pt-b-16-ex2.mp3",
    "Devo andare.": "audio/sample/pt-b-17-ex1.mp3",
    "Devo studiare.": "audio/sample/pt-b-17-ex2.mp3",
    "Devi vedere questo film.": "audio/sample/pt-b-18-ex1.mp3",
    "Devi girare a destra.": "audio/sample/pt-b-18-ex2.mp3",
    "Mi piace il cioccolato.": "audio/sample/pt-b-19-ex1.mp3",
    "Mi piace ballare.": "audio/sample/pt-b-19-ex2.mp3",
    "Mi piacciono i gatti.": "audio/sample/pt-b-20-ex1.mp3",
    "Mi piacciono le città d'arte.": "audio/sample/pt-b-20-ex2.mp3",
    "Non mi piace il pesce.": "audio/sample/pt-b-21-ex1.mp3",
    "Non mi piace aspettare.": "audio/sample/pt-b-21-ex2.mp3",
    "Come si va allo stadio?": "audio/sample/pt-t-05-ex1.mp3",
    "Come si va alla spiaggia?": "audio/sample/pt-t-05-ex2.mp3",
    "Vado a piedi, è vicino.": "audio/sample/pt-t-06-ex1.mp3",
    "Vado in tram dal centro.": "audio/sample/pt-t-06-ex2.mp3",
    "Quanto ci vuole per arrivare?": "audio/sample/pt-t-07-ex1.mp3",
    "Quanto ci vuole per visitare il museo?": "audio/sample/pt-t-07-ex2.mp3",
    "Gira a destra al semaforo.": "audio/sample/pt-t-08-ex1.mp3",
    "Gira a sinistra dopo la banca.": "audio/sample/pt-t-08-ex2.mp3",
    "Vada dritto per cento metri.": "audio/sample/pt-t-09-ex1.mp3",
    "Vada dritto per due isolati.": "audio/sample/pt-t-09-ex2.mp3",
    "È a cinquanta metri da qui.": "audio/sample/pt-t-10-ex1.mp3",
    "È a due passi da qui.": "audio/sample/pt-t-10-ex2.mp3",
    "Vorrei un biglietto per Firenze.": "audio/sample/pt-t-11-ex1.mp3",
    "Vorrei due biglietti per Roma.": "audio/sample/pt-t-11-ex2.mp3",
    "Un biglietto di andata e ritorno per Napoli, per favore.": "audio/sample/pt-t-12-ex1.mp3",
    "Solo andata, grazie.": "audio/sample/pt-t-12-ex2.mp3",
    "A che ora parte il treno per Milano?": "audio/sample/pt-t-13-ex1.mp3",
    "A che ora parte il prossimo autobus?": "audio/sample/pt-t-13-ex2.mp3",
    "Da quale binario parte il regionale?": "audio/sample/pt-t-14-ex1.mp3",
    "Da quale binario parte l'Intercity?": "audio/sample/pt-t-14-ex2.mp3",
    "Il treno è in ritardo di venti minuti?": "audio/sample/pt-t-15-ex1.mp3",
    "Il treno è cancellato?": "audio/sample/pt-t-15-ex2.mp3",
    "Devo fare il cambio a Bologna?": "audio/sample/pt-t-16-ex1.mp3",
    "Devo cambiare a Termini?": "audio/sample/pt-t-16-ex2.mp3",
    "Questo treno ferma a Pisa?": "audio/sample/pt-t-17-ex1.mp3",
    "Questo autobus ferma in centro?": "audio/sample/pt-t-17-ex2.mp3",
    "Scendo alla prossima fermata, per favore.": "audio/sample/pt-t-18-ex1.mp3",
    "Devo scendere qui.": "audio/sample/pt-t-18-ex2.mp3",
    "Ho una prenotazione a nome Kim.": "audio/sample/pt-t-19-ex1.mp3",
    "Ho una prenotazione per due notti.": "audio/sample/pt-t-19-ex2.mp3",
    "Avete una camera doppia libera?": "audio/sample/pt-t-20-ex1.mp3",
    "Avete una camera singola per stanotte?": "audio/sample/pt-t-20-ex2.mp3",
    "La colazione è inclusa nel prezzo?": "audio/sample/pt-t-21-ex1.mp3",
    "A che ora è la colazione?": "audio/sample/pt-t-21-ex2.mp3",
    "Sarei grato se potesse confermare.": "audio/sample/pt-p-05-ex1.mp3",
    "Sarei grato se mi rispondesse presto.": "audio/sample/pt-p-05-ex2.mp3",
    "La ringrazio per la collaborazione.": "audio/sample/pt-p-06-ex1.mp3",
    "La ringrazio per la tempestiva risposta.": "audio/sample/pt-p-06-ex2.mp3",
    "La prego di attendere un momento.": "audio/sample/pt-p-07-ex1.mp3",
    "La prego di considerare la mia richiesta.": "audio/sample/pt-p-07-ex2.mp3",
    "Mi scusi se la disturbo.": "audio/sample/pt-p-08-ex1.mp3",
    "Mi scusi se scrivo così tardi.": "audio/sample/pt-p-08-ex2.mp3",
    "Le chiedo scusa per il ritardo.": "audio/sample/pt-p-09-ex1.mp3",
    "Le chiedo scusa per l'inconveniente.": "audio/sample/pt-p-09-ex2.mp3",
    "Mi dispiace disturbarla.": "audio/sample/pt-p-10-ex1.mp3",
    "Mi dispiace non poter venire.": "audio/sample/pt-p-10-ex2.mp3",
    "Non c'è di che, è un piacere.": "audio/sample/pt-p-11-ex1.mp3",
    "Non c'è di che, figuriamoci.": "audio/sample/pt-p-11-ex2.mp3",
    "Con piacere, lo faccio volentieri.": "audio/sample/pt-p-12-ex1.mp3",
    "Con piacere, a che ora?": "audio/sample/pt-p-12-ex2.mp3",
    "Volentieri, grazie mille.": "audio/sample/pt-p-13-ex1.mp3",
    "Un caffè? Volentieri!": "audio/sample/pt-p-13-ex2.mp3",
    "Purtroppo non posso venire.": "audio/sample/pt-p-14-ex1.mp3",
    "Purtroppo è già pieno.": "audio/sample/pt-p-14-ex2.mp3",
    "Mi spiace, ma ho un altro impegno.": "audio/sample/pt-p-15-ex1.mp3",
    "Mi spiace, ma non è possibile.": "audio/sample/pt-p-15-ex2.mp3",
    "Se non Le dispiace, preferirei domani.": "audio/sample/pt-p-16-ex1.mp3",
    "Se non Le dispiace, mi siedo qui.": "audio/sample/pt-p-16-ex2.mp3",
    "Le va bene se ci vediamo alle dieci?": "audio/sample/pt-p-17-ex1.mp3",
    "Le va bene se pago io?": "audio/sample/pt-p-17-ex2.mp3",
    "Le va bene giovedì alle tre?": "audio/sample/pt-p-18-ex1.mp3",
    "Le va bene domani mattina?": "audio/sample/pt-p-18-ex2.mp3",
    "Come preferisce, per me va bene.": "audio/sample/pt-p-19-ex1.mp3",
    "Come preferisce, io sono libero.": "audio/sample/pt-p-19-ex2.mp3",
    "Sono a Sua disposizione per chiarimenti.": "audio/sample/pt-p-20-ex1.mp3",
    "Resto a Sua disposizione.": "audio/sample/pt-p-20-ex2.mp3"
  };
  var sampleAudio = { el: null, token: 0, playing: null, last: null };
  /* ═══════════════ ☁️ Backblaze B2 PRO MP3 index (italian/audio/b2/<id>.mp3 · 10,570 clips · 2026-12-30/31 · it-IT-ElsaNeural · edge-tts)
     1호기 500: Survival 250 (PRO front: base pack sv-immigration-07 … sv-emergency-20 + ext pack head sv-airport-031 … sv-airport-119)
       + Patterns 250 (125 patterns: beginner pt-b-22 … pt-b-67 · travel pt-t-22 … pt-t-66 · polite pt-p-21 … pt-p-61).
     2호기 1,000: Survival 500 (next PRO cards in list order: sv-airport-120 … sv-shopping-091 — airport · immigration · hotel ·
       restaurant · taxi · cafe · shopping)
       + Patterns 500 (250 patterns: beginner pt-b-68 … pt-b-151 · travel pt-t-67 … pt-t-150 · polite pt-p-62 … pt-p-144).
     3호기 70: +70 Rizz extension clips (2026-12-30 · rz-cute-11 … rz-couple-24 · same site voice · edge-tts).
     4호기 1,000: Survival 500 (next PRO cards in list order: sv-shopping-092 … svx-bank-043 — shopping · hospital · emergency ·
       transport · phone · bank)
       + Patterns 500 (250 patterns: beginner pt-b-152 … pt-b-235 · travel pt-t-151 … pt-t-235 · polite pt-p-145 … pt-p-231).
     5호기 1,000: Survival 500 (next PRO cards in list order: svx-bank-044 … svx-night-070 — bank · tour · car · lost · rent · night)
       + Patterns 500 (250 patterns: beginner pt-b-236 … pt-b-319 · travel pt-t-236 … pt-t-318 · polite pt-p-232 … pt-p-314).
     6호기 1,000: Survival 500 (next PRO cards in list order: svx-night-071 … svy-beach-096 — night · post · tickets · salon · gym · beach)
       + Patterns 500 (250 patterns: beginner pt-b-320 … pt-b-403 · travel pt-t-319 … pt-t-402 · polite pt-p-315 … pt-p-397).
     7호기 1,000: Survival 98 (next PRO cards in list order: svy-beach-097 … svy-delivery-099 — beach · delivery; svy-delivery-100 left for the next batch so the pattern count stays even)
       + Patterns 902 (451 patterns: beginner pt-b-404 … pt-b-554 · travel pt-t-403 … pt-t-623 · polite pt-p-398 … pt-p-547).
     8호기 1,000: Patterns 1,000 (500 patterns: beginner pt-b-555 … pt-b-737 · travel pt-t-624 … pt-t-827 · polite pt-p-548 … pt-p-717); Survival PRO svy-delivery-100 still pending (1 card cannot pair with an even pattern count → next batch).
     9호기 1,000: Patterns 1,000 (500 patterns: beginner pt-b-738 … pt-b-913 · travel pt-t-828 … pt-t-999 · polite pt-p-718 … pt-p-893); data fix pt-p-720…724 「a alle / a a」 → 「alle / a」; Survival PRO svy-delivery-100 still pending (1 card cannot pair with an even pattern count → next batch).
     10호기 1,000: Survival 1 (svy-delivery-100 「Posso cambiare la fascia oraria?」 → Survival PRO 100%) + Patterns 388 (194 patterns: beginner pt-b-914 … pt-b-1000 · polite pt-p-894 … pt-p-1000 → core 3 levels 100%) + Rizz 124 (rz-cute-03 … rz-couple-40 → Rizz PRO 100%) + Vibe 260 (vb-greeting-02-casual … vb-conflict-10-formal → Vibe PRO 100%) + Business 120 (bz-005 … bz-140 → Business PRO 100%) + Humor 80 (hm-005 … hm-100 → Humor PRO 100%) + Literal 27 (lt-005 … lt-037); data fix sv-phone-048…052 「Per per …」 → 「Per …」 (same ids · new key · re-synthesised).
     11호기 1,000: Patterns 1,000 — 500 patterns × 2 examples from the 11 THEMED levels of data-patterns-ext2.js (round-robin: bn·ho·cl·be·dl pt2-*-011 … pt2-*-056 · pa·sm·sp·na·ed·lg pt2-*-011 … pt2-*-055); data fix data-patterns-ext2.js: 100 lowercase sentence starts → capitalised + 220 「{E}」 English-gloss placeholders → slot text (same 21 wave-10 items re-synthesised).
     12호기 1,000: Patterns 1,000 — 500 patterns × 2 examples from the 11 THEMED levels of data-patterns-ext2.js, continued from wave-11 cursors (round-robin: bn·ho·cl·be·dl pt2-*-057 … pt2-*-102 · cl·be → pt2-*-103 · pa·sm·sp·na·ed·lg pt2-*-056 … pt2-*-100 · ed·lg → pt2-*-101); 4 duplicate-example patterns skipped (pt2-lg-072 · pt2-ed-075 · pt2-be-086 · pt2-cl-102); no data fix.
     Streamed from the public Backblaze B2 bucket `malpop-audio`:
     https://f004.backblazeb2.com/file/malpop-audio/italian/audio/b2/<id>.mp3 (CORS + Range enabled · audio/mpeg).
     Playback order: repo-local audio/sample/*.mp3 (SAMPLE_AUDIO_MAP · 369 clips) FIRST → B2 stream (this map · 10,570 clips) → smart it-IT TTS.
     Mirror of audio/b2_map.json (10,570 keys). ═══════════════ */
  var B2_AUDIO_BASE = 'https://f004.backblazeb2.com/file/malpop-audio/italian/';
  var B2_AUDIO_DIR = 'audio/b2/';
  var B2_AUDIO_MAP = {
    "Il volo di ritorno è il dieci gennaio.": "sv-immigration-07",
    "Non ho nulla da dichiarare.": "sv-immigration-08",
    "Ho dei medicinali per uso personale.": "sv-immigration-09",
    "È la mia prima visita in Italia.": "sv-immigration-10",
    "Sono in vacanza con la mia famiglia.": "sv-immigration-11",
    "Viaggio da solo.": "sv-immigration-12",
    "Il motivo del viaggio è una conferenza.": "sv-immigration-13",
    "Ho un visto per studio.": "sv-immigration-14",
    "Dove ritiro il bagaglio?": "sv-immigration-15",
    "Devo passare da un altro controllo?": "sv-immigration-16",
    "Sono qui come turista, per due settimane.": "sv-immigration-17",
    "L'indirizzo è in via Roma, numero dieci.": "sv-immigration-18",
    "Il mio compagno di viaggio è con me.": "sv-immigration-19",
    "Non parlo italiano, può parlare inglese?": "sv-immigration-20",
    "Posso contattare l'ambasciata?": "sv-immigration-21",
    "Ecco il mio numero di passaporto.": "sv-immigration-22",
    "Siamo sposati.": "sv-immigration-23",
    "Ho un permesso di soggiorno.": "sv-immigration-24",
    "Posso riempire il modulo in inglese?": "sv-immigration-25",
    "La mia camera è al terzo piano?": "sv-hotel-07",
    "Potrei avere la chiave della camera?": "sv-hotel-08",
    "L'aria condizionata non funziona.": "sv-hotel-09",
    "In camera non c'è l'acqua calda.": "sv-hotel-10",
    "Il wifi non si collega.": "sv-hotel-11",
    "Il bagno è sporco.": "sv-hotel-12",
    "Potrei avere un'altra camera?": "sv-hotel-13",
    "Potrei avere degli asciugamani in più?": "sv-hotel-14",
    "Domani parto presto, posso lasciare i bagagli?": "sv-hotel-15",
    "Potete chiamarmi un taxi?": "sv-hotel-16",
    "L'ascensore non funziona.": "sv-hotel-17",
    "Vorrei una camera doppia.": "sv-hotel-18",
    "La camera è troppo rumorosa.": "sv-hotel-19",
    "Vorrei prenotare una camera per due notti.": "sv-hotel-20",
    "Quanto costa la camera a notte?": "sv-hotel-21",
    "C'è il parcheggio in hotel?": "sv-hotel-22",
    "Posso pagare con la carta di credito?": "sv-hotel-23",
    "Potrei avere la fattura?": "sv-hotel-24",
    "Ho dimenticato qualcosa in camera.": "sv-hotel-25",
    "Avete un adattatore di corrente?": "sv-hotel-26",
    "Dove posso lasciare i bagagli dopo il check-out?": "sv-hotel-27",
    "Vorrei fare il check-out.": "sv-hotel-28",
    "Sono rimasto chiuso fuori dalla camera.": "sv-hotel-29",
    "Vorrei una camera più tranquilla.": "sv-hotel-30",
    "Sono vegetariano.": "sv-restaurant-07",
    "Sono allergico ai crostacei.": "sv-restaurant-08",
    "Sono allergico alle arachidi.": "sv-restaurant-09",
    "C'è glutine in questo piatto?": "sv-restaurant-10",
    "Questo piatto è piccante?": "sv-restaurant-11",
    "Potrei avere dell'acqua naturale?": "sv-restaurant-12",
    "Una bottiglia d'acqua gassata, per favore.": "sv-restaurant-13",
    "Vorrei un bicchiere di vino rosso.": "sv-restaurant-14",
    "Potrei avere del pane?": "sv-restaurant-15",
    "Il cibo è buonissimo!": "sv-restaurant-16",
    "Questa pasta è troppo salata.": "sv-restaurant-17",
    "Potrei avere il conto?": "sv-restaurant-18",
    "Possiamo pagare separatamente?": "sv-restaurant-19",
    "Accettate carte di credito?": "sv-restaurant-20",
    "C'è il coperto?": "sv-restaurant-21",
    "Vorrei un caffè dopo il pasto.": "sv-restaurant-22",
    "Avete piatti senza carne?": "sv-restaurant-23",
    "La carne è ben cotta?": "sv-restaurant-24",
    "Potrei avere il dolce?": "sv-restaurant-25",
    "Mi porta un altro tovagliolo?": "sv-restaurant-26",
    "Dov'è il bagno del ristorante?": "sv-restaurant-27",
    "Vorrei ordinare da portare via.": "sv-restaurant-28",
    "Il servizio è incluso?": "sv-restaurant-29",
    "Grazie, era tutto squisito.": "sv-restaurant-30",
    "Si fermi al prossimo angolo.": "sv-taxi-07",
    "Scendo qui.": "sv-taxi-08",
    "Quanto tempo ci vuole per arrivare?": "sv-taxi-09",
    "C'è molto traffico?": "sv-taxi-10",
    "Mi porta al porto?": "sv-taxi-11",
    "Siamo arrivati?": "sv-taxi-12",
    "Quanto le devo?": "sv-taxi-13",
    "Mi dispiace, non ho spiccioli.": "sv-taxi-14",
    "Si può pagare con la carta?": "sv-taxi-15",
    "Mi serve uno scontrino.": "sv-taxi-16",
    "Può aspettarmi un minuto?": "sv-taxi-17",
    "È libero?": "sv-taxi-18",
    "Ho una valigia, può aprire il bagagliaio?": "sv-taxi-19",
    "Può rallentare, per favore?": "sv-taxi-20",
    "Qual è la strada più veloce?": "sv-taxi-21",
    "Mi porta in centro?": "sv-taxi-22",
    "Può fermare qui al semaforo?": "sv-taxi-23",
    "Dov'è la fermata dei taxi?": "sv-taxi-24",
    "Può chiamarmi un taxi per le sette?": "sv-taxi-25",
    "Avete il latte di soia?": "sv-cafe-07",
    "Un bicchiere d'acqua, per favore.": "sv-cafe-08",
    "Quanto costa il cappuccino?": "sv-cafe-09",
    "Accettate carte?": "sv-cafe-10",
    "Lo prendo da portare via.": "sv-cafe-11",
    "Lo prendo qui al banco.": "sv-cafe-12",
    "C'è il wifi qui?": "sv-cafe-13",
    "Qual è la password del wifi?": "sv-cafe-14",
    "Un cornetto alla crema, per favore.": "sv-cafe-15",
    "Avete qualcosa senza glutine?": "sv-cafe-16",
    "Vorrei un cioccolato caldo.": "sv-cafe-17",
    "Un succo d'arancia, per favore.": "sv-cafe-18",
    "Mi porta un cucchiaino?": "sv-cafe-19",
    "Un altro caffè, per favore.": "sv-cafe-20",
    "Dove posso sedermi?": "sv-cafe-21",
    "È occupato questo tavolo?": "sv-cafe-22",
    "Posso avere un tovagliolo?": "sv-cafe-23",
    "Avete la granita?": "sv-cafe-24",
    "Il conto, per favore.": "sv-cafe-25",
    "Avete questo in un altro colore?": "sv-shopping-07",
    "Posso pagare con la carta?": "sv-shopping-08",
    "Accettate contanti?": "sv-shopping-09",
    "Mi fa lo scontrino?": "sv-shopping-10",
    "È troppo caro.": "sv-shopping-11",
    "Mi può fare uno sconto?": "sv-shopping-12",
    "Dov'è la cassa?": "sv-shopping-13",
    "Dove sono i camerini?": "sv-shopping-14",
    "Avete qualcosa in saldo?": "sv-shopping-15",
    "Vorrei un sacchetto.": "sv-shopping-16",
    "Posso avere il rimborso?": "sv-shopping-17",
    "Posso cambiarlo?": "sv-shopping-18",
    "Questo è rotto.": "sv-shopping-19",
    "Avete pile?": "sv-shopping-20",
    "Cercavo un regalo.": "sv-shopping-21",
    "Posso avere un'altra taglia?": "sv-shopping-22",
    "Questo è di vera pelle?": "sv-shopping-23",
    "Avete la quarantadue?": "sv-shopping-24",
    "Posso pagare a rate?": "sv-shopping-25",
    "Dov'è il supermercato più vicino?": "sv-shopping-26",
    "Avete il pane fresco?": "sv-shopping-27",
    "Quanto pesa questo?": "sv-shopping-28",
    "Vorrei un etto di prosciutto.": "sv-shopping-29",
    "Posso avere il resto in monete?": "sv-shopping-30",
    "Ho difficoltà a respirare.": "sv-hospital-07",
    "Ho dolore al petto.": "sv-hospital-08",
    "Mi fa male qui.": "sv-hospital-09",
    "Sono allergico alla penicillina.": "sv-hospital-10",
    "Sono diabetico.": "sv-hospital-11",
    "Prendo queste medicine.": "sv-hospital-12",
    "Ho bisogno di un medico.": "sv-hospital-13",
    "Vorrei vedere un medico, per favore.": "sv-hospital-14",
    "Ho bisogno di un'ambulanza.": "sv-hospital-16",
    "Mi sono tagliato il dito.": "sv-hospital-17",
    "Mi sono fatto male alla caviglia.": "sv-hospital-18",
    "Ho la tosse da tre giorni.": "sv-hospital-19",
    "Ho preso un'insolazione.": "sv-hospital-20",
    "Ho bisogno di una ricetta.": "sv-hospital-21",
    "Questo farmaco è senza ricetta?": "sv-hospital-22",
    "Quante volte al giorno lo prendo?": "sv-hospital-23",
    "Sono incinta.": "sv-hospital-24",
    "Ho il gruppo sanguigno A positivo.": "sv-hospital-25",
    "Mi hanno rubato il telefono.": "sv-emergency-07",
    "Ho perso il passaporto.": "sv-emergency-08",
    "Ho bisogno di aiuto.": "sv-emergency-09",
    "Non parlo italiano.": "sv-emergency-10",
    "C'è un ladro!": "sv-emergency-11",
    "Sono stato aggredito.": "sv-emergency-12",
    "Ho perso il portafoglio.": "sv-emergency-13",
    "La mia borsa è sparita.": "sv-emergency-14",
    "C'è stato un incidente.": "sv-emergency-15",
    "Qualcuno si sente male.": "sv-emergency-16",
    "Dov'è l'ospedale più vicino?": "sv-emergency-17",
    "Dov'è il commissariato?": "sv-emergency-18",
    "Come posso chiamare l'ambasciata?": "sv-emergency-19",
    "Ho bisogno di un avvocato.": "sv-emergency-20",
    "Dov’è il gate 1?": "sv-airport-031",
    "Dov’è il gate 2?": "sv-airport-032",
    "Dov’è il gate 3?": "sv-airport-033",
    "Dov’è il gate 4?": "sv-airport-034",
    "Dov’è il gate 5?": "sv-airport-035",
    "Dov’è il gate 6?": "sv-airport-036",
    "Dov’è il gate 7?": "sv-airport-037",
    "Dov’è il gate 8?": "sv-airport-038",
    "Dov’è il gate 9?": "sv-airport-039",
    "Dov’è il gate 10?": "sv-airport-040",
    "Dov’è il gate 11?": "sv-airport-041",
    "Dov’è il gate 12?": "sv-airport-042",
    "Dov’è il gate 13?": "sv-airport-043",
    "Dov’è il gate 14?": "sv-airport-044",
    "Dov’è il gate 15?": "sv-airport-045",
    "Dov’è il gate 16?": "sv-airport-046",
    "Dov’è il gate 17?": "sv-airport-047",
    "Dov’è il gate 18?": "sv-airport-048",
    "Dov’è il gate 19?": "sv-airport-049",
    "Dov’è il gate 20?": "sv-airport-050",
    "Il volo per Roma è in ritardo?": "sv-airport-051",
    "Il volo per Milano è in ritardo?": "sv-airport-052",
    "Il volo per Napoli è in ritardo?": "sv-airport-053",
    "Il volo per Firenze è in ritardo?": "sv-airport-054",
    "Il volo per Venezia è in ritardo?": "sv-airport-055",
    "Il volo per Torino è in ritardo?": "sv-airport-056",
    "Il volo per Bologna è in ritardo?": "sv-airport-057",
    "Il volo per Palermo è in ritardo?": "sv-airport-058",
    "Il volo per Genova è in ritardo?": "sv-airport-059",
    "Il volo per Verona è in ritardo?": "sv-airport-060",
    "Il volo per Pisa è in ritardo?": "sv-airport-061",
    "Il volo per Siena è in ritardo?": "sv-airport-062",
    "Il volo per Bari è in ritardo?": "sv-airport-063",
    "Il volo per Lecce è in ritardo?": "sv-airport-064",
    "Il volo per Catania è in ritardo?": "sv-airport-065",
    "Il volo per Trieste è in ritardo?": "sv-airport-066",
    "Il volo per Padova è in ritardo?": "sv-airport-067",
    "Il volo per Parma è in ritardo?": "sv-airport-068",
    "Il volo per Modena è in ritardo?": "sv-airport-069",
    "Il volo per Perugia è in ritardo?": "sv-airport-070",
    "Il volo per Cagliari è in ritardo?": "sv-airport-071",
    "Il volo per Bergamo è in ritardo?": "sv-airport-072",
    "Il volo per Brescia è in ritardo?": "sv-airport-073",
    "Il volo per Como è in ritardo?": "sv-airport-074",
    "Il volo per Sorrento è in ritardo?": "sv-airport-075",
    "Il volo per Amalfi è in ritardo?": "sv-airport-076",
    "Il volo per Capri è in ritardo?": "sv-airport-077",
    "Il volo per Taormina è in ritardo?": "sv-airport-078",
    "Il volo per Matera è in ritardo?": "sv-airport-079",
    "Il volo per Assisi è in ritardo?": "sv-airport-080",
    "A che ora si imbarca per Roma?": "sv-airport-081",
    "A che ora si imbarca per Milano?": "sv-airport-082",
    "A che ora si imbarca per Napoli?": "sv-airport-083",
    "A che ora si imbarca per Firenze?": "sv-airport-084",
    "A che ora si imbarca per Venezia?": "sv-airport-085",
    "A che ora si imbarca per Torino?": "sv-airport-086",
    "A che ora si imbarca per Bologna?": "sv-airport-087",
    "A che ora si imbarca per Palermo?": "sv-airport-088",
    "A che ora si imbarca per Genova?": "sv-airport-089",
    "A che ora si imbarca per Verona?": "sv-airport-090",
    "A che ora si imbarca per Pisa?": "sv-airport-091",
    "A che ora si imbarca per Siena?": "sv-airport-092",
    "A che ora si imbarca per Bari?": "sv-airport-093",
    "A che ora si imbarca per Lecce?": "sv-airport-094",
    "A che ora si imbarca per Catania?": "sv-airport-095",
    "A che ora si imbarca per Trieste?": "sv-airport-096",
    "A che ora si imbarca per Padova?": "sv-airport-097",
    "A che ora si imbarca per Parma?": "sv-airport-098",
    "A che ora si imbarca per Modena?": "sv-airport-099",
    "A che ora si imbarca per Perugia?": "sv-airport-100",
    "A che ora si imbarca per Cagliari?": "sv-airport-101",
    "A che ora si imbarca per Bergamo?": "sv-airport-102",
    "A che ora si imbarca per Brescia?": "sv-airport-103",
    "A che ora si imbarca per Como?": "sv-airport-104",
    "A che ora si imbarca per Sorrento?": "sv-airport-105",
    "A che ora si imbarca per Amalfi?": "sv-airport-106",
    "A che ora si imbarca per Capri?": "sv-airport-107",
    "A che ora si imbarca per Taormina?": "sv-airport-108",
    "A che ora si imbarca per Matera?": "sv-airport-109",
    "A che ora si imbarca per Assisi?": "sv-airport-110",
    "Dov’è il banco del check-in?": "sv-airport-111",
    "Dov’è il controllo di sicurezza?": "sv-airport-112",
    "Dov’è il ritiro bagagli?": "sv-airport-113",
    "Dov’è la dogana?": "sv-airport-114",
    "Dov’è il gate?": "sv-airport-115",
    "Dov’è la sala d’attesa?": "sv-airport-116",
    "Dov’è il parcheggio?": "sv-airport-117",
    "Dov’è la fermata del bus?": "sv-airport-118",
    "Dov’è il deposito bagagli?": "sv-airport-119",
    "Adoro questa città.": "pt-b-22-ex1",
    "Adoro leggere.": "pt-b-22-ex2",
    "Vorrei lasciare i bagagli fino alle tre.": "pt-t-22-ex1",
    "Posso lasciare la valigia qui?": "pt-t-22-ex2",
    "In attesa di un Suo riscontro, La saluto cordialmente.": "pt-p-21-ex1",
    "Resto in attesa di un suo riscontro.": "pt-p-21-ex2",
    "Ti piace la cucina italiana?": "pt-b-23-ex1",
    "Ti piace viaggiare?": "pt-b-23-ex2",
    "La camera non ha l'aria condizionata.": "pt-t-23-ex1",
    "La camera non ha gli asciugamani.": "pt-t-23-ex2",
    "Gentile dott. Rossi,": "pt-p-22-ex1",
    "Gentile sig.ra Bianchi,": "pt-p-22-ex2",
    "Che cosa fai stasera?": "pt-b-24-ex1",
    "Che cosa significa questa parola?": "pt-b-24-ex2",
    "Potrei avere un altro cuscino, per favore?": "pt-t-24-ex1",
    "Potrei avere la chiave, per favore?": "pt-t-24-ex2",
    "Buongiorno, scrivo per chiedere informazioni.": "pt-p-23-ex1",
    "Buongiorno, scrivo per confermare l'appuntamento.": "pt-p-23-ex2",
    "Chi è quella ragazza?": "pt-b-25-ex1",
    "Chi è il responsabile?": "pt-b-25-ex2",
    "A che ora devo lasciare la camera domani?": "pt-t-25-ex1",
    "Posso lasciare la camera più tardi?": "pt-t-25-ex2",
    "Le scrivo in merito alla sua proposta.": "pt-p-24-ex1",
    "Le scrivo in merito alla fattura di marzo.": "pt-p-24-ex2",
    "Dov'è la stazione?": "pt-b-26-ex1",
    "Dov'è il bagno?": "pt-b-26-ex2",
    "Un tavolo per due persone, per favore.": "pt-t-26-ex1",
    "Un tavolo per quattro, vicino alla finestra.": "pt-t-26-ex2",
    "In allegato trova il preventivo richiesto.": "pt-p-25-ex1",
    "In allegato trova il contratto firmato.": "pt-p-25-ex2",
    "Dove sono le chiavi?": "pt-b-27-ex1",
    "Dove sono i taxi?": "pt-b-27-ex2",
    "Avete la pizza margherita?": "pt-t-27-ex1",
    "Avete piatti vegetariani?": "pt-t-27-ex2",
    "La ringrazio anticipatamente per la risposta.": "pt-p-26-ex1",
    "La ringrazio anticipatamente per la disponibilità.": "pt-p-26-ex2",
    "Quando parte il treno?": "pt-b-28-ex1",
    "Quando arrivi?": "pt-b-28-ex2",
    "Che cosa mi consiglia come primo?": "pt-t-28-ex1",
    "Che cosa mi consiglia per il dolce?": "pt-t-28-ex2",
    "Potrebbe confermarmi l'orario?": "pt-p-27-ex1",
    "Potrebbe confermarmi la prenotazione?": "pt-p-27-ex2",
    "Perché sei qui?": "pt-b-29-ex1",
    "Perché è chiuso?": "pt-b-29-ex2",
    "Prendo le tagliatelle al ragù.": "pt-t-29-ex1",
    "Prendo il pesce del giorno.": "pt-t-29-ex2",
    "Le confermo che il pagamento è partito.": "pt-p-28-ex1",
    "Le confermo che sarò presente.": "pt-p-28-ex2",
    "Come stai?": "pt-b-30-ex1",
    "Come si arriva in centro?": "pt-b-30-ex2",
    "Per me un'insalata caprese.": "pt-t-30-ex1",
    "Per me la zuppa di pesce.": "pt-t-30-ex2",
    "Le comunico che la riunione è spostata.": "pt-p-29-ex1",
    "Le comunico che il suo ordine è pronto.": "pt-p-29-ex2",
    "Quanto è grande?": "pt-b-32-ex1",
    "Quanto dista la stazione?": "pt-b-32-ex2",
    "Sono allergico alle noci.": "pt-t-31-ex1",
    "Sono allergica al latte.": "pt-t-31-ex2",
    "Le ricordo che la fattura è scaduta.": "pt-p-30-ex1",
    "Le ricordo l'appuntamento di domani.": "pt-p-30-ex2",
    "Quale treno va a Roma?": "pt-b-33-ex1",
    "Quale camera è la nostra?": "pt-b-33-ex2",
    "Questo dolce contiene uova?": "pt-t-32-ex1",
    "Questa salsa contiene aglio?": "pt-t-32-ex2",
    "Mi permetto di suggerire un'alternativa.": "pt-p-31-ex1",
    "Mi permetto di scriverle di nuovo.": "pt-p-31-ex2",
    "Che tempo fa oggi?": "pt-b-34-ex1",
    "Che tempo fa domani?": "pt-b-34-ex2",
    "Senza cipolla, per favore.": "pt-t-33-ex1",
    "Senza formaggio, per favore.": "pt-t-33-ex2",
    "Mi scuso per il disguido e la ringrazio per la pazienza.": "pt-p-32-ex1",
    "Ci scusiamo per il ritardo nella consegna.": "pt-p-32-ex2",
    "Scusi, che ora è?": "pt-b-35-ex1",
    "Che ora è lì?": "pt-b-35-ex2",
    "La bistecca, al punto giusto.": "pt-t-34-ex1",
    "Il filetto, ben cotto.": "pt-t-34-ex2",
    "Provvederò a inviare i documenti oggi.": "pt-p-33-ex1",
    "Provvederò al pagamento entro venerdì.": "pt-p-33-ex2",
    "Sto mangiando.": "pt-b-36-ex1",
    "Sto cercando l'hotel.": "pt-b-36-ex2",
    "Il conto, per favore, quando può.": "pt-t-35-ex1",
    "Possiamo pagare con la carta?": "pt-t-35-ex2",
    "La contatteremo al più presto per un riscontro.": "pt-p-34-ex1",
    "La ricontatteremo nei prossimi giorni.": "pt-p-34-ex2",
    "Sto per uscire.": "pt-b-37-ex1",
    "Sto per ordinare.": "pt-b-37-ex2",
    "Prendiamo due caffè e un cappuccino.": "pt-t-36-ex1",
    "Un caffè al banco, grazie.": "pt-t-36-ex2",
    "Per qualsiasi necessità, ci contatti pure.": "pt-p-35-ex1",
    "Per qualsiasi necessità, sono a disposizione.": "pt-p-35-ex2",
    "Vado a comprare il pane.": "pt-b-38-ex1",
    "Vado a Roma.": "pt-b-38-ex2",
    "Quanto viene in tutto?": "pt-t-37-ex1",
    "Quanto viene una bottiglia?": "pt-t-37-ex2",
    "Le chiedo gentilmente di rispondere entro domani.": "pt-p-36-ex1",
    "Le chiedo gentilmente di inviarmi il file.": "pt-p-36-ex2",
    "Vengo da Milano.": "pt-b-39-ex1",
    "Vengo da te stasera.": "pt-b-39-ex2",
    "Può darmi il menù?": "pt-t-38-ex1",
    "Può darmi un tovagliolo?": "pt-t-38-ex2",
    "Potrebbe indicarmi i costi?": "pt-p-37-ex1",
    "Potrebbe indicarmi l'indirizzo esatto?": "pt-p-37-ex2",
    "Sono di Napoli.": "pt-b-40-ex1",
    "Sono di Seoul.": "pt-b-40-ex2",
    "Il bagno è al piano di sotto?": "pt-t-39-ex1",
    "Il bagno è libero?": "pt-t-39-ex2",
    "Qual è il modo migliore per raggiungerla?": "pt-p-38-ex1",
    "Qual è il modo migliore per prenotare?": "pt-p-38-ex2",
    "Abito a Firenze.": "pt-b-41-ex1",
    "Abito in centro.": "pt-b-41-ex2",
    "Quanto costa il pomodoro al chilo?": "pt-t-40-ex1",
    "Quanto costa il prosciutto al chilo?": "pt-t-40-ex2",
    "Le sarei grato se potesse rispondermi oggi.": "pt-p-39-ex1",
    "Le sarei grato se potesse inviarmi i dati.": "pt-p-39-ex2",
    "Lavoro in un ufficio.": "pt-b-42-ex1",
    "Lavoro come insegnante.": "pt-b-42-ex2",
    "Vorrei due etti di prosciutto.": "pt-t-41-ex1",
    "Vorrei un chilo di mele.": "pt-t-41-ex2",
    "Non vedo l'ora di collaborare con lei.": "pt-p-40-ex1",
    "Non vedo l'ora di sentire il suo parere.": "pt-p-40-ex2",
    "Parlo un po' di italiano.": "pt-b-43-ex1",
    "Parlo tre lingue.": "pt-b-43-ex2",
    "Avete questo in una taglia in più?": "pt-t-42-ex1",
    "Avete questo in rosso?": "pt-t-42-ex2",
    "Grazie per la sua disponibilità, a presto.": "pt-p-41-ex1",
    "Grazie ancora per la collaborazione.": "pt-p-41-ex2",
    "Che cosa studi?": "pt-b-44-ex1",
    "Studi ancora?": "pt-b-44-ex2",
    "Posso provarlo in camerino?": "pt-t-43-ex1",
    "Posso provarla, questa camicia?": "pt-t-43-ex2",
    "La disturbo un attimo?": "pt-p-42-ex1",
    "La disturbo solo un minuto.": "pt-p-42-ex2",
    "Non capisco, scusi.": "pt-b-45-ex1",
    "Non capisco ancora.": "pt-b-45-ex2",
    "La giacca mi sta un po' larga.": "pt-t-44-ex1",
    "Questo numero mi sta stretto.": "pt-t-44-ex2",
    "Posso chiederle un favore?": "pt-p-43-ex1",
    "Posso chiederle un'informazione?": "pt-p-43-ex2",
    "Scusa, puoi ripetere?": "pt-b-46-ex1",
    "Puoi ripetere più piano?": "pt-b-46-ex2",
    "Va bene, lo prendo.": "pt-t-45-ex1",
    "Non lo prendo, grazie.": "pt-t-45-ex2",
    "Le do il mio numero di telefono, mi scriva pure.": "pt-p-44-ex1",
    "Le lascio il mio cellulare.": "pt-p-44-ex2",
    "Come si dice « train » in italiano?": "pt-b-47-ex1",
    "Come si dice « bill » in italiano?": "pt-b-47-ex2",
    "Quanto pago in tutto, scontrino incluso?": "pt-t-46-ex1",
    "Posso avere lo scontrino?": "pt-t-46-ex2",
    "Ci accordiamo così: ci sentiamo lunedì.": "pt-p-45-ex1",
    "Ci accordiamo per martedì alle dieci.": "pt-p-45-ex2",
    "Cosa vuol dire « al dente »?": "pt-b-48-ex1",
    "Cosa vuol dire questo cartello?": "pt-b-48-ex2",
    "Dov'è la cassa, per favore?": "pt-t-47-ex1",
    "Si paga alla cassa?": "pt-t-47-ex2",
    "La ringrazio per avermi aiutato.": "pt-p-46-ex1",
    "La ringrazio per avermi contattato.": "pt-p-46-ex2",
    "Cerco un albergo.": "pt-b-50-ex1",
    "Cerco la fermata dell'autobus.": "pt-b-50-ex2",
    "Ho prenotato online per stasera.": "pt-t-48-ex1",
    "Ho prenotato un tavolo a nome Rossi.": "pt-t-48-ex2",
    "Le auguro, buona giornata.": "pt-p-47-ex1",
    "Le auguro, buon proseguimento.": "pt-p-47-ex2",
    "Ecco il suo biglietto.": "pt-b-51-ex1",
    "Ecco il problema.": "pt-b-51-ex2",
    "Posso pagare in contanti?": "pt-t-49-ex1",
    "Posso pagare con il bancomat?": "pt-t-49-ex2",
    "Con i migliori saluti, Marco.": "pt-p-48-ex1",
    "Cordiali saluti, Laura Bianchi.": "pt-p-48-ex2",
    "Il caffè è buono.": "pt-b-52-ex1",
    "La camera è grande.": "pt-b-52-ex2",
    "Che numero di autobus va in centro?": "pt-t-50-ex1",
    "Che numero di autobus va all'aeroporto?": "pt-t-50-ex2",
    "Le posso offrire un caffè?": "pt-p-49-ex1",
    "Le posso offrire il mio posto?": "pt-p-49-ex2",
    "Questo vino è ottimo.": "pt-b-53-ex1",
    "Questa pasta è piccante.": "pt-b-53-ex2",
    "A nome Park, due persone, alle otto.": "pt-t-53-ex1",
    "A nome Rossi, quattro persone, per le dieci.": "pt-t-53-ex2",
    "Si accomodi, la prego.": "pt-p-50-ex1",
    "Si accomodi pure, c'è posto.": "pt-p-50-ex2",
    "Il mio passaporto è qui.": "pt-b-54-ex1",
    "La mia camera è al terzo piano.": "pt-b-54-ex2",
    "Quanto dura il tour?": "pt-t-54-ex1",
    "Quanto dura la crociera?": "pt-t-54-ex2",
    "Per favore, mi firmi qui.": "pt-p-51-ex1",
    "Firmi qui e qui, grazie.": "pt-p-51-ex2",
    "Il tuo cane è simpatico.": "pt-b-55-ex1",
    "La tua idea è ottima.": "pt-b-55-ex2",
    "Dove si comprano i biglietti per il museo?": "pt-t-55-ex1",
    "Dove si comprano i biglietti del treno?": "pt-t-55-ex2",
    "Avremmo bisogno di un preventivo.": "pt-p-52-ex1",
    "Avremmo bisogno di maggiori informazioni.": "pt-p-52-ex2",
    "Il suo biglietto, prego.": "pt-b-56-ex1",
    "La sua camera è pronta.": "pt-b-56-ex2",
    "Il museo è aperto la domenica?": "pt-t-56-ex1",
    "Il museo è aperto fino a che ora?": "pt-t-56-ex2",
    "Vi chiedo di confermare entro venerdì.": "pt-p-53-ex1",
    "Vi chiedo la cortesia di rispondere.": "pt-p-53-ex2",
    "Un caffè → due caffè.": "pt-b-58-ex1",
    "Una mela → due mele.": "pt-b-58-ex2",
    "Quanto costa l'ingresso alla mostra?": "pt-t-57-ex1",
    "L'ingresso è ridotto per gli anziani?": "pt-t-57-ex2",
    "Ti scrivo per la riunione di domani.": "pt-p-54-ex1",
    "Ti scrivo per chiederti un favore.": "pt-p-54-ex2",
    "Roma è più grande di Firenze.": "pt-b-59-ex1",
    "Il treno è meno caro dell'aereo.": "pt-b-59-ex2",
    "Vorrei una guida in inglese.": "pt-t-58-ex1",
    "C'è un'audioguida in coreano?": "pt-t-58-ex2",
    "Ci sentiamo domani mattina.": "pt-p-55-ex1",
    "Ci sentiamo dopo la riunione.": "pt-p-55-ex2",
    "È il più bel museo della città.": "pt-b-60-ex1",
    "È la stanza più grande dell'hotel.": "pt-b-60-ex2",
    "Posso fare foto dentro senza flash?": "pt-t-59-ex1",
    "Posso fare una foto al quadro?": "pt-t-59-ex2",
    "Facciamo il punto sul progetto.": "pt-p-56-ex1",
    "Facciamo il punto sui costi.": "pt-p-56-ex2",
    "È molto buono!": "pt-b-61-ex1",
    "È molto lontano.": "pt-b-61-ex2",
    "Scusi, che ore sono?": "pt-t-60-ex1",
    "Che ore sono in Italia adesso?": "pt-t-60-ex2",
    "Chi si occupa di questa pratica?": "pt-p-57-ex1",
    "Chi si occupa dell'ordine?": "pt-p-57-ex2",
    "Non è caro.": "pt-b-63-ex1",
    "Non è lontano.": "pt-b-63-ex2",
    "Oggi è sabato.": "pt-t-61-ex1",
    "Oggi è il primo maggio.": "pt-t-61-ex2",
    "Le mando subito il documento.": "pt-p-58-ex1",
    "Le mando subito i dettagli via mail.": "pt-p-58-ex2",
    "Non c'è un medico qui.": "pt-b-64-ex1",
    "Non c'è una farmacia qui.": "pt-b-64-ex2",
    "I negozi sono aperti la domenica?": "pt-t-62-ex1",
    "I negozi sono chiusi oggi?": "pt-t-62-ex2",
    "Ho ricevuto la sua mail, grazie.": "pt-p-59-ex1",
    "Ho ricevuto il pacco questa mattina.": "pt-p-59-ex2",
    "C'è un ristorante in questa strada?": "pt-b-65-ex1",
    "C'è posto in questo treno?": "pt-b-65-ex2",
    "Fa caldo anche oggi.": "pt-t-63-ex1",
    "Fa freddo d'inverno.": "pt-t-63-ex2",
    "Come da accordi, le invio il contratto.": "pt-p-60-ex1",
    "Come da accordi, ci incontriamo lunedì.": "pt-p-60-ex2",
    "A mezzogiorno mangiamo.": "pt-b-66-ex1",
    "Alle sei ci vediamo.": "pt-b-66-ex2",
    "Sta piovendo, prendiamo l'ombrello.": "pt-t-64-ex1",
    "Sta nevicando in montagna.": "pt-t-64-ex2",
    "In base al contratto, il pagamento è a trenta giorni.": "pt-p-61-ex1",
    "In base alla sua richiesta, inviamo il preventivo.": "pt-p-61-ex2",
    "Studio italiano da un anno.": "pt-b-67-ex1",
    "Aspetto da dieci minuti.": "pt-b-67-ex2",
    "Ho dimenticato il telefono in camera.": "pt-t-66-ex1",
    "Ho dimenticato il passaporto a casa.": "pt-t-66-ex2",
    "Dov’è l’ufficio oggetti smarriti?": "sv-airport-120",
    "Sono qui per studio.": "sv-immigration-026",
    "Sono qui per una conferenza.": "sv-immigration-027",
    "Sono qui per un congresso.": "sv-immigration-028",
    "Sono qui per una fiera.": "sv-immigration-029",
    "Sono qui per un corso di lingua.": "sv-immigration-030",
    "Sono qui per una visita a un amico.": "sv-immigration-031",
    "Sono qui per un colloquio di lavoro.": "sv-immigration-032",
    "Sono qui per una vacanza.": "sv-immigration-033",
    "Sono qui per una ricerca.": "sv-immigration-034",
    "Sono qui per una mostra.": "sv-immigration-035",
    "Sono qui per un concerto.": "sv-immigration-036",
    "Sono qui per uno stage.": "sv-immigration-037",
    "Sono qui per un progetto europeo.": "sv-immigration-038",
    "Resto in Italia per tre giorni.": "sv-immigration-039",
    "Resto in Italia per quattro giorni.": "sv-immigration-040",
    "Resto in Italia per cinque giorni.": "sv-immigration-041",
    "Resto in Italia per una settimana.": "sv-immigration-042",
    "Resto in Italia per dieci giorni.": "sv-immigration-043",
    "Resto in Italia per due settimane.": "sv-immigration-044",
    "Resto in Italia per un mese.": "sv-immigration-045",
    "Resto in Italia per due mesi.": "sv-immigration-046",
    "Resto in Italia per tre mesi.": "sv-immigration-047",
    "Resto in Italia per sei mesi.": "sv-immigration-048",
    "Resto in Italia per un anno.": "sv-immigration-049",
    "Resto in Italia per pochi giorni.": "sv-immigration-050",
    "Resto in Italia per alcune settimane.": "sv-immigration-051",
    "Resto in Italia per il fine settimana.": "sv-immigration-052",
    "Resto in Italia per una notte.": "sv-immigration-053",
    "Alloggio in un hotel.": "sv-immigration-054",
    "Alloggio in un ostello.": "sv-immigration-055",
    "Alloggio in un bed and breakfast.": "sv-immigration-056",
    "Alloggio in un appartamento.": "sv-immigration-057",
    "Alloggio da un amico.": "sv-immigration-058",
    "Alloggio da parenti.": "sv-immigration-059",
    "Alloggio in una pensione.": "sv-immigration-060",
    "Alloggio in un agriturismo.": "sv-immigration-061",
    "Alloggio in un campeggio.": "sv-immigration-062",
    "Alloggio in un residence.": "sv-immigration-063",
    "Ho il passaporto pronto.": "sv-immigration-064",
    "Ho il passaporto nuovo.": "sv-immigration-065",
    "Ho il passaporto rinnovato.": "sv-immigration-066",
    "Ho il passaporto scaduto.": "sv-immigration-067",
    "Ho il passaporto nell’altra borsa.": "sv-immigration-068",
    "Ho il passaporto nel bagaglio a mano.": "sv-immigration-069",
    "Ho il passaporto qui.": "sv-immigration-070",
    "Ho il passaporto in ordine.": "sv-immigration-071",
    "Ho il passaporto valido.": "sv-immigration-072",
    "Ho il passaporto con il visto.": "sv-immigration-073",
    "Il motivo del viaggio è il turismo.": "sv-immigration-074",
    "Il motivo del viaggio è il lavoro.": "sv-immigration-075",
    "Il motivo del viaggio è lo studio.": "sv-immigration-076",
    "Il motivo del viaggio è la famiglia.": "sv-immigration-077",
    "Il motivo del viaggio è la salute.": "sv-immigration-078",
    "Il motivo del viaggio è un evento culturale.": "sv-immigration-079",
    "Il motivo del viaggio è uno scambio.": "sv-immigration-080",
    "Il motivo del viaggio è un’opportunità di lavoro.": "sv-immigration-081",
    "Il motivo del viaggio è una visita medica.": "sv-immigration-082",
    "Il motivo del viaggio è un matrimonio.": "sv-immigration-083",
    "Questo è il mio passaporto.": "sv-immigration-084",
    "Questo è il mio biglietto di ritorno.": "sv-immigration-085",
    "Questo è il mio voucher dell’hotel.": "sv-immigration-086",
    "Questo è il mio permesso di soggiorno.": "sv-immigration-087",
    "Questo è il mio documento di viaggio.": "sv-immigration-088",
    "Questo è il mio modulo compilato.": "sv-immigration-089",
    "Questo è il mio visto.": "sv-immigration-090",
    "Questo è il mio indirizzo in Italia.": "sv-immigration-091",
    "Questo è il mio numero di telefono.": "sv-immigration-092",
    "Questo è il mio modulo di ingresso.": "sv-immigration-093",
    "Dove si trova il controllo passaporti?": "sv-immigration-094",
    "Dove si trova il ritiro bagagli?": "sv-immigration-095",
    "Dove si trova l’uscita?": "sv-immigration-096",
    "Dove si trova la dogana?": "sv-immigration-097",
    "Dove si trova la navetta per il centro?": "sv-immigration-098",
    "Dove si trova la metropolitana?": "sv-immigration-099",
    "Dove si trova la fermata dei taxi?": "sv-immigration-100",
    "Dove si trova il parcheggio?": "sv-immigration-101",
    "Dove si trova l’ufficio informazioni?": "sv-immigration-102",
    "Dove si trova la sala d’attesa?": "sv-immigration-103",
    "Sono diretto a Roma.": "sv-immigration-104",
    "Sono diretto a Milano.": "sv-immigration-105",
    "Sono diretto a Napoli.": "sv-immigration-106",
    "Sono diretto a Firenze.": "sv-immigration-107",
    "Sono diretto a Venezia.": "sv-immigration-108",
    "Sono diretto a Torino.": "sv-immigration-109",
    "Sono diretto a Bologna.": "sv-immigration-110",
    "Vorrei una camera singola, per favore.": "sv-hotel-031",
    "Vorrei una camera doppia, per favore.": "sv-hotel-032",
    "Vorrei una camera matrimoniale, per favore.": "sv-hotel-033",
    "Vorrei una suite, per favore.": "sv-hotel-034",
    "Vorrei la colazione, per favore.": "sv-hotel-035",
    "Vorrei il check-in, per favore.": "sv-hotel-036",
    "Vorrei il check-out, per favore.": "sv-hotel-037",
    "Vorrei la reception, per favore.": "sv-hotel-038",
    "Vorrei la chiave, per favore.": "sv-hotel-039",
    "Vorrei una camera tranquilla, per favore.": "sv-hotel-040",
    "Vorrei una camera con balcone, per favore.": "sv-hotel-041",
    "Vorrei una camera con vista, per favore.": "sv-hotel-042",
    "Vorrei la piscina, per favore.": "sv-hotel-043",
    "Vorrei la palestra, per favore.": "sv-hotel-044",
    "Vorrei il parcheggio, per favore.": "sv-hotel-045",
    "Vorrei l’aria condizionata, per favore.": "sv-hotel-046",
    "Vorrei il wi-fi, per favore.": "sv-hotel-047",
    "Vorrei il servizio in camera, per favore.": "sv-hotel-048",
    "Vorrei l’ascensore, per favore.": "sv-hotel-049",
    "Vorrei la lavanderia, per favore.": "sv-hotel-050",
    "Vorrei un letto in più, per favore.": "sv-hotel-051",
    "Vorrei una coperta in più, per favore.": "sv-hotel-052",
    "Vorrei un asciugamano pulito, per favore.": "sv-hotel-053",
    "Vorrei la cassaforte, per favore.": "sv-hotel-054",
    "Vorrei il minibar, per favore.": "sv-hotel-055",
    "Vorrei la doccia, per favore.": "sv-hotel-056",
    "Vorrei un bagno privato, per favore.": "sv-hotel-057",
    "Vorrei il riscaldamento, per favore.": "sv-hotel-058",
    "Vorrei la terrazza, per favore.": "sv-hotel-059",
    "Vorrei la palestra gratuita, per favore.": "sv-hotel-060",
    "Avete una camera singola libera?": "sv-hotel-061",
    "Avete una camera matrimoniale libera?": "sv-hotel-063",
    "Avete una suite libera?": "sv-hotel-064",
    "Avete una camera tripla libera?": "sv-hotel-065",
    "Avete una camera per famiglie libera?": "sv-hotel-066",
    "Avete una camera per disabili libera?": "sv-hotel-067",
    "Avete una camera economica libera?": "sv-hotel-068",
    "La colazione è compreso nel prezzo?": "sv-hotel-069",
    "Il wi-fi è compreso nel prezzo?": "sv-hotel-070",
    "Il parcheggio è compreso nel prezzo?": "sv-hotel-071",
    "L’aria condizionata è compreso nel prezzo?": "sv-hotel-072",
    "Il servizio in camera è compreso nel prezzo?": "sv-hotel-073",
    "L’accesso alla piscina è compreso nel prezzo?": "sv-hotel-074",
    "La tassa di soggiorno è compreso nel prezzo?": "sv-hotel-075",
    "La pulizia della camera è compreso nel prezzo?": "sv-hotel-076",
    "Il cambio asciugamani è compreso nel prezzo?": "sv-hotel-077",
    "L’uso della palestra è compreso nel prezzo?": "sv-hotel-078",
    "Il minibar è compreso nel prezzo?": "sv-hotel-079",
    "La cassaforte è compreso nel prezzo?": "sv-hotel-080",
    "La lavanderia è compreso nel prezzo?": "sv-hotel-081",
    "Il trasferimento dall’aeroporto è compreso nel prezzo?": "sv-hotel-082",
    "La cena è compreso nel prezzo?": "sv-hotel-083",
    "A che ora è il check-in?": "sv-hotel-085",
    "A che ora è la cena?": "sv-hotel-086",
    "A che ora è la pulizia della camera?": "sv-hotel-087",
    "A che ora è la chiusura della piscina?": "sv-hotel-088",
    "A che ora è l’apertura della palestra?": "sv-hotel-089",
    "A che ora è il servizio in camera?": "sv-hotel-090",
    "A che ora è la lavanderia?": "sv-hotel-091",
    "A che ora è la cassa?": "sv-hotel-092",
    "A che ora è il bar?": "sv-hotel-093",
    "A che ora è la reception?": "sv-hotel-094",
    "Potrei avere un asciugamano pulito?": "sv-hotel-095",
    "Potrei avere una coperta in più?": "sv-hotel-096",
    "Potrei avere un cuscino in più?": "sv-hotel-097",
    "Potrei avere un letto in più?": "sv-hotel-098",
    "Potrei avere un adattatore?": "sv-hotel-099",
    "Potrei avere lo spazzolino?": "sv-hotel-100",
    "Potrei avere il sapone?": "sv-hotel-101",
    "Potrei avere la carta igienica?": "sv-hotel-102",
    "Potrei avere un altro cuscino?": "sv-hotel-103",
    "Potrei avere il tè in camera?": "sv-hotel-104",
    "Potrei avere una bottiglia d’acqua?": "sv-hotel-105",
    "Potrei avere un ferro da stiro?": "sv-hotel-106",
    "La mia camera è al primo piano.": "sv-hotel-107",
    "La mia camera è al secondo piano.": "sv-hotel-108",
    "La mia camera è al quarto piano.": "sv-hotel-110",
    "La mia camera è al quinto piano.": "sv-hotel-111",
    "La mia camera è al sesto piano.": "sv-hotel-112",
    "La mia camera è al piano terra.": "sv-hotel-113",
    "Ho una prenotazione a nome Rossi.": "sv-hotel-114",
    "Ho una prenotazione a nome Bianchi.": "sv-hotel-115",
    "Ho una prenotazione a nome Ferrari.": "sv-hotel-116",
    "Ho una prenotazione a nome Russo.": "sv-hotel-117",
    "Ho una prenotazione a nome Esposito.": "sv-hotel-118",
    "Ho una prenotazione a nome Lee.": "sv-hotel-120",
    "Ho una prenotazione a nome Wang.": "sv-hotel-121",
    "Ho una prenotazione a nome Smith.": "sv-hotel-122",
    "Ho una prenotazione a nome Müller.": "sv-hotel-123",
    "Ho una prenotazione a nome Martin.": "sv-hotel-124",
    "Ho una prenotazione a nome Silva.": "sv-hotel-125",
    "Ho una prenotazione a nome Tanaka.": "sv-hotel-126",
    "Vorrei lasciare il passaporto in cassaforte.": "sv-hotel-127",
    "Vorrei lasciare i gioielli in cassaforte.": "sv-hotel-128",
    "Vorrei lasciare il portafoglio in cassaforte.": "sv-hotel-129",
    "Vorrei lasciare i contanti in cassaforte.": "sv-hotel-130",
    "Vorrei un tavolo per due.": "sv-restaurant-031",
    "Vorrei un tavolo per quattro.": "sv-restaurant-032",
    "Vorrei il menù.": "sv-restaurant-033",
    "Vorrei il menù del giorno.": "sv-restaurant-034",
    "Vorrei un antipasto.": "sv-restaurant-035",
    "Vorrei il primo.": "sv-restaurant-036",
    "Vorrei il secondo.": "sv-restaurant-037",
    "Vorrei il contorno.": "sv-restaurant-038",
    "Vorrei il dolce.": "sv-restaurant-039",
    "Vorrei il conto.": "sv-restaurant-040",
    "Vorrei una bottiglia d’acqua.": "sv-restaurant-041",
    "Vorrei il vino della casa.": "sv-restaurant-042",
    "Vorrei una birra alla spina.": "sv-restaurant-043",
    "Vorrei un amaro.": "sv-restaurant-045",
    "Vorrei un tavolo all’aperto.": "sv-restaurant-046",
    "Vorrei un tavolo vicino alla finestra.": "sv-restaurant-047",
    "Vorrei il piatto del giorno.": "sv-restaurant-048",
    "Vorrei una porzione abbondante.": "sv-restaurant-049",
    "Vorrei un piatto senza glutine.": "sv-restaurant-050",
    "Vorrei un piatto vegetariano.": "sv-restaurant-051",
    "Vorrei una pizza margherita.": "sv-restaurant-052",
    "Vorrei la pasta del giorno.": "sv-restaurant-053",
    "Vorrei un’insalata mista.": "sv-restaurant-054",
    "Vorrei il pane.": "sv-restaurant-055",
    "Vorrei l’olio d’oliva.": "sv-restaurant-056",
    "Vorrei il parmigiano.": "sv-restaurant-057",
    "Vorrei il pepe.": "sv-restaurant-058",
    "Vorrei il sale.": "sv-restaurant-059",
    "Vorrei una caraffa d’acqua.": "sv-restaurant-060",
    "Potrei avere un tavolo per due?": "sv-restaurant-061",
    "Potrei avere un tavolo per quattro?": "sv-restaurant-062",
    "Potrei avere il menù?": "sv-restaurant-063",
    "Potrei avere il menù del giorno?": "sv-restaurant-064",
    "Potrei avere un antipasto?": "sv-restaurant-065",
    "Potrei avere il primo?": "sv-restaurant-066",
    "Potrei avere il secondo?": "sv-restaurant-067",
    "Potrei avere il contorno?": "sv-restaurant-068",
    "Potrei avere il vino della casa?": "sv-restaurant-069",
    "Potrei avere una birra alla spina?": "sv-restaurant-070",
    "Potrei avere un caffè?": "sv-restaurant-071",
    "Potrei avere un amaro?": "sv-restaurant-072",
    "Potrei avere un tavolo all’aperto?": "sv-restaurant-073",
    "Potrei avere un tavolo vicino alla finestra?": "sv-restaurant-074",
    "Potrei avere il piatto del giorno?": "sv-restaurant-075",
    "Potrei avere una porzione abbondante?": "sv-restaurant-076",
    "Potrei avere un piatto senza glutine?": "sv-restaurant-077",
    "Potrei avere un piatto vegetariano?": "sv-restaurant-078",
    "Potrei avere una pizza margherita?": "sv-restaurant-079",
    "Potrei avere la pasta del giorno?": "sv-restaurant-080",
    "Potrei avere un’insalata mista?": "sv-restaurant-081",
    "Potrei avere il pane?": "sv-restaurant-082",
    "Potrei avere l’olio d’oliva?": "sv-restaurant-083",
    "Potrei avere il parmigiano?": "sv-restaurant-084",
    "Potrei avere il pepe?": "sv-restaurant-085",
    "Potrei avere il sale?": "sv-restaurant-086",
    "Potrei avere una caraffa d’acqua?": "sv-restaurant-087",
    "Avete un tavolo libero?": "sv-restaurant-088",
    "Avete piatti senza glutine?": "sv-restaurant-089",
    "Avete un menù in inglese?": "sv-restaurant-091",
    "Avete un menù per bambini?": "sv-restaurant-092",
    "Avete una seggiolina per bambini?": "sv-restaurant-093",
    "Avete del pane?": "sv-restaurant-094",
    "Avete dell’acqua naturale?": "sv-restaurant-095",
    "Avete una birra alla spina?": "sv-restaurant-096",
    "Avete un tavolo all’aperto?": "sv-restaurant-097",
    "Cosa c’è in nel piatto del giorno?": "sv-restaurant-098",
    "Cosa c’è in nel menù del giorno?": "sv-restaurant-099",
    "Cosa c’è in nel primo?": "sv-restaurant-100",
    "Cosa c’è in nel secondo?": "sv-restaurant-101",
    "Cosa c’è in nell’antipasto?": "sv-restaurant-102",
    "Cosa c’è in nella specialità della casa?": "sv-restaurant-103",
    "Cosa c’è in nella zuppa?": "sv-restaurant-104",
    "Cosa c’è in nell’insalata?": "sv-restaurant-105",
    "Cosa c’è in nella pizza?": "sv-restaurant-106",
    "Cosa c’è in nel dolce?": "sv-restaurant-107",
    "Una caraffa d’acqua, per favore.": "sv-restaurant-108",
    "Un altro po’ di pane, per favore.": "sv-restaurant-109",
    "Il dolce, per favore.": "sv-restaurant-110",
    "La lista dei vini, per favore.": "sv-restaurant-111",
    "Un tovagliolo, per favore.": "sv-restaurant-112",
    "Dell’olio, per favore.": "sv-restaurant-113",
    "Del parmigiano, per favore.": "sv-restaurant-114",
    "Una forchetta pulita, per favore.": "sv-restaurant-115",
    "Un piatto in più, per favore.": "sv-restaurant-116",
    "Il sale, per favore.": "sv-restaurant-117",
    "Questo piatto contiene carne?": "sv-restaurant-118",
    "Questo piatto contiene pesce?": "sv-restaurant-119",
    "Questo piatto contiene uova?": "sv-restaurant-120",
    "Questo piatto contiene latte?": "sv-restaurant-121",
    "Questo piatto contiene glutine?": "sv-restaurant-122",
    "Questo piatto contiene frutta a guscio?": "sv-restaurant-123",
    "Questo piatto contiene maiale?": "sv-restaurant-124",
    "Questo piatto contiene formaggio?": "sv-restaurant-125",
    "Questo piatto contiene soia?": "sv-restaurant-126",
    "Questo piatto contiene sedano?": "sv-restaurant-127",
    "Questo piatto contiene crostacei?": "sv-restaurant-128",
    "Questo piatto contiene senape?": "sv-restaurant-129",
    "Siamo in 1.": "sv-restaurant-130",
    "Mi porti il bagno, per favore.": "sv-taxi-026",
    "Mi porti la stazione, per favore.": "sv-taxi-027",
    "Mi porti il museo, per favore.": "sv-taxi-028",
    "Mi porti la farmacia, per favore.": "sv-taxi-029",
    "Mi porti il supermercato, per favore.": "sv-taxi-030",
    "Mi porti la banca, per favore.": "sv-taxi-031",
    "Mi porti l’ufficio postale, per favore.": "sv-taxi-032",
    "Mi porti il bar, per favore.": "sv-taxi-033",
    "Mi porti il ristorante, per favore.": "sv-taxi-034",
    "Mi porti l’hotel, per favore.": "sv-taxi-035",
    "Mi porti la fermata dell’autobus, per favore.": "sv-taxi-036",
    "Mi porti il parcheggio, per favore.": "sv-taxi-037",
    "Mi porti la piazza, per favore.": "sv-taxi-038",
    "Mi porti il duomo, per favore.": "sv-taxi-039",
    "Mi porti il mercato, per favore.": "sv-taxi-040",
    "Mi porti la spiaggia, per favore.": "sv-taxi-041",
    "Mi porti il centro commerciale, per favore.": "sv-taxi-042",
    "Mi porti l’ospedale, per favore.": "sv-taxi-043",
    "Mi porti la biblioteca, per favore.": "sv-taxi-044",
    "Mi porti il cinema, per favore.": "sv-taxi-045",
    "Mi porti il teatro, per favore.": "sv-taxi-046",
    "Mi porti la stazione dei treni, per favore.": "sv-taxi-047",
    "Mi porti l’aeroporto, per favore.": "sv-taxi-048",
    "Mi porti la chiesa, per favore.": "sv-taxi-049",
    "Mi porti il parco, per favore.": "sv-taxi-050",
    "Mi porti il ponte, per favore.": "sv-taxi-051",
    "Mi porti il porto, per favore.": "sv-taxi-052",
    "Mi porti il panificio, per favore.": "sv-taxi-053",
    "Mi porti la gelateria, per favore.": "sv-taxi-054",
    "Mi porti l’edicola, per favore.": "sv-taxi-055",
    "Quanto costa andare in centro?": "sv-taxi-056",
    "Quanto costa andare in stazione?": "sv-taxi-057",
    "Quanto costa andare all’aeroporto?": "sv-taxi-058",
    "Quanto costa andare al porto?": "sv-taxi-059",
    "Quanto costa andare in albergo?": "sv-taxi-060",
    "Quanto costa andare in ospedale?": "sv-taxi-061",
    "Quanto costa andare alla spiaggia?": "sv-taxi-062",
    "Quanto costa andare al mercato?": "sv-taxi-063",
    "Quanto costa andare al museo?": "sv-taxi-064",
    "Quanto costa andare in piazza?": "sv-taxi-065",
    "Quanto costa andare alla stazione centrale?": "sv-taxi-066",
    "Quanto costa andare all’hotel?": "sv-taxi-067",
    "Quanto tempo ci vuole per il centro?": "sv-taxi-068",
    "Quanto tempo ci vuole per la stazione?": "sv-taxi-069",
    "Quanto tempo ci vuole per l’aeroporto?": "sv-taxi-070",
    "Quanto tempo ci vuole per il porto?": "sv-taxi-071",
    "Quanto tempo ci vuole per l’hotel?": "sv-taxi-072",
    "Quanto tempo ci vuole per l’ospedale?": "sv-taxi-073",
    "Quanto tempo ci vuole per la spiaggia?": "sv-taxi-074",
    "Quanto tempo ci vuole per il mercato?": "sv-taxi-075",
    "Quanto tempo ci vuole per il museo?": "sv-taxi-076",
    "Quanto tempo ci vuole per la piazza?": "sv-taxi-077",
    "Può aspettarmi un attimo?": "sv-taxi-078",
    "Può aspettarmi cinque minuti?": "sv-taxi-079",
    "Può aspettarmi dieci minuti?": "sv-taxi-080",
    "Può aspettarmi qui?": "sv-taxi-081",
    "Può aspettarmi alla fermata?": "sv-taxi-082",
    "Può aspettarmi davanti all’ingresso?": "sv-taxi-083",
    "Può aspettarmi al semaforo?": "sv-taxi-084",
    "Può aspettarmi di fianco?": "sv-taxi-085",
    "Può aspettarmi in piazza?": "sv-taxi-086",
    "Può aspettarmi al bar?": "sv-taxi-087",
    "Vorrei andare in centro.": "sv-taxi-088",
    "Vorrei andare in stazione.": "sv-taxi-089",
    "Vorrei andare all’aeroporto.": "sv-taxi-090",
    "Vorrei andare al porto.": "sv-taxi-091",
    "Vorrei andare all’hotel.": "sv-taxi-092",
    "Vorrei andare in ospedale.": "sv-taxi-093",
    "Vorrei andare alla spiaggia.": "sv-taxi-094",
    "Vorrei andare al mercato.": "sv-taxi-095",
    "Vorrei andare al museo.": "sv-taxi-096",
    "Vorrei andare alla stazione centrale.": "sv-taxi-097",
    "Siamo in 2.": "sv-taxi-098",
    "Siamo in 3.": "sv-taxi-099",
    "Siamo in 4.": "sv-taxi-100",
    "Vorrei un cappuccino, per favore.": "sv-cafe-027",
    "Vorrei un tè, per favore.": "sv-cafe-028",
    "Vorrei una cioccolata calda, per favore.": "sv-cafe-029",
    "Vorrei un caffè macchiato, per favore.": "sv-cafe-030",
    "Vorrei un caffè ristretto, per favore.": "sv-cafe-031",
    "Vorrei un caffè corretto, per favore.": "sv-cafe-032",
    "Vorrei una spremuta d’arancia, per favore.": "sv-cafe-033",
    "Vorrei un cornetto vuoto, per favore.": "sv-cafe-034",
    "Vorrei un cornetto alla crema, per favore.": "sv-cafe-035",
    "Vorrei un panino, per favore.": "sv-cafe-036",
    "Vorrei una brioche, per favore.": "sv-cafe-037",
    "Prendo un cappuccino, grazie.": "sv-cafe-038",
    "Prendo un caffè, grazie.": "sv-cafe-039",
    "Prendo un cappuccino e un cornetto, grazie.": "sv-cafe-040",
    "Prendo un tè al limone, grazie.": "sv-cafe-041",
    "Prendo un bicchiere d’acqua, grazie.": "sv-cafe-042",
    "Prendo un succo di frutta, grazie.": "sv-cafe-043",
    "Prendo un gelato, grazie.": "sv-cafe-044",
    "Prendo una pizza, grazie.": "sv-cafe-045",
    "Prendo una fetta di torta, grazie.": "sv-cafe-046",
    "Prendo un tramezzino, grazie.": "sv-cafe-047",
    "Avete latte di soia?": "sv-cafe-048",
    "Avete latte senza lattosio?": "sv-cafe-049",
    "Avete decaffeinato?": "sv-cafe-050",
    "Avete tè verde?": "sv-cafe-051",
    "Avete biscotti senza glutine?": "sv-cafe-052",
    "Avete una brioche vegana?": "sv-cafe-053",
    "Avete del dolce?": "sv-cafe-054",
    "Avete un caffè d’orzo?": "sv-cafe-055",
    "Avete un crodino?": "sv-cafe-056",
    "Avete una spremuta?": "sv-cafe-057",
    "A che ora chiudete domani?": "sv-cafe-058",
    "A che ora chiudete dopodomani?": "sv-cafe-059",
    "A che ora chiudete oggi?": "sv-cafe-060",
    "A che ora chiudete stasera?": "sv-cafe-061",
    "A che ora chiudete lunedì?": "sv-cafe-062",
    "A che ora chiudete martedì?": "sv-cafe-063",
    "A che ora chiudete mercoledì?": "sv-cafe-064",
    "A che ora chiudete giovedì?": "sv-cafe-065",
    "A che ora chiudete venerdì?": "sv-cafe-066",
    "A che ora chiudete sabato?": "sv-cafe-067",
    "A che ora chiudete domenica?": "sv-cafe-068",
    "Posso avere un bicchiere d’acqua?": "sv-cafe-069",
    "Posso avere un cucchiaino?": "sv-cafe-070",
    "Posso avere un po’ di latte?": "sv-cafe-071",
    "Posso avere lo zucchero?": "sv-cafe-072",
    "Posso avere un piatto?": "sv-cafe-073",
    "Posso avere una bustina di tè?": "sv-cafe-074",
    "Posso avere del ghiaccio?": "sv-cafe-075",
    "Posso avere la cannella?": "sv-cafe-076",
    "Posso avere un coperchio?": "sv-cafe-077",
    "È dolce?": "sv-cafe-078",
    "È amaro?": "sv-cafe-079",
    "È caldo?": "sv-cafe-080",
    "È freddo?": "sv-cafe-081",
    "È decaffeinato?": "sv-cafe-082",
    "È senza zucchero?": "sv-cafe-083",
    "È fatto in casa?": "sv-cafe-084",
    "È vegetariano?": "sv-cafe-085",
    "È senza glutine?": "sv-cafe-086",
    "È fresco?": "sv-cafe-087",
    "Mi porta il caffè, per favore?": "sv-cafe-088",
    "Mi porta il cappuccino, per favore?": "sv-cafe-089",
    "Mi porta il conto, per favore?": "sv-cafe-090",
    "Mi porta un secondo caffè, per favore?": "sv-cafe-091",
    "Mi porta dell’acqua, per favore?": "sv-cafe-092",
    "Mi porta il dolce, per favore?": "sv-cafe-093",
    "Mi porta un tovagliolo, per favore?": "sv-cafe-094",
    "Mi porta un cucchiaino, per favore?": "sv-cafe-095",
    "Mi porta lo zucchero, per favore?": "sv-cafe-096",
    "Mi porta il giornale, per favore?": "sv-cafe-097",
    "Vorrei pagare in contanti.": "sv-cafe-098",
    "Vorrei pagare con la carta.": "sv-cafe-099",
    "Vorrei pagare con il bancomat.": "sv-cafe-100",
    "Vorrei pagare separatamente.": "sv-cafe-101",
    "Vorrei pagare insieme.": "sv-cafe-102",
    "Vorrei pagare alla cassa.": "sv-cafe-103",
    "Vorrei pagare al tavolo.": "sv-cafe-104",
    "Vorrei pagare con il telefono.": "sv-cafe-105",
    "Posso sedermi qui?": "sv-cafe-106",
    "Posso sedermi là?": "sv-cafe-107",
    "Posso sedermi al banco?": "sv-cafe-108",
    "Posso sedermi al tavolo?": "sv-cafe-109",
    "Posso sedermi fuori?": "sv-cafe-110",
    "Quanto costa il pane?": "sv-shopping-031",
    "Quanto costa la pasta?": "sv-shopping-032",
    "Quanto costa il latte?": "sv-shopping-033",
    "Quanto costa il vino?": "sv-shopping-034",
    "Quanto costa la carne?": "sv-shopping-035",
    "Quanto costa il pesce?": "sv-shopping-036",
    "Quanto costa la frutta?": "sv-shopping-037",
    "Quanto costa la verdura?": "sv-shopping-038",
    "Quanto costa il formaggio?": "sv-shopping-039",
    "Quanto costa il prosciutto?": "sv-shopping-040",
    "Quanto costa le uova?": "sv-shopping-041",
    "Quanto costa lo zucchero?": "sv-shopping-042",
    "Quanto costa il caffè?": "sv-shopping-043",
    "Quanto costa il sale?": "sv-shopping-044",
    "Quanto costa l’olio?": "sv-shopping-045",
    "Quanto costa l’acqua?": "sv-shopping-046",
    "Quanto costa la birra?": "sv-shopping-047",
    "Quanto costa il pane integrale?": "sv-shopping-048",
    "Quanto costa i pomodori?": "sv-shopping-049",
    "Quanto costa le mele?": "sv-shopping-050",
    "Quanto costa le banane?": "sv-shopping-051",
    "Quanto costa le patate?": "sv-shopping-052",
    "Quanto costa la mozzarella?": "sv-shopping-053",
    "Quanto costa il riso?": "sv-shopping-054",
    "Quanto costa i biscotti?": "sv-shopping-055",
    "Quanto costa il gelato?": "sv-shopping-056",
    "Quanto costa il succo?": "sv-shopping-057",
    "Quanto costa la farina?": "sv-shopping-058",
    "Quanto costa il tonno?": "sv-shopping-059",
    "Quanto costa la marmellata?": "sv-shopping-060",
    "Avete il pane?": "sv-shopping-061",
    "Avete la pasta?": "sv-shopping-062",
    "Avete il latte?": "sv-shopping-063",
    "Avete il vino?": "sv-shopping-064",
    "Avete la carne?": "sv-shopping-065",
    "Avete il pesce?": "sv-shopping-066",
    "Avete la frutta?": "sv-shopping-067",
    "Avete la verdura?": "sv-shopping-068",
    "Avete il formaggio?": "sv-shopping-069",
    "Avete il prosciutto?": "sv-shopping-070",
    "Avete le uova?": "sv-shopping-071",
    "Avete lo zucchero?": "sv-shopping-072",
    "Avete il caffè?": "sv-shopping-073",
    "Avete il sale?": "sv-shopping-074",
    "Avete l’olio?": "sv-shopping-075",
    "Avete l’acqua?": "sv-shopping-076",
    "Avete la birra?": "sv-shopping-077",
    "Avete il pane integrale?": "sv-shopping-078",
    "Avete i pomodori?": "sv-shopping-079",
    "Avete le mele?": "sv-shopping-080",
    "Avete le banane?": "sv-shopping-081",
    "Avete le patate?": "sv-shopping-082",
    "Avete la mozzarella?": "sv-shopping-083",
    "Avete il riso?": "sv-shopping-084",
    "Avete i biscotti?": "sv-shopping-085",
    "Avete il gelato?": "sv-shopping-086",
    "Avete il succo?": "sv-shopping-087",
    "Avete la farina?": "sv-shopping-088",
    "Avete il tonno?": "sv-shopping-089",
    "Avete la marmellata?": "sv-shopping-090",
    "Vorrei la pasta.": "sv-shopping-091",
    "Resto per una settimana.": "pt-b-68-ex1",
    "Ho prenotato per due notti.": "pt-b-68-ex2",
    "Posso avere il numero del taxi?": "pt-t-67-ex1",
    "Posso avere il numero dell'hotel?": "pt-t-67-ex2",
    "Successivamente riceverà una conferma.": "pt-p-62-ex1",
    "Successivamente possiamo discutere i dettagli.": "pt-p-62-ex2",
    "Vengo con mia sorella.": "pt-b-69-ex1",
    "Un caffè con latte.": "pt-b-69-ex2",
    "Chiami un medico, per favore.": "pt-t-68-ex1",
    "Chiami la polizia, per favore.": "pt-t-68-ex2",
    "Qualora fosse interessato, mi contatti.": "pt-p-63-ex1",
    "Qualora ci fossero problemi, me lo dica.": "pt-p-63-ex2",
    "Un caffè senza zucchero.": "pt-b-70-ex1",
    "Senza glutine, per favore.": "pt-b-70-ex2",
    "Mi porta alla stazione, per favore?": "pt-t-69-ex1",
    "Mi porta al centro, per favore?": "pt-t-69-ex2",
    "Al fine di procedere, serve il contratto firmato.": "pt-p-64-ex1",
    "Al fine di evitare ritardi, confermi l'indirizzo.": "pt-p-64-ex2",
    "In treno è più comodo.": "pt-b-71-ex1",
    "Vado in autobus.": "pt-b-71-ex2",
    "Può fermarsi qui?": "pt-t-70-ex1",
    "Può fermarsi all'angolo?": "pt-t-70-ex2",
    "Prendo nota e verifico subito.": "pt-p-65-ex1",
    "Prendo nota della sua richiesta.": "pt-p-65-ex2",
    "Il libro è sul tavolo.": "pt-b-72-ex1",
    "La fermata è sulla destra.": "pt-b-72-ex2",
    "Se non c'è traffico, ci vogliono dieci minuti.": "pt-t-72-ex1",
    "Ci vogliono venti minuti a piedi.": "pt-t-72-ex2",
    "Le invio i saluti del nostro direttore.": "pt-p-66-ex1",
    "Le invio i saluti di tutta la squadra.": "pt-p-66-ex2",
    "Le chiavi sono sotto il giornale.": "pt-b-73-ex1",
    "Il gatto è sopra il divano.": "pt-b-73-ex2",
    "È a tre fermate da qui.": "pt-t-73-ex1",
    "Sono due fermate di metropolitana.": "pt-t-73-ex2",
    "La ringrazio per la pazienza, la richiamo subito.": "pt-p-67-ex1",
    "Grazie per la pazienza durante l'attesa.": "pt-p-67-ex2",
    "Ci vediamo davanti alla stazione.": "pt-b-74-ex1",
    "Il parcheggio è dietro all'hotel.": "pt-b-74-ex2",
    "Il prossimo treno è alle nove.": "pt-t-74-ex1",
    "Il prossimo autobus è alle dieci e mezza.": "pt-t-74-ex2",
    "Abbiamo ricevuto il suo ordine, lo spediamo domani.": "pt-p-68-ex1",
    "Il suo ordine è in preparazione.": "pt-p-68-ex2",
    "La farmacia è vicino alla piazza.": "pt-b-75-ex1",
    "L'aeroporto è lontano dal centro.": "pt-b-75-ex2",
    "Dove posso comprare i biglietti?": "pt-t-75-ex1",
    "Dove posso parcheggiare l'auto?": "pt-t-75-ex2",
    "La informiamo che l'ufficio sarà chiuso lunedì.": "pt-p-69-ex1",
    "La informiamo che il volo è in ritardo.": "pt-p-69-ex2",
    "Vado da Marco.": "pt-b-76-ex1",
    "Siamo da Anna.": "pt-b-76-ex2",
    "Ho un problema con la prenotazione.": "pt-t-76-ex1",
    "Ho un problema con la carta.": "pt-t-76-ex2",
    "I nostri orari sono dal lunedì al venerdì, dalle nove alle diciotto.": "pt-p-70-ex1",
    "Il sabato siamo aperti fino alle tredici.": "pt-p-70-ex2",
    "Perché è chiuso oggi.": "pt-b-77-ex1",
    "Perché mi piace.": "pt-b-77-ex2",
    "Mi può aiutare, per favore?": "pt-t-77-ex1",
    "Mi può aiutare con la valigia?": "pt-t-77-ex2",
    "Per prenotare, compili il modulo online.": "pt-p-71-ex1",
    "Per prenotare, ci chiami al numero indicato.": "pt-p-71-ex2",
    "Sì, vengo volentieri.": "pt-b-78-ex1",
    "Sì, è vero.": "pt-b-78-ex2",
    "Non parlo bene italiano, mi scusi.": "pt-t-78-ex1",
    "Non parlo bene italiano, può ripetere?": "pt-t-78-ex2",
    "Il pagamento è previsto entro il trenta del mese.": "pt-p-72-ex1",
    "Il pagamento è previsto entro dieci giorni.": "pt-p-72-ex2",
    "No, non posso.": "pt-b-79-ex1",
    "No, grazie.": "pt-b-79-ex2",
    "Può parlare inglese, per favore?": "pt-t-79-ex1",
    "C'è qualcuno che parla inglese?": "pt-t-79-ex2",
    "Le fatture si emettono a fine mese.": "pt-p-73-ex1",
    "La fattura viene emessa subito dopo il pagamento.": "pt-p-73-ex2",
    "Anch'io voglio venire.": "pt-b-80-ex1",
    "Anch'io parlo un po' di italiano.": "pt-b-80-ex2",
    "Qui si mangia bene?": "pt-t-80-ex1",
    "Qui si paga l'ingresso?": "pt-t-80-ex2",
    "Serve la sua firma qui e in fondo.": "pt-p-74-ex1",
    "Serve la sua firma sul contratto.": "pt-p-74-ex2",
    "Anche mio fratello studia qui.": "pt-b-81-ex1",
    "Anche questa è buona!": "pt-b-81-ex2",
    "Quanto tempo si ferma in Italia?": "pt-t-81-ex1",
    "Quanto tempo si ferma a Roma?": "pt-t-81-ex2",
    "Mi confermi pure quando è pronto.": "pt-p-75-ex1",
    "Mi faccia sapere quando ha tempo.": "pt-p-75-ex2",
    "Non ho niente.": "pt-b-82-ex1",
    "Non capisco niente.": "pt-b-82-ex2",
    "Siamo qui per turismo.": "pt-t-82-ex1",
    "Siamo qui per lavoro, per una settimana.": "pt-t-82-ex2",
    "La chiamerò domani mattina.": "pt-p-76-ex1",
    "La chiamerò non appena avrò notizie.": "pt-p-76-ex2",
    "Non viene nessuno.": "pt-b-83-ex1",
    "Non conosco nessuno qui.": "pt-b-83-ex2",
    "È la prima volta che vengo a Venezia.": "pt-t-83-ex1",
    "È la prima volta che vengo in Italia.": "pt-t-83-ex2",
    "Mi mandi pure i documenti via mail.": "pt-p-77-ex1",
    "Mi mandi pure il link.": "pt-p-77-ex2",
    "Vado sempre a piedi.": "pt-b-84-ex1",
    "Non bevo mai caffè.": "pt-b-84-ex2",
    "Vorrei comprare dei souvenir.": "pt-t-84-ex1",
    "Vorrei comprare un regalo per mia madre.": "pt-t-84-ex2",
    "Se ha altre domande, mi scriva pure.": "pt-p-78-ex1",
    "Se ha altre domande, sono qui.": "pt-p-78-ex2",
    "Ho già mangiato.": "pt-b-85-ex1",
    "Sei ancora qui?": "pt-b-85-ex2",
    "Avete una borsa in pelle?": "pt-t-85-ex1",
    "Avete un adattatore per la presa?": "pt-t-85-ex2",
    "Grazie per il suo tempo, è stato utile.": "pt-p-79-ex1",
    "Grazie mille per il suo tempo.": "pt-p-79-ex2",
    "Forse domani piove.": "pt-b-86-ex1",
    "Forse vengo più tardi.": "pt-b-86-ex2",
    "Dove si trova il Museo degli Uffizi?": "pt-t-86-ex1",
    "Dove si trova la fermata?": "pt-t-86-ex2",
    "Le rispondo entro venerdì.": "pt-p-80-ex1",
    "Le rispondo entro la giornata.": "pt-p-80-ex2",
    "Secondo me è buono.": "pt-b-87-ex1",
    "Secondo me è troppo caro.": "pt-b-87-ex2",
    "Da dove si entra nel museo?": "pt-t-87-ex1",
    "Da quale parte si esce?": "pt-t-87-ex2",
    "Per cortesia, potrebbe ripetere?": "pt-p-81-ex1",
    "Per cortesia, mi aprirebbe la porta?": "pt-p-81-ex2",
    "Penso che sia giusto.": "pt-b-88-ex1",
    "Penso che lui arrivi tardi.": "pt-b-88-ex2",
    "Quanto dista l'aeroporto da qui?": "pt-t-88-ex1",
    "Quanto dista il centro da qui?": "pt-t-88-ex2",
    "Vorrei chiederle un favore.": "pt-p-82-ex1",
    "Gli chiedo un favore, se può.": "pt-p-82-ex2",
    "Se piove, resto a casa.": "pt-b-89-ex1",
    "Se vuoi, andiamo insieme.": "pt-b-89-ex2",
    "Posso pagare più tardi?": "pt-t-89-ex1",
    "Posso pagare alla fine del pasto?": "pt-t-89-ex2",
    "Le spiace se apro la finestra?": "pt-p-83-ex1",
    "Le spiace se mi siedo qui?": "pt-p-83-ex2",
    "Quando arrivo, ti chiamo.": "pt-b-90-ex1",
    "Quando ho tempo, leggo.": "pt-b-90-ex2",
    "Ho prenotato una visita per le tre.": "pt-t-90-ex1",
    "Ho prenotato una camera per stasera.": "pt-t-90-ex2",
    "Non si preoccupi, ci penso io.": "pt-p-84-ex1",
    "Non si preoccupi per la scadenza.": "pt-p-84-ex2",
    "Prima di uscire, chiudi la finestra.": "pt-b-91-ex1",
    "Prima di partire, ti saluto.": "pt-b-91-ex2",
    "Vorrei cambiare la prenotazione.": "pt-t-91-ex1",
    "Vorrei cambiare camera.": "pt-t-91-ex2",
    "Lasci fare a me, la aiuto subito.": "pt-p-85-ex1",
    "Lasci fare a me, sistemiamo tutto.": "pt-p-85-ex2",
    "Dopo cena usciamo.": "pt-b-92-ex1",
    "Dopo che arrivo, ti scrivo.": "pt-b-92-ex2",
    "Posso avere un'informazione?": "pt-t-92-ex1",
    "Posso avere la mappa del museo?": "pt-t-92-ex2",
    "Le do conferma appena possibile.": "pt-p-86-ex1",
    "Le do conferma entro domani.": "pt-p-86-ex2",
    "Sto bene, grazie.": "pt-b-93-ex1",
    "Sto male.": "pt-b-93-ex2",
    "Che cosa c'è da vedere in città?": "pt-t-93-ex1",
    "Che cosa c'è da vedere vicino a qui?": "pt-t-93-ex2",
    "Abbiamo un problema con la consegna.": "pt-p-87-ex1",
    "Abbiamo un problema con il pagamento.": "pt-p-87-ex2",
    "Ho fame.": "pt-b-94-ex1",
    "Ho sonno.": "pt-b-94-ex2",
    "Mi consiglia un ristorante tipico?": "pt-t-94-ex1",
    "Mi consiglia un bel posto per il tramonto?": "pt-t-94-ex2",
    "Come possiamo aiutarvi oggi?": "pt-p-88-ex1",
    "Come posso aiutarla?": "pt-p-88-ex2",
    "Mi sento stanco.": "pt-b-95-ex1",
    "Mi sento meglio.": "pt-b-95-ex2",
    "Dove posso lasciare la valigia?": "pt-t-95-ex1",
    "Dove posso lasciare l'auto?": "pt-t-95-ex2",
    "Resto a Sua disposizione per ogni chiarimento.": "pt-p-89-ex1",
    "Resto a Sua disposizione per un incontro.": "pt-p-89-ex2",
    "Faccio una domanda.": "pt-b-96-ex1",
    "Faccio una foto.": "pt-b-96-ex2",
    "Sono in ritardo di dieci minuti.": "pt-t-96-ex1",
    "Siamo in orario.": "pt-t-96-ex2",
    "La saluto cordialmente, a presto.": "pt-p-90-ex1",
    "La saluto cordialmente e la ringrazio.": "pt-p-90-ex2",
    "Apri la finestra!": "pt-b-97-ex1",
    "Chiamami stasera!": "pt-b-97-ex2",
    "Ci vediamo davanti al duomo.": "pt-t-97-ex1",
    "Ci vediamo alle otto in piazza.": "pt-t-97-ex2",
    "Mi raccomando, confermi entro stasera.": "pt-p-91-ex1",
    "Mi raccomando, mi avvisi se cambia idea.": "pt-p-91-ex2",
    "Non preoccuparti!": "pt-b-98-ex1",
    "Non andare via!": "pt-b-98-ex2",
    "Buon viaggio! Ci sentiamo presto.": "pt-t-98-ex1",
    "Buona giornata, grazie di tutto.": "pt-t-98-ex2",
    "Facciamo così: ci sentiamo domani.": "pt-p-92-ex1",
    "Facciamo così, dividiamo la spesa.": "pt-p-92-ex2",
    "Da dove vieni?": "pt-b-99-ex1",
    "Da dove viene?": "pt-b-99-ex2",
    "Dov'è il duomo sulla mappa?": "pt-t-99-ex1",
    "Dov'è il nostro hotel sulla mappa?": "pt-t-99-ex2",
    "Le mando un promemoria domani mattina.": "pt-p-93-ex1",
    "Vi mando un promemoria per la riunione.": "pt-p-93-ex2",
    "Piacere di conoscerti!": "pt-b-100-ex1",
    "Piacere di rivederti!": "pt-b-100-ex2",
    "Scusi, mi sono perso, può aiutarmi?": "pt-t-100-ex1",
    "Mi sono persa, dov'è il mio hotel?": "pt-t-100-ex2",
    "Perfetto, allora siamo d'accordo così.": "pt-p-94-ex1",
    "Perfetto, allora fissiamo la data.": "pt-p-94-ex2",
    "Domani sono stanco.": "pt-b-101-ex1",
    "Oggi sono stanco.": "pt-b-101-ex2",
    "Domani scusi, dov'è il bagno?": "pt-t-101-ex1",
    "Senta, scusi, dov'è il bagno?": "pt-t-101-ex2",
    "Le dispiace se sposto l'appuntamento?": "pt-p-95-ex1",
    "Le dispiace se arrivo un po' in ritardo?": "pt-p-95-ex2",
    "Sono felice.": "pt-b-102-ex1",
    "Oggi sono felice.": "pt-b-102-ex2",
    "Domani scusi, dov'è la stazione?": "pt-t-102-ex1",
    "Senta, scusi, dov'è la stazione?": "pt-t-102-ex2",
    "La ringrazio per il lavoro svolto.": "pt-p-96-ex1",
    "Grazie per il lavoro di squadra.": "pt-p-96-ex2",
    "Sono pronto.": "pt-b-103-ex1",
    "Oggi sono pronto.": "pt-b-103-ex2",
    "Domani scusi, dov'è il museo?": "pt-t-103-ex1",
    "Senta, scusi, dov'è il museo?": "pt-t-103-ex2",
    "Ci scusiamo per il ritardo nella risposta.": "pt-p-97-ex1",
    "Ci scusiamo per l'inconveniente.": "pt-p-97-ex2",
    "Sono contento.": "pt-b-104-ex1",
    "Oggi sono contento.": "pt-b-104-ex2",
    "Domani scusi, dov'è la farmacia?": "pt-t-104-ex1",
    "Senta, scusi, dov'è la farmacia?": "pt-t-104-ex2",
    "Le auguro una buona giornata di lavoro.": "pt-p-98-ex1",
    "Buon lavoro e a presto.": "pt-p-98-ex2",
    "Sono occupato.": "pt-b-105-ex1",
    "Oggi sono occupato.": "pt-b-105-ex2",
    "Domani scusi, dov'è il supermercato?": "pt-t-105-ex1",
    "Senta, scusi, dov'è il supermercato?": "pt-t-105-ex2",
    "In caso di dubbi, non esiti a contattarmi.": "pt-p-99-ex1",
    "In caso di ritardo, la avviso subito.": "pt-p-99-ex2",
    "Sono libero.": "pt-b-106-ex1",
    "Oggi sono libero.": "pt-b-106-ex2",
    "Domani scusi, dov'è la banca?": "pt-t-106-ex1",
    "Senta, scusi, dov'è la banca?": "pt-t-106-ex2",
    "La ringrazio e Le auguro buone feste.": "pt-p-100-ex1",
    "La ringrazio e Le auguro un buon fine settimana.": "pt-p-100-ex2",
    "Sono simpatico.": "pt-b-107-ex1",
    "Oggi sono simpatico.": "pt-b-107-ex2",
    "Domani scusi, dov'è l'ufficio postale?": "pt-t-107-ex1",
    "Senta, scusi, dov'è l'ufficio postale?": "pt-t-107-ex2",
    "Le scrivo per confermare l'appuntamento.": "pt-p-101-ex1",
    "Gentile cliente, le scrivo per confermare l'appuntamento.": "pt-p-101-ex2",
    "Sono gentile.": "pt-b-108-ex1",
    "Oggi sono gentile.": "pt-b-108-ex2",
    "Domani scusi, dov'è il bar?": "pt-t-108-ex1",
    "Senta, scusi, dov'è il bar?": "pt-t-108-ex2",
    "Le scrivo per chiedere un preventivo.": "pt-p-102-ex1",
    "Gentile cliente, le scrivo per chiedere un preventivo.": "pt-p-102-ex2",
    "Sono bravo.": "pt-b-109-ex1",
    "Oggi sono bravo.": "pt-b-109-ex2",
    "Domani scusi, dov'è il ristorante?": "pt-t-109-ex1",
    "Senta, scusi, dov'è il ristorante?": "pt-t-109-ex2",
    "Le scrivo per organizzare una riunione.": "pt-p-103-ex1",
    "Gentile cliente, le scrivo per organizzare una riunione.": "pt-p-103-ex2",
    "Sono buono.": "pt-b-110-ex1",
    "Oggi sono buono.": "pt-b-110-ex2",
    "Domani scusi, dov'è l'hotel?": "pt-t-110-ex1",
    "Senta, scusi, dov'è l'hotel?": "pt-t-110-ex2",
    "Le scrivo per ringraziarla per la disponibilità.": "pt-p-104-ex1",
    "Gentile cliente, le scrivo per ringraziarla per la disponibilità.": "pt-p-104-ex2",
    "Sono grande.": "pt-b-111-ex1",
    "Oggi sono grande.": "pt-b-111-ex2",
    "Domani scusi, dov'è la fermata dell'autobus?": "pt-t-111-ex1",
    "Senta, scusi, dov'è la fermata dell'autobus?": "pt-t-111-ex2",
    "Le scrivo per inviare la fattura.": "pt-p-105-ex1",
    "Gentile cliente, le scrivo per inviare la fattura.": "pt-p-105-ex2",
    "Sono piccolo.": "pt-b-112-ex1",
    "Oggi sono piccolo.": "pt-b-112-ex2",
    "Domani scusi, dov'è il parcheggio?": "pt-t-112-ex1",
    "Senta, scusi, dov'è il parcheggio?": "pt-t-112-ex2",
    "Le scrivo per controllare i prezzi.": "pt-p-106-ex1",
    "Gentile cliente, le scrivo per controllare i prezzi.": "pt-p-106-ex2",
    "Sono nuovo.": "pt-b-113-ex1",
    "Oggi sono nuovo.": "pt-b-113-ex2",
    "Domani scusi, dov'è la piazza?": "pt-t-113-ex1",
    "Senta, scusi, dov'è la piazza?": "pt-t-113-ex2",
    "Le scrivo per prenotare un tavolo.": "pt-p-107-ex1",
    "Gentile cliente, le scrivo per prenotare un tavolo.": "pt-p-107-ex2",
    "Sono vecchio.": "pt-b-114-ex1",
    "Oggi sono vecchio.": "pt-b-114-ex2",
    "Domani scusi, dov'è il duomo?": "pt-t-114-ex1",
    "Senta, scusi, dov'è il duomo?": "pt-t-114-ex2",
    "Le scrivo per modificare la prenotazione.": "pt-p-108-ex1",
    "Gentile cliente, le scrivo per modificare la prenotazione.": "pt-p-108-ex2",
    "Sono bello.": "pt-b-115-ex1",
    "Oggi sono bello.": "pt-b-115-ex2",
    "Domani scusi, dov'è il mercato?": "pt-t-115-ex1",
    "Senta, scusi, dov'è il mercato?": "pt-t-115-ex2",
    "Le scrivo per richiedere un rimborso.": "pt-p-109-ex1",
    "Gentile cliente, le scrivo per richiedere un rimborso.": "pt-p-109-ex2",
    "Sono caro.": "pt-b-116-ex1",
    "Oggi sono caro.": "pt-b-116-ex2",
    "Domani scusi, dov'è la spiaggia?": "pt-t-116-ex1",
    "Senta, scusi, dov'è la spiaggia?": "pt-t-116-ex2",
    "Le scrivo per presentare una proposta.": "pt-p-110-ex1",
    "Gentile cliente, le scrivo per presentare una proposta.": "pt-p-110-ex2",
    "Sono facile.": "pt-b-117-ex1",
    "Oggi sono facile.": "pt-b-117-ex2",
    "Domani scusi, dov'è il centro commerciale?": "pt-t-117-ex1",
    "Senta, scusi, dov'è il centro commerciale?": "pt-t-117-ex2",
    "Le scrivo per discutere il contratto.": "pt-p-111-ex1",
    "Gentile cliente, le scrivo per discutere il contratto.": "pt-p-111-ex2",
    "Sono difficile.": "pt-b-118-ex1",
    "Oggi sono difficile.": "pt-b-118-ex2",
    "Domani scusi, dov'è l'ospedale?": "pt-t-118-ex1",
    "Senta, scusi, dov'è l'ospedale?": "pt-t-118-ex2",
    "Le scrivo per confermare la consegna.": "pt-p-112-ex1",
    "Gentile cliente, le scrivo per confermare la consegna.": "pt-p-112-ex2",
    "Sono importante.": "pt-b-119-ex1",
    "Oggi sono importante.": "pt-b-119-ex2",
    "Domani scusi, dov'è la biblioteca?": "pt-t-119-ex1",
    "Senta, scusi, dov'è la biblioteca?": "pt-t-119-ex2",
    "Le scrivo per annullare l'ordine.": "pt-p-113-ex1",
    "Gentile cliente, le scrivo per annullare l'ordine.": "pt-p-113-ex2",
    "Sono possibile.": "pt-b-120-ex1",
    "Oggi sono possibile.": "pt-b-120-ex2",
    "Domani scusi, dov'è il cinema?": "pt-t-120-ex1",
    "Senta, scusi, dov'è il cinema?": "pt-t-120-ex2",
    "Le scrivo per spostare la scadenza.": "pt-p-114-ex1",
    "Gentile cliente, le scrivo per spostare la scadenza.": "pt-p-114-ex2",
    "Sono sicuro.": "pt-b-121-ex1",
    "Oggi sono sicuro.": "pt-b-121-ex2",
    "Domani scusi, dov'è il teatro?": "pt-t-121-ex1",
    "Senta, scusi, dov'è il teatro?": "pt-t-121-ex2",
    "Le scrivo per allegare i documenti.": "pt-p-115-ex1",
    "Gentile cliente, le scrivo per allegare i documenti.": "pt-p-115-ex2",
    "Sono lento.": "pt-b-122-ex1",
    "Oggi sono lento.": "pt-b-122-ex2",
    "Domani scusi, dov'è la stazione dei treni?": "pt-t-122-ex1",
    "Senta, scusi, dov'è la stazione dei treni?": "pt-t-122-ex2",
    "Le scrivo per fissare un incontro.": "pt-p-116-ex1",
    "Gentile cliente, le scrivo per fissare un incontro.": "pt-p-116-ex2",
    "Sono veloce.": "pt-b-123-ex1",
    "Oggi sono veloce.": "pt-b-123-ex2",
    "Domani scusi, dov'è l'aeroporto?": "pt-t-123-ex1",
    "Senta, scusi, dov'è l'aeroporto?": "pt-t-123-ex2",
    "Le scrivo per organizzare il viaggio.": "pt-p-117-ex1",
    "Gentile cliente, le scrivo per organizzare il viaggio.": "pt-p-117-ex2",
    "Sono forte.": "pt-b-124-ex1",
    "Oggi sono forte.": "pt-b-124-ex2",
    "Domani scusi, dov'è la chiesa?": "pt-t-124-ex1",
    "Senta, scusi, dov'è la chiesa?": "pt-t-124-ex2",
    "Le scrivo per verificare la disponibilità.": "pt-p-118-ex1",
    "Gentile cliente, le scrivo per verificare la disponibilità.": "pt-p-118-ex2",
    "Sono debole.": "pt-b-125-ex1",
    "Oggi sono debole.": "pt-b-125-ex2",
    "Domani scusi, dov'è il parco?": "pt-t-125-ex1",
    "Senta, scusi, dov'è il parco?": "pt-t-125-ex2",
    "Le scrivo per ottenere un rimborso.": "pt-p-119-ex1",
    "Gentile cliente, le scrivo per ottenere un rimborso.": "pt-p-119-ex2",
    "Sono pulito.": "pt-b-126-ex1",
    "Oggi sono pulito.": "pt-b-126-ex2",
    "Domani scusi, dov'è il ponte?": "pt-t-126-ex1",
    "Senta, scusi, dov'è il ponte?": "pt-t-126-ex2",
    "Le scrivo per avere un preventivo.": "pt-p-120-ex1",
    "Gentile cliente, le scrivo per avere un preventivo.": "pt-p-120-ex2",
    "Sono sporco.": "pt-b-127-ex1",
    "Oggi sono sporco.": "pt-b-127-ex2",
    "Domani scusi, dov'è il porto?": "pt-t-127-ex1",
    "Senta, scusi, dov'è il porto?": "pt-t-127-ex2",
    "Le scrivo per chiarire una richiesta.": "pt-p-121-ex1",
    "Gentile cliente, le scrivo per chiarire una richiesta.": "pt-p-121-ex2",
    "Sono caldo.": "pt-b-128-ex1",
    "Oggi sono caldo.": "pt-b-128-ex2",
    "Domani scusi, dov'è il panificio?": "pt-t-128-ex1",
    "Senta, scusi, dov'è il panificio?": "pt-t-128-ex2",
    "Le scrivo per confermare l'ordine.": "pt-p-122-ex1",
    "Gentile cliente, le scrivo per confermare l'ordine.": "pt-p-122-ex2",
    "Sono freddo.": "pt-b-129-ex1",
    "Oggi sono freddo.": "pt-b-129-ex2",
    "Domani scusi, dov'è la gelateria?": "pt-t-129-ex1",
    "Senta, scusi, dov'è la gelateria?": "pt-t-129-ex2",
    "Le scrivo per controllare lo stato dell'ordine.": "pt-p-123-ex1",
    "Gentile cliente, le scrivo per controllare lo stato dell'ordine.": "pt-p-123-ex2",
    "Sono tranquillo.": "pt-b-130-ex1",
    "Oggi sono tranquillo.": "pt-b-130-ex2",
    "Domani scusi, dov'è l'edicola?": "pt-t-130-ex1",
    "Senta, scusi, dov'è l'edicola?": "pt-t-130-ex2",
    "Le scrivo per lasciare un messaggio.": "pt-p-124-ex1",
    "Gentile cliente, le scrivo per lasciare un messaggio.": "pt-p-124-ex2",
    "Non sono stanco.": "pt-b-131-ex1",
    "Oggi non sono stanco.": "pt-b-131-ex2",
    "Domani scusi, c'è il bagno qui vicino?": "pt-t-131-ex1",
    "Senta, scusi, c'è il bagno qui vicino?": "pt-t-131-ex2",
    "Le scrivo per programmare un colloquio.": "pt-p-125-ex1",
    "Gentile cliente, le scrivo per programmare un colloquio.": "pt-p-125-ex2",
    "Non sono felice.": "pt-b-132-ex1",
    "Oggi non sono felice.": "pt-b-132-ex2",
    "Domani scusi, c'è la stazione qui vicino?": "pt-t-132-ex1",
    "Senta, scusi, c'è la stazione qui vicino?": "pt-t-132-ex2",
    "Le scrivo per cambiare la data.": "pt-p-126-ex1",
    "Gentile cliente, le scrivo per cambiare la data.": "pt-p-126-ex2",
    "Non sono pronto.": "pt-b-133-ex1",
    "Oggi non sono pronto.": "pt-b-133-ex2",
    "Domani scusi, c'è il museo qui vicino?": "pt-t-133-ex1",
    "Senta, scusi, c'è il museo qui vicino?": "pt-t-133-ex2",
    "Le scrivo per iniziare una collaborazione.": "pt-p-127-ex1",
    "Gentile cliente, le scrivo per iniziare una collaborazione.": "pt-p-127-ex2",
    "Non sono contento.": "pt-b-134-ex1",
    "Oggi non sono contento.": "pt-b-134-ex2",
    "Domani scusi, c'è la farmacia qui vicino?": "pt-t-134-ex1",
    "Senta, scusi, c'è la farmacia qui vicino?": "pt-t-134-ex2",
    "Le scrivo per prendere un appuntamento.": "pt-p-128-ex1",
    "Gentile cliente, le scrivo per prendere un appuntamento.": "pt-p-128-ex2",
    "Non sono occupato.": "pt-b-135-ex1",
    "Oggi non sono occupato.": "pt-b-135-ex2",
    "Domani scusi, c'è il supermercato qui vicino?": "pt-t-135-ex1",
    "Senta, scusi, c'è il supermercato qui vicino?": "pt-t-135-ex2",
    "Le scrivo per pagare l'acconto.": "pt-p-129-ex1",
    "Gentile cliente, le scrivo per pagare l'acconto.": "pt-p-129-ex2",
    "Non sono libero.": "pt-b-136-ex1",
    "Oggi non sono libero.": "pt-b-136-ex2",
    "Domani scusi, c'è la banca qui vicino?": "pt-t-136-ex1",
    "Senta, scusi, c'è la banca qui vicino?": "pt-t-136-ex2",
    "Le scrivo per ricevere un preventivo.": "pt-p-130-ex1",
    "Gentile cliente, le scrivo per ricevere un preventivo.": "pt-p-130-ex2",
    "Non sono simpatico.": "pt-b-137-ex1",
    "Oggi non sono simpatico.": "pt-b-137-ex2",
    "Domani scusi, c'è l'ufficio postale qui vicino?": "pt-t-137-ex1",
    "Senta, scusi, c'è l'ufficio postale qui vicino?": "pt-t-137-ex2",
    "La chiamo per confermare l'appuntamento.": "pt-p-131-ex1",
    "Buongiorno, la chiamo per confermare l'appuntamento.": "pt-p-131-ex2",
    "Non sono gentile.": "pt-b-138-ex1",
    "Oggi non sono gentile.": "pt-b-138-ex2",
    "Domani scusi, c'è il bar qui vicino?": "pt-t-138-ex1",
    "Senta, scusi, c'è il bar qui vicino?": "pt-t-138-ex2",
    "La chiamo per chiedere un preventivo.": "pt-p-132-ex1",
    "Buongiorno, la chiamo per chiedere un preventivo.": "pt-p-132-ex2",
    "Non sono bravo.": "pt-b-139-ex1",
    "Oggi non sono bravo.": "pt-b-139-ex2",
    "Domani scusi, c'è il ristorante qui vicino?": "pt-t-139-ex1",
    "Senta, scusi, c'è il ristorante qui vicino?": "pt-t-139-ex2",
    "La chiamo per organizzare una riunione.": "pt-p-133-ex1",
    "Buongiorno, la chiamo per organizzare una riunione.": "pt-p-133-ex2",
    "Non sono buono.": "pt-b-140-ex1",
    "Oggi non sono buono.": "pt-b-140-ex2",
    "Domani scusi, c'è l'hotel qui vicino?": "pt-t-140-ex1",
    "Senta, scusi, c'è l'hotel qui vicino?": "pt-t-140-ex2",
    "La chiamo per ringraziarla per la disponibilità.": "pt-p-134-ex1",
    "Buongiorno, la chiamo per ringraziarla per la disponibilità.": "pt-p-134-ex2",
    "Non sono grande.": "pt-b-141-ex1",
    "Oggi non sono grande.": "pt-b-141-ex2",
    "Domani scusi, c'è la fermata dell'autobus qui vicino?": "pt-t-141-ex1",
    "Senta, scusi, c'è la fermata dell'autobus qui vicino?": "pt-t-141-ex2",
    "La chiamo per inviare la fattura.": "pt-p-135-ex1",
    "Buongiorno, la chiamo per inviare la fattura.": "pt-p-135-ex2",
    "Non sono piccolo.": "pt-b-142-ex1",
    "Oggi non sono piccolo.": "pt-b-142-ex2",
    "Domani scusi, c'è il parcheggio qui vicino?": "pt-t-142-ex1",
    "Senta, scusi, c'è il parcheggio qui vicino?": "pt-t-142-ex2",
    "La chiamo per controllare i prezzi.": "pt-p-136-ex1",
    "Buongiorno, la chiamo per controllare i prezzi.": "pt-p-136-ex2",
    "Non sono nuovo.": "pt-b-143-ex1",
    "Oggi non sono nuovo.": "pt-b-143-ex2",
    "Domani scusi, c'è la piazza qui vicino?": "pt-t-143-ex1",
    "Senta, scusi, c'è la piazza qui vicino?": "pt-t-143-ex2",
    "La chiamo per prenotare un tavolo.": "pt-p-137-ex1",
    "Buongiorno, la chiamo per prenotare un tavolo.": "pt-p-137-ex2",
    "Non sono vecchio.": "pt-b-144-ex1",
    "Oggi non sono vecchio.": "pt-b-144-ex2",
    "Domani scusi, c'è il duomo qui vicino?": "pt-t-144-ex1",
    "Senta, scusi, c'è il duomo qui vicino?": "pt-t-144-ex2",
    "La chiamo per modificare la prenotazione.": "pt-p-138-ex1",
    "Buongiorno, la chiamo per modificare la prenotazione.": "pt-p-138-ex2",
    "Non sono bello.": "pt-b-145-ex1",
    "Oggi non sono bello.": "pt-b-145-ex2",
    "Domani scusi, c'è il mercato qui vicino?": "pt-t-145-ex1",
    "Senta, scusi, c'è il mercato qui vicino?": "pt-t-145-ex2",
    "La chiamo per richiedere un rimborso.": "pt-p-139-ex1",
    "Buongiorno, la chiamo per richiedere un rimborso.": "pt-p-139-ex2",
    "Non sono caro.": "pt-b-146-ex1",
    "Oggi non sono caro.": "pt-b-146-ex2",
    "Domani scusi, c'è la spiaggia qui vicino?": "pt-t-146-ex1",
    "Senta, scusi, c'è la spiaggia qui vicino?": "pt-t-146-ex2",
    "La chiamo per presentare una proposta.": "pt-p-140-ex1",
    "Buongiorno, la chiamo per presentare una proposta.": "pt-p-140-ex2",
    "Non sono facile.": "pt-b-147-ex1",
    "Oggi non sono facile.": "pt-b-147-ex2",
    "Domani scusi, c'è il centro commerciale qui vicino?": "pt-t-147-ex1",
    "Senta, scusi, c'è il centro commerciale qui vicino?": "pt-t-147-ex2",
    "La chiamo per discutere il contratto.": "pt-p-141-ex1",
    "Buongiorno, la chiamo per discutere il contratto.": "pt-p-141-ex2",
    "Non sono difficile.": "pt-b-148-ex1",
    "Oggi non sono difficile.": "pt-b-148-ex2",
    "Domani scusi, c'è l'ospedale qui vicino?": "pt-t-148-ex1",
    "Senta, scusi, c'è l'ospedale qui vicino?": "pt-t-148-ex2",
    "La chiamo per confermare la consegna.": "pt-p-142-ex1",
    "Buongiorno, la chiamo per confermare la consegna.": "pt-p-142-ex2",
    "Non sono importante.": "pt-b-149-ex1",
    "Oggi non sono importante.": "pt-b-149-ex2",
    "Domani scusi, c'è la biblioteca qui vicino?": "pt-t-149-ex1",
    "Senta, scusi, c'è la biblioteca qui vicino?": "pt-t-149-ex2",
    "La chiamo per annullare l'ordine.": "pt-p-143-ex1",
    "Buongiorno, la chiamo per annullare l'ordine.": "pt-p-143-ex2",
    "Non sono possibile.": "pt-b-150-ex1",
    "Oggi non sono possibile.": "pt-b-150-ex2",
    "Domani scusi, c'è il cinema qui vicino?": "pt-t-150-ex1",
    "Senta, scusi, c'è il cinema qui vicino?": "pt-t-150-ex2",
    "La chiamo per spostare la scadenza.": "pt-p-144-ex1",
    "Buongiorno, la chiamo per spostare la scadenza.": "pt-p-144-ex2",
    "Non sono sicuro.": "pt-b-151-ex1",
    "Oggi non sono sicuro.": "pt-b-151-ex2",
    "Sei il mio posto preferito.": "rz-cute-11",
    "Mi fai venire voglia di sorridere.": "rz-cute-12",
    "Hai un sorriso che riempie la stanza.": "rz-cute-13",
    "Sei la mia notifica preferita.": "rz-cute-14",
    "Con te il tempo vola.": "rz-cute-15",
    "Mi piace come dici il mio nome.": "rz-cute-16",
    "Sei dolce come il miele.": "rz-cute-17",
    "Hai gli occhi pieni di luce.": "rz-cute-18",
    "Mi fai sentire a casa.": "rz-cute-19",
    "Sei la mia canzone del cuore.": "rz-cute-20",
    "Adoro come ti brillano gli occhi.": "rz-cute-21",
    "Con te ogni giorno è una sorpresa.": "rz-cute-22",
    "Sei il mio angolo di paradiso.": "rz-cute-23",
    "Mi fai ridere anche quando sono giù.": "rz-cute-24",
    "Ti va di andare a prendere un gelato insieme?": "rz-smooth-11",
    "Conosci un posto carino per un aperitivo?": "rz-smooth-12",
    "Posso accompagnarti a casa?": "rz-smooth-13",
    "Vuoi fare due passi con me?": "rz-smooth-14",
    "Ci vediamo per un caffè domani mattina?": "rz-smooth-15",
    "Ti andrebbe di vedere una mostra con me?": "rz-smooth-16",
    "Hai programmi per stasera?": "rz-smooth-17",
    "Posso rubarti un minuto?": "rz-smooth-18",
    "Sei libera sabato?": "rz-smooth-19",
    "Ti va di ballare?": "rz-smooth-20",
    "Posso offrirti un altro drink?": "rz-smooth-21",
    "Che ne dici di una passeggiata al tramonto?": "rz-smooth-22",
    "Ti piacerebbe venire a cena con me?": "rz-smooth-23",
    "Ci prendiamo un aperitivo dopo il lavoro?": "rz-smooth-24",
    "È un piacere poter conversare con lei.": "rz-classy-11",
    "La sua eleganza è davvero notevole.": "rz-classy-12",
    "Ammiro il suo modo di pensare.": "rz-classy-13",
    "Le sue parole sono sempre misurate.": "rz-classy-14",
    "Ha un portamento davvero distinto.": "rz-classy-15",
    "È un onore fare la sua conoscenza.": "rz-classy-16",
    "La sua sensibilità la distingue.": "rz-classy-17",
    "Sarei onorato di poterla rivedere.": "rz-classy-18",
    "Il suo garbo è molto apprezzato.": "rz-classy-19",
    "È un vero piacere ascoltarla.": "rz-classy-20",
    "La sua cultura è ammirevole.": "rz-classy-21",
    "Lei brilla per intelligenza e stile.": "rz-classy-22",
    "Sarebbe un piacere condividere un caffè.": "rz-classy-23",
    "La sua compagnia è sempre gradevole.": "rz-classy-24",
    "Non mi era mai capitato di sentirmi così.": "rz-crush-11",
    "Mi piacerebbe conoscerti meglio.": "rz-crush-12",
    "Sei una sorpresa bellissima.": "rz-crush-13",
    "Ogni volta che ti vedo, arrossisco.": "rz-crush-14",
    "Sei il battito in più della mia giornata.": "rz-crush-15",
    "Mi vien voglia di sentirti ogni giorno.": "rz-crush-16",
    "Hai qualcosa che mi incanta.": "rz-crush-17",
    "Con te mi sento leggero.": "rz-crush-18",
    "Sei la mia distrazione più dolce.": "rz-crush-19",
    "Mi piace tutto di te, anche i silenzi.": "rz-crush-20",
    "Ieri sera pensavo a te e ho sorriso da solo.": "rz-crush-21",
    "Sei nella mia testa da stamattina.": "rz-crush-22",
    "Mi fai dimenticare le parole.": "rz-crush-23",
    "Non vedo l’ora di rivederti.": "rz-crush-24",
    "Resta ancora un po’, per favore.": "rz-couple-11",
    "Buonanotte, sogni d’oro.": "rz-couple-12",
    "Buongiorno, amore.": "rz-couple-13",
    "Ti mando un bacio.": "rz-couple-14",
    "Mi manchi già.": "rz-couple-15",
    "Come stai, tesoro?": "rz-couple-16",
    "Hai mangiato bene oggi?": "rz-couple-17",
    "Fatti sentire quando arrivi.": "rz-couple-18",
    "Stasera offro io.": "rz-couple-19",
    "Ti va di dividere il dolce?": "rz-couple-20",
    "Ti va di fare un viaggio insieme?": "rz-couple-21",
    "Andiamo al mare questo weekend?": "rz-couple-22",
    "Ti ricordi di quella sera?": "rz-couple-23",
    "Sei la mia routine preferita.": "rz-couple-24",
    "Vorrei il latte.": "sv-shopping-092",
    "Vorrei il vino.": "sv-shopping-093",
    "Vorrei la carne.": "sv-shopping-094",
    "Vorrei il pesce.": "sv-shopping-095",
    "Vorrei la frutta.": "sv-shopping-096",
    "Vorrei la verdura.": "sv-shopping-097",
    "Vorrei il formaggio.": "sv-shopping-098",
    "Vorrei il prosciutto.": "sv-shopping-099",
    "Vorrei le uova.": "sv-shopping-100",
    "Vorrei lo zucchero.": "sv-shopping-101",
    "Vorrei il caffè.": "sv-shopping-102",
    "Vorrei l’olio.": "sv-shopping-103",
    "Vorrei l’acqua.": "sv-shopping-104",
    "Vorrei la birra.": "sv-shopping-105",
    "Vorrei il pane integrale.": "sv-shopping-106",
    "Vorrei i pomodori.": "sv-shopping-107",
    "Vorrei le mele.": "sv-shopping-108",
    "Vorrei le banane.": "sv-shopping-109",
    "Vorrei le patate.": "sv-shopping-110",
    "Vorrei la mozzarella.": "sv-shopping-111",
    "Vorrei il riso.": "sv-shopping-112",
    "Vorrei i biscotti.": "sv-shopping-113",
    "Vorrei il gelato.": "sv-shopping-114",
    "Vorrei il succo.": "sv-shopping-115",
    "Vorrei la farina.": "sv-shopping-116",
    "Vorrei il tonno.": "sv-shopping-117",
    "Vorrei la marmellata.": "sv-shopping-118",
    "Cerco una camicia.": "sv-shopping-119",
    "Cerco una maglietta.": "sv-shopping-120",
    "Cerco un maglione.": "sv-shopping-121",
    "Cerco una giacca.": "sv-shopping-122",
    "Cerco un cappotto.": "sv-shopping-123",
    "Cerco un vestito.": "sv-shopping-124",
    "Cerco una gonna.": "sv-shopping-125",
    "Cerco un paio di pantaloni.": "sv-shopping-126",
    "Cerco un paio di scarpe.": "sv-shopping-127",
    "Cerco un paio di stivali.": "sv-shopping-128",
    "Cerco una cravatta.": "sv-shopping-129",
    "Cerco una sciarpa.": "sv-shopping-130",
    "Ho mal di gola.": "sv-hospital-026",
    "Ho mal di pancia.": "sv-hospital-027",
    "Ho mal di schiena.": "sv-hospital-028",
    "Ho la tosse.": "sv-hospital-029",
    "Ho l’allergia.": "sv-hospital-030",
    "Ho un forte dolore.": "sv-hospital-031",
    "Ho un raffreddore.": "sv-hospital-032",
    "Ho l’influenza.": "sv-hospital-033",
    "Ho il vomito.": "sv-hospital-034",
    "Ho le vertigini.": "sv-hospital-035",
    "Ho un’eruzione cutanea.": "sv-hospital-036",
    "Mi fa male la testa.": "sv-hospital-037",
    "Mi fa male la gola.": "sv-hospital-038",
    "Mi fa male lo stomaco.": "sv-hospital-039",
    "Mi fa male la pancia.": "sv-hospital-040",
    "Mi fa male la schiena.": "sv-hospital-041",
    "Mi fa male il braccio.": "sv-hospital-042",
    "Mi fa male la gamba.": "sv-hospital-043",
    "Mi fa male il piede.": "sv-hospital-044",
    "Mi fa male la mano.": "sv-hospital-045",
    "Mi fa male il dente.": "sv-hospital-046",
    "Mi fa male l’orecchio.": "sv-hospital-047",
    "Mi fa male il naso.": "sv-hospital-048",
    "Mi fa male l’occhio.": "sv-hospital-049",
    "Mi fa male il petto.": "sv-hospital-050",
    "Mi fa male il ginocchio.": "sv-hospital-051",
    "Mi fa male la spalla.": "sv-hospital-052",
    "Mi fa male il collo.": "sv-hospital-053",
    "Mi fa male la pelle.": "sv-hospital-054",
    "Mi fa male il fianco.": "sv-hospital-055",
    "Mi fa male il polso.": "sv-hospital-056",
    "Ho un dolore alla testa.": "sv-hospital-057",
    "Ho un dolore alla gola.": "sv-hospital-058",
    "Ho un dolore allo stomaco.": "sv-hospital-059",
    "Ho un dolore al petto.": "sv-hospital-060",
    "Ho un dolore alla schiena.": "sv-hospital-061",
    "Ho un dolore al braccio.": "sv-hospital-062",
    "Ho un dolore alla gamba.": "sv-hospital-063",
    "Ho un dolore al piede.": "sv-hospital-064",
    "Ho un dolore alla mano.": "sv-hospital-065",
    "Ho un dolore al dente.": "sv-hospital-066",
    "Ho un dolore al ginocchio.": "sv-hospital-067",
    "Ho un dolore alla spalla.": "sv-hospital-068",
    "Sono allergico a penicillina.": "sv-hospital-069",
    "Sono allergico a aspirina.": "sv-hospital-070",
    "Sono allergico a glutine.": "sv-hospital-071",
    "Sono allergico a latte.": "sv-hospital-072",
    "Sono allergico a uova.": "sv-hospital-073",
    "Sono allergico a frutta a guscio.": "sv-hospital-074",
    "Sono allergico a soia.": "sv-hospital-075",
    "Sono allergico a pesce.": "sv-hospital-076",
    "Sono allergico a lattosio.": "sv-hospital-077",
    "Sono allergico a polline.": "sv-hospital-078",
    "Sono allergico a acari.": "sv-hospital-079",
    "Sono allergico a crostacei.": "sv-hospital-080",
    "Ho bisogno di un’infermiera.": "sv-hospital-081",
    "Ho bisogno di una farmacia.": "sv-hospital-082",
    "Ho bisogno di un interprete.": "sv-hospital-083",
    "Ho bisogno di una medicina.": "sv-hospital-084",
    "Ho bisogno di un antidolorifico.": "sv-hospital-085",
    "Ho bisogno di una visita.": "sv-hospital-086",
    "Ho bisogno di un’ambulanza.": "sv-hospital-087",
    "Ho bisogno di un letto.": "sv-hospital-088",
    "Devo prendere una medicina.": "sv-hospital-089",
    "Devo prendere un antibiotico.": "sv-hospital-090",
    "Devo prendere un antidolorifico.": "sv-hospital-091",
    "Devo prendere uno sciroppo.": "sv-hospital-092",
    "Devo prendere delle compresse.": "sv-hospital-093",
    "Devo prendere una pomata.": "sv-hospital-094",
    "Devo prendere un collirio.": "sv-hospital-095",
    "Devo prendere delle gocce.": "sv-hospital-096",
    "Devo prendere una vitamina.": "sv-hospital-097",
    "Devo prendere un’iniezione.": "sv-hospital-098",
    "Dove posso comprare una medicina?": "sv-hospital-099",
    "Dove posso comprare un antidolorifico?": "sv-hospital-100",
    "Dove posso comprare uno sciroppo?": "sv-hospital-101",
    "Dove posso comprare una pomata?": "sv-hospital-102",
    "Dove posso comprare delle compresse?": "sv-hospital-103",
    "Dove posso comprare un termometro?": "sv-hospital-104",
    "Dove posso comprare una benda?": "sv-hospital-105",
    "Dove posso comprare un cerotto?": "sv-hospital-106",
    "Dove posso comprare un disinfettante?": "sv-hospital-107",
    "Dove posso comprare una crema?": "sv-hospital-108",
    "Sono diabetica.": "sv-hospital-109",
    "Sono in cura per il cuore.": "sv-hospital-110",
    "Sono allergica.": "sv-hospital-111",
    "Sono vegetariana.": "sv-hospital-112",
    "Sono vegana.": "sv-hospital-113",
    "Sono celiaca.": "sv-hospital-114",
    "Sono intollerante al lattosio.": "sv-hospital-115",
    "Sono ipertesa.": "sv-hospital-116",
    "Sono asma.": "sv-hospital-117",
    "Da quanto tempo ha questo dolore? lo ho da due giorni.": "sv-hospital-118",
    "Da quanto tempo ha questo dolore? lo ho da tre giorni.": "sv-hospital-119",
    "Da quanto tempo ha questo dolore? lo ho da una settimana.": "sv-hospital-120",
    "Chiamate un’ambulanza!": "sv-emergency-021",
    "Chiamate il pronto soccorso!": "sv-emergency-022",
    "Chiamate un medico!": "sv-emergency-023",
    "Chiamate i carabinieri!": "sv-emergency-024",
    "Chiamate la guardia medica!": "sv-emergency-025",
    "Chiamate il 112!": "sv-emergency-026",
    "Ho bisogno di aiuto!": "sv-emergency-027",
    "Ho bisogno di un medico!": "sv-emergency-028",
    "Ho bisogno di un’ambulanza!": "sv-emergency-029",
    "Ho bisogno di un interprete!": "sv-emergency-030",
    "Ho bisogno di un avvocato!": "sv-emergency-031",
    "Ho bisogno di la polizia!": "sv-emergency-032",
    "Ho bisogno di un’auto!": "sv-emergency-033",
    "Mi hanno rubato il portafoglio!": "sv-emergency-034",
    "Mi hanno rubato la borsa!": "sv-emergency-035",
    "Mi hanno rubato il telefono!": "sv-emergency-036",
    "Mi hanno rubato il passaporto!": "sv-emergency-037",
    "Mi hanno rubato la valigia!": "sv-emergency-038",
    "Mi hanno rubato i documenti!": "sv-emergency-039",
    "Mi hanno rubato la bicicletta!": "sv-emergency-040",
    "Mi hanno rubato la macchina!": "sv-emergency-041",
    "Mi hanno rubato il computer!": "sv-emergency-042",
    "Mi hanno rubato i soldi!": "sv-emergency-043",
    "Mi hanno rubato la carta di credito!": "sv-emergency-044",
    "Mi hanno rubato lo zaino!": "sv-emergency-045",
    "Ho perso il passaporto!": "sv-emergency-046",
    "Ho perso il portafoglio!": "sv-emergency-047",
    "Ho perso il telefono!": "sv-emergency-048",
    "Ho perso la borsa!": "sv-emergency-049",
    "Ho perso la chiave della camera!": "sv-emergency-050",
    "Ho perso i documenti!": "sv-emergency-051",
    "Ho perso il biglietto!": "sv-emergency-052",
    "Ho perso la carta di credito!": "sv-emergency-053",
    "Ho perso gli occhiali!": "sv-emergency-054",
    "Ho perso l’ombrello!": "sv-emergency-055",
    "Aiuto! al fuoco!": "sv-emergency-056",
    "Aiuto! al ladro!": "sv-emergency-057",
    "Aiuto! mi sento male!": "sv-emergency-058",
    "Aiuto! c’è un incidente!": "sv-emergency-059",
    "Aiuto! una persona è ferita!": "sv-emergency-060",
    "Aiuto! non respiro!": "sv-emergency-061",
    "Aiuto! cuore!": "sv-emergency-062",
    "Aiuto! paura!": "sv-emergency-063",
    "Dov’è il pronto soccorso?": "sv-emergency-064",
    "Dov’è la polizia?": "sv-emergency-065",
    "Dov’è il commissariato?": "sv-emergency-066",
    "Dov’è la farmacia di turno?": "sv-emergency-067",
    "Dov’è l’ambasciata?": "sv-emergency-068",
    "Dov’è la stazione dei carabinieri?": "sv-emergency-069",
    "Dov’è il consolato?": "sv-emergency-070",
    "Dov’è un medico?": "sv-emergency-071",
    "Ho bisogno di un interprete italiano.": "sv-emergency-072",
    "Ho bisogno di un interprete inglese.": "sv-emergency-073",
    "Ho bisogno di un interprete francese.": "sv-emergency-074",
    "Ho bisogno di un interprete spagnolo.": "sv-emergency-075",
    "Ho bisogno di un interprete tedesco.": "sv-emergency-076",
    "Ho bisogno di un interprete coreano.": "sv-emergency-077",
    "Ho bisogno di un interprete giapponese.": "sv-emergency-078",
    "Ho bisogno di un interprete cinese.": "sv-emergency-079",
    "Ho bisogno di un interprete arabo.": "sv-emergency-080",
    "Ho bisogno di un interprete russo.": "sv-emergency-081",
    "Il mio nome è Park.": "sv-emergency-082",
    "Il mio nome è Kim.": "sv-emergency-083",
    "Il mio nome è Lee.": "sv-emergency-084",
    "Il mio nome è Wang.": "sv-emergency-085",
    "Il mio nome è Smith.": "sv-emergency-086",
    "Il mio nome è Rossi.": "sv-emergency-087",
    "Il mio nome è Bianchi.": "sv-emergency-088",
    "Il mio nome è Müller.": "sv-emergency-089",
    "Il mio nome è Martin.": "sv-emergency-090",
    "Il mio nome è Silva.": "sv-emergency-091",
    "Sono un turista.": "sv-emergency-092",
    "Sono in viaggio da sola.": "sv-emergency-093",
    "Sono in viaggio con la mia famiglia.": "sv-emergency-094",
    "Sono un cittadino straniero.": "sv-emergency-095",
    "Sono perso.": "sv-emergency-096",
    "Sono bloccato in albergo.": "sv-emergency-097",
    "Sono a piedi.": "sv-emergency-098",
    "Sono senza documenti.": "sv-emergency-099",
    "Ho perso i contatti con mia moglie.": "sv-emergency-100",
    "Dov’è l’autobus?": "sv-transport-001",
    "Dov’è il treno?": "sv-transport-002",
    "Dov’è la metro?": "sv-transport-003",
    "Dov’è il tram?": "sv-transport-004",
    "Dov’è il taxi?": "sv-transport-005",
    "Dov’è l’aereo?": "sv-transport-006",
    "Dov’è la nave?": "sv-transport-007",
    "Dov’è il traghetto?": "sv-transport-008",
    "Dov’è la bicicletta?": "sv-transport-009",
    "Dov’è lo scooter?": "sv-transport-010",
    "Dov’è la macchina?": "sv-transport-011",
    "Dov’è il pullman?": "sv-transport-012",
    "Dov’è la metropolitana?": "sv-transport-013",
    "Dov’è il volo?": "sv-transport-014",
    "Dov’è il biglietto del treno?": "sv-transport-015",
    "Dov’è il binario?": "sv-transport-016",
    "Dov’è la fermata?": "sv-transport-017",
    "Dov’è la corriera?": "sv-transport-018",
    "Dov’è il treno regionale?": "sv-transport-019",
    "Dov’è il vaporetto?": "sv-transport-020",
    "Dov’è il benzinaio?": "sv-transport-021",
    "Dov’è l’autostrada?": "sv-transport-022",
    "Dov’è il pedaggio?": "sv-transport-023",
    "Dov’è la patente?": "sv-transport-024",
    "Dov’è la carta d’imbarco?": "sv-transport-025",
    "Dov’è il bagaglio?": "sv-transport-026",
    "Dov’è il posto?": "sv-transport-027",
    "Dov’è il ritardo?": "sv-transport-028",
    "Dov’è la coincidenza?": "sv-transport-029",
    "Quanto costa l’autobus?": "sv-transport-030",
    "Quanto costa il treno?": "sv-transport-031",
    "Quanto costa la metro?": "sv-transport-032",
    "Quanto costa il tram?": "sv-transport-033",
    "Quanto costa il taxi?": "sv-transport-034",
    "Quanto costa l’aereo?": "sv-transport-035",
    "Quanto costa la nave?": "sv-transport-036",
    "Quanto costa il traghetto?": "sv-transport-037",
    "Quanto costa la bicicletta?": "sv-transport-038",
    "Quanto costa lo scooter?": "sv-transport-039",
    "Quanto costa la macchina?": "sv-transport-040",
    "Quanto costa il pullman?": "sv-transport-041",
    "Quanto costa la metropolitana?": "sv-transport-042",
    "Quanto costa il volo?": "sv-transport-043",
    "Quanto costa il biglietto del treno?": "sv-transport-044",
    "Quanto costa il binario?": "sv-transport-045",
    "Quanto costa la fermata?": "sv-transport-046",
    "Quanto costa la corriera?": "sv-transport-047",
    "Quanto costa il treno regionale?": "sv-transport-048",
    "Quanto costa il vaporetto?": "sv-transport-049",
    "Quanto costa il benzinaio?": "sv-transport-050",
    "Quanto costa il parcheggio?": "sv-transport-051",
    "Quanto costa l’autostrada?": "sv-transport-052",
    "Quanto costa il pedaggio?": "sv-transport-053",
    "Quanto costa la patente?": "sv-transport-054",
    "Quanto costa la carta d’imbarco?": "sv-transport-055",
    "Quanto costa il bagaglio?": "sv-transport-056",
    "Quanto costa il posto?": "sv-transport-057",
    "Quanto costa il ritardo?": "sv-transport-058",
    "Quanto costa la coincidenza?": "sv-transport-059",
    "A che ora parte l’autobus?": "sv-transport-060",
    "A che ora parte il treno?": "sv-transport-061",
    "A che ora parte la metro?": "sv-transport-062",
    "A che ora parte il tram?": "sv-transport-063",
    "A che ora parte il taxi?": "sv-transport-064",
    "A che ora parte l’aereo?": "sv-transport-065",
    "A che ora parte la nave?": "sv-transport-066",
    "A che ora parte il traghetto?": "sv-transport-067",
    "A che ora parte la bicicletta?": "sv-transport-068",
    "A che ora parte lo scooter?": "sv-transport-069",
    "A che ora parte la macchina?": "sv-transport-070",
    "A che ora parte il pullman?": "sv-transport-071",
    "A che ora parte la metropolitana?": "sv-transport-072",
    "A che ora parte il volo?": "sv-transport-073",
    "A che ora parte il biglietto del treno?": "sv-transport-074",
    "A che ora parte il binario?": "sv-transport-075",
    "A che ora parte la fermata?": "sv-transport-076",
    "A che ora parte la corriera?": "sv-transport-077",
    "A che ora parte il treno regionale?": "sv-transport-078",
    "A che ora parte il vaporetto?": "sv-transport-079",
    "A che ora parte il treno per Roma?": "sv-transport-080",
    "A che ora parte il treno per Firenze?": "sv-transport-082",
    "A che ora parte l’autobus per il centro?": "sv-transport-083",
    "A che ora parte la navetta per l’aeroporto?": "sv-transport-084",
    "A che ora parte il traghetto per Capri?": "sv-transport-085",
    "A che ora parte il pullman per Siena?": "sv-transport-086",
    "A che ora parte l’ultimo treno?": "sv-transport-087",
    "A che ora parte il primo treno?": "sv-transport-088",
    "A che ora parte il treno notturno?": "sv-transport-089",
    "A che ora arriva l’autobus?": "sv-transport-090",
    "A che ora arriva il treno?": "sv-transport-091",
    "A che ora arriva la metro?": "sv-transport-092",
    "A che ora arriva il tram?": "sv-transport-093",
    "A che ora arriva il taxi?": "sv-transport-094",
    "A che ora arriva l’aereo?": "sv-transport-095",
    "A che ora arriva la nave?": "sv-transport-096",
    "A che ora arriva il traghetto?": "sv-transport-097",
    "A che ora arriva la bicicletta?": "sv-transport-098",
    "A che ora arriva lo scooter?": "sv-transport-099",
    "A che ora arriva la macchina?": "sv-transport-100",
    "A che ora arriva il pullman?": "sv-transport-101",
    "A che ora arriva la metropolitana?": "sv-transport-102",
    "A che ora arriva il volo?": "sv-transport-103",
    "A che ora arriva il biglietto del treno?": "sv-transport-104",
    "A che ora arriva il binario?": "sv-transport-105",
    "A che ora arriva la fermata?": "sv-transport-106",
    "A che ora arriva la corriera?": "sv-transport-107",
    "A che ora arriva il treno regionale?": "sv-transport-108",
    "A che ora arriva il vaporetto?": "sv-transport-109",
    "A che ora arriva il treno da Roma?": "sv-transport-110",
    "A che ora arriva il treno da Milano?": "sv-transport-111",
    "A che ora arriva il volo da Parigi?": "sv-transport-112",
    "A che ora arriva l’autobus dal centro?": "sv-transport-113",
    "A che ora arriva la navetta dall’aeroporto?": "sv-transport-114",
    "Vorrei un biglietto per Roma.": "sv-transport-115",
    "Vorrei un biglietto per Milano.": "sv-transport-116",
    "Vorrei un biglietto per Napoli.": "sv-transport-117",
    "Vorrei un biglietto per Venezia.": "sv-transport-119",
    "Vorrei un biglietto per Torino.": "sv-transport-120",
    "Buongiorno, vorrei prenotare un tavolo.": "sv-phone-001",
    "Buongiorno, vorrei prenotare una camera.": "sv-phone-002",
    "Buongiorno, vorrei parlare con un operatore.": "sv-phone-003",
    "Buongiorno, vorrei informazioni.": "sv-phone-004",
    "Buongiorno, vorrei fare una prenotazione.": "sv-phone-005",
    "Buongiorno, vorrei chiedere un preventivo.": "sv-phone-006",
    "Buongiorno, vorrei fissare un appuntamento.": "sv-phone-007",
    "Buongiorno, vorrei lasciare un messaggio.": "sv-phone-008",
    "Buongiorno, vorrei disdire una prenotazione.": "sv-phone-009",
    "Buongiorno, vorrei modificare una prenotazione.": "sv-phone-010",
    "Sono Marco Rossi.": "sv-phone-011",
    "Sono Giulia Bianchi.": "sv-phone-012",
    "Sono Luca Ferrari.": "sv-phone-013",
    "Sono Anna Russo.": "sv-phone-014",
    "Sono Kim Min-su.": "sv-phone-015",
    "Sono Wang Lei.": "sv-phone-016",
    "Sono Tanaka Yuki.": "sv-phone-017",
    "Sono Smith John.": "sv-phone-018",
    "Sono Müller Hans.": "sv-phone-019",
    "Sono Silva João.": "sv-phone-020",
    "Potrei parlare con il responsabile?": "sv-phone-021",
    "Potrei parlare con la segretaria?": "sv-phone-022",
    "Potrei parlare con l’amministrazione?": "sv-phone-023",
    "Potrei parlare con il dottor Bianchi?": "sv-phone-024",
    "Potrei parlare con la signora Ferrari?": "sv-phone-025",
    "Potrei parlare con il direttore?": "sv-phone-026",
    "Potrei parlare con il servizio clienti?": "sv-phone-027",
    "Potrei parlare con l’ufficio prenotazioni?": "sv-phone-028",
    "Potrei parlare con il reparto vendite?": "sv-phone-029",
    "Potrei parlare con la reception?": "sv-phone-030",
    "Vorrei prenotare un tavolo per due.": "sv-phone-031",
    "Vorrei prenotare un tavolo per quattro.": "sv-phone-032",
    "Vorrei prenotare una camera doppia.": "sv-phone-033",
    "Vorrei prenotare una camera singola.": "sv-phone-034",
    "Vorrei prenotare un appuntamento.": "sv-phone-035",
    "Vorrei prenotare una visita.": "sv-phone-036",
    "Vorrei prenotare un taxi.": "sv-phone-037",
    "Vorrei prenotare una guida turistica.": "sv-phone-038",
    "Vorrei prenotare un’escursione.": "sv-phone-039",
    "Vorrei prenotare una lezione.": "sv-phone-040",
    "Per domani sera, per favore.": "sv-phone-041",
    "Per stasera, per favore.": "sv-phone-042",
    "Per lunedì, per favore.": "sv-phone-043",
    "Per venerdì alle otto, per favore.": "sv-phone-044",
    "Per sabato a mezzogiorno, per favore.": "sv-phone-045",
    "Per domenica, per favore.": "sv-phone-046",
    "Per alle nove, per favore.": "sv-phone-047",
    "A nome Rossi.": "sv-phone-053",
    "A nome Bianchi.": "sv-phone-054",
    "A nome Ferrari.": "sv-phone-055",
    "A nome Russo.": "sv-phone-056",
    "A nome Park.": "sv-phone-057",
    "A nome Kim.": "sv-phone-058",
    "A nome Lee.": "sv-phone-059",
    "A nome Wang.": "sv-phone-060",
    "A nome Smith.": "sv-phone-061",
    "A nome Müller.": "sv-phone-062",
    "A nome Martin.": "sv-phone-063",
    "A nome Silva.": "sv-phone-064",
    "Il mio numero è 333 1234567.": "sv-phone-065",
    "Il mio numero è 347 7654321.": "sv-phone-066",
    "Il mio numero è 340 1112233.": "sv-phone-067",
    "Il mio numero è 320 4455667.": "sv-phone-068",
    "Il mio numero è 338 9988776.": "sv-phone-069",
    "Il mio numero è 349 5566778.": "sv-phone-070",
    "Il mio numero è 328 3344556.": "sv-phone-071",
    "Il mio numero è 392 2233445.": "sv-phone-072",
    "Il mio numero è 338 6677889.": "sv-phone-073",
    "Il mio numero è 340 0099887.": "sv-phone-074",
    "Mi può richiamare più tardi?": "sv-phone-075",
    "Mi può richiamare stasera?": "sv-phone-076",
    "Mi può richiamare domani?": "sv-phone-077",
    "Mi può richiamare domani mattina?": "sv-phone-078",
    "Mi può richiamare domani pomeriggio?": "sv-phone-079",
    "Mi può richiamare tra un’ora?": "sv-phone-080",
    "Mi può richiamare dopo le cinque?": "sv-phone-081",
    "Mi può richiamare al numero fisso?": "sv-phone-082",
    "Mi può richiamare al cellulare?": "sv-phone-083",
    "Lascio un messaggio per il direttore.": "sv-phone-084",
    "Lascio un messaggio per la signora Bianchi.": "sv-phone-085",
    "Lascio un messaggio per il responsabile.": "sv-phone-086",
    "Lascio un messaggio per il dottor Rossi.": "sv-phone-087",
    "Lascio un messaggio per l’ufficio.": "sv-phone-088",
    "Lascio un messaggio per la reception.": "sv-phone-089",
    "Lascio un messaggio per il mio collega.": "sv-phone-090",
    "Lascio un messaggio per il servizio clienti.": "sv-phone-091",
    "Vorrei disdire la prenotazione.": "sv-phone-092",
    "Vorrei cambiare la data.": "sv-phone-093",
    "Vorrei spostare l’appuntamento.": "sv-phone-094",
    "Vorrei confermare la prenotazione.": "sv-phone-095",
    "Vorrei modificare l’orario.": "sv-phone-096",
    "Vorrei annullare l’ordine.": "sv-phone-097",
    "Vorrei avere informazioni.": "sv-phone-098",
    "Vorrei ricevere una conferma.": "sv-phone-099",
    "Vorrei essere richiamato.": "sv-phone-100",
    "Vorrei parlare con un operatore.": "sv-phone-101",
    "A che ora apre?": "sv-phone-102",
    "A che ora chiude?": "sv-phone-103",
    "A che ora risponde?": "sv-phone-104",
    "A che ora c’è qualcuno?": "sv-phone-105",
    "A che ora si può prenotare?": "sv-phone-106",
    "A che ora inizia il servizio?": "sv-phone-107",
    "A che ora è il turno?": "sv-phone-108",
    "Mi scusi, non la sento bene.": "sv-phone-109",
    "Mi scusi, la linea è disturbata.": "sv-phone-110",
    "Mi scusi, ho sbagliato numero.": "sv-phone-111",
    "Mi scusi, potrebbe ripetere.": "sv-phone-112",
    "Mi scusi, potrebbe parlare più piano.": "sv-phone-113",
    "Mi scusi, c’è molto rumore.": "sv-phone-114",
    "La richiamo alle sette.": "sv-phone-115",
    "La richiamo alle otto.": "sv-phone-116",
    "La richiamo alle nove.": "sv-phone-117",
    "La richiamo alle dieci.": "sv-phone-118",
    "La richiamo alle undici.": "sv-phone-119",
    "La richiamo a mezzogiorno.": "sv-phone-120",
    "La richiamo alle tredici.": "sv-phone-121",
    "La richiamo alle quattordici.": "sv-phone-122",
    "La richiamo alle quindici.": "sv-phone-123",
    "La richiamo alle sedici.": "sv-phone-124",
    "La richiamo alle diciassette.": "sv-phone-125",
    "La richiamo alle diciotto.": "sv-phone-126",
    "La richiamo alle diciannove.": "sv-phone-127",
    "La richiamo alle venti.": "sv-phone-128",
    "La richiamo alle ventuno.": "sv-phone-129",
    "La richiamo alle ventidue.": "sv-phone-130",
    "Il bancomat non mi dà i soldi.": "svx-bank-006",
    "La mia carta è stata bloccata.": "svx-bank-007",
    "Posso prelevare denaro con questa carta?": "svx-bank-008",
    "Qual è il limite di prelievo giornaliero?": "svx-bank-009",
    "Voglio effettuare un bonifico bancario.": "svx-bank-010",
    "Può darmi una ricevuta?": "svx-bank-011",
    "Voglio aprire un conto bancario.": "svx-bank-012",
    "Di quali documenti ho bisogno per aprire un conto?": "svx-bank-013",
    "Hai un cambio valuta qui?": "svx-bank-014",
    "Accettate banconote da cento euro?": "svx-bank-015",
    "Può cambiarmi questa banconota?": "svx-bank-016",
    "Mi servono monete per l'autobus.": "svx-bank-017",
    "C'è un ufficio di cambio da queste parti?": "svx-bank-018",
    "Dove posso inviare denaro all'estero?": "svx-bank-019",
    "Quanto tempo richiede il trasferimento?": "svx-bank-020",
    "Voglio effettuare un trasferimento internazionale.": "svx-bank-021",
    "Qual è il codice IBAN del mio conto?": "svx-bank-022",
    "Potete aiutarmi a compilare questo modulo?": "svx-bank-023",
    "Dove devo firmare?": "svx-bank-024",
    "Dove bisogna firmare?": "svx-bank-025",
    "Voglio bloccare la mia carta.": "svx-bank-026",
    "Posso prelevare denaro all'estero?": "svx-bank-027",
    "C'è una banca che apre il sabato?": "svx-bank-028",
    "A che ora apre la banca?": "svx-bank-029",
    "A che ora chiude la filiale?": "svx-bank-030",
    "Dov'è la filiale più vicina?": "svx-bank-031",
    "Voglio cambiare spiccioli.": "svx-bank-032",
    "Potete darmi il resto in monete?": "svx-bank-033",
    "Accetti questa carta?": "svx-bank-034",
    "Il POS non funziona.": "svx-bank-035",
    "C'è un altro POS?": "svx-bank-036",
    "Posso avere la ricevuta, per favore?": "svx-bank-037",
    "Posso avere la ricevuta dell'operazione?": "svx-bank-038",
    "Voglio effettuare un deposito in contanti.": "svx-bank-039",
    "Ho bisogno di prelevare contanti.": "svx-bank-040",
    "Posso prelevare denaro senza carta?": "svx-bank-041",
    "A quanto ammonta la commissione di cassa?": "svx-bank-042",
    "Voglio segnalare un addebito improprio.": "svx-bank-043",
    "Non sono lento.": "pt-b-152-ex1",
    "Oggi non sono lento.": "pt-b-152-ex2",
    "Domani scusi, c'è il teatro qui vicino?": "pt-t-151-ex1",
    "Senta, scusi, c'è il teatro qui vicino?": "pt-t-151-ex2",
    "La chiamo per allegare i documenti.": "pt-p-145-ex1",
    "Buongiorno, la chiamo per allegare i documenti.": "pt-p-145-ex2",
    "Non sono veloce.": "pt-b-153-ex1",
    "Oggi non sono veloce.": "pt-b-153-ex2",
    "Domani scusi, c'è la stazione dei treni qui vicino?": "pt-t-152-ex1",
    "Senta, scusi, c'è la stazione dei treni qui vicino?": "pt-t-152-ex2",
    "La chiamo per fissare un incontro.": "pt-p-146-ex1",
    "Buongiorno, la chiamo per fissare un incontro.": "pt-p-146-ex2",
    "Non sono forte.": "pt-b-154-ex1",
    "Oggi non sono forte.": "pt-b-154-ex2",
    "Domani scusi, c'è l'aeroporto qui vicino?": "pt-t-153-ex1",
    "Senta, scusi, c'è l'aeroporto qui vicino?": "pt-t-153-ex2",
    "La chiamo per organizzare il viaggio.": "pt-p-147-ex1",
    "Buongiorno, la chiamo per organizzare il viaggio.": "pt-p-147-ex2",
    "Non sono debole.": "pt-b-155-ex1",
    "Oggi non sono debole.": "pt-b-155-ex2",
    "Domani scusi, c'è la chiesa qui vicino?": "pt-t-154-ex1",
    "Senta, scusi, c'è la chiesa qui vicino?": "pt-t-154-ex2",
    "La chiamo per verificare la disponibilità.": "pt-p-148-ex1",
    "Buongiorno, la chiamo per verificare la disponibilità.": "pt-p-148-ex2",
    "Non sono pulito.": "pt-b-156-ex1",
    "Oggi non sono pulito.": "pt-b-156-ex2",
    "Domani scusi, c'è il parco qui vicino?": "pt-t-155-ex1",
    "Senta, scusi, c'è il parco qui vicino?": "pt-t-155-ex2",
    "La chiamo per ottenere un rimborso.": "pt-p-149-ex1",
    "Buongiorno, la chiamo per ottenere un rimborso.": "pt-p-149-ex2",
    "Non sono sporco.": "pt-b-157-ex1",
    "Oggi non sono sporco.": "pt-b-157-ex2",
    "Domani scusi, c'è il ponte qui vicino?": "pt-t-156-ex1",
    "Senta, scusi, c'è il ponte qui vicino?": "pt-t-156-ex2",
    "La chiamo per avere un preventivo.": "pt-p-150-ex1",
    "Buongiorno, la chiamo per avere un preventivo.": "pt-p-150-ex2",
    "Non sono caldo.": "pt-b-158-ex1",
    "Oggi non sono caldo.": "pt-b-158-ex2",
    "Domani scusi, c'è il porto qui vicino?": "pt-t-157-ex1",
    "Senta, scusi, c'è il porto qui vicino?": "pt-t-157-ex2",
    "La chiamo per chiarire una richiesta.": "pt-p-151-ex1",
    "Buongiorno, la chiamo per chiarire una richiesta.": "pt-p-151-ex2",
    "Non sono freddo.": "pt-b-159-ex1",
    "Oggi non sono freddo.": "pt-b-159-ex2",
    "Domani scusi, c'è il panificio qui vicino?": "pt-t-158-ex1",
    "Senta, scusi, c'è il panificio qui vicino?": "pt-t-158-ex2",
    "La chiamo per confermare l'ordine.": "pt-p-152-ex1",
    "Buongiorno, la chiamo per confermare l'ordine.": "pt-p-152-ex2",
    "Non sono tranquillo.": "pt-b-160-ex1",
    "Oggi non sono tranquillo.": "pt-b-160-ex2",
    "Domani scusi, c'è la gelateria qui vicino?": "pt-t-159-ex1",
    "Senta, scusi, c'è la gelateria qui vicino?": "pt-t-159-ex2",
    "La chiamo per controllare lo stato dell'ordine.": "pt-p-153-ex1",
    "Buongiorno, la chiamo per controllare lo stato dell'ordine.": "pt-p-153-ex2",
    "Sei stanco?": "pt-b-161-ex1",
    "Oggi sei stanco?": "pt-b-161-ex2",
    "Domani scusi, c'è l'edicola qui vicino?": "pt-t-160-ex1",
    "Senta, scusi, c'è l'edicola qui vicino?": "pt-t-160-ex2",
    "La chiamo per lasciare un messaggio.": "pt-p-154-ex1",
    "Buongiorno, la chiamo per lasciare un messaggio.": "pt-p-154-ex2",
    "Sei felice?": "pt-b-162-ex1",
    "Oggi sei felice?": "pt-b-162-ex2",
    "Mi sa dire dov'è il bagno?": "pt-t-161-ex1",
    "Senta, mi sa dire dov'è il bagno?": "pt-t-161-ex2",
    "La chiamo per programmare un colloquio.": "pt-p-155-ex1",
    "Buongiorno, la chiamo per programmare un colloquio.": "pt-p-155-ex2",
    "Domani sei pronto?": "pt-b-163-ex1",
    "Oggi sei pronto?": "pt-b-163-ex2",
    "Mi sa dire dov'è la stazione?": "pt-t-162-ex1",
    "Senta, mi sa dire dov'è la stazione?": "pt-t-162-ex2",
    "La chiamo per cambiare la data.": "pt-p-156-ex1",
    "Buongiorno, la chiamo per cambiare la data.": "pt-p-156-ex2",
    "Sei contento?": "pt-b-164-ex1",
    "Oggi sei contento?": "pt-b-164-ex2",
    "Mi sa dire dov'è il museo?": "pt-t-163-ex1",
    "Senta, mi sa dire dov'è il museo?": "pt-t-163-ex2",
    "La chiamo per iniziare una collaborazione.": "pt-p-157-ex1",
    "Buongiorno, la chiamo per iniziare una collaborazione.": "pt-p-157-ex2",
    "Sei occupato?": "pt-b-165-ex1",
    "Oggi sei occupato?": "pt-b-165-ex2",
    "Mi sa dire dov'è la farmacia?": "pt-t-164-ex1",
    "Senta, mi sa dire dov'è la farmacia?": "pt-t-164-ex2",
    "La chiamo per prendere un appuntamento.": "pt-p-158-ex1",
    "Buongiorno, la chiamo per prendere un appuntamento.": "pt-p-158-ex2",
    "Sei libero?": "pt-b-166-ex1",
    "Oggi sei libero?": "pt-b-166-ex2",
    "Mi sa dire dov'è il supermercato?": "pt-t-165-ex1",
    "Senta, mi sa dire dov'è il supermercato?": "pt-t-165-ex2",
    "La chiamo per pagare l'acconto.": "pt-p-159-ex1",
    "Buongiorno, la chiamo per pagare l'acconto.": "pt-p-159-ex2",
    "Sei simpatico?": "pt-b-167-ex1",
    "Oggi sei simpatico?": "pt-b-167-ex2",
    "Mi sa dire dov'è la banca?": "pt-t-166-ex1",
    "Senta, mi sa dire dov'è la banca?": "pt-t-166-ex2",
    "La chiamo per ricevere un preventivo.": "pt-p-160-ex1",
    "Buongiorno, la chiamo per ricevere un preventivo.": "pt-p-160-ex2",
    "Sei gentile?": "pt-b-168-ex1",
    "Oggi sei gentile?": "pt-b-168-ex2",
    "Mi sa dire dov'è l'ufficio postale?": "pt-t-167-ex1",
    "Senta, mi sa dire dov'è l'ufficio postale?": "pt-t-167-ex2",
    "Vorrei confermare l'appuntamento.": "pt-p-161-ex1",
    "Buongiorno, vorrei confermare l'appuntamento.": "pt-p-161-ex2",
    "Sei bravo?": "pt-b-169-ex1",
    "Oggi sei bravo?": "pt-b-169-ex2",
    "Mi sa dire dov'è il bar?": "pt-t-168-ex1",
    "Senta, mi sa dire dov'è il bar?": "pt-t-168-ex2",
    "Vorrei organizzare una riunione.": "pt-p-163-ex1",
    "Buongiorno, vorrei organizzare una riunione.": "pt-p-163-ex2",
    "Sei buono?": "pt-b-170-ex1",
    "Oggi sei buono?": "pt-b-170-ex2",
    "Mi sa dire dov'è il ristorante?": "pt-t-169-ex1",
    "Senta, mi sa dire dov'è il ristorante?": "pt-t-169-ex2",
    "Vorrei ringraziarla per la disponibilità.": "pt-p-164-ex1",
    "Buongiorno, vorrei ringraziarla per la disponibilità.": "pt-p-164-ex2",
    "Sei grande?": "pt-b-171-ex1",
    "Oggi sei grande?": "pt-b-171-ex2",
    "Mi sa dire dov'è l'hotel?": "pt-t-170-ex1",
    "Senta, mi sa dire dov'è l'hotel?": "pt-t-170-ex2",
    "Vorrei inviare la fattura.": "pt-p-165-ex1",
    "Buongiorno, vorrei inviare la fattura.": "pt-p-165-ex2",
    "Sei piccolo?": "pt-b-172-ex1",
    "Oggi sei piccolo?": "pt-b-172-ex2",
    "Mi sa dire dov'è la fermata dell'autobus?": "pt-t-171-ex1",
    "Senta, mi sa dire dov'è la fermata dell'autobus?": "pt-t-171-ex2",
    "Vorrei controllare i prezzi.": "pt-p-166-ex1",
    "Buongiorno, vorrei controllare i prezzi.": "pt-p-166-ex2",
    "Sei nuovo?": "pt-b-173-ex1",
    "Oggi sei nuovo?": "pt-b-173-ex2",
    "Mi sa dire dov'è il parcheggio?": "pt-t-172-ex1",
    "Senta, mi sa dire dov'è il parcheggio?": "pt-t-172-ex2",
    "Vorrei modificare la prenotazione.": "pt-p-168-ex1",
    "Buongiorno, vorrei modificare la prenotazione.": "pt-p-168-ex2",
    "Sei vecchio?": "pt-b-174-ex1",
    "Oggi sei vecchio?": "pt-b-174-ex2",
    "Mi sa dire dov'è la piazza?": "pt-t-173-ex1",
    "Senta, mi sa dire dov'è la piazza?": "pt-t-173-ex2",
    "Vorrei richiedere un rimborso.": "pt-p-169-ex1",
    "Buongiorno, vorrei richiedere un rimborso.": "pt-p-169-ex2",
    "Sei bello?": "pt-b-175-ex1",
    "Oggi sei bello?": "pt-b-175-ex2",
    "Mi sa dire dov'è il duomo?": "pt-t-174-ex1",
    "Senta, mi sa dire dov'è il duomo?": "pt-t-174-ex2",
    "Vorrei presentare una proposta.": "pt-p-170-ex1",
    "Buongiorno, vorrei presentare una proposta.": "pt-p-170-ex2",
    "Sei caro?": "pt-b-176-ex1",
    "Oggi sei caro?": "pt-b-176-ex2",
    "Mi sa dire dov'è il mercato?": "pt-t-175-ex1",
    "Senta, mi sa dire dov'è il mercato?": "pt-t-175-ex2",
    "Vorrei discutere il contratto.": "pt-p-171-ex1",
    "Buongiorno, vorrei discutere il contratto.": "pt-p-171-ex2",
    "Sei facile?": "pt-b-177-ex1",
    "Oggi sei facile?": "pt-b-177-ex2",
    "Mi sa dire dov'è la spiaggia?": "pt-t-176-ex1",
    "Senta, mi sa dire dov'è la spiaggia?": "pt-t-176-ex2",
    "Vorrei confermare la consegna.": "pt-p-172-ex1",
    "Buongiorno, vorrei confermare la consegna.": "pt-p-172-ex2",
    "Sei difficile?": "pt-b-178-ex1",
    "Oggi sei difficile?": "pt-b-178-ex2",
    "Mi sa dire dov'è il centro commerciale?": "pt-t-177-ex1",
    "Senta, mi sa dire dov'è il centro commerciale?": "pt-t-177-ex2",
    "Vorrei annullare l'ordine.": "pt-p-173-ex1",
    "Buongiorno, vorrei annullare l'ordine.": "pt-p-173-ex2",
    "Sei importante?": "pt-b-179-ex1",
    "Oggi sei importante?": "pt-b-179-ex2",
    "Mi sa dire dov'è l'ospedale?": "pt-t-178-ex1",
    "Senta, mi sa dire dov'è l'ospedale?": "pt-t-178-ex2",
    "Vorrei spostare la scadenza.": "pt-p-174-ex1",
    "Buongiorno, vorrei spostare la scadenza.": "pt-p-174-ex2",
    "Sei possibile?": "pt-b-180-ex1",
    "Oggi sei possibile?": "pt-b-180-ex2",
    "Mi sa dire dov'è la biblioteca?": "pt-t-179-ex1",
    "Senta, mi sa dire dov'è la biblioteca?": "pt-t-179-ex2",
    "Vorrei allegare i documenti.": "pt-p-175-ex1",
    "Buongiorno, vorrei allegare i documenti.": "pt-p-175-ex2",
    "Sei sicuro?": "pt-b-181-ex1",
    "Oggi sei sicuro?": "pt-b-181-ex2",
    "Mi sa dire dov'è il cinema?": "pt-t-180-ex1",
    "Senta, mi sa dire dov'è il cinema?": "pt-t-180-ex2",
    "Vorrei fissare un incontro.": "pt-p-176-ex1",
    "Buongiorno, vorrei fissare un incontro.": "pt-p-176-ex2",
    "Sei lento?": "pt-b-182-ex1",
    "Oggi sei lento?": "pt-b-182-ex2",
    "Mi sa dire dov'è il teatro?": "pt-t-181-ex1",
    "Senta, mi sa dire dov'è il teatro?": "pt-t-181-ex2",
    "Vorrei organizzare il viaggio.": "pt-p-177-ex1",
    "Buongiorno, vorrei organizzare il viaggio.": "pt-p-177-ex2",
    "Sei veloce?": "pt-b-183-ex1",
    "Oggi sei veloce?": "pt-b-183-ex2",
    "Mi sa dire dov'è la stazione dei treni?": "pt-t-182-ex1",
    "Senta, mi sa dire dov'è la stazione dei treni?": "pt-t-182-ex2",
    "Vorrei verificare la disponibilità.": "pt-p-178-ex1",
    "Buongiorno, vorrei verificare la disponibilità.": "pt-p-178-ex2",
    "Sei forte?": "pt-b-184-ex1",
    "Oggi sei forte?": "pt-b-184-ex2",
    "Mi sa dire dov'è l'aeroporto?": "pt-t-183-ex1",
    "Senta, mi sa dire dov'è l'aeroporto?": "pt-t-183-ex2",
    "Vorrei ottenere un rimborso.": "pt-p-179-ex1",
    "Buongiorno, vorrei ottenere un rimborso.": "pt-p-179-ex2",
    "Sei debole?": "pt-b-185-ex1",
    "Oggi sei debole?": "pt-b-185-ex2",
    "Mi sa dire dov'è la chiesa?": "pt-t-184-ex1",
    "Senta, mi sa dire dov'è la chiesa?": "pt-t-184-ex2",
    "Vorrei avere un preventivo.": "pt-p-180-ex1",
    "Buongiorno, vorrei avere un preventivo.": "pt-p-180-ex2",
    "Sei pulito?": "pt-b-186-ex1",
    "Oggi sei pulito?": "pt-b-186-ex2",
    "Mi sa dire dov'è il parco?": "pt-t-185-ex1",
    "Senta, mi sa dire dov'è il parco?": "pt-t-185-ex2",
    "Vorrei chiarire una richiesta.": "pt-p-181-ex1",
    "Buongiorno, vorrei chiarire una richiesta.": "pt-p-181-ex2",
    "Sei sporco?": "pt-b-187-ex1",
    "Oggi sei sporco?": "pt-b-187-ex2",
    "Mi sa dire dov'è il ponte?": "pt-t-186-ex1",
    "Senta, mi sa dire dov'è il ponte?": "pt-t-186-ex2",
    "Vorrei confermare l'ordine.": "pt-p-182-ex1",
    "Buongiorno, vorrei confermare l'ordine.": "pt-p-182-ex2",
    "Sei caldo?": "pt-b-188-ex1",
    "Oggi sei caldo?": "pt-b-188-ex2",
    "Mi sa dire dov'è il porto?": "pt-t-187-ex1",
    "Senta, mi sa dire dov'è il porto?": "pt-t-187-ex2",
    "Vorrei controllare lo stato dell'ordine.": "pt-p-183-ex1",
    "Buongiorno, vorrei controllare lo stato dell'ordine.": "pt-p-183-ex2",
    "Sei freddo?": "pt-b-189-ex1",
    "Oggi sei freddo?": "pt-b-189-ex2",
    "Mi sa dire dov'è il panificio?": "pt-t-188-ex1",
    "Senta, mi sa dire dov'è il panificio?": "pt-t-188-ex2",
    "Vorrei programmare un colloquio.": "pt-p-185-ex1",
    "Buongiorno, vorrei programmare un colloquio.": "pt-p-185-ex2",
    "Sei tranquillo?": "pt-b-190-ex1",
    "Oggi sei tranquillo?": "pt-b-190-ex2",
    "Mi sa dire dov'è la gelateria?": "pt-t-189-ex1",
    "Senta, mi sa dire dov'è la gelateria?": "pt-t-189-ex2",
    "Vorrei iniziare una collaborazione.": "pt-p-187-ex1",
    "Buongiorno, vorrei iniziare una collaborazione.": "pt-p-187-ex2",
    "Sei molto stanco.": "pt-b-191-ex1",
    "Oggi sei molto stanco.": "pt-b-191-ex2",
    "Mi sa dire dov'è l'edicola?": "pt-t-190-ex1",
    "Senta, mi sa dire dov'è l'edicola?": "pt-t-190-ex2",
    "Vorrei prendere un appuntamento.": "pt-p-188-ex1",
    "Buongiorno, vorrei prendere un appuntamento.": "pt-p-188-ex2",
    "Sei molto felice.": "pt-b-192-ex1",
    "Oggi sei molto felice.": "pt-b-192-ex2",
    "A che ora apre il bagno?": "pt-t-191-ex1",
    "Scusi, a che ora apre il bagno?": "pt-t-191-ex2",
    "Vorrei pagare l'acconto.": "pt-p-189-ex1",
    "Buongiorno, vorrei pagare l'acconto.": "pt-p-189-ex2",
    "Sei molto pronto.": "pt-b-193-ex1",
    "Oggi sei molto pronto.": "pt-b-193-ex2",
    "A che ora apre la stazione?": "pt-t-192-ex1",
    "Scusi, a che ora apre la stazione?": "pt-t-192-ex2",
    "Vorrei ricevere un preventivo.": "pt-p-190-ex1",
    "Buongiorno, vorrei ricevere un preventivo.": "pt-p-190-ex2",
    "Sei molto contento.": "pt-b-194-ex1",
    "Oggi sei molto contento.": "pt-b-194-ex2",
    "A che ora apre il museo?": "pt-t-193-ex1",
    "Scusi, a che ora apre il museo?": "pt-t-193-ex2",
    "Avrei bisogno di confermare l'appuntamento.": "pt-p-191-ex1",
    "Buongiorno, avrei bisogno di confermare l'appuntamento.": "pt-p-191-ex2",
    "Sei molto occupato.": "pt-b-195-ex1",
    "Oggi sei molto occupato.": "pt-b-195-ex2",
    "A che ora apre la farmacia?": "pt-t-194-ex1",
    "Scusi, a che ora apre la farmacia?": "pt-t-194-ex2",
    "Avrei bisogno di chiedere un preventivo.": "pt-p-192-ex1",
    "Buongiorno, avrei bisogno di chiedere un preventivo.": "pt-p-192-ex2",
    "Sei molto libero.": "pt-b-196-ex1",
    "Oggi sei molto libero.": "pt-b-196-ex2",
    "A che ora apre il supermercato?": "pt-t-195-ex1",
    "Scusi, a che ora apre il supermercato?": "pt-t-195-ex2",
    "Avrei bisogno di organizzare una riunione.": "pt-p-193-ex1",
    "Buongiorno, avrei bisogno di organizzare una riunione.": "pt-p-193-ex2",
    "Sei molto simpatico.": "pt-b-197-ex1",
    "Oggi sei molto simpatico.": "pt-b-197-ex2",
    "A che ora apre il bar?": "pt-t-198-ex1",
    "Scusi, a che ora apre il bar?": "pt-t-198-ex2",
    "Avrei bisogno di ringraziarla per la disponibilità.": "pt-p-194-ex1",
    "Buongiorno, avrei bisogno di ringraziarla per la disponibilità.": "pt-p-194-ex2",
    "Sei molto gentile.": "pt-b-198-ex1",
    "Oggi sei molto gentile.": "pt-b-198-ex2",
    "A che ora apre il ristorante?": "pt-t-199-ex1",
    "Scusi, a che ora apre il ristorante?": "pt-t-199-ex2",
    "Avrei bisogno di inviare la fattura.": "pt-p-195-ex1",
    "Buongiorno, avrei bisogno di inviare la fattura.": "pt-p-195-ex2",
    "Sei molto bravo.": "pt-b-199-ex1",
    "Oggi sei molto bravo.": "pt-b-199-ex2",
    "A che ora apre l'hotel?": "pt-t-200-ex1",
    "Scusi, a che ora apre l'hotel?": "pt-t-200-ex2",
    "Avrei bisogno di controllare i prezzi.": "pt-p-196-ex1",
    "Buongiorno, avrei bisogno di controllare i prezzi.": "pt-p-196-ex2",
    "Sei molto buono.": "pt-b-200-ex1",
    "Oggi sei molto buono.": "pt-b-200-ex2",
    "A che ora apre la fermata dell'autobus?": "pt-t-201-ex1",
    "Scusi, a che ora apre la fermata dell'autobus?": "pt-t-201-ex2",
    "Avrei bisogno di prenotare un tavolo.": "pt-p-197-ex1",
    "Buongiorno, avrei bisogno di prenotare un tavolo.": "pt-p-197-ex2",
    "Sei molto grande.": "pt-b-201-ex1",
    "Oggi sei molto grande.": "pt-b-201-ex2",
    "A che ora apre il parcheggio?": "pt-t-202-ex1",
    "Scusi, a che ora apre il parcheggio?": "pt-t-202-ex2",
    "Avrei bisogno di modificare la prenotazione.": "pt-p-198-ex1",
    "Buongiorno, avrei bisogno di modificare la prenotazione.": "pt-p-198-ex2",
    "Sei molto piccolo.": "pt-b-202-ex1",
    "Oggi sei molto piccolo.": "pt-b-202-ex2",
    "A che ora apre la piazza?": "pt-t-203-ex1",
    "Scusi, a che ora apre la piazza?": "pt-t-203-ex2",
    "Avrei bisogno di richiedere un rimborso.": "pt-p-199-ex1",
    "Buongiorno, avrei bisogno di richiedere un rimborso.": "pt-p-199-ex2",
    "Sei molto nuovo.": "pt-b-203-ex1",
    "Oggi sei molto nuovo.": "pt-b-203-ex2",
    "A che ora apre il duomo?": "pt-t-204-ex1",
    "Scusi, a che ora apre il duomo?": "pt-t-204-ex2",
    "Avrei bisogno di presentare una proposta.": "pt-p-200-ex1",
    "Buongiorno, avrei bisogno di presentare una proposta.": "pt-p-200-ex2",
    "Sei molto vecchio.": "pt-b-204-ex1",
    "Oggi sei molto vecchio.": "pt-b-204-ex2",
    "A che ora apre il mercato?": "pt-t-205-ex1",
    "Scusi, a che ora apre il mercato?": "pt-t-205-ex2",
    "Avrei bisogno di discutere il contratto.": "pt-p-201-ex1",
    "Buongiorno, avrei bisogno di discutere il contratto.": "pt-p-201-ex2",
    "Sei molto bello.": "pt-b-205-ex1",
    "Oggi sei molto bello.": "pt-b-205-ex2",
    "A che ora apre la spiaggia?": "pt-t-206-ex1",
    "Scusi, a che ora apre la spiaggia?": "pt-t-206-ex2",
    "Avrei bisogno di confermare la consegna.": "pt-p-202-ex1",
    "Buongiorno, avrei bisogno di confermare la consegna.": "pt-p-202-ex2",
    "Sei molto caro.": "pt-b-206-ex1",
    "Oggi sei molto caro.": "pt-b-206-ex2",
    "A che ora apre il centro commerciale?": "pt-t-207-ex1",
    "Scusi, a che ora apre il centro commerciale?": "pt-t-207-ex2",
    "Avrei bisogno di annullare l'ordine.": "pt-p-203-ex1",
    "Buongiorno, avrei bisogno di annullare l'ordine.": "pt-p-203-ex2",
    "Sei molto facile.": "pt-b-207-ex1",
    "Oggi sei molto facile.": "pt-b-207-ex2",
    "A che ora apre l'ospedale?": "pt-t-208-ex1",
    "Scusi, a che ora apre l'ospedale?": "pt-t-208-ex2",
    "Avrei bisogno di spostare la scadenza.": "pt-p-204-ex1",
    "Buongiorno, avrei bisogno di spostare la scadenza.": "pt-p-204-ex2",
    "Sei molto difficile.": "pt-b-208-ex1",
    "Oggi sei molto difficile.": "pt-b-208-ex2",
    "A che ora apre la biblioteca?": "pt-t-209-ex1",
    "Scusi, a che ora apre la biblioteca?": "pt-t-209-ex2",
    "Avrei bisogno di allegare i documenti.": "pt-p-205-ex1",
    "Buongiorno, avrei bisogno di allegare i documenti.": "pt-p-205-ex2",
    "Sei molto importante.": "pt-b-209-ex1",
    "Oggi sei molto importante.": "pt-b-209-ex2",
    "A che ora apre il cinema?": "pt-t-210-ex1",
    "Scusi, a che ora apre il cinema?": "pt-t-210-ex2",
    "Avrei bisogno di fissare un incontro.": "pt-p-206-ex1",
    "Buongiorno, avrei bisogno di fissare un incontro.": "pt-p-206-ex2",
    "Sei molto possibile.": "pt-b-210-ex1",
    "Oggi sei molto possibile.": "pt-b-210-ex2",
    "A che ora apre il teatro?": "pt-t-211-ex1",
    "Scusi, a che ora apre il teatro?": "pt-t-211-ex2",
    "Avrei bisogno di organizzare il viaggio.": "pt-p-207-ex1",
    "Buongiorno, avrei bisogno di organizzare il viaggio.": "pt-p-207-ex2",
    "Sei molto sicuro.": "pt-b-211-ex1",
    "Oggi sei molto sicuro.": "pt-b-211-ex2",
    "A che ora apre la stazione dei treni?": "pt-t-212-ex1",
    "Scusi, a che ora apre la stazione dei treni?": "pt-t-212-ex2",
    "Avrei bisogno di verificare la disponibilità.": "pt-p-208-ex1",
    "Buongiorno, avrei bisogno di verificare la disponibilità.": "pt-p-208-ex2",
    "Sei molto lento.": "pt-b-212-ex1",
    "Oggi sei molto lento.": "pt-b-212-ex2",
    "A che ora apre l'aeroporto?": "pt-t-213-ex1",
    "Scusi, a che ora apre l'aeroporto?": "pt-t-213-ex2",
    "Avrei bisogno di ottenere un rimborso.": "pt-p-209-ex1",
    "Buongiorno, avrei bisogno di ottenere un rimborso.": "pt-p-209-ex2",
    "Sei molto veloce.": "pt-b-213-ex1",
    "Oggi sei molto veloce.": "pt-b-213-ex2",
    "A che ora apre la chiesa?": "pt-t-214-ex1",
    "Scusi, a che ora apre la chiesa?": "pt-t-214-ex2",
    "Avrei bisogno di avere un preventivo.": "pt-p-210-ex1",
    "Buongiorno, avrei bisogno di avere un preventivo.": "pt-p-210-ex2",
    "Sei molto forte.": "pt-b-214-ex1",
    "Oggi sei molto forte.": "pt-b-214-ex2",
    "A che ora apre il parco?": "pt-t-215-ex1",
    "Scusi, a che ora apre il parco?": "pt-t-215-ex2",
    "Avrei bisogno di chiarire una richiesta.": "pt-p-211-ex1",
    "Buongiorno, avrei bisogno di chiarire una richiesta.": "pt-p-211-ex2",
    "Sei molto debole.": "pt-b-215-ex1",
    "Oggi sei molto debole.": "pt-b-215-ex2",
    "A che ora apre il ponte?": "pt-t-216-ex1",
    "Scusi, a che ora apre il ponte?": "pt-t-216-ex2",
    "Avrei bisogno di confermare l'ordine.": "pt-p-212-ex1",
    "Buongiorno, avrei bisogno di confermare l'ordine.": "pt-p-212-ex2",
    "Sei molto pulito.": "pt-b-216-ex1",
    "Oggi sei molto pulito.": "pt-b-216-ex2",
    "A che ora apre il porto?": "pt-t-217-ex1",
    "Scusi, a che ora apre il porto?": "pt-t-217-ex2",
    "Avrei bisogno di controllare lo stato dell'ordine.": "pt-p-213-ex1",
    "Buongiorno, avrei bisogno di controllare lo stato dell'ordine.": "pt-p-213-ex2",
    "Sei molto sporco.": "pt-b-217-ex1",
    "Oggi sei molto sporco.": "pt-b-217-ex2",
    "A che ora apre il panificio?": "pt-t-218-ex1",
    "Scusi, a che ora apre il panificio?": "pt-t-218-ex2",
    "Avrei bisogno di lasciare un messaggio.": "pt-p-214-ex1",
    "Buongiorno, avrei bisogno di lasciare un messaggio.": "pt-p-214-ex2",
    "Sei molto caldo.": "pt-b-218-ex1",
    "Oggi sei molto caldo.": "pt-b-218-ex2",
    "A che ora apre la gelateria?": "pt-t-219-ex1",
    "Scusi, a che ora apre la gelateria?": "pt-t-219-ex2",
    "Avrei bisogno di programmare un colloquio.": "pt-p-215-ex1",
    "Buongiorno, avrei bisogno di programmare un colloquio.": "pt-p-215-ex2",
    "Sei molto freddo.": "pt-b-219-ex1",
    "Oggi sei molto freddo.": "pt-b-219-ex2",
    "A che ora apre l'edicola?": "pt-t-220-ex1",
    "Scusi, a che ora apre l'edicola?": "pt-t-220-ex2",
    "Avrei bisogno di cambiare la data.": "pt-p-216-ex1",
    "Buongiorno, avrei bisogno di cambiare la data.": "pt-p-216-ex2",
    "Sei molto tranquillo.": "pt-b-220-ex1",
    "Oggi sei molto tranquillo.": "pt-b-220-ex2",
    "A che ora chiude il bagno?": "pt-t-221-ex1",
    "Scusi, a che ora chiude il bagno?": "pt-t-221-ex2",
    "Avrei bisogno di iniziare una collaborazione.": "pt-p-217-ex1",
    "Buongiorno, avrei bisogno di iniziare una collaborazione.": "pt-p-217-ex2",
    "Voglio mangiare.": "pt-b-221-ex1",
    "Oggi voglio mangiare.": "pt-b-221-ex2",
    "A che ora chiude la stazione?": "pt-t-222-ex1",
    "Scusi, a che ora chiude la stazione?": "pt-t-222-ex2",
    "Avrei bisogno di prendere un appuntamento.": "pt-p-218-ex1",
    "Buongiorno, avrei bisogno di prendere un appuntamento.": "pt-p-218-ex2",
    "Voglio dormire.": "pt-b-222-ex1",
    "Oggi voglio dormire.": "pt-b-222-ex2",
    "A che ora chiude il museo?": "pt-t-223-ex1",
    "Scusi, a che ora chiude il museo?": "pt-t-223-ex2",
    "Avrei bisogno di pagare l'acconto.": "pt-p-219-ex1",
    "Buongiorno, avrei bisogno di pagare l'acconto.": "pt-p-219-ex2",
    "Voglio lavorare.": "pt-b-223-ex1",
    "Oggi voglio lavorare.": "pt-b-223-ex2",
    "A che ora chiude la farmacia?": "pt-t-224-ex1",
    "Scusi, a che ora chiude la farmacia?": "pt-t-224-ex2",
    "Avrei bisogno di ricevere un preventivo.": "pt-p-220-ex1",
    "Buongiorno, avrei bisogno di ricevere un preventivo.": "pt-p-220-ex2",
    "Voglio studiare.": "pt-b-224-ex1",
    "Oggi voglio studiare.": "pt-b-224-ex2",
    "A che ora chiude il supermercato?": "pt-t-225-ex1",
    "Scusi, a che ora chiude il supermercato?": "pt-t-225-ex2",
    "Sarebbe possibile confermare l'appuntamento?": "pt-p-221-ex1",
    "Buongiorno, sarebbe possibile confermare l'appuntamento?": "pt-p-221-ex2",
    "Voglio uscire.": "pt-b-225-ex1",
    "Oggi voglio uscire.": "pt-b-225-ex2",
    "A che ora chiude la banca?": "pt-t-226-ex1",
    "Scusi, a che ora chiude la banca?": "pt-t-226-ex2",
    "Sarebbe possibile chiedere un preventivo?": "pt-p-222-ex1",
    "Buongiorno, sarebbe possibile chiedere un preventivo?": "pt-p-222-ex2",
    "Voglio venire.": "pt-b-226-ex1",
    "Oggi voglio venire.": "pt-b-226-ex2",
    "A che ora chiude l'ufficio postale?": "pt-t-227-ex1",
    "Scusi, a che ora chiude l'ufficio postale?": "pt-t-227-ex2",
    "Sarebbe possibile organizzare una riunione?": "pt-p-223-ex1",
    "Buongiorno, sarebbe possibile organizzare una riunione?": "pt-p-223-ex2",
    "Voglio andare.": "pt-b-227-ex1",
    "Oggi voglio andare.": "pt-b-227-ex2",
    "A che ora chiude il bar?": "pt-t-228-ex1",
    "Scusi, a che ora chiude il bar?": "pt-t-228-ex2",
    "Sarebbe possibile ringraziarla per la disponibilità?": "pt-p-224-ex1",
    "Buongiorno, sarebbe possibile ringraziarla per la disponibilità?": "pt-p-224-ex2",
    "Voglio partire.": "pt-b-228-ex1",
    "Oggi voglio partire.": "pt-b-228-ex2",
    "A che ora chiude il ristorante?": "pt-t-229-ex1",
    "Scusi, a che ora chiude il ristorante?": "pt-t-229-ex2",
    "Sarebbe possibile inviare la fattura?": "pt-p-225-ex1",
    "Buongiorno, sarebbe possibile inviare la fattura?": "pt-p-225-ex2",
    "Voglio arrivare.": "pt-b-229-ex1",
    "Oggi voglio arrivare.": "pt-b-229-ex2",
    "A che ora chiude l'hotel?": "pt-t-230-ex1",
    "Scusi, a che ora chiude l'hotel?": "pt-t-230-ex2",
    "Sarebbe possibile controllare i prezzi?": "pt-p-226-ex1",
    "Buongiorno, sarebbe possibile controllare i prezzi?": "pt-p-226-ex2",
    "Voglio comprare.": "pt-b-230-ex1",
    "Oggi voglio comprare.": "pt-b-230-ex2",
    "A che ora chiude la fermata dell'autobus?": "pt-t-231-ex1",
    "Scusi, a che ora chiude la fermata dell'autobus?": "pt-t-231-ex2",
    "Sarebbe possibile prenotare un tavolo?": "pt-p-227-ex1",
    "Buongiorno, sarebbe possibile prenotare un tavolo?": "pt-p-227-ex2",
    "Voglio pagare.": "pt-b-231-ex1",
    "Oggi voglio pagare.": "pt-b-231-ex2",
    "A che ora chiude il parcheggio?": "pt-t-232-ex1",
    "Scusi, a che ora chiude il parcheggio?": "pt-t-232-ex2",
    "Sarebbe possibile modificare la prenotazione?": "pt-p-228-ex1",
    "Buongiorno, sarebbe possibile modificare la prenotazione?": "pt-p-228-ex2",
    "Voglio parlare.": "pt-b-232-ex1",
    "Oggi voglio parlare.": "pt-b-232-ex2",
    "A che ora chiude la piazza?": "pt-t-233-ex1",
    "Scusi, a che ora chiude la piazza?": "pt-t-233-ex2",
    "Sarebbe possibile richiedere un rimborso?": "pt-p-229-ex1",
    "Buongiorno, sarebbe possibile richiedere un rimborso?": "pt-p-229-ex2",
    "Voglio scrivere.": "pt-b-233-ex1",
    "Oggi voglio scrivere.": "pt-b-233-ex2",
    "A che ora chiude il duomo?": "pt-t-234-ex1",
    "Scusi, a che ora chiude il duomo?": "pt-t-234-ex2",
    "Sarebbe possibile presentare una proposta?": "pt-p-230-ex1",
    "Buongiorno, sarebbe possibile presentare una proposta?": "pt-p-230-ex2",
    "Voglio leggere.": "pt-b-234-ex1",
    "Oggi voglio leggere.": "pt-b-234-ex2",
    "A che ora chiude il mercato?": "pt-t-235-ex1",
    "Scusi, a che ora chiude il mercato?": "pt-t-235-ex2",
    "Sarebbe possibile discutere il contratto?": "pt-p-231-ex1",
    "Buongiorno, sarebbe possibile discutere il contratto?": "pt-p-231-ex2",
    "Voglio ascoltare.": "pt-b-235-ex1",
    "Oggi voglio ascoltare.": "pt-b-235-ex2",
    "Sul mio conto è presente un addebito duplicato.": "svx-bank-044",
    "Può controllare il mio conto?": "svx-bank-045",
    "Il mio trasferimento non è arrivato.": "svx-bank-046",
    "Puoi controllare lo stato del trasferimento?": "svx-bank-047",
    "Di cosa ho bisogno per richiedere un prestito?": "svx-bank-048",
    "Voglio cambiare banca.": "svx-bank-049",
    "C'è coda alla cassa?": "svx-bank-050",
    "Funziona questo bancomat?": "svx-bank-051",
    "Il bancomat ha inghiottito la mia carta.": "svx-bank-052",
    "Dov'è la casella di posta della banca?": "svx-bank-053",
    "Voglio pagare questo conto.": "svx-bank-054",
    "Posso indirizzare questa ricevuta?": "svx-bank-055",
    "Potete spiegarmi le commissioni?": "svx-bank-056",
    "Quanto vi viene addebitato per mantenere il conto?": "svx-bank-057",
    "Esiste un conto esente da spese di gestione?": "svx-bank-058",
    "Voglio cambiare valuta.": "svx-bank-059",
    "Hai dollari americani?": "svx-bank-060",
    "Accettate assegno turistico?": "svx-bank-061",
    "Posso pagare con questa valuta?": "svx-bank-062",
    "Qual è il tasso di cambio ufficiale?": "svx-bank-063",
    "Mi dà un tasso migliore se cambio di più?": "svx-bank-064",
    "Dove si firma?": "svx-bank-065",
    "Puoi contare i soldi davanti a me?": "svx-bank-066",
    "Voglio cambiare solo la metà.": "svx-bank-067",
    "Puoi darmi banconote piccole?": "svx-bank-068",
    "Questa banconota è falsa?": "svx-bank-069",
    "Mi hanno dato una banconota falsa.": "svx-bank-070",
    "Dove posso reclamare?": "svx-bank-071",
    "Voglio presentare un reclamo.": "svx-bank-072",
    "Voglio parlare con il direttore della filiale.": "svx-bank-073",
    "Può parlare più lentamente?": "svx-bank-075",
    "Puoi ripetere il numero di conto?": "svx-bank-076",
    "Puoi scrivermelo su un pezzo di carta?": "svx-bank-077",
    "Quanti soldi posso prelevare al giorno?": "svx-bank-078",
    "Voglio incassare un assegno.": "svx-bank-079",
    "Posso depositare queste valute?": "svx-bank-080",
    "Mi serve il numero di riferimento.": "svx-bank-081",
    "Quando è effettivo il trasferimento?": "svx-bank-082",
    "Posso annullare il trasferimento?": "svx-bank-083",
    "Voglio annullare il trasferimento.": "svx-bank-084",
    "C'è un ufficio postale con una banca?": "svx-bank-085",
    "Dove ricevo il denaro inviato?": "svx-bank-086",
    "Ho un trasferimento di denaro in sospeso.": "svx-bank-087",
    "Puoi darmi i dettagli del trasferimento?": "svx-bank-088",
    "Voglio pagare con il mio cellulare.": "svx-bank-089",
    "Il pagamento mobile funziona qui?": "svx-bank-090",
    "Qual è il minimo per prelevare?": "svx-bank-091",
    "Posso prelevare senza commissioni?": "svx-bank-092",
    "Quale bancomat non mi addebita alcuna commissione?": "svx-bank-093",
    "È sicuro usare questo bancomat?": "svx-bank-094",
    "C'è una filiale aperta adesso?": "svx-bank-095",
    "Posso fare la procedura on-line?": "svx-bank-096",
    "Voglio annullare l'iscrizione alla banca.": "svx-bank-097",
    "Posso chiudere il conto da qui?": "svx-bank-098",
    "Grazie, ora è tutto chiaro.": "svx-bank-099",
    "Me lo puoi mettere per iscritto?": "svx-bank-100",
    "C'è uno sconto per le persone sopra i sessantacinque anni?": "svx-tour-006",
    "Il biglietto include l'audioguida?": "svx-tour-007",
    "Dove è possibile noleggiare l'audioguida?": "svx-tour-008",
    "Puoi fare delle foto all'interno?": "svx-tour-009",
    "Il flash è consentito?": "svx-tour-010",
    "Quanto dura la visita?": "svx-tour-011",
    "Devo prenotare in anticipo?": "svx-tour-012",
    "Ci sono biglietti rimasti per oggi?": "svx-tour-013",
    "Qual è il punto d'incontro?": "svx-tour-014",
    "Dove inizia il tour?": "svx-tour-015",
    "A che ora inizia la prossima visita?": "svx-tour-016",
    "Quanto costa il tour a piedi?": "svx-tour-017",
    "Il tour è in italiano o in inglese?": "svx-tour-018",
    "Il tour include l'ingresso alla torre?": "svx-tour-019",
    "Possiamo fermarci a bere qualcosa?": "svx-tour-020",
    "Ci sono bagni da queste parti?": "svx-tour-021",
    "Dove esce?": "svx-tour-022",
    "Si può salire sulla terrazza?": "svx-tour-023",
    "C'è un ascensore per il punto panoramico?": "svx-tour-024",
    "Dove sono le migliori viste della città?": "svx-tour-025",
    "Dov'è l'ufficio turistico?": "svx-tour-026",
    "Hai una mappa della città?": "svx-tour-027",
    "Hai una mappa della metropolitana?": "svx-tour-028",
    "Potete consigliarmi un itinerario di un giorno?": "svx-tour-029",
    "Quali monumenti non possiamo perderci?": "svx-tour-030",
    "Sono previste visite notturne?": "svx-tour-031",
    "Dove posso vedere il tramonto?": "svx-tour-032",
    "C'è un punto panoramico nelle vicinanze?": "svx-tour-033",
    "Possiamo andare in centro a piedi?": "svx-tour-034",
    "Quanto tempo ci vuole a piedi per arrivarci?": "svx-tour-035",
    "Quale autobus va al centro storico?": "svx-tour-036",
    "C'è un autobus turistico?": "svx-tour-037",
    "Quanto costa il biglietto del bus turistico?": "svx-tour-038",
    "Quante fermate ha il bus turistico?": "svx-tour-039",
    "Si può salire e scendere liberamente?": "svx-tour-040",
    "Dov'è la fermata più vicina?": "svx-tour-041",
    "C'è un percorso in barca intorno alla baia?": "svx-tour-042",
    "Quanto dura il giro in barca?": "svx-tour-043",
    "Preferisci pagare in contanti o con carta?": "svx-tour-044",
    "Si può pagare all'ingresso?": "svx-tour-045",
    "C'è una fila per entrare?": "svx-tour-046",
    "Quanto si aspetta in fila?": "svx-tour-047",
    "Esiste un biglietto combinato per due musei?": "svx-tour-048",
    "La tessera turistica comprende il trasporto?": "svx-tour-049",
    "Quanto costa la tessera turistica quarantotto ore?": "svx-tour-050",
    "È previsto un giorno di ingresso libero a settimana?": "svx-tour-051",
    "Il museo è chiuso il lunedì?": "svx-tour-052",
    "Siete aperti tutti i giorni?": "svx-tour-053",
    "Posso entrare con lo stesso biglietto?": "svx-tour-055",
    "C'è un negozio di souvenir?": "svx-tour-056",
    "Dov'è il negozio del museo?": "svx-tour-057",
    "Hai delle cartoline qui?": "svx-tour-058",
    "Puoi farmi una foto?": "svx-tour-059",
    "Puoi farci una foto insieme?": "svx-tour-060",
    "Dov'è il bagno delle donne?": "svx-tour-061",
    "C'è una caffetteria all'interno?": "svx-tour-062",
    "Possiamo mangiare nel parco?": "svx-tour-063",
    "Si può bere l'acqua della fontana?": "svx-tour-064",
    "Dov'è la fontana più vicina?": "svx-tour-065",
    "C'è una vista panoramica da queste parti?": "svx-tour-066",
    "Come arrivo alla piazza principale?": "svx-tour-067",
    "È lontano da qui?": "svx-tour-068",
    "Sono dieci minuti a piedi?": "svx-tour-069",
    "Che strada è questa?": "svx-tour-070",
    "Dove siamo sulla mappa?": "svx-tour-071",
    "Me lo può mostrare sulla mappa?": "svx-tour-072",
    "Qual è il periodo migliore per visitare?": "svx-tour-073",
    "C'è molta gente la mattina?": "svx-tour-074",
    "Si può entrare senza prenotazione?": "svx-tour-075",
    "Sono previste visite per bambini?": "svx-tour-076",
    "Ci sono laboratori per bambini?": "svx-tour-077",
    "La chiesa è aperta al pubblico?": "svx-tour-078",
    "Posso entrare a pregare?": "svx-tour-079",
    "Si devono coprire le spalle?": "svx-tour-080",
    "È obbligatorio indossare la maschera?": "svx-tour-081",
    "Dove posso lasciare il mio zaino?": "svx-tour-082",
    "C'è un deposito bagagli?": "svx-tour-083",
    "Quanto costa l'armadietto?": "svx-tour-084",
    "C'è il wifi pubblico nel museo?": "svx-tour-085",
    "Puoi darmi la password del wifi?": "svx-tour-086",
    "C'è una fermata del percorso turistico qui?": "svx-tour-087",
    "Questo edificio è un sito del patrimonio mondiale?": "svx-tour-088",
    "Di che secolo è questa cattedrale?": "svx-tour-089",
    "Chi ha costruito questo palazzo?": "svx-tour-090",
    "C'è una targa esplicativa?": "svx-tour-091",
    "Dov'è l'ingresso principale?": "svx-tour-092",
    "C'è un ingresso sul retro?": "svx-tour-093",
    "È accessibile con sedia a rotelle?": "svx-tour-094",
    "C'è una rampa di accesso?": "svx-tour-095",
    "Quanti gradini devi salire?": "svx-tour-096",
    "Vale la pena salire sulla torre?": "svx-tour-097",
    "Quanto costa salire sulla torre?": "svx-tour-098",
    "Ci sono guide in inglese?": "svx-tour-099",
    "Potete consigliarmi un ristorante nelle vicinanze?": "svx-tour-100",
    "È prevista una franchigia in caso di danni?": "svx-car-006",
    "Quanto costa la franchigia?": "svx-car-007",
    "Posso aggiungere un conducente aggiuntivo?": "svx-car-008",
    "Quanto costa il conducente aggiuntivo?": "svx-car-009",
    "Il chilometraggio è illimitato?": "svx-car-010",
    "C'è un limite di chilometri?": "svx-car-011",
    "Quanto fai pagare per ogni chilometro in più?": "svx-car-012",
    "Quali documenti servono per noleggiare?": "svx-car-013",
    "Accettate la mia patente di guida straniera?": "svx-car-014",
    "È necessaria una patente internazionale?": "svx-car-015",
    "Voglio pagare il deposito con carta.": "svx-car-016",
    "Alla fine la cauzione viene restituita?": "svx-car-017",
    "Dove posso ritirare l'auto?": "svx-car-018",
    "Posso restituirla in un'altra città?": "svx-car-019",
    "La restituzione ad un altro ufficio comporta un costo?": "svx-car-020",
    "A che ora devo restituire l'auto?": "svx-car-021",
    "Il serbatoio è pieno?": "svx-car-022",
    "Con quanto carburante la restituisco?": "svx-car-023",
    "Devo restituirlo con il serbatoio pieno?": "svx-car-024",
    "Dove si trova il distributore di benzina più vicino?": "svx-car-025",
    "Posso fare rifornimento qui?": "svx-car-026",
    "Accettate benzina senza piombo?": "svx-car-027",
    "Qual è il prezzo del diesel?": "svx-car-028",
    "Devo lavare l'auto prima di restituirla.": "svx-car-029",
    "C'è una stazione di lavaggio nelle vicinanze?": "svx-car-030",
    "L'auto ha un graffio sulla portiera.": "svx-car-031",
    "Posso annotare il danno nel contratto?": "svx-car-032",
    "Controlliamo insieme l'auto.": "svx-car-033",
    "C'è un'ammaccatura nel paraurti qui.": "svx-car-034",
    "Manca la ruota di scorta.": "svx-car-035",
    "Dov’è il triangolo d’emergenza?": "svx-car-036",
    "L'auto ha un giubbotto riflettente?": "svx-car-037",
    "L'aria condizionata non raffredda.": "svx-car-038",
    "Il tergicristallo non funziona.": "svx-car-039",
    "L'auto fa uno strano rumore.": "svx-car-040",
    "Si è accesa una spia sul cruscotto.": "svx-car-041",
    "L'auto non parte.": "svx-car-042",
    "Ho finito la benzina.": "svx-car-043",
    "Ho una ruota a terra.": "svx-car-044",
    "È stato forato un pneumatico.": "svx-car-045",
    "Può inviare un carro-attrezzi?": "svx-car-046",
    "Qual è il numero dell'assistenza stradale?": "svx-car-047",
    "Quanto tempo impiega il carro attrezzi ad arrivare?": "svx-car-048",
    "L'auto è in panne in autostrada.": "svx-car-049",
    "Sono sul ciglio della strada.": "svx-car-050",
    "Ho avuto un incidente con la macchina.": "svx-car-051",
    "È stato un incidente minore.": "svx-car-052",
    "Non ci sono feriti.": "svx-car-053",
    "Compiliamo il rapporto amichevole.": "svx-car-054",
    "Puoi darmi il numero della polizza?": "svx-car-055",
    "Mi serve una copia del contratto.": "svx-car-056",
    "Dov'è il concessionario del noleggio?": "svx-car-057",
    "Hai un ufficio in centro?": "svx-car-058",
    "Posso prolungare il noleggio per altri due giorni?": "svx-car-059",
    "Voglio restituire l'auto in anticipo.": "svx-car-060",
    "È prevista una penale per la restituzione anticipata?": "svx-car-061",
    "Posso cambiare la mia auto con un'altra?": "svx-car-062",
    "Il bagagliaio è troppo piccolo.": "svx-car-063",
    "Abbiamo bisogno di una macchina più grande.": "svx-car-064",
    "Hai un'auto automatica?": "svx-car-065",
    "Preferisco un'auto manuale.": "svx-car-066",
    "L'auto ha il GPS?": "svx-car-067",
    "È possibile collegare il cellulare all'auto?": "svx-car-068",
    "Come apro il deposito?": "svx-car-069",
    "Dov'è il pulsante del cofano?": "svx-car-070",
    "Come si imposta il freno a mano?": "svx-car-071",
    "Questa macchina ha le catene da neve?": "svx-car-072",
    "Si possono mettere le catene?": "svx-car-073",
    "Ho bisogno delle catene per salire in montagna?": "svx-car-074",
    "Devo pagare il pedaggio con la carta?": "svx-car-075",
    "Il pedaggio elettronico funziona con questa vettura?": "svx-car-076",
    "Come si attiva il controllo automatico della velocità?": "svx-car-077",
    "Dov'è la leva della luce?": "svx-car-078",
    "Qual è la velocità massima su questa strada?": "svx-car-079",
    "Posso parcheggiare qui?": "svx-car-080",
    "È consentito parcheggiare nella zona blu?": "svx-car-081",
    "Dove si trova un parcheggio libero da queste parti?": "svx-car-082",
    "Quanto costa parcheggiare all'ora?": "svx-car-083",
    "C'è un parchimetro nelle vicinanze?": "svx-car-084",
    "Come funziona il parchimetro?": "svx-car-085",
    "Posso pagare il parcheggio con il cellulare?": "svx-car-086",
    "Dove compri il biglietto del parcheggio?": "svx-car-087",
    "Posso lasciare la macchina qui per la notte?": "svx-car-088",
    "C'è un garage vicino all'hotel?": "svx-car-089",
    "Qual è il limite di altezza del garage?": "svx-car-090",
    "Può mostrarmi come funziona l'auto?": "svx-car-091",
    "Dove sono le luci di emergenza?": "svx-car-092",
    "Come si imposta l'indicatore di direzione?": "svx-car-093",
    "Come si rimuove il freno di stazionamento automatico?": "svx-car-094",
    "L'auto ha una telecamera per la retromarcia?": "svx-car-095",
    "Ha il sensore di parcheggio?": "svx-car-096",
    "L'auto è benzina o diesel?": "svx-car-097",
    "Quanti litri consuma ogni cento chilometri?": "svx-car-098",
    "Dov'è la presa dell'aria condizionata?": "svx-car-099",
    "Grazie, è tutto pronto.": "svx-car-100",
    "Sono entrati nella mia stanza.": "svx-lost-006",
    "Mi hanno preso il cellulare nella metropolitana.": "svx-lost-007",
    "Ho bisogno della richiesta di risarcimento per l'assicurazione.": "svx-lost-008",
    "Posso avere una copia del reclamo?": "svx-lost-009",
    "Quanto tempo richiede l'elaborazione del reclamo?": "svx-lost-010",
    "Voglio denunciare lo smarrimento del mio passaporto.": "svx-lost-011",
    "Ha visto un passaporto straniero?": "svx-lost-012",
    "Ho lasciato lo zaino sull'autobus.": "svx-lost-013",
    "Ho perso il portafoglio al mercato.": "svx-lost-014",
    "Hai un ufficio oggetti smarriti?": "svx-lost-015",
    "Hanno trovato una valigia nera?": "svx-lost-016",
    "C'è un ufficio oggetti smarriti in stazione?": "svx-lost-017",
    "La mia valigia non è arrivata.": "svx-lost-018",
    "Voglio presentare un reclamo per il bagaglio.": "svx-lost-019",
    "Dove posso reclamare il bagaglio smarrito?": "svx-lost-020",
    "L'aeroporto ha perso la mia valigia.": "svx-lost-021",
    "Quando arriverà il mio bagaglio?": "svx-lost-022",
    "Ho bisogno di prodotti per l'igiene di base.": "svx-lost-023",
    "Potete darmi una carta di reclamo?": "svx-lost-024",
    "Qual è il numero di riferimento della richiesta?": "svx-lost-025",
    "Ho perso le chiavi dell'hotel.": "svx-lost-026",
    "Credo di essere stato derubato sulla spiaggia.": "svx-lost-027",
    "Qualcuno mi ha preso il portafoglio.": "svx-lost-028",
    "Cerco un agente che parli inglese.": "svx-lost-029",
    "Voglio parlare con un ufficiale.": "svx-lost-030",
    "Dov'è la porta della stazione di polizia?": "svx-lost-031",
    "A che ora apre la stazione di polizia?": "svx-lost-032",
    "E' aperto tutta la notte?": "svx-lost-033",
    "Ho bisogno di un appuntamento per presentare un reclamo?": "svx-lost-034",
    "Posso segnalare telefonicamente?": "svx-lost-035",
    "Qual è il numero di emergenza?": "svx-lost-036",
    "Ho bisogno di aiuto, sono appena stato derubato.": "svx-lost-037",
    "Qualcuno chiami la polizia!": "svx-lost-038",
    "Ho visto un uomo correre con il mio zaino.": "svx-lost-039",
    "Era un uomo alto con una giacca nera.": "svx-lost-040",
    "Indossava una felpa grigia.": "svx-lost-041",
    "Non ricordo la sua faccia.": "svx-lost-042",
    "Era un giovane di circa vent'anni.": "svx-lost-043",
    "Aveva i capelli corti e scuri.": "svx-lost-044",
    "Aveva la barba corta.": "svx-lost-045",
    "Non indossava una maschera.": "svx-lost-046",
    "Corse verso la piazza.": "svx-lost-047",
    "È successo dieci minuti fa.": "svx-lost-048",
    "Ero alla fermata dell'autobus.": "svx-lost-049",
    "Mi ha spinto e ha preso il mio telefono.": "svx-lost-050",
    "Non ho visto la sua faccia.": "svx-lost-051",
    "Vuole fare un riconoscimento?": "svx-lost-052",
    "Sì, posso riconoscerlo se lo rivedo.": "svx-lost-053",
    "Ci sono telecamere di sicurezza nella zona?": "svx-lost-054",
    "Il negozio ha delle telecamere, di sicuro.": "svx-lost-055",
    "Ho bisogno del reclamo per la carta.": "svx-lost-056",
    "Potete darmi una copia sigillata?": "svx-lost-057",
    "Come si scrive il mio nome in italiano?": "svx-lost-058",
    "Così è scritto il mio nome.": "svx-lost-059",
    "La mia data di nascita è il 5 maggio.": "svx-lost-060",
    "Posso firmare qui?": "svx-lost-061",
    "È tutto pronto adesso?": "svx-lost-062",
    "Quanto tempo impiega la polizia ad arrivare?": "svx-lost-063",
    "Per favore, vieni presto.": "svx-lost-064",
    "Mi serve un avvocato.": "svx-lost-065",
    "Chi posso chiamare?": "svx-lost-066",
    "È disponibile un interprete?": "svx-lost-067",
    "Non parlo molto bene l'italiano.": "svx-lost-068",
    "Puoi parlare più lentamente?": "svx-lost-069",
    "Voglio che venga registrato nella denuncia.": "svx-lost-070",
    "Il mio numero di telefono è questo.": "svx-lost-071",
    "Questo è il numero del mio hotel.": "svx-lost-072",
    "Puoi chiamarmi al mio hotel.": "svx-lost-073",
    "L'hotel è il Mirasol, in via principale.": "svx-lost-074",
    "Sono in vacanza in Italia.": "svx-lost-075",
    "Venerdì parto per il mio paese.": "svx-lost-076",
    "Posso lasciare il Paese con questo reclamo?": "svx-lost-077",
    "Potete darmi un documento provvisorio?": "svx-lost-078",
    "Questo documento è valido per volare?": "svx-lost-079",
    "Dov'è il consolato del mio paese?": "svx-lost-080",
    "Ho bisogno di un passaporto duplicato.": "svx-lost-081",
    "Qual è il numero di telefono del consolato?": "svx-lost-082",
    "Il consolato apre nel pomeriggio?": "svx-lost-083",
    "Voglio fissare un appuntamento al consolato.": "svx-lost-084",
    "Ho perso la mia carta di credito.": "svx-lost-085",
    "Devo bloccare la carta.": "svx-lost-086",
    "Puoi darmi un documento per la banca?": "svx-lost-087",
    "Mi serve il numero del file.": "svx-lost-088",
    "Dov'è il tribunale più vicino?": "svx-lost-089",
    "C'è un ufficio di servizi turistici?": "svx-lost-090",
    "Dove posso presentare il reclamo?": "svx-lost-091",
    "Rivoglio i miei soldi.": "svx-lost-092",
    "Qualcuno ha utilizzato la mia carta.": "svx-lost-093",
    "Me lo hanno restituito alla stazione di polizia.": "svx-lost-094",
    "Puoi darmi la ricevuta?": "svx-lost-095",
    "Grazie mille per il tuo aiuto.": "svx-lost-096",
    "Posso avere il numero dell'unità di polizia?": "svx-lost-097",
    "C'è una stazione di taxi qui?": "svx-lost-098",
    "La stazione di polizia è lontana?": "svx-lost-099",
    "Voglio che mi accompagni all'hotel.": "svx-lost-100",
    "Il Wi-Fi è incluso?": "svx-rent-006",
    "A quanto ammonta il deposito?": "svx-rent-007",
    "Quando viene restituita la cauzione?": "svx-rent-008",
    "C'è un deposito cauzionale?": "svx-rent-009",
    "Quanto chiede il proprietario come caparra?": "svx-rent-010",
    "Esiste un contratto di locazione?": "svx-rent-011",
    "Possiamo firmare il contratto domani?": "svx-rent-012",
    "Voglio leggere il contratto prima di firmarlo.": "svx-rent-013",
    "Esiste una clausola di permanenza?": "svx-rent-014",
    "Qual è la durata minima del noleggio?": "svx-rent-015",
    "È possibile rinnovarlo per un altro anno?": "svx-rent-016",
    "Quanti mesi di preavviso bisogna dare?": "svx-rent-017",
    "Com'è la zona in inverno?": "svx-rent-018",
    "Com'è la zona in estate?": "svx-rent-019",
    "C'è molto rumore di notte?": "svx-rent-020",
    "L'appartamento è arredato?": "svx-rent-021",
    "È dotato di cucina attrezzata?": "svx-rent-022",
    "L'appartamento è dotato di lavatrice?": "svx-rent-023",
    "Il riscaldamento funziona?": "svx-rent-024",
    "C'è l'aria condizionata?": "svx-rent-025",
    "C'è acqua calda tutto il giorno?": "svx-rent-026",
    "Ha il wifi incluso?": "svx-rent-027",
    "Quanto è veloce la fibra?": "svx-rent-028",
    "Si può fumare nell'appartamento?": "svx-rent-029",
    "Sono ammessi animali domestici?": "svx-rent-030",
    "Quante stanze ha l'appartamento?": "svx-rent-031",
    "Il bagno è in comune?": "svx-rent-032",
    "Qualcun altro vive nell'appartamento?": "svx-rent-033",
    "I vicini sono tranquilli?": "svx-rent-034",
    "C'è un ascensore nell'edificio?": "svx-rent-035",
    "A che piano è l'appartamento?": "svx-rent-036",
    "Hai un balcone o un terrazzo?": "svx-rent-037",
    "L'appartamento si affaccia sulla strada o sul cortile?": "svx-rent-038",
    "C'è molta luce naturale?": "svx-rent-039",
    "Quanto tempo ci vuole per arrivare al centro?": "svx-rent-040",
    "C'è un supermercato nelle vicinanze?": "svx-rent-041",
    "C'è una fermata della metropolitana nelle vicinanze?": "svx-rent-042",
    "C'è una fermata dell'autobus all'angolo?": "svx-rent-043",
    "Esiste una zona blu per il parcheggio?": "svx-rent-044",
    "Quanto tempo ci vuole per raggiungere a piedi la spiaggia?": "svx-rent-045",
    "C'è un ospedale nelle vicinanze?": "svx-rent-046",
    "C'è una farmacia aperta di notte?": "svx-rent-047",
    "Quali sono gli orari di visita?": "svx-rent-048",
    "Voglio vedere l'appartamento questo pomeriggio.": "svx-rent-049",
    "Possiamo vederlo domani mattina?": "svx-rent-050",
    "Ci sono più appartamenti disponibili?": "svx-rent-051",
    "Quanti appartamenti ci sono liberi in questo edificio?": "svx-rent-052",
    "Chi è il proprietario?": "svx-rent-053",
    "Chi è l'amministratore?": "svx-rent-054",
    "Con chi parlo del contratto?": "svx-rent-055",
    "Ho bisogno di una fattura di affitto.": "svx-rent-056",
    "Voglio la ricevuta del pagamento.": "svx-rent-057",
    "Posso pagare l'affitto tramite bonifico?": "svx-rent-058",
    "Qual è il numero di conto da pagare?": "svx-rent-059",
    "Come viene pagato il deposito?": "svx-rent-060",
    "Si può pagare mensilmente?": "svx-rent-061",
    "Quando si paga?": "svx-rent-062",
    "È prevista una penale per il ritardato pagamento?": "svx-rent-063",
    "Le chiavi non aprono la porta.": "svx-rent-064",
    "La porta d'ingresso è danneggiata.": "svx-rent-065",
    "Il riscaldamento in camera da letto non funziona.": "svx-rent-066",
    "Il rubinetto gocciola senza sosta.": "svx-rent-067",
    "Il bagno ha un problema di umidità.": "svx-rent-068",
    "Dalla doccia esce acqua fredda.": "svx-rent-069",
    "La caldaia fa uno strano rumore.": "svx-rent-070",
    "La presa della cucina non funziona.": "svx-rent-071",
    "C'è una perdita d'acqua nel soffitto.": "svx-rent-072",
    "Il bagno è intasato.": "svx-rent-073",
    "La luce del corridoio è spenta.": "svx-rent-074",
    "È andata via la corrente in tutto l'appartamento.": "svx-rent-075",
    "Dov'è il quadro elettrico?": "svx-rent-076",
    "Dov'è la chiave del gas?": "svx-rent-077",
    "Dov'è la valvola principale dell'acqua?": "svx-rent-078",
    "Chi devo chiamare in caso di guasto?": "svx-rent-079",
    "Qual è il numero di contatto del proprietario?": "svx-rent-080",
    "Ho bisogno di parlare con il proprietario.": "svx-rent-081",
    "Voglio risolvere il problema oggi.": "svx-rent-082",
    "Puoi mandare un tecnico domani?": "svx-rent-083",
    "Il tecnico deve venire a controllare il pavimento.": "svx-rent-084",
    "Devo pagare per la riparazione?": "svx-rent-085",
    "Chi paga i costi di riparazione?": "svx-rent-086",
    "La riparazione è a carico del proprietario.": "svx-rent-087",
    "Voglio lasciare l'appartamento il mese prossimo.": "svx-rent-088",
    "Voglio rescindere il contratto prima della scadenza.": "svx-rent-089",
    "Devo dare un mese di preavviso?": "svx-rent-090",
    "Quando restituiscono il deposito?": "svx-rent-091",
    "Ho bisogno di una ricevuta dell'affitto.": "svx-rent-092",
    "Potete firmarmi il certificato di residenza?": "svx-rent-093",
    "Per registrarmi ho bisogno dell'autorizzazione del proprietario.": "svx-rent-094",
    "Dove viene elaborata la registrazione?": "svx-rent-095",
    "Quanto tempo richiede la registrazione?": "svx-rent-096",
    "Quali documenti richiedono per registrarsi?": "svx-rent-097",
    "Ho bisogno di un contratto di affitto per il visto.": "svx-rent-098",
    "Il contratto può essere registrato all'Agenzia delle Entrate?": "svx-rent-099",
    "Grazie, adoriamo l'appartamento.": "svx-rent-100",
    "C'è una discoteca nelle vicinanze?": "svx-night-006",
    "C'è una sessione pomeridiana?": "svx-night-007",
    "Quanto costa l'ingresso?": "svx-night-008",
    "C'è un consumo minimo?": "svx-night-009",
    "C'è un open bar?": "svx-night-010",
    "Quanto costa un bicchiere?": "svx-night-011",
    "Quanto costa una birra piccola alla spina?": "svx-night-012",
    "Un gin tonic, per favore.": "svx-night-013",
    "Un bicchiere di vino rosso, per favore.": "svx-night-014",
    "Un bicchiere di rum e cola, per favore.": "svx-night-015",
    "Che birra hai alla spina?": "svx-night-016",
    "Avete degli stuzzichini qui?": "svx-night-017",
    "Possono darci qualcosa da mangiare?": "svx-night-018",
    "Posso ordinare un giro per tutti?": "svx-night-019",
    "Posso avere un bicchiere d'acqua, per favore?": "svx-night-020",
    "Avete snack senza glutine?": "svx-night-021",
    "Hai opzioni vegane?": "svx-night-022",
    "Che cocktail consigli?": "svx-night-023",
    "Cosa contiene questo cocktail?": "svx-night-024",
    "Si può fare senza alcol?": "svx-night-025",
    "Si può fare più leggero?": "svx-night-026",
    "Hai del ghiaccio?": "svx-night-027",
    "Voglio qualcosa senza zucchero.": "svx-night-028",
    "C'è un posto vicino alla finestra?": "svx-night-029",
    "Possiamo sederci sulla terrazza?": "svx-night-030",
    "Questo tavolo è libero?": "svx-night-031",
    "Si può fumare in terrazza?": "svx-night-032",
    "Puoi dirmi dov'è il bagno?": "svx-night-033",
    "Il bagno è per i clienti?": "svx-night-034",
    "Quanto costa il conto?": "svx-night-035",
    "Possiamo pagare ciascuno per conto nostro?": "svx-night-036",
    "Hanno un POS?": "svx-night-037",
    "Si può pagare con il cellulare?": "svx-night-038",
    "Posso avere una ricevuta, per favore?": "svx-night-039",
    "La mancia è esclusa?": "svx-night-040",
    "Dove si paga?": "svx-night-041",
    "Al bar o a tavola?": "svx-night-042",
    "Hai musica dal vivo?": "svx-night-043",
    "Che tipo di musica suonano?": "svx-night-044",
    "A che ora inizia il concerto?": "svx-night-045",
    "C'è un biglietto per il concerto?": "svx-night-046",
    "Bisogna pagare l'ingresso per ascoltare la musica?": "svx-night-047",
    "Posso prenotare un tavolo per sei?": "svx-night-048",
    "Quanto tempo richiede la prenotazione?": "svx-night-049",
    "C'è un tavolo per quattro alle undici?": "svx-night-050",
    "Dobbiamo aspettare molto?": "svx-night-051",
    "Posso iscrivermi alla lista?": "svx-night-052",
    "C'è uno spazio per ballare?": "svx-night-053",
    "Si paga qualcosa all'ingresso?": "svx-night-054",
    "Questo giro è per me.": "svx-night-055",
    "Salute!": "svx-night-056",
    "In onore dei vecchi tempi!": "svx-night-057",
    "Che tu possa avere molti altri compleanni!": "svx-night-058",
    "Brindiamo!": "svx-night-059",
    "Chiudiamo con un ultimo giro?": "svx-night-060",
    "Ne prendiamo un altro?": "svx-night-061",
    "Chi viene?": "svx-night-062",
    "Andiamo da qualche altra parte?": "svx-night-063",
    "Conosci un posto più tranquillo?": "svx-night-064",
    "Dove si incontra la gente la sera?": "svx-night-065",
    "E' una zona sicura in cui tornare la notte?": "svx-night-066",
    "C'è un taxi nelle vicinanze?": "svx-night-067",
    "Puoi chiamare un taxi, per favore?": "svx-night-068",
    "C'è una fermata della metropolitana aperta?": "svx-night-069",
    "A che ora passa l'ultima metro?": "svx-night-070",
    "Voglio guardare.": "pt-b-236-ex1",
    "Oggi voglio guardare.": "pt-b-236-ex2",
    "A che ora chiude la spiaggia?": "pt-t-236-ex1",
    "Scusi, a che ora chiude la spiaggia?": "pt-t-236-ex2",
    "Sarebbe possibile confermare la consegna?": "pt-p-232-ex1",
    "Buongiorno, sarebbe possibile confermare la consegna?": "pt-p-232-ex2",
    "Voglio aiutare.": "pt-b-237-ex1",
    "Oggi voglio aiutare.": "pt-b-237-ex2",
    "A che ora chiude il centro commerciale?": "pt-t-237-ex1",
    "Scusi, a che ora chiude il centro commerciale?": "pt-t-237-ex2",
    "Sarebbe possibile annullare l'ordine?": "pt-p-233-ex1",
    "Buongiorno, sarebbe possibile annullare l'ordine?": "pt-p-233-ex2",
    "Voglio aspettare.": "pt-b-238-ex1",
    "Oggi voglio aspettare.": "pt-b-238-ex2",
    "A che ora chiude l'ospedale?": "pt-t-238-ex1",
    "Scusi, a che ora chiude l'ospedale?": "pt-t-238-ex2",
    "Sarebbe possibile spostare la scadenza?": "pt-p-234-ex1",
    "Buongiorno, sarebbe possibile spostare la scadenza?": "pt-p-234-ex2",
    "Voglio chiamare.": "pt-b-239-ex1",
    "Oggi voglio chiamare.": "pt-b-239-ex2",
    "A che ora chiude la biblioteca?": "pt-t-239-ex1",
    "Scusi, a che ora chiude la biblioteca?": "pt-t-239-ex2",
    "Sarebbe possibile allegare i documenti?": "pt-p-235-ex1",
    "Buongiorno, sarebbe possibile allegare i documenti?": "pt-p-235-ex2",
    "Voglio prendere.": "pt-b-240-ex1",
    "Oggi voglio prendere.": "pt-b-240-ex2",
    "A che ora chiude il cinema?": "pt-t-240-ex1",
    "Scusi, a che ora chiude il cinema?": "pt-t-240-ex2",
    "Sarebbe possibile fissare un incontro?": "pt-p-236-ex1",
    "Buongiorno, sarebbe possibile fissare un incontro?": "pt-p-236-ex2",
    "Voglio capire.": "pt-b-241-ex1",
    "Oggi voglio capire.": "pt-b-241-ex2",
    "A che ora chiude il teatro?": "pt-t-241-ex1",
    "Scusi, a che ora chiude il teatro?": "pt-t-241-ex2",
    "Sarebbe possibile organizzare il viaggio?": "pt-p-237-ex1",
    "Buongiorno, sarebbe possibile organizzare il viaggio?": "pt-p-237-ex2",
    "Voglio sapere.": "pt-b-242-ex1",
    "Oggi voglio sapere.": "pt-b-242-ex2",
    "A che ora chiude la stazione dei treni?": "pt-t-242-ex1",
    "Scusi, a che ora chiude la stazione dei treni?": "pt-t-242-ex2",
    "Sarebbe possibile verificare la disponibilità?": "pt-p-238-ex1",
    "Buongiorno, sarebbe possibile verificare la disponibilità?": "pt-p-238-ex2",
    "Voglio vedere.": "pt-b-243-ex1",
    "Oggi voglio vedere.": "pt-b-243-ex2",
    "A che ora chiude l'aeroporto?": "pt-t-243-ex1",
    "Scusi, a che ora chiude l'aeroporto?": "pt-t-243-ex2",
    "Sarebbe possibile ottenere un rimborso?": "pt-p-239-ex1",
    "Buongiorno, sarebbe possibile ottenere un rimborso?": "pt-p-239-ex2",
    "Voglio sentire.": "pt-b-244-ex1",
    "Oggi voglio sentire.": "pt-b-244-ex2",
    "A che ora chiude la chiesa?": "pt-t-244-ex1",
    "Scusi, a che ora chiude la chiesa?": "pt-t-244-ex2",
    "Sarebbe possibile avere un preventivo?": "pt-p-240-ex1",
    "Buongiorno, sarebbe possibile avere un preventivo?": "pt-p-240-ex2",
    "Voglio aprire.": "pt-b-245-ex1",
    "Oggi voglio aprire.": "pt-b-245-ex2",
    "A che ora chiude il parco?": "pt-t-245-ex1",
    "Scusi, a che ora chiude il parco?": "pt-t-245-ex2",
    "Sarebbe possibile chiarire una richiesta?": "pt-p-241-ex1",
    "Buongiorno, sarebbe possibile chiarire una richiesta?": "pt-p-241-ex2",
    "Voglio chiudere.": "pt-b-246-ex1",
    "Oggi voglio chiudere.": "pt-b-246-ex2",
    "A che ora chiude il ponte?": "pt-t-246-ex1",
    "Scusi, a che ora chiude il ponte?": "pt-t-246-ex2",
    "Sarebbe possibile confermare l'ordine?": "pt-p-242-ex1",
    "Buongiorno, sarebbe possibile confermare l'ordine?": "pt-p-242-ex2",
    "Voglio iniziare.": "pt-b-247-ex1",
    "Oggi voglio iniziare.": "pt-b-247-ex2",
    "A che ora chiude il porto?": "pt-t-247-ex1",
    "Scusi, a che ora chiude il porto?": "pt-t-247-ex2",
    "Sarebbe possibile controllare lo stato dell'ordine?": "pt-p-243-ex1",
    "Buongiorno, sarebbe possibile controllare lo stato dell'ordine?": "pt-p-243-ex2",
    "Voglio finire.": "pt-b-248-ex1",
    "Oggi voglio finire.": "pt-b-248-ex2",
    "A che ora chiude il panificio?": "pt-t-248-ex1",
    "Scusi, a che ora chiude il panificio?": "pt-t-248-ex2",
    "Sarebbe possibile lasciare un messaggio?": "pt-p-244-ex1",
    "Buongiorno, sarebbe possibile lasciare un messaggio?": "pt-p-244-ex2",
    "Voglio scegliere.": "pt-b-249-ex1",
    "Oggi voglio scegliere.": "pt-b-249-ex2",
    "A che ora chiude la gelateria?": "pt-t-249-ex1",
    "Scusi, a che ora chiude la gelateria?": "pt-t-249-ex2",
    "Sarebbe possibile programmare un colloquio?": "pt-p-245-ex1",
    "Buongiorno, sarebbe possibile programmare un colloquio?": "pt-p-245-ex2",
    "Voglio provare.": "pt-b-250-ex1",
    "Oggi voglio provare.": "pt-b-250-ex2",
    "A che ora chiude l'edicola?": "pt-t-250-ex1",
    "Scusi, a che ora chiude l'edicola?": "pt-t-250-ex2",
    "Domani sarebbe possibile cambiare la data?": "pt-p-246-ex1",
    "Buongiorno, sarebbe possibile cambiare la data?": "pt-p-246-ex2",
    "Non voglio mangiare.": "pt-b-251-ex1",
    "Oggi non voglio mangiare.": "pt-b-251-ex2",
    "il bagno è aperto oggi?": "pt-t-251-ex1",
    "Scusi, il bagno è aperto oggi?": "pt-t-251-ex2",
    "Sarebbe possibile iniziare una collaborazione?": "pt-p-247-ex1",
    "Buongiorno, sarebbe possibile iniziare una collaborazione?": "pt-p-247-ex2",
    "Non voglio dormire.": "pt-b-252-ex1",
    "Oggi non voglio dormire.": "pt-b-252-ex2",
    "la stazione è aperto oggi?": "pt-t-252-ex1",
    "Scusi, la stazione è aperto oggi?": "pt-t-252-ex2",
    "Sarebbe possibile prendere un appuntamento?": "pt-p-248-ex1",
    "Buongiorno, sarebbe possibile prendere un appuntamento?": "pt-p-248-ex2",
    "Non voglio lavorare.": "pt-b-253-ex1",
    "Oggi non voglio lavorare.": "pt-b-253-ex2",
    "il museo è aperto oggi?": "pt-t-253-ex1",
    "Scusi, il museo è aperto oggi?": "pt-t-253-ex2",
    "Sarebbe possibile pagare l'acconto?": "pt-p-249-ex1",
    "Buongiorno, sarebbe possibile pagare l'acconto?": "pt-p-249-ex2",
    "Non voglio studiare.": "pt-b-254-ex1",
    "Oggi non voglio studiare.": "pt-b-254-ex2",
    "la farmacia è aperto oggi?": "pt-t-254-ex1",
    "Scusi, la farmacia è aperto oggi?": "pt-t-254-ex2",
    "Sarebbe possibile ricevere un preventivo?": "pt-p-250-ex1",
    "Buongiorno, sarebbe possibile ricevere un preventivo?": "pt-p-250-ex2",
    "Non voglio uscire.": "pt-b-255-ex1",
    "Oggi non voglio uscire.": "pt-b-255-ex2",
    "il supermercato è aperto oggi?": "pt-t-255-ex1",
    "Scusi, il supermercato è aperto oggi?": "pt-t-255-ex2",
    "Possiamo confermare l'appuntamento?": "pt-p-251-ex1",
    "Buongiorno, possiamo confermare l'appuntamento?": "pt-p-251-ex2",
    "Non voglio venire.": "pt-b-256-ex1",
    "Oggi non voglio venire.": "pt-b-256-ex2",
    "la banca è aperto oggi?": "pt-t-256-ex1",
    "Scusi, la banca è aperto oggi?": "pt-t-256-ex2",
    "Possiamo chiedere un preventivo?": "pt-p-252-ex1",
    "Buongiorno, possiamo chiedere un preventivo?": "pt-p-252-ex2",
    "Non voglio andare.": "pt-b-257-ex1",
    "Oggi non voglio andare.": "pt-b-257-ex2",
    "l'ufficio postale è aperto oggi?": "pt-t-257-ex1",
    "Scusi, l'ufficio postale è aperto oggi?": "pt-t-257-ex2",
    "Possiamo organizzare una riunione?": "pt-p-253-ex1",
    "Buongiorno, possiamo organizzare una riunione?": "pt-p-253-ex2",
    "Non voglio partire.": "pt-b-258-ex1",
    "Oggi non voglio partire.": "pt-b-258-ex2",
    "il bar è aperto oggi?": "pt-t-258-ex1",
    "Scusi, il bar è aperto oggi?": "pt-t-258-ex2",
    "Possiamo ringraziarla per la disponibilità?": "pt-p-254-ex1",
    "Buongiorno, possiamo ringraziarla per la disponibilità?": "pt-p-254-ex2",
    "Non voglio arrivare.": "pt-b-259-ex1",
    "Oggi non voglio arrivare.": "pt-b-259-ex2",
    "il ristorante è aperto oggi?": "pt-t-259-ex1",
    "Scusi, il ristorante è aperto oggi?": "pt-t-259-ex2",
    "Possiamo inviare la fattura?": "pt-p-255-ex1",
    "Buongiorno, possiamo inviare la fattura?": "pt-p-255-ex2",
    "Non voglio comprare.": "pt-b-260-ex1",
    "Oggi non voglio comprare.": "pt-b-260-ex2",
    "l'hotel è aperto oggi?": "pt-t-260-ex1",
    "Scusi, l'hotel è aperto oggi?": "pt-t-260-ex2",
    "Possiamo controllare i prezzi?": "pt-p-256-ex1",
    "Buongiorno, possiamo controllare i prezzi?": "pt-p-256-ex2",
    "Non voglio pagare.": "pt-b-261-ex1",
    "Oggi non voglio pagare.": "pt-b-261-ex2",
    "la fermata dell'autobus è aperto oggi?": "pt-t-261-ex1",
    "Scusi, la fermata dell'autobus è aperto oggi?": "pt-t-261-ex2",
    "Possiamo prenotare un tavolo?": "pt-p-257-ex1",
    "Buongiorno, possiamo prenotare un tavolo?": "pt-p-257-ex2",
    "Non voglio parlare.": "pt-b-262-ex1",
    "Oggi non voglio parlare.": "pt-b-262-ex2",
    "il parcheggio è aperto oggi?": "pt-t-262-ex1",
    "Scusi, il parcheggio è aperto oggi?": "pt-t-262-ex2",
    "Possiamo modificare la prenotazione?": "pt-p-258-ex1",
    "Buongiorno, possiamo modificare la prenotazione?": "pt-p-258-ex2",
    "Non voglio scrivere.": "pt-b-263-ex1",
    "Oggi non voglio scrivere.": "pt-b-263-ex2",
    "la piazza è aperto oggi?": "pt-t-263-ex1",
    "Scusi, la piazza è aperto oggi?": "pt-t-263-ex2",
    "Possiamo richiedere un rimborso?": "pt-p-259-ex1",
    "Buongiorno, possiamo richiedere un rimborso?": "pt-p-259-ex2",
    "Non voglio leggere.": "pt-b-264-ex1",
    "Oggi non voglio leggere.": "pt-b-264-ex2",
    "il duomo è aperto oggi?": "pt-t-264-ex1",
    "Scusi, il duomo è aperto oggi?": "pt-t-264-ex2",
    "Possiamo presentare una proposta?": "pt-p-260-ex1",
    "Buongiorno, possiamo presentare una proposta?": "pt-p-260-ex2",
    "Non voglio ascoltare.": "pt-b-265-ex1",
    "Oggi non voglio ascoltare.": "pt-b-265-ex2",
    "il mercato è aperto oggi?": "pt-t-265-ex1",
    "Scusi, il mercato è aperto oggi?": "pt-t-265-ex2",
    "Possiamo discutere il contratto?": "pt-p-261-ex1",
    "Buongiorno, possiamo discutere il contratto?": "pt-p-261-ex2",
    "Non voglio guardare.": "pt-b-266-ex1",
    "Oggi non voglio guardare.": "pt-b-266-ex2",
    "la spiaggia è aperto oggi?": "pt-t-266-ex1",
    "Scusi, la spiaggia è aperto oggi?": "pt-t-266-ex2",
    "Possiamo confermare la consegna?": "pt-p-262-ex1",
    "Buongiorno, possiamo confermare la consegna?": "pt-p-262-ex2",
    "Non voglio aiutare.": "pt-b-267-ex1",
    "Oggi non voglio aiutare.": "pt-b-267-ex2",
    "il centro commerciale è aperto oggi?": "pt-t-267-ex1",
    "Scusi, il centro commerciale è aperto oggi?": "pt-t-267-ex2",
    "Possiamo annullare l'ordine?": "pt-p-263-ex1",
    "Buongiorno, possiamo annullare l'ordine?": "pt-p-263-ex2",
    "Non voglio aspettare.": "pt-b-268-ex1",
    "Oggi non voglio aspettare.": "pt-b-268-ex2",
    "l'ospedale è aperto oggi?": "pt-t-268-ex1",
    "Scusi, l'ospedale è aperto oggi?": "pt-t-268-ex2",
    "Possiamo spostare la scadenza?": "pt-p-264-ex1",
    "Buongiorno, possiamo spostare la scadenza?": "pt-p-264-ex2",
    "Non voglio chiamare.": "pt-b-269-ex1",
    "Oggi non voglio chiamare.": "pt-b-269-ex2",
    "la biblioteca è aperto oggi?": "pt-t-269-ex1",
    "Scusi, la biblioteca è aperto oggi?": "pt-t-269-ex2",
    "Possiamo allegare i documenti?": "pt-p-265-ex1",
    "Buongiorno, possiamo allegare i documenti?": "pt-p-265-ex2",
    "Non voglio prendere.": "pt-b-270-ex1",
    "Oggi non voglio prendere.": "pt-b-270-ex2",
    "il cinema è aperto oggi?": "pt-t-270-ex1",
    "Scusi, il cinema è aperto oggi?": "pt-t-270-ex2",
    "Possiamo fissare un incontro?": "pt-p-266-ex1",
    "Buongiorno, possiamo fissare un incontro?": "pt-p-266-ex2",
    "Non voglio capire.": "pt-b-271-ex1",
    "Oggi non voglio capire.": "pt-b-271-ex2",
    "il teatro è aperto oggi?": "pt-t-271-ex1",
    "Scusi, il teatro è aperto oggi?": "pt-t-271-ex2",
    "Possiamo organizzare il viaggio?": "pt-p-267-ex1",
    "Buongiorno, possiamo organizzare il viaggio?": "pt-p-267-ex2",
    "Non voglio sapere.": "pt-b-272-ex1",
    "Oggi non voglio sapere.": "pt-b-272-ex2",
    "la stazione dei treni è aperto oggi?": "pt-t-272-ex1",
    "Scusi, la stazione dei treni è aperto oggi?": "pt-t-272-ex2",
    "Possiamo verificare la disponibilità?": "pt-p-268-ex1",
    "Buongiorno, possiamo verificare la disponibilità?": "pt-p-268-ex2",
    "Non voglio vedere.": "pt-b-273-ex1",
    "Oggi non voglio vedere.": "pt-b-273-ex2",
    "l'aeroporto è aperto oggi?": "pt-t-273-ex1",
    "Scusi, l'aeroporto è aperto oggi?": "pt-t-273-ex2",
    "Possiamo ottenere un rimborso?": "pt-p-269-ex1",
    "Buongiorno, possiamo ottenere un rimborso?": "pt-p-269-ex2",
    "Non voglio sentire.": "pt-b-274-ex1",
    "Oggi non voglio sentire.": "pt-b-274-ex2",
    "la chiesa è aperto oggi?": "pt-t-274-ex1",
    "Scusi, la chiesa è aperto oggi?": "pt-t-274-ex2",
    "Possiamo avere un preventivo?": "pt-p-270-ex1",
    "Buongiorno, possiamo avere un preventivo?": "pt-p-270-ex2",
    "Non voglio aprire.": "pt-b-275-ex1",
    "Oggi non voglio aprire.": "pt-b-275-ex2",
    "il parco è aperto oggi?": "pt-t-275-ex1",
    "Scusi, il parco è aperto oggi?": "pt-t-275-ex2",
    "Possiamo chiarire una richiesta?": "pt-p-271-ex1",
    "Buongiorno, possiamo chiarire una richiesta?": "pt-p-271-ex2",
    "Non voglio chiudere.": "pt-b-276-ex1",
    "Oggi non voglio chiudere.": "pt-b-276-ex2",
    "il ponte è aperto oggi?": "pt-t-276-ex1",
    "Scusi, il ponte è aperto oggi?": "pt-t-276-ex2",
    "Possiamo confermare l'ordine?": "pt-p-272-ex1",
    "Buongiorno, possiamo confermare l'ordine?": "pt-p-272-ex2",
    "Non voglio iniziare.": "pt-b-277-ex1",
    "Oggi non voglio iniziare.": "pt-b-277-ex2",
    "il porto è aperto oggi?": "pt-t-277-ex1",
    "Scusi, il porto è aperto oggi?": "pt-t-277-ex2",
    "Possiamo controllare lo stato dell'ordine?": "pt-p-273-ex1",
    "Buongiorno, possiamo controllare lo stato dell'ordine?": "pt-p-273-ex2",
    "Non voglio finire.": "pt-b-278-ex1",
    "Oggi non voglio finire.": "pt-b-278-ex2",
    "il panificio è aperto oggi?": "pt-t-278-ex1",
    "Scusi, il panificio è aperto oggi?": "pt-t-278-ex2",
    "Possiamo lasciare un messaggio?": "pt-p-274-ex1",
    "Buongiorno, possiamo lasciare un messaggio?": "pt-p-274-ex2",
    "Non voglio scegliere.": "pt-b-279-ex1",
    "Oggi non voglio scegliere.": "pt-b-279-ex2",
    "la gelateria è aperto oggi?": "pt-t-279-ex1",
    "Scusi, la gelateria è aperto oggi?": "pt-t-279-ex2",
    "Possiamo programmare un colloquio?": "pt-p-275-ex1",
    "Buongiorno, possiamo programmare un colloquio?": "pt-p-275-ex2",
    "Non voglio provare.": "pt-b-280-ex1",
    "Oggi non voglio provare.": "pt-b-280-ex2",
    "l'edicola è aperto oggi?": "pt-t-280-ex1",
    "Scusi, l'edicola è aperto oggi?": "pt-t-280-ex2",
    "Possiamo cambiare la data?": "pt-p-276-ex1",
    "Buongiorno, possiamo cambiare la data?": "pt-p-276-ex2",
    "Posso mangiare?": "pt-b-281-ex1",
    "Adesso posso mangiare?": "pt-b-281-ex2",
    "Quanto dista il bagno?": "pt-t-281-ex1",
    "Scusi, quanto dista il bagno?": "pt-t-281-ex2",
    "Possiamo iniziare una collaborazione?": "pt-p-277-ex1",
    "Buongiorno, possiamo iniziare una collaborazione?": "pt-p-277-ex2",
    "Posso dormire?": "pt-b-282-ex1",
    "Adesso posso dormire?": "pt-b-282-ex2",
    "Domani quanto dista la stazione?": "pt-t-282-ex1",
    "Scusi, quanto dista la stazione?": "pt-t-282-ex2",
    "Possiamo prendere un appuntamento?": "pt-p-278-ex1",
    "Buongiorno, possiamo prendere un appuntamento?": "pt-p-278-ex2",
    "Posso lavorare?": "pt-b-283-ex1",
    "Adesso posso lavorare?": "pt-b-283-ex2",
    "Quanto dista il museo?": "pt-t-283-ex1",
    "Scusi, quanto dista il museo?": "pt-t-283-ex2",
    "Possiamo pagare l'acconto?": "pt-p-279-ex1",
    "Buongiorno, possiamo pagare l'acconto?": "pt-p-279-ex2",
    "Posso studiare?": "pt-b-284-ex1",
    "Adesso posso studiare?": "pt-b-284-ex2",
    "Quanto dista la farmacia?": "pt-t-284-ex1",
    "Scusi, quanto dista la farmacia?": "pt-t-284-ex2",
    "Possiamo ricevere un preventivo?": "pt-p-280-ex1",
    "Buongiorno, possiamo ricevere un preventivo?": "pt-p-280-ex2",
    "Posso uscire?": "pt-b-285-ex1",
    "Adesso posso uscire?": "pt-b-285-ex2",
    "Quanto dista il supermercato?": "pt-t-285-ex1",
    "Scusi, quanto dista il supermercato?": "pt-t-285-ex2",
    "Mi piacerebbe confermare l'appuntamento.": "pt-p-281-ex1",
    "Volentieri, mi piacerebbe confermare l'appuntamento.": "pt-p-281-ex2",
    "Posso venire?": "pt-b-286-ex1",
    "Adesso posso venire?": "pt-b-286-ex2",
    "Quanto dista la banca?": "pt-t-286-ex1",
    "Scusi, quanto dista la banca?": "pt-t-286-ex2",
    "Mi piacerebbe chiedere un preventivo.": "pt-p-282-ex1",
    "Volentieri, mi piacerebbe chiedere un preventivo.": "pt-p-282-ex2",
    "Posso andare?": "pt-b-287-ex1",
    "Adesso posso andare?": "pt-b-287-ex2",
    "Quanto dista l'ufficio postale?": "pt-t-287-ex1",
    "Scusi, quanto dista l'ufficio postale?": "pt-t-287-ex2",
    "Mi piacerebbe organizzare una riunione.": "pt-p-283-ex1",
    "Volentieri, mi piacerebbe organizzare una riunione.": "pt-p-283-ex2",
    "Posso partire?": "pt-b-288-ex1",
    "Adesso posso partire?": "pt-b-288-ex2",
    "Quanto dista il bar?": "pt-t-288-ex1",
    "Scusi, quanto dista il bar?": "pt-t-288-ex2",
    "Mi piacerebbe ringraziarla per la disponibilità.": "pt-p-284-ex1",
    "Volentieri, mi piacerebbe ringraziarla per la disponibilità.": "pt-p-284-ex2",
    "Posso arrivare?": "pt-b-289-ex1",
    "Adesso posso arrivare?": "pt-b-289-ex2",
    "Quanto dista il ristorante?": "pt-t-289-ex1",
    "Scusi, quanto dista il ristorante?": "pt-t-289-ex2",
    "Mi piacerebbe inviare la fattura.": "pt-p-285-ex1",
    "Volentieri, mi piacerebbe inviare la fattura.": "pt-p-285-ex2",
    "Posso comprare?": "pt-b-290-ex1",
    "Adesso posso comprare?": "pt-b-290-ex2",
    "Quanto dista l'hotel?": "pt-t-290-ex1",
    "Scusi, quanto dista l'hotel?": "pt-t-290-ex2",
    "Mi piacerebbe controllare i prezzi.": "pt-p-286-ex1",
    "Volentieri, mi piacerebbe controllare i prezzi.": "pt-p-286-ex2",
    "Posso pagare?": "pt-b-291-ex1",
    "Adesso posso pagare?": "pt-b-291-ex2",
    "Quanto dista la fermata dell'autobus?": "pt-t-291-ex1",
    "Scusi, quanto dista la fermata dell'autobus?": "pt-t-291-ex2",
    "Mi piacerebbe prenotare un tavolo.": "pt-p-287-ex1",
    "Volentieri, mi piacerebbe prenotare un tavolo.": "pt-p-287-ex2",
    "Posso parlare?": "pt-b-292-ex1",
    "Adesso posso parlare?": "pt-b-292-ex2",
    "Quanto dista il parcheggio?": "pt-t-292-ex1",
    "Scusi, quanto dista il parcheggio?": "pt-t-292-ex2",
    "Mi piacerebbe modificare la prenotazione.": "pt-p-288-ex1",
    "Volentieri, mi piacerebbe modificare la prenotazione.": "pt-p-288-ex2",
    "Posso scrivere?": "pt-b-293-ex1",
    "Adesso posso scrivere?": "pt-b-293-ex2",
    "Quanto dista la piazza?": "pt-t-293-ex1",
    "Scusi, quanto dista la piazza?": "pt-t-293-ex2",
    "Mi piacerebbe richiedere un rimborso.": "pt-p-289-ex1",
    "Volentieri, mi piacerebbe richiedere un rimborso.": "pt-p-289-ex2",
    "Posso leggere?": "pt-b-294-ex1",
    "Adesso posso leggere?": "pt-b-294-ex2",
    "Quanto dista il duomo?": "pt-t-294-ex1",
    "Scusi, quanto dista il duomo?": "pt-t-294-ex2",
    "Mi piacerebbe presentare una proposta.": "pt-p-290-ex1",
    "Volentieri, mi piacerebbe presentare una proposta.": "pt-p-290-ex2",
    "Posso ascoltare?": "pt-b-295-ex1",
    "Adesso posso ascoltare?": "pt-b-295-ex2",
    "Quanto dista il mercato?": "pt-t-295-ex1",
    "Scusi, quanto dista il mercato?": "pt-t-295-ex2",
    "Mi piacerebbe discutere il contratto.": "pt-p-291-ex1",
    "Volentieri, mi piacerebbe discutere il contratto.": "pt-p-291-ex2",
    "Posso guardare?": "pt-b-296-ex1",
    "Adesso posso guardare?": "pt-b-296-ex2",
    "Quanto dista la spiaggia?": "pt-t-296-ex1",
    "Scusi, quanto dista la spiaggia?": "pt-t-296-ex2",
    "Mi piacerebbe confermare la consegna.": "pt-p-292-ex1",
    "Volentieri, mi piacerebbe confermare la consegna.": "pt-p-292-ex2",
    "Posso aiutare?": "pt-b-297-ex1",
    "Adesso posso aiutare?": "pt-b-297-ex2",
    "Quanto dista il centro commerciale?": "pt-t-297-ex1",
    "Scusi, quanto dista il centro commerciale?": "pt-t-297-ex2",
    "Mi piacerebbe annullare l'ordine.": "pt-p-293-ex1",
    "Volentieri, mi piacerebbe annullare l'ordine.": "pt-p-293-ex2",
    "Posso aspettare?": "pt-b-298-ex1",
    "Adesso posso aspettare?": "pt-b-298-ex2",
    "Quanto dista l'ospedale?": "pt-t-298-ex1",
    "Scusi, quanto dista l'ospedale?": "pt-t-298-ex2",
    "Mi piacerebbe spostare la scadenza.": "pt-p-294-ex1",
    "Volentieri, mi piacerebbe spostare la scadenza.": "pt-p-294-ex2",
    "Posso chiamare?": "pt-b-299-ex1",
    "Adesso posso chiamare?": "pt-b-299-ex2",
    "Quanto dista la biblioteca?": "pt-t-299-ex1",
    "Scusi, quanto dista la biblioteca?": "pt-t-299-ex2",
    "Mi piacerebbe allegare i documenti.": "pt-p-295-ex1",
    "Volentieri, mi piacerebbe allegare i documenti.": "pt-p-295-ex2",
    "Posso prendere?": "pt-b-300-ex1",
    "Adesso posso prendere?": "pt-b-300-ex2",
    "Quanto dista il cinema?": "pt-t-300-ex1",
    "Scusi, quanto dista il cinema?": "pt-t-300-ex2",
    "Mi piacerebbe fissare un incontro.": "pt-p-296-ex1",
    "Volentieri, mi piacerebbe fissare un incontro.": "pt-p-296-ex2",
    "Posso capire?": "pt-b-301-ex1",
    "Adesso posso capire?": "pt-b-301-ex2",
    "Quanto dista il teatro?": "pt-t-301-ex1",
    "Scusi, quanto dista il teatro?": "pt-t-301-ex2",
    "Mi piacerebbe organizzare il viaggio.": "pt-p-297-ex1",
    "Volentieri, mi piacerebbe organizzare il viaggio.": "pt-p-297-ex2",
    "Posso sapere?": "pt-b-302-ex1",
    "Adesso posso sapere?": "pt-b-302-ex2",
    "Quanto dista la stazione dei treni?": "pt-t-302-ex1",
    "Scusi, quanto dista la stazione dei treni?": "pt-t-302-ex2",
    "Mi piacerebbe verificare la disponibilità.": "pt-p-298-ex1",
    "Volentieri, mi piacerebbe verificare la disponibilità.": "pt-p-298-ex2",
    "Posso vedere?": "pt-b-303-ex1",
    "Adesso posso vedere?": "pt-b-303-ex2",
    "Quanto dista l'aeroporto?": "pt-t-303-ex1",
    "Scusi, quanto dista l'aeroporto?": "pt-t-303-ex2",
    "Mi piacerebbe ottenere un rimborso.": "pt-p-299-ex1",
    "Volentieri, mi piacerebbe ottenere un rimborso.": "pt-p-299-ex2",
    "Posso sentire?": "pt-b-304-ex1",
    "Adesso posso sentire?": "pt-b-304-ex2",
    "Quanto dista la chiesa?": "pt-t-304-ex1",
    "Scusi, quanto dista la chiesa?": "pt-t-304-ex2",
    "Mi piacerebbe avere un preventivo.": "pt-p-300-ex1",
    "Volentieri, mi piacerebbe avere un preventivo.": "pt-p-300-ex2",
    "Posso aprire?": "pt-b-305-ex1",
    "Adesso posso aprire?": "pt-b-305-ex2",
    "Quanto dista il parco?": "pt-t-305-ex1",
    "Scusi, quanto dista il parco?": "pt-t-305-ex2",
    "Mi piacerebbe chiarire una richiesta.": "pt-p-301-ex1",
    "Volentieri, mi piacerebbe chiarire una richiesta.": "pt-p-301-ex2",
    "Posso chiudere?": "pt-b-306-ex1",
    "Adesso posso chiudere?": "pt-b-306-ex2",
    "Quanto dista il ponte?": "pt-t-306-ex1",
    "Scusi, quanto dista il ponte?": "pt-t-306-ex2",
    "Mi piacerebbe confermare l'ordine.": "pt-p-302-ex1",
    "Volentieri, mi piacerebbe confermare l'ordine.": "pt-p-302-ex2",
    "Posso iniziare?": "pt-b-307-ex1",
    "Adesso posso iniziare?": "pt-b-307-ex2",
    "Quanto dista il porto?": "pt-t-307-ex1",
    "Scusi, quanto dista il porto?": "pt-t-307-ex2",
    "Mi piacerebbe controllare lo stato dell'ordine.": "pt-p-303-ex1",
    "Volentieri, mi piacerebbe controllare lo stato dell'ordine.": "pt-p-303-ex2",
    "Posso finire?": "pt-b-308-ex1",
    "Adesso posso finire?": "pt-b-308-ex2",
    "Quanto dista il panificio?": "pt-t-308-ex1",
    "Scusi, quanto dista il panificio?": "pt-t-308-ex2",
    "Mi piacerebbe lasciare un messaggio.": "pt-p-304-ex1",
    "Volentieri, mi piacerebbe lasciare un messaggio.": "pt-p-304-ex2",
    "Posso scegliere?": "pt-b-309-ex1",
    "Adesso posso scegliere?": "pt-b-309-ex2",
    "Quanto dista la gelateria?": "pt-t-309-ex1",
    "Scusi, quanto dista la gelateria?": "pt-t-309-ex2",
    "Mi piacerebbe programmare un colloquio.": "pt-p-305-ex1",
    "Volentieri, mi piacerebbe programmare un colloquio.": "pt-p-305-ex2",
    "Posso provare?": "pt-b-310-ex1",
    "Adesso posso provare?": "pt-b-310-ex2",
    "Quanto dista l'edicola?": "pt-t-310-ex1",
    "Scusi, quanto dista l'edicola?": "pt-t-310-ex2",
    "Mi piacerebbe cambiare la data.": "pt-p-306-ex1",
    "Volentieri, mi piacerebbe cambiare la data.": "pt-p-306-ex2",
    "Devo mangiare.": "pt-b-311-ex1",
    "Oggi devo mangiare.": "pt-b-311-ex2",
    "Per me un caffè, per favore.": "pt-t-311-ex1",
    "Allora, per me un caffè, per favore.": "pt-t-311-ex2",
    "Mi piacerebbe iniziare una collaborazione.": "pt-p-307-ex1",
    "Volentieri, mi piacerebbe iniziare una collaborazione.": "pt-p-307-ex2",
    "Devo dormire.": "pt-b-312-ex1",
    "Oggi devo dormire.": "pt-b-312-ex2",
    "Per me un tè, per favore.": "pt-t-312-ex1",
    "Allora, per me un tè, per favore.": "pt-t-312-ex2",
    "Mi piacerebbe prendere un appuntamento.": "pt-p-308-ex1",
    "Volentieri, mi piacerebbe prendere un appuntamento.": "pt-p-308-ex2",
    "Devo lavorare.": "pt-b-313-ex1",
    "Oggi devo lavorare.": "pt-b-313-ex2",
    "Per me un cappuccino, per favore.": "pt-t-313-ex1",
    "Allora, per me un cappuccino, per favore.": "pt-t-313-ex2",
    "Mi piacerebbe pagare l'acconto.": "pt-p-309-ex1",
    "Volentieri, mi piacerebbe pagare l'acconto.": "pt-p-309-ex2",
    "Domani devo studiare.": "pt-b-314-ex1",
    "Oggi devo studiare.": "pt-b-314-ex2",
    "Per me un bicchiere d'acqua, per favore.": "pt-t-314-ex1",
    "Allora, per me un bicchiere d'acqua, per favore.": "pt-t-314-ex2",
    "Mi piacerebbe ricevere un preventivo.": "pt-p-310-ex1",
    "Volentieri, mi piacerebbe ricevere un preventivo.": "pt-p-310-ex2",
    "Devo uscire.": "pt-b-315-ex1",
    "Oggi devo uscire.": "pt-b-315-ex2",
    "Per me una birra, per favore.": "pt-t-315-ex1",
    "Allora, per me una birra, per favore.": "pt-t-315-ex2",
    "Potrebbe confermare l'appuntamento?": "pt-p-311-ex1",
    "Buongiorno, potrebbe confermare l'appuntamento?": "pt-p-311-ex2",
    "Devo venire.": "pt-b-316-ex1",
    "Oggi devo venire.": "pt-b-316-ex2",
    "Per me un succo d'arancia, per favore.": "pt-t-316-ex1",
    "Allora, per me un succo d'arancia, per favore.": "pt-t-316-ex2",
    "Potrebbe chiedere un preventivo?": "pt-p-312-ex1",
    "Buongiorno, potrebbe chiedere un preventivo?": "pt-p-312-ex2",
    "Domani devo andare.": "pt-b-317-ex1",
    "Oggi devo andare.": "pt-b-317-ex2",
    "Per me una cioccolata calda, per favore.": "pt-t-317-ex1",
    "Allora, per me una cioccolata calda, per favore.": "pt-t-317-ex2",
    "Potrebbe organizzare una riunione?": "pt-p-313-ex1",
    "Buongiorno, potrebbe organizzare una riunione?": "pt-p-313-ex2",
    "Devo partire.": "pt-b-318-ex1",
    "Oggi devo partire.": "pt-b-318-ex2",
    "Per me un bicchiere di vino, per favore.": "pt-t-318-ex1",
    "Allora, per me un bicchiere di vino, per favore.": "pt-t-318-ex2",
    "Potrebbe ringraziarla per la disponibilità?": "pt-p-314-ex1",
    "Buongiorno, potrebbe ringraziarla per la disponibilità?": "pt-p-314-ex2",
    "Devo arrivare.": "pt-b-319-ex1",
    "Oggi devo arrivare.": "pt-b-319-ex2",
    "Dove lascio il cappotto?": "svx-night-071",
    "C'è un guardaroba?": "svx-night-072",
    "Quanto costa il guardaroba?": "svx-night-073",
    "Mi accompagni alla porta?": "svx-night-074",
    "L'hotel è lontano?": "svx-night-075",
    "Torniamo in albergo?": "svx-night-076",
    "È sicuro tornare indietro?": "svx-night-077",
    "Chi guida stasera?": "svx-night-078",
    "Puoi farmi una foto, per favore?": "svx-night-079",
    "Facciamo una foto insieme?": "svx-night-080",
    "Hai un account Instagram?": "svx-night-081",
    "Restiamo in contatto?": "svx-night-082",
    "Puoi darmi il tuo numero?": "svx-night-083",
    "Ci vediamo domani?": "svx-night-084",
    "Ci vediamo a cena?": "svx-night-085",
    "Ti va di fare qualcosa domani?": "svx-night-086",
    "A che ora va bene per te?": "svx-night-087",
    "Dove ci incontriamo?": "svx-night-088",
    "Ti aspetto alla porta?": "svx-night-089",
    "Arrivi con la metropolitana?": "svx-night-090",
    "Chi ti porta?": "svx-night-091",
    "Te ne vai adesso?": "svx-night-092",
    "Ti accompagno alla fermata?": "svx-night-093",
    "Abbi cura di te!": "svx-night-094",
    "Buona fortuna a te!": "svx-night-095",
    "Alla prossima volta!": "svx-night-096",
    "Che bella notte!": "svx-night-098",
    "Ripetiamo sabato?": "svx-night-099",
    "Domani mi fai sapere!": "svx-night-100",
    "Quanto tempo ci vuole per arrivare in Corea?": "svx-post-006",
    "Quanto tempo impiega la spedizione internazionale?": "svx-post-007",
    "Può essere spedito in aereo?": "svx-post-008",
    "C'è un'opzione urgente?": "svx-post-009",
    "Voglio inviarlo con tracciabilità.": "svx-post-010",
    "Questa spedizione è tracciabile?": "svx-post-011",
    "Puoi darmi il numero di tracciamento?": "svx-post-012",
    "Quanto pesa il pacco?": "svx-post-013",
    "Puoi pesarlo qui?": "svx-post-014",
    "Quanto costa al chilo?": "svx-post-015",
    "Il pacco pesa tre chili.": "svx-post-016",
    "Devo compilare un modulo?": "svx-post-017",
    "Potete aiutarmi con la dichiarazione doganale?": "svx-post-018",
    "Il contenuto deve essere dichiarato.": "svx-post-019",
    "Sono libri e vestiti.": "svx-post-020",
    "Non è merce pericolosa.": "svx-post-021",
    "Cosa bisogna inserire nella dichiarazione?": "svx-post-022",
    "A quanto ammonta il valore dichiarato?": "svx-post-023",
    "Qual è il codice postale?": "svx-post-024",
    "Me lo puoi inviare a questo indirizzo?": "svx-post-025",
    "Voglio inviare una lettera certificata.": "svx-post-026",
    "Quanto costa la lettera raccomandata?": "svx-post-027",
    "Voglio inviare una cartolina al mio paese.": "svx-post-028",
    "Hanno francobolli?": "svx-post-029",
    "Voglio due francobolli per le cartoline.": "svx-post-030",
    "Quanto costa il bollo?": "svx-post-031",
    "Dove lascio la lettera?": "svx-post-032",
    "C'è una cassetta della posta da queste parti?": "svx-post-033",
    "Quando si ritira la posta dalla cassetta?": "svx-post-034",
    "Posso spedire un pacco dal negozio accanto?": "svx-post-035",
    "C'è un servizio di corriere nelle vicinanze?": "svx-post-036",
    "Devo ritirare un pacco.": "svx-post-037",
    "Dov'è lo sportello per il ritiro?": "svx-post-038",
    "Può darmi il pacco, per favore?": "svx-post-039",
    "Questo è il mio avviso di arrivo.": "svx-post-040",
    "Ecco il mio codice QR.": "svx-post-041",
    "Ho bisogno di una carta d'identità?": "svx-post-042",
    "Dove devo firmare per il ritiro?": "svx-post-043",
    "E' necessario firmare?": "svx-post-044",
    "Voglio pagare in contrassegno.": "svx-post-045",
    "Si può pagare alla consegna?": "svx-post-046",
    "Posso pagare con carta qui?": "svx-post-047",
    "Posso pagare con il mio cellulare?": "svx-post-048",
    "Voglio effettuare una spedizione espressa.": "svx-post-049",
    "Quanto costa la spedizione espressa?": "svx-post-050",
    "Fino a che ora viene spedito oggi?": "svx-post-051",
    "Arriverà domani?": "svx-post-052",
    "Si può ritirare in negozio?": "svx-post-053",
    "Il pacco non è arrivato.": "svx-post-054",
    "Il mio pacco è in arrivo.": "svx-post-055",
    "Dov'è il mio pacco?": "svx-post-056",
    "Il tracciamento non funziona.": "svx-post-057",
    "Voglio reclamare un pacco smarrito.": "svx-post-058",
    "Come posso reclamare una spedizione smarrita?": "svx-post-059",
    "Ho bisogno di parlare con qualcuno responsabile.": "svx-post-060",
    "Esiste una sezione reclami?": "svx-post-061",
    "Voglio presentare un reclamo per iscritto.": "svx-post-062",
    "Quanto tempo dura il reclamo?": "svx-post-063",
    "Il postino non è passato a casa.": "svx-post-064",
    "Il postino ha lasciato un avviso.": "svx-post-065",
    "L'avviso dice di venire a ritirarlo.": "svx-post-066",
    "Si può consegnare di nuovo?": "svx-post-067",
    "Posso modificare l'indirizzo di consegna?": "svx-post-068",
    "Posso lasciarlo al mio vicino?": "svx-post-069",
    "Dove lascio la mia firma?": "svx-post-070",
    "La casella di posta è piena.": "svx-post-071",
    "La cassetta della posta è rotta.": "svx-post-072",
    "L'indirizzo è incompleto.": "svx-post-073",
    "Manca il numero del piano?": "svx-post-074",
    "Mi serve il codice postale dell'indirizzo.": "svx-post-075",
    "Qual è il codice postale di quest'area?": "svx-post-076",
    "È possibile spedire un pacco in un'altra provincia?": "svx-post-077",
    "Quanto costa inviare una busta?": "svx-post-078",
    "Può mandare una lettera in Italia?": "svx-post-079",
    "Quanto tempo impiega una lettera per Roma?": "svx-post-080",
    "Quanto costa la spedizione tramite posta ordinaria?": "svx-post-081",
    "Avete scatole per i pacchi?": "svx-post-082",
    "Vendete scatole e imballaggi?": "svx-post-083",
    "Quanto costa la scatola?": "svx-post-084",
    "Può incartare il pacco per me?": "svx-post-085",
    "Hai del nastro da imballaggio?": "svx-post-086",
    "Si possono spedire liquidi?": "svx-post-087",
    "Le batterie possono essere spedite?": "svx-post-088",
    "Si possono inviare profumi?": "svx-post-089",
    "Ci sono restrizioni sull'invio di cibo?": "svx-post-090",
    "Devo rimuovere le etichette?": "svx-post-091",
    "Posso spedire il pacco senza scatola?": "svx-post-092",
    "Vale la pena pagare l'assicurazione?": "svx-post-093",
    "Quanto costa assicurare la spedizione?": "svx-post-094",
    "Voglio assicurare il pacco.": "svx-post-095",
    "Quanto copre l'assicurazione?": "svx-post-096",
    "Potete darmi la ricevuta di spedizione?": "svx-post-097",
    "È possibile modificare il destinatario?": "svx-post-098",
    "Posso annullare la spedizione?": "svx-post-099",
    "Grazie, tutto è fatto.": "svx-post-100",
    "C'è uno sconto per i bambini?": "svx-tickets-006",
    "I bambini pagano l'ingresso?": "svx-tickets-007",
    "Ci sono posti insieme?": "svx-tickets-008",
    "Voglio due posti vicini, per favore.": "svx-tickets-009",
    "Posso scegliere un posto?": "svx-tickets-010",
    "Quanto costa la prima fila?": "svx-tickets-011",
    "Dov'è la fila dodici?": "svx-tickets-012",
    "Qual è la zona migliore dello stadio?": "svx-tickets-013",
    "Ci sono abbonamenti?": "svx-tickets-014",
    "Quanto costa l'ingresso generale?": "svx-tickets-015",
    "Si può acquistare al botteghino?": "svx-tickets-016",
    "La biglietteria è aperta adesso?": "svx-tickets-017",
    "Che orari fa la biglietteria?": "svx-tickets-018",
    "A che ora chiude la biglietteria?": "svx-tickets-019",
    "Si può acquistare online?": "svx-tickets-020",
    "Accettate il pagamento con carta al botteghino?": "svx-tickets-021",
    "A quanto ammonta la commissione al botteghino?": "svx-tickets-022",
    "Ci sono costi di servizio?": "svx-tickets-023",
    "Voglio ritirare i biglietti.": "svx-tickets-024",
    "Dove ritiro i biglietti?": "svx-tickets-025",
    "Posso portare il biglietto sul cellulare?": "svx-tickets-026",
    "Devo stampare il biglietto?": "svx-tickets-027",
    "Basta una foto del biglietto?": "svx-tickets-028",
    "Posso cambiare il biglietto?": "svx-tickets-029",
    "È possibile restituire il biglietto?": "svx-tickets-030",
    "C'è un rimborso se piove?": "svx-tickets-031",
    "Cosa succede se la partita viene sospesa?": "svx-tickets-032",
    "Dov'è l'accesso con questo biglietto?": "svx-tickets-033",
    "Qual è l'ingresso per il mio posto?": "svx-tickets-034",
    "Dov'è la zona dei servizi igienici?": "svx-tickets-035",
    "C'è un negozio della squadra?": "svx-tickets-036",
    "Quanto costa la maglia della squadra?": "svx-tickets-037",
    "C'è un programma della festa?": "svx-tickets-038",
    "Come arrivo allo stadio?": "svx-tickets-039",
    "Dove lascio la macchina?": "svx-tickets-040",
    "C'è un parcheggio vicino allo stadio?": "svx-tickets-041",
    "Quanto si paga per il parcheggio?": "svx-tickets-042",
    "A che ora inizia la partita?": "svx-tickets-043",
    "Quando aprono le porte?": "svx-tickets-044",
    "Quanto dura la partita?": "svx-tickets-045",
    "C'è una pausa?": "svx-tickets-046",
    "Dov'è la bancarella del cibo?": "svx-tickets-047",
    "C'è birra allo stadio?": "svx-tickets-048",
    "Si può entrare con lo zaino?": "svx-tickets-049",
    "Qual è la dimensione massima del bagaglio?": "svx-tickets-050",
    "Posso entrare con la mia macchina fotografica?": "svx-tickets-051",
    "Devo passare attraverso il controllo di sicurezza?": "svx-tickets-052",
    "C'è un metal detector?": "svx-tickets-053",
    "Dov'è il mio posto?": "svx-tickets-054",
    "Può mostrarmi la fila?": "svx-tickets-055",
    "C'è qualcuno che mi accompagna al mio posto?": "svx-tickets-056",
    "Quanto costa noleggiare un cuscino?": "svx-tickets-057",
    "Si può fumare allo stadio?": "svx-tickets-058",
    "C'è un'area VIP?": "svx-tickets-059",
    "Cosa include il biglietto VIP?": "svx-tickets-060",
    "Ci sono posti riservati?": "svx-tickets-061",
    "Posso spostare i posti?": "svx-tickets-062",
    "È consentito cambiare posto?": "svx-tickets-063",
    "Dov'è l'area bambini?": "svx-tickets-064",
    "C'è animazione per bambini?": "svx-tickets-065",
    "Chi suona stasera?": "svx-tickets-066",
    "Chi è il favorito?": "svx-tickets-067",
    "Dov'è la targa dello stadio?": "svx-tickets-068",
    "Posso fare una foto con il campo?": "svx-tickets-069",
    "È prevista una visita guidata allo stadio?": "svx-tickets-070",
    "Quanto costa la visita allo stadio?": "svx-tickets-071",
    "Ci sono biglietti per il museo della squadra?": "svx-tickets-072",
    "Quando sarà il prossimo concerto?": "svx-tickets-073",
    "Chi canta sabato?": "svx-tickets-074",
    "Sono rimasti i biglietti per il concerto?": "svx-tickets-075",
    "Dove si tiene il concerto?": "svx-tickets-076",
    "Come arrivo al locale?": "svx-tickets-077",
    "Quale metropolitana arriva al locale?": "svx-tickets-078",
    "Quanto costa il biglietto per il concerto?": "svx-tickets-079",
    "Ci sono giorni con sconti?": "svx-tickets-080",
    "Esiste un abbonamento per più giorni?": "svx-tickets-081",
    "C'è l'ingresso giornaliero?": "svx-tickets-082",
    "Si può pagare a rate?": "svx-tickets-083",
    "Qual è il prezzo totale?": "svx-tickets-084",
    "Puoi darmi il biglietto cartaceo?": "svx-tickets-085",
    "Devo mostrare il mio documento d'identità?": "svx-tickets-086",
    "Si può entrare senza biglietto?": "svx-tickets-087",
    "C'è una biglietteria in loco?": "svx-tickets-088",
    "Esiste una rivendita ufficiale?": "svx-tickets-089",
    "Il biglietto è trasferibile?": "svx-tickets-090",
    "Cosa dicono le clausole scritte in piccolo?": "svx-tickets-091",
    "C'è un'assicurazione se non posso andare?": "svx-tickets-092",
    "C'è una lista d'attesa?": "svx-tickets-093",
    "La capacità è esaurita?": "svx-tickets-094",
    "Posso prenotare adesso e pagare dopo?": "svx-tickets-095",
    "Quando aprono le porte dei concerti?": "svx-tickets-096",
    "C'è il servizio guardaroba?": "svx-tickets-097",
    "Si può entrare e uscire dal locale?": "svx-tickets-098",
    "Dov'è l'uscita?": "svx-tickets-099",
    "Grazie, questi posti sono perfetti.": "svx-tickets-100",
    "Voglio un taglio di capelli.": "svx-salon-006",
    "Solo le punte, per favore.": "svx-salon-007",
    "Un dito di lunghezza, per favore.": "svx-salon-008",
    "Due dita di lunghezza, per favore.": "svx-salon-009",
    "Voglio che le doppie punte vengano rimosse.": "svx-salon-010",
    "Può lavarmi i capelli prima?": "svx-salon-011",
    "Voglio un taglio scalato.": "svx-salon-012",
    "Vorrei i capelli corti.": "svx-salon-013",
    "Un po' più corto, per favore.": "svx-salon-014",
    "Va bene, grazie.": "svx-salon-015",
    "Voglio i capelli lisci.": "svx-salon-016",
    "Vorrei la frangetta.": "svx-salon-017",
    "Niente frangetta, per favore.": "svx-salon-018",
    "Voglio tingermi i capelli.": "svx-salon-019",
    "Che colori hanno?": "svx-salon-020",
    "Voglio un colore naturale.": "svx-salon-021",
    "Vorrei un tono più leggero.": "svx-salon-022",
    "Un po' più scuro, per favore.": "svx-salon-023",
    "Voglio dei colpi di sole.": "svx-salon-024",
    "Quanto costano i colpi di sole?": "svx-salon-025",
    "La tintura danneggia i capelli?": "svx-salon-026",
    "Quanto dura il colore?": "svx-salon-027",
    "Posso vedere la cartella colori?": "svx-salon-028",
    "Voglio un bagno di colore.": "svx-salon-029",
    "Avete trattamenti per capelli?": "svx-salon-030",
    "Voglio un trattamento alla cheratina.": "svx-salon-031",
    "Quanto dura il trattamento?": "svx-salon-032",
    "Voglio fare la permanente.": "svx-salon-033",
    "Voglio stirarmi i capelli.": "svx-salon-034",
    "Quanto tempo richiede la stiratura?": "svx-salon-035",
    "Dopo la stiratura, posso lavarli subito?": "svx-salon-036",
    "Voglio una piega.": "svx-salon-037",
    "Un'acconciatura per un matrimonio.": "svx-salon-038",
    "Un taglio elegante, per favore.": "svx-salon-039",
    "Voglio onde morbide.": "svx-salon-040",
    "Voglio ricci definiti.": "svx-salon-041",
    "Voglio i capelli come prima.": "svx-salon-042",
    "Uno chignon alto, per favore.": "svx-salon-043",
    "Una treccia laterale, per favore.": "svx-salon-044",
    "Voglio la riga in mezzo.": "svx-salon-045",
    "Un po' di volume alle radici.": "svx-salon-046",
    "Niente lacca per capelli, per favore.": "svx-salon-047",
    "Si può usare un prodotto senza solfati?": "svx-salon-048",
    "Avete uno shampoo per capelli grassi?": "svx-salon-049",
    "Che shampoo consigli?": "svx-salon-050",
    "Ho un cuoio capelluto sensibile.": "svx-salon-051",
    "Mi prude il cuoio capelluto.": "svx-salon-052",
    "I miei capelli cadono molto.": "svx-salon-053",
    "Esiste un trattamento per la caduta dei capelli?": "svx-salon-054",
    "Ho le punte molto secche.": "svx-salon-055",
    "Voglio idratare i miei capelli.": "svx-salon-056",
    "Quanto costa la maschera?": "svx-salon-057",
    "Quanto tempo richiede l'intero processo?": "svx-salon-058",
    "Devo aspettare molto?": "svx-salon-059",
    "Posso fissare un appuntamento telefonicamente?": "svx-salon-060",
    "Posso prenotare online?": "svx-salon-061",
    "Si annulla l'appuntamento se arrivo in ritardo?": "svx-salon-062",
    "Scusa, sono in ritardo di dieci minuti.": "svx-salon-063",
    "Mi può chiamare quando è libero?": "svx-salon-064",
    "Voglio tagliarmi la barba.": "svx-salon-065",
    "Quanto costa tagliare la barba?": "svx-salon-066",
    "Solo la barba, per favore.": "svx-salon-067",
    "Una barba sfumata, per favore.": "svx-salon-068",
    "Voglio una barba più corta.": "svx-salon-069",
    "Toglimi i baffi, per favore.": "svx-salon-070",
    "Può definire la mia barba?": "svx-salon-071",
    "Voglio una rasatura classica.": "svx-salon-072",
    "Con il rasoio a mano libera, per favore.": "svx-salon-073",
    "Con un asciugamano caldo, per favore.": "svx-salon-074",
    "Voglio l'olio per la barba.": "svx-salon-075",
    "Che cera mi consigliate per i miei capelli?": "svx-salon-076",
    "Voglio un taglio a macchina.": "svx-salon-077",
    "Una sfumatura, per favore.": "svx-salon-078",
    "Un taglio a forbice, per favore.": "svx-salon-079",
    "Un taglio classico, per favore.": "svx-salon-080",
    "Voglio i lati corti.": "svx-salon-081",
    "Lo lasci più lungo, per favore.": "svx-salon-082",
    "Mi pulisca il collo, per favore.": "svx-salon-083",
    "Basette corte, per favore.": "svx-salon-084",
    "Si lava i capelli qui?": "svx-salon-085",
    "Hai un asciugamano?": "svx-salon-086",
    "Quanto costa una manicure?": "svx-salon-087",
    "Voglio farmi una manicure.": "svx-salon-088",
    "Quanto costa una pedicure?": "svx-salon-089",
    "Voglio lo smalto normale.": "svx-salon-090",
    "Vorrei lo smalto semipermanente.": "svx-salon-091",
    "Quanto dura lo smalto gel?": "svx-salon-092",
    "Voglio rimuovere il vecchio smalto.": "svx-salon-093",
    "Hanno colori chiari?": "svx-salon-094",
    "Voglio un colore beige naturale.": "svx-salon-095",
    "Si può asciugare con la lampada LED?": "svx-salon-096",
    "Voglio depilarmi le sopracciglia.": "svx-salon-097",
    "Quanto costa la ceretta alle sopracciglia?": "svx-salon-098",
    "La cera fa molto male?": "svx-salon-099",
    "Grazie, adoro il risultato.": "svx-salon-100",
    "Siete aperti la domenica?": "svx-gym-006",
    "Fino a che ora è aperto?": "svx-gym-007",
    "C'è una lezione di prova?": "svx-gym-008",
    "Voglio iscrivermi ad un corso di yoga.": "svx-gym-009",
    "Che lezioni ci sono la mattina?": "svx-gym-010",
    "A che ora è la lezione di spinning?": "svx-gym-011",
    "C'è spazio nella lezione di Pilates?": "svx-gym-012",
    "Si può prenotare un posto in classe?": "svx-gym-013",
    "Chi è l'istruttore del corso?": "svx-gym-014",
    "Ho bisogno di un personal trainer.": "svx-gym-015",
    "Quanto costa un personal trainer?": "svx-gym-016",
    "Posso iscrivermi ad una lezione di prova?": "svx-gym-017",
    "Voglio usare il tapis roulant.": "svx-gym-018",
    "Come funziona il tapis roulant?": "svx-gym-019",
    "Per quanto tempo posso usare l'attrezzo?": "svx-gym-020",
    "Devo pulire l'attrezzo dopo l'uso?": "svx-gym-021",
    "Dove sono gli asciugamani?": "svx-gym-022",
    "Si affitta un armadietto?": "svx-gym-023",
    "Devo pagare l'armadietto?": "svx-gym-024",
    "Quanto costa affittare l'armadietto?": "svx-gym-025",
    "Devo portare un lucchetto?": "svx-gym-026",
    "Dove sono gli spogliatoi?": "svx-gym-027",
    "Dov'è la zona doccia?": "svx-gym-028",
    "C'è un asciugacapelli negli spogliatoi?": "svx-gym-029",
    "Si possono indossare scarpe da ginnastica in sala?": "svx-gym-030",
    "Devo portare scarpe da ginnastica pulite?": "svx-gym-031",
    "Dove lascio il mio zaino?": "svx-gym-032",
    "Si può lasciare la borraccia in sala?": "svx-gym-033",
    "C'è una fontanella?": "svx-gym-034",
    "Dov'è la fontanella?": "svx-gym-035",
    "Quanto costa la bevanda isotonica?": "svx-gym-036",
    "C'è un negozio di integratori?": "svx-gym-037",
    "Hanno una barretta energetica?": "svx-gym-038",
    "Quanto costa una dose di proteine?": "svx-gym-039",
    "Esiste un allenamento funzionale?": "svx-gym-040",
    "C'è un'area pesi liberi?": "svx-gym-041",
    "Dov'è la panca?": "svx-gym-042",
    "Questo attrezzo è libero?": "svx-gym-043",
    "Quanto manca ancora per finire?": "svx-gym-044",
    "Posso condividere l'attrezzo?": "svx-gym-045",
    "Ci si può alternare sull'attrezzo?": "svx-gym-046",
    "Potete aiutarmi a regolare il sedile?": "svx-gym-047",
    "Come è regolata questa macchina?": "svx-gym-048",
    "Non capisco come funziona questa macchina.": "svx-gym-049",
    "Potete insegnarmi la postura corretta?": "svx-gym-050",
    "Voglio lavorare sugli addominali.": "svx-gym-051",
    "Oggi voglio allenare le gambe.": "svx-gym-052",
    "Voglio allenare la schiena.": "svx-gym-053",
    "Che esercizio consigli?": "svx-gym-054",
    "Quante serie devo fare?": "svx-gym-055",
    "Quante ripetizioni consigli?": "svx-gym-056",
    "Qual è il peso appropriato?": "svx-gym-057",
    "Questo peso è troppo per me?": "svx-gym-058",
    "Posso iniziare con meno peso?": "svx-gym-059",
    "Quanto riposo tra le serie?": "svx-gym-060",
    "Ho bisogno di fare stretching prima di iniziare.": "svx-gym-061",
    "Dov'è la zona stretching?": "svx-gym-062",
    "Dove sono i tappetini?": "svx-gym-063",
    "Ci sono lezioni di stretching?": "svx-gym-064",
    "Mi fa un po' male il ginocchio.": "svx-gym-065",
    "Mi fa male la schiena quando faccio gli squat.": "svx-gym-066",
    "C'è un fisioterapista in palestra?": "svx-gym-067",
    "Hanno un kit di pronto soccorso?": "svx-gym-068",
    "C'è un bagnino in palestra?": "svx-gym-069",
    "Quanta acqua si dovrebbe bere allenandosi?": "svx-gym-070",
    "Voglio iscrivermi al corso di nuoto.": "svx-gym-071",
    "Ci sono corsi di nuoto per adulti?": "svx-gym-072",
    "Quali sono gli orari della piscina?": "svx-gym-073",
    "Devo prenotare una corsia?": "svx-gym-074",
    "Quante corsie ci sono nella piscina?": "svx-gym-075",
    "Si può usare il galleggiante?": "svx-gym-076",
    "C'è attrezzatura per il nuoto da noleggiare?": "svx-gym-077",
    "Quanto costa il noleggio delle pinne?": "svx-gym-078",
    "Si può nuotare nella piscina coperta?": "svx-gym-079",
    "C'è una piscina di acqua salata?": "svx-gym-080",
    "Quanto costa entrare in piscina?": "svx-gym-081",
    "C'è un abbonamento da dieci ingressi?": "svx-gym-082",
    "Il sabato ci sono lezioni di spinning?": "svx-gym-083",
    "Quante biciclette ci sono nella sala spinning?": "svx-gym-084",
    "Quanto dura la lezione di spinning?": "svx-gym-085",
    "Devo prenotare la bicicletta?": "svx-gym-086",
    "Ci sono corsi di boxe?": "svx-gym-087",
    "Si può usare il sacco da boxe?": "svx-gym-088",
    "Ci sono guanti da prendere in prestito?": "svx-gym-089",
    "Martedì c'è una lezione di Zumba?": "svx-gym-090",
    "C'è un corso di ballo per principianti?": "svx-gym-091",
    "C'è una lezione di Pilates con macchine?": "svx-gym-092",
    "C'è una lezione di crossfit?": "svx-gym-093",
    "C'è una zona di arrampicata?": "svx-gym-094",
    "C'è una parete da arrampicata in palestra?": "svx-gym-095",
    "È possibile noleggiare l'attrezzatura per l'arrampicata?": "svx-gym-096",
    "Quanto costa il corso di arrampicata?": "svx-gym-097",
    "C'è allenamento per la maratona?": "svx-gym-098",
    "Esiste un gruppo di corsa in palestra?": "svx-gym-099",
    "Grazie, inizio domani.": "svx-gym-100",
    "Posso pagare la giornata con la carta?": "svy-beach-006",
    "A che ora chiudete gli ombrelloni?": "svy-beach-007",
    "Mi può dare un telo pulito?": "svy-beach-008",
    "Avete una cabina libera?": "svy-beach-009",
    "Dov'è la doccia?": "svy-beach-010",
    "L'acqua è pulita oggi?": "svy-beach-011",
    "Ci sono meduse in questo periodo?": "svy-beach-012",
    "C'è il bagnino adesso?": "svy-beach-013",
    "La corrente è forte oltre la boa?": "svy-beach-014",
    "I bambini possono fare il bagno qui?": "svy-beach-015",
    "Quanto dista la spiaggia attrezzata?": "svy-beach-016",
    "C'è un bar sulla spiaggia?": "svy-beach-017",
    "Vorrei una granita al limone.": "svy-beach-018",
    "Avete acqua in bottiglia fredda?": "svy-beach-019",
    "Un gelato da due gusti, per favore.": "svy-beach-020",
    "Dove posso buttare i rifiuti?": "svy-beach-021",
    "È permesso fumare in spiaggia?": "svy-beach-022",
    "Posso portare il cane in spiaggia?": "svy-beach-023",
    "Le biciclette possono passare sul lungomare?": "svy-beach-024",
    "Dove si noleggia il pedalò?": "svy-beach-025",
    "Quanto costa mezz'ora di pedalò?": "svy-beach-026",
    "Serve un documento per il noleggio?": "svy-beach-027",
    "Le pinne sono incluse nel noleggio?": "svy-beach-028",
    "La maschera si appanna subito, ha un prodotto?": "svy-beach-029",
    "C'è vento forte per domani?": "svy-beach-030",
    "La marea sale fino a qui?": "svy-beach-031",
    "A che ora è l'alta marea?": "svy-beach-032",
    "Con la bassa marea si può camminare?": "svy-beach-033",
    "Il fondale qui è sabbioso?": "svy-beach-034",
    "Ci sono scogli sotto l'acqua?": "svy-beach-035",
    "Dove si può fare snorkeling?": "svy-beach-036",
    "C'è una caletta tranquilla qui vicino?": "svy-beach-037",
    "Come si arriva alla caletta?": "svy-beach-038",
    "Si può arrivare in macchina fino alla spiaggia?": "svy-beach-039",
    "Dove si parcheggia?": "svy-beach-040",
    "Il parcheggio è a pagamento?": "svy-beach-041",
    "Quanto costa il parcheggio all'ora?": "svy-beach-042",
    "Il parcheggio chiude a mezzanotte?": "svy-beach-043",
    "C'è una navetta per il centro?": "svy-beach-044",
    "A che ora passa l'ultimo autobus?": "svy-beach-045",
    "Mi può chiamare un taxi?": "svy-beach-046",
    "Dove si prendono le biciclette a noleggio?": "svy-beach-047",
    "La pista ciclabile porta al porto?": "svy-beach-048",
    "Vorrei fare una nuotata fino alla boa.": "svy-beach-049",
    "È pericoloso tuffarsi dal molo?": "svy-beach-050",
    "Il pontile è aperto ai bagnanti?": "svy-beach-051",
    "Il bagnino ha una bandiera rossa?": "svy-beach-052",
    "Cosa significa la bandiera gialla?": "svy-beach-053",
    "Ci sono correnti di ritorno?": "svy-beach-054",
    "Mio figlio si è perso, mi può aiutare?": "svy-beach-055",
    "Ho perso il telefono in acqua.": "svy-beach-056",
    "C'è un ufficio oggetti smarriti?": "svy-beach-057",
    "Mi sono scottato le spalle, avete una crema?": "svy-beach-058",
    "Ha qualcosa per la puntura di medusa?": "svy-beach-059",
    "Ho calpestato un riccio, cosa devo fare?": "svy-beach-060",
    "C'è una farmacia aperta oggi?": "svy-beach-061",
    "Dove si trova il pronto soccorso più vicino?": "svy-beach-062",
    "Posso lasciare le borse in custodia?": "svy-beach-063",
    "C'è un armadietto disponibile?": "svy-beach-064",
    "Quanto costa la custodia dei bagagli?": "svy-beach-065",
    "La spiaggia è accessibile con la carrozzina?": "svy-beach-066",
    "C'è una passerella fino all'acqua?": "svy-beach-067",
    "Avete una sedia per disabili?": "svy-beach-068",
    "Il bagno è a pagamento?": "svy-beach-069",
    "Dov'è il bagno più vicino?": "svy-beach-070",
    "C'è la doccia calda?": "svy-beach-071",
    "Posso fare la doccia dopo la chiusura?": "svy-beach-072",
    "Quanto costa la cabina per la giornata?": "svy-beach-073",
    "Vorrei prenotare un ombrellone per domani.": "svy-beach-074",
    "Si può prenotare per tutta la settimana?": "svy-beach-075",
    "C'è uno sconto per la settimana?": "svy-beach-076",
    "L'ombrellone è in prima fila?": "svy-beach-077",
    "Vorrei restare in seconda fila.": "svy-beach-078",
    "Il lettino è occupato?": "svy-beach-079",
    "Posso spostare la sdraio all'ombra?": "svy-beach-080",
    "La pineta è aperta al pubblico?": "svy-beach-081",
    "Ci si può sedere sull'erba?": "svy-beach-082",
    "Dove finisce la spiaggia comunale?": "svy-beach-083",
    "C'è una zona per il beach volley?": "svy-beach-084",
    "Si può giocare a pallone qui?": "svy-beach-085",
    "Il campo è prenotato?": "svy-beach-086",
    "Avete una rete da noleggiare?": "svy-beach-087",
    "Quanto costa un'ora di campo?": "svy-beach-088",
    "C'è un torneo questa settimana?": "svy-beach-089",
    "Si può pescare dal molo?": "svy-beach-090",
    "Serve una licenza per pescare?": "svy-beach-091",
    "Ho visto un granchio, è pericoloso?": "svy-beach-092",
    "Si possono raccogliere le conchiglie?": "svy-beach-093",
    "È vietato portare via la sabbia?": "svy-beach-094",
    "La sabbia qui è vulcanica?": "svy-beach-095",
    "Perché l'acqua è così fredda oggi?": "svy-beach-096",
    "Devo comprare.": "pt-b-320-ex1",
    "Oggi devo comprare.": "pt-b-320-ex2",
    "Per me una limonata, per favore.": "pt-t-319-ex1",
    "Allora, per me una limonata, per favore.": "pt-t-319-ex2",
    "Potrebbe inviare la fattura?": "pt-p-315-ex1",
    "Buongiorno, potrebbe inviare la fattura?": "pt-p-315-ex2",
    "Devo pagare.": "pt-b-321-ex1",
    "Oggi devo pagare.": "pt-b-321-ex2",
    "Per me un'aranciata, per favore.": "pt-t-320-ex1",
    "Allora, per me un'aranciata, per favore.": "pt-t-320-ex2",
    "Potrebbe controllare i prezzi?": "pt-p-316-ex1",
    "Buongiorno, potrebbe controllare i prezzi?": "pt-p-316-ex2",
    "Devo parlare.": "pt-b-322-ex1",
    "Oggi devo parlare.": "pt-b-322-ex2",
    "Per me un'acqua frizzante, per favore.": "pt-t-321-ex1",
    "Allora, per me un'acqua frizzante, per favore.": "pt-t-321-ex2",
    "Potrebbe prenotare un tavolo?": "pt-p-317-ex1",
    "Buongiorno, potrebbe prenotare un tavolo?": "pt-p-317-ex2",
    "Devo scrivere.": "pt-b-323-ex1",
    "Oggi devo scrivere.": "pt-b-323-ex2",
    "Per me un caffè macchiato, per favore.": "pt-t-322-ex1",
    "Allora, per me un caffè macchiato, per favore.": "pt-t-322-ex2",
    "Potrebbe modificare la prenotazione?": "pt-p-318-ex1",
    "Buongiorno, potrebbe modificare la prenotazione?": "pt-p-318-ex2",
    "Devo leggere.": "pt-b-324-ex1",
    "Oggi devo leggere.": "pt-b-324-ex2",
    "Per me una spremuta, per favore.": "pt-t-323-ex1",
    "Allora, per me una spremuta, per favore.": "pt-t-323-ex2",
    "Potrebbe richiedere un rimborso?": "pt-p-319-ex1",
    "Buongiorno, potrebbe richiedere un rimborso?": "pt-p-319-ex2",
    "Devo ascoltare.": "pt-b-325-ex1",
    "Oggi devo ascoltare.": "pt-b-325-ex2",
    "Per me un tè al limone, per favore.": "pt-t-324-ex1",
    "Allora, per me un tè al limone, per favore.": "pt-t-324-ex2",
    "Potrebbe presentare una proposta?": "pt-p-320-ex1",
    "Buongiorno, potrebbe presentare una proposta?": "pt-p-320-ex2",
    "Devo guardare.": "pt-b-326-ex1",
    "Oggi devo guardare.": "pt-b-326-ex2",
    "Per me un gelato, per favore.": "pt-t-325-ex1",
    "Allora, per me un gelato, per favore.": "pt-t-325-ex2",
    "Potrebbe discutere il contratto?": "pt-p-321-ex1",
    "Buongiorno, potrebbe discutere il contratto?": "pt-p-321-ex2",
    "Devo aiutare.": "pt-b-327-ex1",
    "Oggi devo aiutare.": "pt-b-327-ex2",
    "Per me un panino, per favore.": "pt-t-326-ex1",
    "Allora, per me un panino, per favore.": "pt-t-326-ex2",
    "Potrebbe confermare la consegna?": "pt-p-322-ex1",
    "Buongiorno, potrebbe confermare la consegna?": "pt-p-322-ex2",
    "Devo aspettare.": "pt-b-328-ex1",
    "Oggi devo aspettare.": "pt-b-328-ex2",
    "Per me una pizza, per favore.": "pt-t-327-ex1",
    "Allora, per me una pizza, per favore.": "pt-t-327-ex2",
    "Potrebbe annullare l'ordine?": "pt-p-323-ex1",
    "Buongiorno, potrebbe annullare l'ordine?": "pt-p-323-ex2",
    "Devo chiamare.": "pt-b-329-ex1",
    "Oggi devo chiamare.": "pt-b-329-ex2",
    "Per me un piatto di pasta, per favore.": "pt-t-328-ex1",
    "Allora, per me un piatto di pasta, per favore.": "pt-t-328-ex2",
    "Potrebbe spostare la scadenza?": "pt-p-324-ex1",
    "Buongiorno, potrebbe spostare la scadenza?": "pt-p-324-ex2",
    "Devo prendere.": "pt-b-330-ex1",
    "Oggi devo prendere.": "pt-b-330-ex2",
    "Per me un dolce, per favore.": "pt-t-329-ex1",
    "Allora, per me un dolce, per favore.": "pt-t-329-ex2",
    "Potrebbe allegare i documenti?": "pt-p-325-ex1",
    "Buongiorno, potrebbe allegare i documenti?": "pt-p-325-ex2",
    "Devo capire.": "pt-b-331-ex1",
    "Oggi devo capire.": "pt-b-331-ex2",
    "Per me il conto, per favore.": "pt-t-330-ex1",
    "Allora, per me il conto, per favore.": "pt-t-330-ex2",
    "Potrebbe fissare un incontro?": "pt-p-326-ex1",
    "Buongiorno, potrebbe fissare un incontro?": "pt-p-326-ex2",
    "Devo sapere.": "pt-b-332-ex1",
    "Oggi devo sapere.": "pt-b-332-ex2",
    "Per me un cornetto, per favore.": "pt-t-331-ex1",
    "Allora, per me un cornetto, per favore.": "pt-t-331-ex2",
    "Potrebbe organizzare il viaggio?": "pt-p-327-ex1",
    "Buongiorno, potrebbe organizzare il viaggio?": "pt-p-327-ex2",
    "Devo vedere.": "pt-b-333-ex1",
    "Oggi devo vedere.": "pt-b-333-ex2",
    "Per me una brioche, per favore.": "pt-t-332-ex1",
    "Allora, per me una brioche, per favore.": "pt-t-332-ex2",
    "Potrebbe verificare la disponibilità?": "pt-p-328-ex1",
    "Buongiorno, potrebbe verificare la disponibilità?": "pt-p-328-ex2",
    "Devo sentire.": "pt-b-334-ex1",
    "Oggi devo sentire.": "pt-b-334-ex2",
    "Per me un toast, per favore.": "pt-t-333-ex1",
    "Allora, per me un toast, per favore.": "pt-t-333-ex2",
    "Potrebbe ottenere un rimborso?": "pt-p-329-ex1",
    "Buongiorno, potrebbe ottenere un rimborso?": "pt-p-329-ex2",
    "Devo aprire.": "pt-b-335-ex1",
    "Oggi devo aprire.": "pt-b-335-ex2",
    "Per me un primo, per favore.": "pt-t-334-ex1",
    "Allora, per me un primo, per favore.": "pt-t-334-ex2",
    "Potrebbe avere un preventivo?": "pt-p-330-ex1",
    "Buongiorno, potrebbe avere un preventivo?": "pt-p-330-ex2",
    "Devo chiudere.": "pt-b-336-ex1",
    "Oggi devo chiudere.": "pt-b-336-ex2",
    "Per me un secondo, per favore.": "pt-t-335-ex1",
    "Allora, per me un secondo, per favore.": "pt-t-335-ex2",
    "Potrebbe chiarire una richiesta?": "pt-p-331-ex1",
    "Buongiorno, potrebbe chiarire una richiesta?": "pt-p-331-ex2",
    "Devo iniziare.": "pt-b-337-ex1",
    "Oggi devo iniziare.": "pt-b-337-ex2",
    "Per me un contorno, per favore.": "pt-t-336-ex1",
    "Allora, per me un contorno, per favore.": "pt-t-336-ex2",
    "Potrebbe confermare l'ordine?": "pt-p-332-ex1",
    "Buongiorno, potrebbe confermare l'ordine?": "pt-p-332-ex2",
    "Devo finire.": "pt-b-338-ex1",
    "Oggi devo finire.": "pt-b-338-ex2",
    "Per me un'insalata, per favore.": "pt-t-337-ex1",
    "Allora, per me un'insalata, per favore.": "pt-t-337-ex2",
    "Potrebbe controllare lo stato dell'ordine?": "pt-p-333-ex1",
    "Buongiorno, potrebbe controllare lo stato dell'ordine?": "pt-p-333-ex2",
    "Devo scegliere.": "pt-b-339-ex1",
    "Oggi devo scegliere.": "pt-b-339-ex2",
    "Per me un'acqua naturale, per favore.": "pt-t-338-ex1",
    "Allora, per me un'acqua naturale, per favore.": "pt-t-338-ex2",
    "Potrebbe lasciare un messaggio?": "pt-p-334-ex1",
    "Buongiorno, potrebbe lasciare un messaggio?": "pt-p-334-ex2",
    "Devo provare.": "pt-b-340-ex1",
    "Oggi devo provare.": "pt-b-340-ex2",
    "Per me un vino rosso, per favore.": "pt-t-339-ex1",
    "Allora, per me un vino rosso, per favore.": "pt-t-339-ex2",
    "Potrebbe programmare un colloquio?": "pt-p-335-ex1",
    "Buongiorno, potrebbe programmare un colloquio?": "pt-p-335-ex2",
    "Vuoi mangiare?": "pt-b-341-ex1",
    "Adesso vuoi mangiare?": "pt-b-341-ex2",
    "Per me un prosecco, per favore.": "pt-t-340-ex1",
    "Allora, per me un prosecco, per favore.": "pt-t-340-ex2",
    "Potrebbe cambiare la data?": "pt-p-336-ex1",
    "Buongiorno, potrebbe cambiare la data?": "pt-p-336-ex2",
    "Vuoi dormire?": "pt-b-342-ex1",
    "Adesso vuoi dormire?": "pt-b-342-ex2",
    "Avete un caffè?": "pt-t-341-ex1",
    "Scusi, avete un caffè?": "pt-t-341-ex2",
    "Potrebbe iniziare una collaborazione?": "pt-p-337-ex1",
    "Buongiorno, potrebbe iniziare una collaborazione?": "pt-p-337-ex2",
    "Vuoi lavorare?": "pt-b-343-ex1",
    "Adesso vuoi lavorare?": "pt-b-343-ex2",
    "Avete un tè?": "pt-t-342-ex1",
    "Scusi, avete un tè?": "pt-t-342-ex2",
    "Potrebbe prendere un appuntamento?": "pt-p-338-ex1",
    "Buongiorno, potrebbe prendere un appuntamento?": "pt-p-338-ex2",
    "Vuoi studiare?": "pt-b-344-ex1",
    "Adesso vuoi studiare?": "pt-b-344-ex2",
    "Avete un cappuccino?": "pt-t-343-ex1",
    "Scusi, avete un cappuccino?": "pt-t-343-ex2",
    "Potrebbe pagare l'acconto?": "pt-p-339-ex1",
    "Buongiorno, potrebbe pagare l'acconto?": "pt-p-339-ex2",
    "Vuoi uscire?": "pt-b-345-ex1",
    "Adesso vuoi uscire?": "pt-b-345-ex2",
    "Avete un bicchiere d'acqua?": "pt-t-344-ex1",
    "Scusi, avete un bicchiere d'acqua?": "pt-t-344-ex2",
    "Potrebbe ricevere un preventivo?": "pt-p-340-ex1",
    "Buongiorno, potrebbe ricevere un preventivo?": "pt-p-340-ex2",
    "Vuoi venire?": "pt-b-346-ex1",
    "Adesso vuoi venire?": "pt-b-346-ex2",
    "Avete una birra?": "pt-t-345-ex1",
    "Scusi, avete una birra?": "pt-t-345-ex2",
    "Resto a disposizione per confermare l'appuntamento.": "pt-p-341-ex1",
    "Certo, resto a disposizione per confermare l'appuntamento.": "pt-p-341-ex2",
    "Vuoi andare?": "pt-b-347-ex1",
    "Adesso vuoi andare?": "pt-b-347-ex2",
    "Avete un succo d'arancia?": "pt-t-346-ex1",
    "Scusi, avete un succo d'arancia?": "pt-t-346-ex2",
    "Resto a disposizione per chiedere un preventivo.": "pt-p-342-ex1",
    "Certo, resto a disposizione per chiedere un preventivo.": "pt-p-342-ex2",
    "Vuoi partire?": "pt-b-348-ex1",
    "Adesso vuoi partire?": "pt-b-348-ex2",
    "Avete una cioccolata calda?": "pt-t-347-ex1",
    "Scusi, avete una cioccolata calda?": "pt-t-347-ex2",
    "Resto a disposizione per organizzare una riunione.": "pt-p-343-ex1",
    "Certo, resto a disposizione per organizzare una riunione.": "pt-p-343-ex2",
    "Vuoi arrivare?": "pt-b-349-ex1",
    "Adesso vuoi arrivare?": "pt-b-349-ex2",
    "Avete un bicchiere di vino?": "pt-t-348-ex1",
    "Scusi, avete un bicchiere di vino?": "pt-t-348-ex2",
    "Resto a disposizione per ringraziarla per la disponibilità.": "pt-p-344-ex1",
    "Certo, resto a disposizione per ringraziarla per la disponibilità.": "pt-p-344-ex2",
    "Vuoi comprare?": "pt-b-350-ex1",
    "Adesso vuoi comprare?": "pt-b-350-ex2",
    "Avete una limonata?": "pt-t-349-ex1",
    "Scusi, avete una limonata?": "pt-t-349-ex2",
    "Resto a disposizione per inviare la fattura.": "pt-p-345-ex1",
    "Certo, resto a disposizione per inviare la fattura.": "pt-p-345-ex2",
    "Vuoi pagare?": "pt-b-351-ex1",
    "Adesso vuoi pagare?": "pt-b-351-ex2",
    "Avete un'aranciata?": "pt-t-350-ex1",
    "Scusi, avete un'aranciata?": "pt-t-350-ex2",
    "Resto a disposizione per controllare i prezzi.": "pt-p-346-ex1",
    "Certo, resto a disposizione per controllare i prezzi.": "pt-p-346-ex2",
    "Vuoi parlare?": "pt-b-352-ex1",
    "Adesso vuoi parlare?": "pt-b-352-ex2",
    "Avete un'acqua frizzante?": "pt-t-351-ex1",
    "Scusi, avete un'acqua frizzante?": "pt-t-351-ex2",
    "Resto a disposizione per prenotare un tavolo.": "pt-p-347-ex1",
    "Certo, resto a disposizione per prenotare un tavolo.": "pt-p-347-ex2",
    "Vuoi scrivere?": "pt-b-353-ex1",
    "Adesso vuoi scrivere?": "pt-b-353-ex2",
    "Avete un caffè macchiato?": "pt-t-352-ex1",
    "Scusi, avete un caffè macchiato?": "pt-t-352-ex2",
    "Resto a disposizione per modificare la prenotazione.": "pt-p-348-ex1",
    "Certo, resto a disposizione per modificare la prenotazione.": "pt-p-348-ex2",
    "Vuoi leggere?": "pt-b-354-ex1",
    "Adesso vuoi leggere?": "pt-b-354-ex2",
    "Avete un tè al limone?": "pt-t-354-ex1",
    "Scusi, avete un tè al limone?": "pt-t-354-ex2",
    "Resto a disposizione per richiedere un rimborso.": "pt-p-349-ex1",
    "Certo, resto a disposizione per richiedere un rimborso.": "pt-p-349-ex2",
    "Vuoi ascoltare?": "pt-b-355-ex1",
    "Adesso vuoi ascoltare?": "pt-b-355-ex2",
    "Avete un gelato?": "pt-t-355-ex1",
    "Scusi, avete un gelato?": "pt-t-355-ex2",
    "Resto a disposizione per presentare una proposta.": "pt-p-350-ex1",
    "Certo, resto a disposizione per presentare una proposta.": "pt-p-350-ex2",
    "Vuoi guardare?": "pt-b-356-ex1",
    "Adesso vuoi guardare?": "pt-b-356-ex2",
    "Avete un panino?": "pt-t-356-ex1",
    "Scusi, avete un panino?": "pt-t-356-ex2",
    "Resto a disposizione per discutere il contratto.": "pt-p-351-ex1",
    "Certo, resto a disposizione per discutere il contratto.": "pt-p-351-ex2",
    "Vuoi aiutare?": "pt-b-357-ex1",
    "Adesso vuoi aiutare?": "pt-b-357-ex2",
    "Avete una pizza?": "pt-t-357-ex1",
    "Scusi, avete una pizza?": "pt-t-357-ex2",
    "Resto a disposizione per confermare la consegna.": "pt-p-352-ex1",
    "Certo, resto a disposizione per confermare la consegna.": "pt-p-352-ex2",
    "Vuoi aspettare?": "pt-b-358-ex1",
    "Adesso vuoi aspettare?": "pt-b-358-ex2",
    "Avete un piatto di pasta?": "pt-t-358-ex1",
    "Scusi, avete un piatto di pasta?": "pt-t-358-ex2",
    "Resto a disposizione per annullare l'ordine.": "pt-p-353-ex1",
    "Certo, resto a disposizione per annullare l'ordine.": "pt-p-353-ex2",
    "Vuoi chiamare?": "pt-b-359-ex1",
    "Adesso vuoi chiamare?": "pt-b-359-ex2",
    "Avete un dolce?": "pt-t-359-ex1",
    "Scusi, avete un dolce?": "pt-t-359-ex2",
    "Resto a disposizione per spostare la scadenza.": "pt-p-354-ex1",
    "Certo, resto a disposizione per spostare la scadenza.": "pt-p-354-ex2",
    "Vuoi prendere?": "pt-b-360-ex1",
    "Adesso vuoi prendere?": "pt-b-360-ex2",
    "Avete il conto?": "pt-t-360-ex1",
    "Scusi, avete il conto?": "pt-t-360-ex2",
    "Resto a disposizione per allegare i documenti.": "pt-p-355-ex1",
    "Certo, resto a disposizione per allegare i documenti.": "pt-p-355-ex2",
    "Vuoi capire?": "pt-b-361-ex1",
    "Adesso vuoi capire?": "pt-b-361-ex2",
    "Avete un cornetto?": "pt-t-361-ex1",
    "Scusi, avete un cornetto?": "pt-t-361-ex2",
    "Resto a disposizione per fissare un incontro.": "pt-p-356-ex1",
    "Certo, resto a disposizione per fissare un incontro.": "pt-p-356-ex2",
    "Vuoi sapere?": "pt-b-362-ex1",
    "Adesso vuoi sapere?": "pt-b-362-ex2",
    "Avete una brioche?": "pt-t-362-ex1",
    "Scusi, avete una brioche?": "pt-t-362-ex2",
    "Resto a disposizione per organizzare il viaggio.": "pt-p-357-ex1",
    "Certo, resto a disposizione per organizzare il viaggio.": "pt-p-357-ex2",
    "Vuoi vedere?": "pt-b-363-ex1",
    "Adesso vuoi vedere?": "pt-b-363-ex2",
    "Avete un toast?": "pt-t-363-ex1",
    "Scusi, avete un toast?": "pt-t-363-ex2",
    "Resto a disposizione per verificare la disponibilità.": "pt-p-358-ex1",
    "Certo, resto a disposizione per verificare la disponibilità.": "pt-p-358-ex2",
    "Vuoi sentire?": "pt-b-364-ex1",
    "Adesso vuoi sentire?": "pt-b-364-ex2",
    "Avete un primo?": "pt-t-364-ex1",
    "Scusi, avete un primo?": "pt-t-364-ex2",
    "Resto a disposizione per ottenere un rimborso.": "pt-p-359-ex1",
    "Certo, resto a disposizione per ottenere un rimborso.": "pt-p-359-ex2",
    "Vuoi aprire?": "pt-b-365-ex1",
    "Adesso vuoi aprire?": "pt-b-365-ex2",
    "Avete un secondo?": "pt-t-365-ex1",
    "Scusi, avete un secondo?": "pt-t-365-ex2",
    "Resto a disposizione per avere un preventivo.": "pt-p-360-ex1",
    "Certo, resto a disposizione per avere un preventivo.": "pt-p-360-ex2",
    "Vuoi chiudere?": "pt-b-366-ex1",
    "Adesso vuoi chiudere?": "pt-b-366-ex2",
    "Avete un contorno?": "pt-t-366-ex1",
    "Scusi, avete un contorno?": "pt-t-366-ex2",
    "Resto a disposizione per chiarire una richiesta.": "pt-p-361-ex1",
    "Certo, resto a disposizione per chiarire una richiesta.": "pt-p-361-ex2",
    "Vuoi iniziare?": "pt-b-367-ex1",
    "Adesso vuoi iniziare?": "pt-b-367-ex2",
    "Avete un'insalata?": "pt-t-367-ex1",
    "Scusi, avete un'insalata?": "pt-t-367-ex2",
    "Resto a disposizione per confermare l'ordine.": "pt-p-362-ex1",
    "Certo, resto a disposizione per confermare l'ordine.": "pt-p-362-ex2",
    "Vuoi finire?": "pt-b-368-ex1",
    "Adesso vuoi finire?": "pt-b-368-ex2",
    "Avete un'acqua naturale?": "pt-t-368-ex1",
    "Scusi, avete un'acqua naturale?": "pt-t-368-ex2",
    "Resto a disposizione per controllare lo stato dell'ordine.": "pt-p-363-ex1",
    "Certo, resto a disposizione per controllare lo stato dell'ordine.": "pt-p-363-ex2",
    "Vuoi scegliere?": "pt-b-369-ex1",
    "Adesso vuoi scegliere?": "pt-b-369-ex2",
    "Avete un vino rosso?": "pt-t-369-ex1",
    "Scusi, avete un vino rosso?": "pt-t-369-ex2",
    "Resto a disposizione per lasciare un messaggio.": "pt-p-364-ex1",
    "Certo, resto a disposizione per lasciare un messaggio.": "pt-p-364-ex2",
    "Vuoi provare?": "pt-b-370-ex1",
    "Adesso vuoi provare?": "pt-b-370-ex2",
    "Avete un prosecco?": "pt-t-370-ex1",
    "Scusi, avete un prosecco?": "pt-t-370-ex2",
    "Resto a disposizione per programmare un colloquio.": "pt-p-365-ex1",
    "Certo, resto a disposizione per programmare un colloquio.": "pt-p-365-ex2",
    "Preferisco mangiare.": "pt-b-371-ex1",
    "Stasera preferisco mangiare.": "pt-b-371-ex2",
    "Quant'è un caffè?": "pt-t-371-ex1",
    "Scusi, quant'è un caffè?": "pt-t-371-ex2",
    "Resto a disposizione per cambiare la data.": "pt-p-366-ex1",
    "Certo, resto a disposizione per cambiare la data.": "pt-p-366-ex2",
    "Preferisco dormire.": "pt-b-372-ex1",
    "Stasera preferisco dormire.": "pt-b-372-ex2",
    "Quant'è un tè?": "pt-t-372-ex1",
    "Scusi, quant'è un tè?": "pt-t-372-ex2",
    "Resto a disposizione per iniziare una collaborazione.": "pt-p-367-ex1",
    "Certo, resto a disposizione per iniziare una collaborazione.": "pt-p-367-ex2",
    "Preferisco lavorare.": "pt-b-373-ex1",
    "Stasera preferisco lavorare.": "pt-b-373-ex2",
    "Quant'è un cappuccino?": "pt-t-373-ex1",
    "Scusi, quant'è un cappuccino?": "pt-t-373-ex2",
    "Resto a disposizione per prendere un appuntamento.": "pt-p-368-ex1",
    "Certo, resto a disposizione per prendere un appuntamento.": "pt-p-368-ex2",
    "Preferisco studiare.": "pt-b-374-ex1",
    "Stasera preferisco studiare.": "pt-b-374-ex2",
    "Quant'è un bicchiere d'acqua?": "pt-t-374-ex1",
    "Scusi, quant'è un bicchiere d'acqua?": "pt-t-374-ex2",
    "Resto a disposizione per pagare l'acconto.": "pt-p-369-ex1",
    "Certo, resto a disposizione per pagare l'acconto.": "pt-p-369-ex2",
    "Preferisco uscire.": "pt-b-375-ex1",
    "Stasera preferisco uscire.": "pt-b-375-ex2",
    "Quant'è una birra?": "pt-t-375-ex1",
    "Scusi, quant'è una birra?": "pt-t-375-ex2",
    "Resto a disposizione per ricevere un preventivo.": "pt-p-370-ex1",
    "Certo, resto a disposizione per ricevere un preventivo.": "pt-p-370-ex2",
    "Preferisco venire.": "pt-b-376-ex1",
    "Stasera preferisco venire.": "pt-b-376-ex2",
    "Quant'è un succo d'arancia?": "pt-t-376-ex1",
    "Scusi, quant'è un succo d'arancia?": "pt-t-376-ex2",
    "La prego di confermare l'appuntamento.": "pt-p-371-ex1",
    "Gentile cliente, la prego di confermare l'appuntamento.": "pt-p-371-ex2",
    "Preferisco andare.": "pt-b-377-ex1",
    "Stasera preferisco andare.": "pt-b-377-ex2",
    "Quant'è una cioccolata calda?": "pt-t-377-ex1",
    "Scusi, quant'è una cioccolata calda?": "pt-t-377-ex2",
    "La prego di chiedere un preventivo.": "pt-p-372-ex1",
    "Gentile cliente, la prego di chiedere un preventivo.": "pt-p-372-ex2",
    "Preferisco partire.": "pt-b-378-ex1",
    "Stasera preferisco partire.": "pt-b-378-ex2",
    "Quant'è un bicchiere di vino?": "pt-t-378-ex1",
    "Scusi, quant'è un bicchiere di vino?": "pt-t-378-ex2",
    "La prego di organizzare una riunione.": "pt-p-373-ex1",
    "Gentile cliente, la prego di organizzare una riunione.": "pt-p-373-ex2",
    "Preferisco arrivare.": "pt-b-379-ex1",
    "Stasera preferisco arrivare.": "pt-b-379-ex2",
    "Quant'è una limonata?": "pt-t-379-ex1",
    "Scusi, quant'è una limonata?": "pt-t-379-ex2",
    "La prego di ringraziarla per la disponibilità.": "pt-p-374-ex1",
    "Gentile cliente, la prego di ringraziarla per la disponibilità.": "pt-p-374-ex2",
    "Preferisco comprare.": "pt-b-380-ex1",
    "Stasera preferisco comprare.": "pt-b-380-ex2",
    "Quant'è un'aranciata?": "pt-t-380-ex1",
    "Scusi, quant'è un'aranciata?": "pt-t-380-ex2",
    "La prego di inviare la fattura.": "pt-p-375-ex1",
    "Gentile cliente, la prego di inviare la fattura.": "pt-p-375-ex2",
    "Preferisco pagare.": "pt-b-381-ex1",
    "Stasera preferisco pagare.": "pt-b-381-ex2",
    "Quant'è un'acqua frizzante?": "pt-t-381-ex1",
    "Scusi, quant'è un'acqua frizzante?": "pt-t-381-ex2",
    "La prego di controllare i prezzi.": "pt-p-376-ex1",
    "Gentile cliente, la prego di controllare i prezzi.": "pt-p-376-ex2",
    "Preferisco parlare.": "pt-b-382-ex1",
    "Stasera preferisco parlare.": "pt-b-382-ex2",
    "Quant'è un caffè macchiato?": "pt-t-382-ex1",
    "Scusi, quant'è un caffè macchiato?": "pt-t-382-ex2",
    "La prego di prenotare un tavolo.": "pt-p-377-ex1",
    "Gentile cliente, la prego di prenotare un tavolo.": "pt-p-377-ex2",
    "Preferisco scrivere.": "pt-b-383-ex1",
    "Stasera preferisco scrivere.": "pt-b-383-ex2",
    "Quant'è una spremuta?": "pt-t-383-ex1",
    "Scusi, quant'è una spremuta?": "pt-t-383-ex2",
    "La prego di modificare la prenotazione.": "pt-p-378-ex1",
    "Gentile cliente, la prego di modificare la prenotazione.": "pt-p-378-ex2",
    "Preferisco leggere.": "pt-b-384-ex1",
    "Stasera preferisco leggere.": "pt-b-384-ex2",
    "Quant'è un tè al limone?": "pt-t-384-ex1",
    "Scusi, quant'è un tè al limone?": "pt-t-384-ex2",
    "La prego di richiedere un rimborso.": "pt-p-379-ex1",
    "Gentile cliente, la prego di richiedere un rimborso.": "pt-p-379-ex2",
    "Preferisco ascoltare.": "pt-b-385-ex1",
    "Stasera preferisco ascoltare.": "pt-b-385-ex2",
    "Quant'è un gelato?": "pt-t-385-ex1",
    "Scusi, quant'è un gelato?": "pt-t-385-ex2",
    "La prego di presentare una proposta.": "pt-p-380-ex1",
    "Gentile cliente, la prego di presentare una proposta.": "pt-p-380-ex2",
    "Preferisco guardare.": "pt-b-386-ex1",
    "Stasera preferisco guardare.": "pt-b-386-ex2",
    "Quant'è un panino?": "pt-t-386-ex1",
    "Scusi, quant'è un panino?": "pt-t-386-ex2",
    "La prego di discutere il contratto.": "pt-p-381-ex1",
    "Gentile cliente, la prego di discutere il contratto.": "pt-p-381-ex2",
    "Preferisco aiutare.": "pt-b-387-ex1",
    "Stasera preferisco aiutare.": "pt-b-387-ex2",
    "Quant'è una pizza?": "pt-t-387-ex1",
    "Scusi, quant'è una pizza?": "pt-t-387-ex2",
    "La prego di confermare la consegna.": "pt-p-382-ex1",
    "Gentile cliente, la prego di confermare la consegna.": "pt-p-382-ex2",
    "Preferisco aspettare.": "pt-b-388-ex1",
    "Stasera preferisco aspettare.": "pt-b-388-ex2",
    "Quant'è un piatto di pasta?": "pt-t-388-ex1",
    "Scusi, quant'è un piatto di pasta?": "pt-t-388-ex2",
    "La prego di annullare l'ordine.": "pt-p-383-ex1",
    "Gentile cliente, la prego di annullare l'ordine.": "pt-p-383-ex2",
    "Preferisco chiamare.": "pt-b-389-ex1",
    "Stasera preferisco chiamare.": "pt-b-389-ex2",
    "Quant'è un dolce?": "pt-t-389-ex1",
    "Scusi, quant'è un dolce?": "pt-t-389-ex2",
    "La prego di spostare la scadenza.": "pt-p-384-ex1",
    "Gentile cliente, la prego di spostare la scadenza.": "pt-p-384-ex2",
    "Preferisco prendere.": "pt-b-390-ex1",
    "Stasera preferisco prendere.": "pt-b-390-ex2",
    "Quant'è il conto?": "pt-t-390-ex1",
    "Scusi, quant'è il conto?": "pt-t-390-ex2",
    "La prego di allegare i documenti.": "pt-p-385-ex1",
    "Gentile cliente, la prego di allegare i documenti.": "pt-p-385-ex2",
    "Preferisco capire.": "pt-b-391-ex1",
    "Stasera preferisco capire.": "pt-b-391-ex2",
    "Quant'è un cornetto?": "pt-t-391-ex1",
    "Scusi, quant'è un cornetto?": "pt-t-391-ex2",
    "La prego di fissare un incontro.": "pt-p-386-ex1",
    "Gentile cliente, la prego di fissare un incontro.": "pt-p-386-ex2",
    "Preferisco sapere.": "pt-b-392-ex1",
    "Stasera preferisco sapere.": "pt-b-392-ex2",
    "Quant'è una brioche?": "pt-t-392-ex1",
    "Scusi, quant'è una brioche?": "pt-t-392-ex2",
    "La prego di organizzare il viaggio.": "pt-p-387-ex1",
    "Gentile cliente, la prego di organizzare il viaggio.": "pt-p-387-ex2",
    "Preferisco vedere.": "pt-b-393-ex1",
    "Stasera preferisco vedere.": "pt-b-393-ex2",
    "Quant'è un toast?": "pt-t-393-ex1",
    "Scusi, quant'è un toast?": "pt-t-393-ex2",
    "La prego di verificare la disponibilità.": "pt-p-388-ex1",
    "Gentile cliente, la prego di verificare la disponibilità.": "pt-p-388-ex2",
    "Preferisco sentire.": "pt-b-394-ex1",
    "Stasera preferisco sentire.": "pt-b-394-ex2",
    "Quant'è un primo?": "pt-t-394-ex1",
    "Scusi, quant'è un primo?": "pt-t-394-ex2",
    "La prego di ottenere un rimborso.": "pt-p-389-ex1",
    "Gentile cliente, la prego di ottenere un rimborso.": "pt-p-389-ex2",
    "Preferisco aprire.": "pt-b-395-ex1",
    "Stasera preferisco aprire.": "pt-b-395-ex2",
    "Quant'è un secondo?": "pt-t-395-ex1",
    "Scusi, quant'è un secondo?": "pt-t-395-ex2",
    "La prego di avere un preventivo.": "pt-p-390-ex1",
    "Gentile cliente, la prego di avere un preventivo.": "pt-p-390-ex2",
    "Preferisco chiudere.": "pt-b-396-ex1",
    "Stasera preferisco chiudere.": "pt-b-396-ex2",
    "Quant'è un contorno?": "pt-t-396-ex1",
    "Scusi, quant'è un contorno?": "pt-t-396-ex2",
    "La prego di chiarire una richiesta.": "pt-p-391-ex1",
    "Gentile cliente, la prego di chiarire una richiesta.": "pt-p-391-ex2",
    "Preferisco iniziare.": "pt-b-397-ex1",
    "Stasera preferisco iniziare.": "pt-b-397-ex2",
    "Quant'è un'insalata?": "pt-t-397-ex1",
    "Scusi, quant'è un'insalata?": "pt-t-397-ex2",
    "La prego di confermare l'ordine.": "pt-p-392-ex1",
    "Gentile cliente, la prego di confermare l'ordine.": "pt-p-392-ex2",
    "Preferisco finire.": "pt-b-398-ex1",
    "Stasera preferisco finire.": "pt-b-398-ex2",
    "Quant'è un'acqua naturale?": "pt-t-398-ex1",
    "Scusi, quant'è un'acqua naturale?": "pt-t-398-ex2",
    "La prego di controllare lo stato dell'ordine.": "pt-p-393-ex1",
    "Gentile cliente, la prego di controllare lo stato dell'ordine.": "pt-p-393-ex2",
    "Preferisco scegliere.": "pt-b-399-ex1",
    "Stasera preferisco scegliere.": "pt-b-399-ex2",
    "Quant'è un vino rosso?": "pt-t-399-ex1",
    "Scusi, quant'è un vino rosso?": "pt-t-399-ex2",
    "La prego di lasciare un messaggio.": "pt-p-394-ex1",
    "Gentile cliente, la prego di lasciare un messaggio.": "pt-p-394-ex2",
    "Preferisco provare.": "pt-b-400-ex1",
    "Stasera preferisco provare.": "pt-b-400-ex2",
    "Quant'è un prosecco?": "pt-t-400-ex1",
    "Scusi, quant'è un prosecco?": "pt-t-400-ex2",
    "La prego di programmare un colloquio.": "pt-p-395-ex1",
    "Gentile cliente, la prego di programmare un colloquio.": "pt-p-395-ex2",
    "Domani dov'è il bagno?": "pt-b-401-ex1",
    "Scusi, dov'è il bagno?": "pt-b-401-ex2",
    "Posso avere un caffè?": "pt-t-401-ex1",
    "Scusi, posso avere un caffè?": "pt-t-401-ex2",
    "La prego di cambiare la data.": "pt-p-396-ex1",
    "Gentile cliente, la prego di cambiare la data.": "pt-p-396-ex2",
    "Domani dov'è la stazione?": "pt-b-402-ex1",
    "Stasera dov'è la stazione?": "pt-b-402-ex2",
    "Posso avere un tè?": "pt-t-402-ex1",
    "Scusi, posso avere un tè?": "pt-t-402-ex2",
    "La prego di iniziare una collaborazione.": "pt-p-397-ex1",
    "Gentile cliente, la prego di iniziare una collaborazione.": "pt-p-397-ex2",
    "Dov'è il museo?": "pt-b-403-ex1",
    "Scusi, dov'è il museo?": "pt-b-403-ex2",
    "Quanti gradi ci sono in acqua?": "svy-beach-097",
    "C'è vento termico nel pomeriggio?": "svy-beach-098",
    "Dove si può stare all'ombra?": "svy-beach-099",
    "Mi può prestare una crema con protezione alta?": "svy-beach-100",
    "Potete consegnare per le venti?": "svy-delivery-006",
    "Mi conferma l'indirizzo?": "svy-delivery-007",
    "Il citofono non funziona, la chiamo io.": "svy-delivery-008",
    "Sono al secondo piano, senza ascensore.": "svy-delivery-009",
    "Lasci il pacco alla portineria.": "svy-delivery-010",
    "Può suonare due volte?": "svy-delivery-011",
    "Ho sbagliato un articolo nell'ordine.": "svy-delivery-012",
    "Si può modificare l'ordine?": "svy-delivery-013",
    "Vorrei aggiungere una bibita.": "svy-delivery-014",
    "Togliete le posate, per favore.": "svy-delivery-015",
    "Senza glutine, avete qualcosa?": "svy-delivery-016",
    "Ho un'allergia alle noci.": "svy-delivery-017",
    "C'è il lattosio in questo piatto?": "svy-delivery-018",
    "Il piatto è piccante?": "svy-delivery-019",
    "La porzione è abbondante?": "svy-delivery-020",
    "Cosa consiglia la casa stasera?": "svy-delivery-021",
    "Qual è la specialità di stasera?": "svy-delivery-022",
    "Il menù è disponibile in inglese?": "svy-delivery-023",
    "Avete porzioni piccole per i bambini?": "svy-delivery-024",
    "Vorrei due pizze da asporto.": "svy-delivery-025",
    "Posso ritirare tra mezz'ora?": "svy-delivery-026",
    "A che ora chiude la cucina?": "svy-delivery-027",
    "Il rider è già partito?": "svy-delivery-028",
    "Dov'è il mio ordine?": "svy-delivery-029",
    "L'ordine è in ritardo di venti minuti.": "svy-delivery-030",
    "Il pacco è arrivato aperto.": "svy-delivery-031",
    "Manca un piatto nell'ordine.": "svy-delivery-032",
    "Ho ricevuto il prodotto sbagliato.": "svy-delivery-033",
    "La pizza è arrivata fredda.": "svy-delivery-034",
    "Le patatine sono mollicce.": "svy-delivery-035",
    "Il coperchio era aperto.": "svy-delivery-036",
    "Vorrei un rimborso parziale.": "svy-delivery-037",
    "Mi può mandare un buono sconto?": "svy-delivery-038",
    "Faccio una segnalazione all'assistenza.": "svy-delivery-039",
    "Posso parlare con un operatore?": "svy-delivery-040",
    "Attendo in linea, grazie.": "svy-delivery-041",
    "Il rider non trova il civico.": "svy-delivery-042",
    "Il portone è chiuso, scendo io.": "svy-delivery-043",
    "Mi manda un messaggio quando arriva?": "svy-delivery-044",
    "Posso pagare alla consegna?": "svy-delivery-045",
    "Avete il pos portatile?": "svy-delivery-046",
    "Non ho contanti per il resto.": "svy-delivery-047",
    "Tenga il resto.": "svy-delivery-048",
    "La mancia è inclusa?": "svy-delivery-049",
    "Mi serve la ricevuta.": "svy-delivery-050",
    "Vorrei la fattura con la partita IVA.": "svy-delivery-051",
    "Lo scontrino è nella busta?": "svy-delivery-052",
    "Posso ordinare per domani sera?": "svy-delivery-053",
    "Si può programmare la consegna?": "svy-delivery-054",
    "Vorrei la consegna in giornata.": "svy-delivery-055",
    "La consegna serale costa di più?": "svy-delivery-056",
    "C'è uno sconto per il primo ordine?": "svy-delivery-057",
    "Il codice promozionale non funziona.": "svy-delivery-058",
    "La promo è ancora valida?": "svy-delivery-059",
    "Posso usare due buoni insieme?": "svy-delivery-060",
    "L'importo finale non torna.": "svy-delivery-061",
    "Ci sono spese nascoste?": "svy-delivery-062",
    "Il pagamento è andato due volte.": "svy-delivery-063",
    "Mi è arrivato un addebito strano.": "svy-delivery-064",
    "Vorrei disdire l'ordine di domani.": "svy-delivery-065",
    "L'ordine è già in preparazione?": "svy-delivery-066",
    "Annullate pure, ordino più tardi.": "svy-delivery-067",
    "Il rimborso quando arriva?": "svy-delivery-068",
    "Il rider è molto gentile.": "svy-delivery-069",
    "Grazie, era tutto ottimo.": "svy-delivery-070",
    "Consegnate anche la domenica?": "svy-delivery-071",
    "C'è il servizio di consegna al piano?": "svy-delivery-072",
    "L'ascensore è fuori servizio.": "svy-delivery-073",
    "Il cane abbaia, non si spaventi.": "svy-delivery-074",
    "Ho lasciato la luce accesa sul pianerottolo.": "svy-delivery-075",
    "Il pacco è troppo grande per la buca.": "svy-delivery-076",
    "Lo lasci davanti alla porta, grazie.": "svy-delivery-077",
    "C'è un punto di ritiro qui vicino?": "svy-delivery-078",
    "Posso ritirare in negozio?": "svy-delivery-079",
    "Il punto di ritiro chiude alle sette.": "svy-delivery-080",
    "Ho il codice di ritiro.": "svy-delivery-081",
    "Mi serve un documento per il ritiro?": "svy-delivery-082",
    "Il pacco è fermo al centro di smistamento.": "svy-delivery-083",
    "La tracciabilità non si aggiorna.": "svy-delivery-084",
    "Il corriere è passato senza suonare.": "svy-delivery-085",
    "Posso fissare una nuova consegna?": "svy-delivery-086",
    "Consegnate anche in periferia?": "svy-delivery-087",
    "Quanto dista il deposito?": "svy-delivery-088",
    "Il rider usa la bicicletta?": "svy-delivery-089",
    "Con la pioggia la consegna slitta?": "svy-delivery-090",
    "Fa troppo caldo per il cibo fresco?": "svy-delivery-091",
    "La borsa termica tiene il freddo?": "svy-delivery-092",
    "Vorrei ordinare per un ufficio.": "svy-delivery-093",
    "Siamo in dieci, serve un ordine grande.": "svy-delivery-094",
    "Si può dividere il conto?": "svy-delivery-095",
    "Ogni piatto deve avere il nome.": "svy-delivery-096",
    "Mi serve tutto entro le tredici.": "svy-delivery-097",
    "Il fattorino può chiamarmi prima?": "svy-delivery-098",
    "Grazie per la consegna veloce.": "svy-delivery-099",
    "Dov'è la farmacia?": "pt-b-404-ex1",
    "Scusi, dov'è la farmacia?": "pt-b-404-ex2",
    "Posso avere un cappuccino?": "pt-t-403-ex1",
    "Scusi, posso avere un cappuccino?": "pt-t-403-ex2",
    "La prego di prendere un appuntamento.": "pt-p-398-ex1",
    "Gentile cliente, la prego di prendere un appuntamento.": "pt-p-398-ex2",
    "Dov'è il supermercato?": "pt-b-405-ex1",
    "Scusi, dov'è il supermercato?": "pt-b-405-ex2",
    "Posso avere un bicchiere d'acqua?": "pt-t-404-ex1",
    "Scusi, posso avere un bicchiere d'acqua?": "pt-t-404-ex2",
    "La prego di pagare l'acconto.": "pt-p-399-ex1",
    "Gentile cliente, la prego di pagare l'acconto.": "pt-p-399-ex2",
    "Dov'è la banca?": "pt-b-406-ex1",
    "Scusi, dov'è la banca?": "pt-b-406-ex2",
    "Posso avere una birra?": "pt-t-405-ex1",
    "Scusi, posso avere una birra?": "pt-t-405-ex2",
    "La prego di ricevere un preventivo.": "pt-p-400-ex1",
    "Gentile cliente, la prego di ricevere un preventivo.": "pt-p-400-ex2",
    "Dov'è l'ufficio postale?": "pt-b-407-ex1",
    "Scusi, dov'è l'ufficio postale?": "pt-b-407-ex2",
    "Posso avere un succo d'arancia?": "pt-t-406-ex1",
    "Scusi, posso avere un succo d'arancia?": "pt-t-406-ex2",
    "Vorrei chiederle di confermare l'appuntamento.": "pt-p-401-ex1",
    "Gentile cliente, vorrei chiederle di confermare l'appuntamento.": "pt-p-401-ex2",
    "Dov'è il bar?": "pt-b-408-ex1",
    "Scusi, dov'è il bar?": "pt-b-408-ex2",
    "Posso avere una cioccolata calda?": "pt-t-407-ex1",
    "Scusi, posso avere una cioccolata calda?": "pt-t-407-ex2",
    "Vorrei chiederle di chiedere un preventivo.": "pt-p-402-ex1",
    "Gentile cliente, vorrei chiederle di chiedere un preventivo.": "pt-p-402-ex2",
    "Dov'è il ristorante?": "pt-b-409-ex1",
    "Scusi, dov'è il ristorante?": "pt-b-409-ex2",
    "Posso avere un bicchiere di vino?": "pt-t-408-ex1",
    "Scusi, posso avere un bicchiere di vino?": "pt-t-408-ex2",
    "Vorrei chiederle di organizzare una riunione.": "pt-p-403-ex1",
    "Gentile cliente, vorrei chiederle di organizzare una riunione.": "pt-p-403-ex2",
    "Dov'è l'hotel?": "pt-b-410-ex1",
    "Scusi, dov'è l'hotel?": "pt-b-410-ex2",
    "Posso avere una limonata?": "pt-t-409-ex1",
    "Scusi, posso avere una limonata?": "pt-t-409-ex2",
    "Vorrei chiederle di ringraziarla per la disponibilità.": "pt-p-404-ex1",
    "Gentile cliente, vorrei chiederle di ringraziarla per la disponibilità.": "pt-p-404-ex2",
    "Dov'è la fermata dell'autobus?": "pt-b-411-ex1",
    "Scusi, dov'è la fermata dell'autobus?": "pt-b-411-ex2",
    "Posso avere un'aranciata?": "pt-t-410-ex1",
    "Scusi, posso avere un'aranciata?": "pt-t-410-ex2",
    "Vorrei chiederle di inviare la fattura.": "pt-p-405-ex1",
    "Gentile cliente, vorrei chiederle di inviare la fattura.": "pt-p-405-ex2",
    "Dov'è il parcheggio?": "pt-b-412-ex1",
    "Scusi, dov'è il parcheggio?": "pt-b-412-ex2",
    "Posso avere un'acqua frizzante?": "pt-t-411-ex1",
    "Scusi, posso avere un'acqua frizzante?": "pt-t-411-ex2",
    "Vorrei chiederle di controllare i prezzi.": "pt-p-406-ex1",
    "Gentile cliente, vorrei chiederle di controllare i prezzi.": "pt-p-406-ex2",
    "Dov'è la piazza?": "pt-b-413-ex1",
    "Scusi, dov'è la piazza?": "pt-b-413-ex2",
    "Posso avere un caffè macchiato?": "pt-t-412-ex1",
    "Scusi, posso avere un caffè macchiato?": "pt-t-412-ex2",
    "Vorrei chiederle di prenotare un tavolo.": "pt-p-407-ex1",
    "Gentile cliente, vorrei chiederle di prenotare un tavolo.": "pt-p-407-ex2",
    "Dov'è il duomo?": "pt-b-414-ex1",
    "Scusi, dov'è il duomo?": "pt-b-414-ex2",
    "Posso avere una spremuta?": "pt-t-413-ex1",
    "Scusi, posso avere una spremuta?": "pt-t-413-ex2",
    "Vorrei chiederle di modificare la prenotazione.": "pt-p-408-ex1",
    "Gentile cliente, vorrei chiederle di modificare la prenotazione.": "pt-p-408-ex2",
    "Dov'è il mercato?": "pt-b-415-ex1",
    "Scusi, dov'è il mercato?": "pt-b-415-ex2",
    "Posso avere un tè al limone?": "pt-t-414-ex1",
    "Scusi, posso avere un tè al limone?": "pt-t-414-ex2",
    "Vorrei chiederle di richiedere un rimborso.": "pt-p-409-ex1",
    "Gentile cliente, vorrei chiederle di richiedere un rimborso.": "pt-p-409-ex2",
    "Dov'è la spiaggia?": "pt-b-416-ex1",
    "Scusi, dov'è la spiaggia?": "pt-b-416-ex2",
    "Posso avere un gelato?": "pt-t-415-ex1",
    "Scusi, posso avere un gelato?": "pt-t-415-ex2",
    "Vorrei chiederle di presentare una proposta.": "pt-p-410-ex1",
    "Gentile cliente, vorrei chiederle di presentare una proposta.": "pt-p-410-ex2",
    "Dov'è il centro commerciale?": "pt-b-417-ex1",
    "Scusi, dov'è il centro commerciale?": "pt-b-417-ex2",
    "Posso avere un panino?": "pt-t-416-ex1",
    "Scusi, posso avere un panino?": "pt-t-416-ex2",
    "Vorrei chiederle di discutere il contratto.": "pt-p-411-ex1",
    "Gentile cliente, vorrei chiederle di discutere il contratto.": "pt-p-411-ex2",
    "Dov'è l'ospedale?": "pt-b-418-ex1",
    "Scusi, dov'è l'ospedale?": "pt-b-418-ex2",
    "Posso avere una pizza?": "pt-t-417-ex1",
    "Scusi, posso avere una pizza?": "pt-t-417-ex2",
    "Vorrei chiederle di confermare la consegna.": "pt-p-412-ex1",
    "Gentile cliente, vorrei chiederle di confermare la consegna.": "pt-p-412-ex2",
    "Dov'è la biblioteca?": "pt-b-419-ex1",
    "Scusi, dov'è la biblioteca?": "pt-b-419-ex2",
    "Posso avere un piatto di pasta?": "pt-t-418-ex1",
    "Scusi, posso avere un piatto di pasta?": "pt-t-418-ex2",
    "Vorrei chiederle di annullare l'ordine.": "pt-p-413-ex1",
    "Gentile cliente, vorrei chiederle di annullare l'ordine.": "pt-p-413-ex2",
    "Dov'è il cinema?": "pt-b-420-ex1",
    "Scusi, dov'è il cinema?": "pt-b-420-ex2",
    "Posso avere un dolce?": "pt-t-419-ex1",
    "Scusi, posso avere un dolce?": "pt-t-419-ex2",
    "Vorrei chiederle di spostare la scadenza.": "pt-p-414-ex1",
    "Gentile cliente, vorrei chiederle di spostare la scadenza.": "pt-p-414-ex2",
    "Dov'è il teatro?": "pt-b-421-ex1",
    "Scusi, dov'è il teatro?": "pt-b-421-ex2",
    "Posso avere il conto?": "pt-t-420-ex1",
    "Scusi, posso avere il conto?": "pt-t-420-ex2",
    "Vorrei chiederle di allegare i documenti.": "pt-p-415-ex1",
    "Gentile cliente, vorrei chiederle di allegare i documenti.": "pt-p-415-ex2",
    "Dov'è la stazione dei treni?": "pt-b-422-ex1",
    "Scusi, dov'è la stazione dei treni?": "pt-b-422-ex2",
    "Posso avere un cornetto?": "pt-t-421-ex1",
    "Scusi, posso avere un cornetto?": "pt-t-421-ex2",
    "Vorrei chiederle di fissare un incontro.": "pt-p-416-ex1",
    "Gentile cliente, vorrei chiederle di fissare un incontro.": "pt-p-416-ex2",
    "Dov'è l'aeroporto?": "pt-b-423-ex1",
    "Scusi, dov'è l'aeroporto?": "pt-b-423-ex2",
    "Posso avere una brioche?": "pt-t-422-ex1",
    "Scusi, posso avere una brioche?": "pt-t-422-ex2",
    "Vorrei chiederle di organizzare il viaggio.": "pt-p-417-ex1",
    "Gentile cliente, vorrei chiederle di organizzare il viaggio.": "pt-p-417-ex2",
    "Dov'è la chiesa?": "pt-b-424-ex1",
    "Scusi, dov'è la chiesa?": "pt-b-424-ex2",
    "Posso avere un toast?": "pt-t-423-ex1",
    "Scusi, posso avere un toast?": "pt-t-423-ex2",
    "Vorrei chiederle di verificare la disponibilità.": "pt-p-418-ex1",
    "Gentile cliente, vorrei chiederle di verificare la disponibilità.": "pt-p-418-ex2",
    "Dov'è il parco?": "pt-b-425-ex1",
    "Scusi, dov'è il parco?": "pt-b-425-ex2",
    "Posso avere un primo?": "pt-t-424-ex1",
    "Scusi, posso avere un primo?": "pt-t-424-ex2",
    "Vorrei chiederle di ottenere un rimborso.": "pt-p-419-ex1",
    "Gentile cliente, vorrei chiederle di ottenere un rimborso.": "pt-p-419-ex2",
    "Dov'è il ponte?": "pt-b-426-ex1",
    "Scusi, dov'è il ponte?": "pt-b-426-ex2",
    "Posso avere un secondo?": "pt-t-425-ex1",
    "Scusi, posso avere un secondo?": "pt-t-425-ex2",
    "Vorrei chiederle di avere un preventivo.": "pt-p-420-ex1",
    "Gentile cliente, vorrei chiederle di avere un preventivo.": "pt-p-420-ex2",
    "Dov'è il porto?": "pt-b-427-ex1",
    "Scusi, dov'è il porto?": "pt-b-427-ex2",
    "Posso avere un contorno?": "pt-t-426-ex1",
    "Scusi, posso avere un contorno?": "pt-t-426-ex2",
    "Vorrei chiederle di chiarire una richiesta.": "pt-p-421-ex1",
    "Gentile cliente, vorrei chiederle di chiarire una richiesta.": "pt-p-421-ex2",
    "Dov'è il panificio?": "pt-b-428-ex1",
    "Scusi, dov'è il panificio?": "pt-b-428-ex2",
    "Posso avere un'insalata?": "pt-t-427-ex1",
    "Scusi, posso avere un'insalata?": "pt-t-427-ex2",
    "Vorrei chiederle di confermare l'ordine.": "pt-p-422-ex1",
    "Gentile cliente, vorrei chiederle di confermare l'ordine.": "pt-p-422-ex2",
    "Dov'è la gelateria?": "pt-b-429-ex1",
    "Scusi, dov'è la gelateria?": "pt-b-429-ex2",
    "Posso avere un'acqua naturale?": "pt-t-428-ex1",
    "Scusi, posso avere un'acqua naturale?": "pt-t-428-ex2",
    "Vorrei chiederle di controllare lo stato dell'ordine.": "pt-p-423-ex1",
    "Gentile cliente, vorrei chiederle di controllare lo stato dell'ordine.": "pt-p-423-ex2",
    "Dov'è l'edicola?": "pt-b-430-ex1",
    "Scusi, dov'è l'edicola?": "pt-b-430-ex2",
    "Posso avere un vino rosso?": "pt-t-429-ex1",
    "Scusi, posso avere un vino rosso?": "pt-t-429-ex2",
    "Vorrei chiederle di lasciare un messaggio.": "pt-p-424-ex1",
    "Gentile cliente, vorrei chiederle di lasciare un messaggio.": "pt-p-424-ex2",
    "C'è il bagno qui vicino?": "pt-b-431-ex1",
    "Scusi, c'è il bagno qui vicino?": "pt-b-431-ex2",
    "Posso avere un prosecco?": "pt-t-430-ex1",
    "Scusi, posso avere un prosecco?": "pt-t-430-ex2",
    "Vorrei chiederle di programmare un colloquio.": "pt-p-425-ex1",
    "Gentile cliente, vorrei chiederle di programmare un colloquio.": "pt-p-425-ex2",
    "C'è la stazione qui vicino?": "pt-b-432-ex1",
    "Scusi, c'è la stazione qui vicino?": "pt-b-432-ex2",
    "Vorrei il passaporto, per favore.": "pt-t-440-ex1",
    "Buonasera, vorrei il passaporto, per favore.": "pt-t-440-ex2",
    "Vorrei chiederle di cambiare la data.": "pt-p-426-ex1",
    "Gentile cliente, vorrei chiederle di cambiare la data.": "pt-p-426-ex2",
    "C'è il museo qui vicino?": "pt-b-433-ex1",
    "Scusi, c'è il museo qui vicino?": "pt-b-433-ex2",
    "Vorrei la culla, per favore.": "pt-t-441-ex1",
    "Buonasera, vorrei la culla, per favore.": "pt-t-441-ex2",
    "Vorrei chiederle di iniziare una collaborazione.": "pt-p-427-ex1",
    "Gentile cliente, vorrei chiederle di iniziare una collaborazione.": "pt-p-427-ex2",
    "C'è la farmacia qui vicino?": "pt-b-434-ex1",
    "Scusi, c'è la farmacia qui vicino?": "pt-b-434-ex2",
    "Vorrei l'aria condizionata, per favore.": "pt-t-442-ex1",
    "Buonasera, vorrei l'aria condizionata, per favore.": "pt-t-442-ex2",
    "Vorrei chiederle di prendere un appuntamento.": "pt-p-428-ex1",
    "Gentile cliente, vorrei chiederle di prendere un appuntamento.": "pt-p-428-ex2",
    "C'è il supermercato qui vicino?": "pt-b-435-ex1",
    "Scusi, c'è il supermercato qui vicino?": "pt-b-435-ex2",
    "Vorrei il wifi, per favore.": "pt-t-443-ex1",
    "Buonasera, vorrei il wifi, per favore.": "pt-t-443-ex2",
    "Vorrei chiederle di pagare l'acconto.": "pt-p-429-ex1",
    "Gentile cliente, vorrei chiederle di pagare l'acconto.": "pt-p-429-ex2",
    "C'è la banca qui vicino?": "pt-b-436-ex1",
    "Scusi, c'è la banca qui vicino?": "pt-b-436-ex2",
    "Vorrei la vista sul mare, per favore.": "pt-t-450-ex1",
    "Buonasera, vorrei la vista sul mare, per favore.": "pt-t-450-ex2",
    "Vorrei chiederle di ricevere un preventivo.": "pt-p-430-ex1",
    "Gentile cliente, vorrei chiederle di ricevere un preventivo.": "pt-p-430-ex2",
    "C'è l'ufficio postale qui vicino?": "pt-b-437-ex1",
    "Scusi, c'è l'ufficio postale qui vicino?": "pt-b-437-ex2",
    "Vorrei il balcone, per favore.": "pt-t-451-ex1",
    "Buonasera, vorrei il balcone, per favore.": "pt-t-451-ex2",
    "Provvederò a confermare l'appuntamento.": "pt-p-431-ex1",
    "Certo, provvederò a confermare l'appuntamento.": "pt-p-431-ex2",
    "C'è il bar qui vicino?": "pt-b-438-ex1",
    "Scusi, c'è il bar qui vicino?": "pt-b-438-ex2",
    "Vorrei il piano, per favore.": "pt-t-452-ex1",
    "Buonasera, vorrei il piano, per favore.": "pt-t-452-ex2",
    "Provvederò a chiedere un preventivo.": "pt-p-432-ex1",
    "Certo, provvederò a chiedere un preventivo.": "pt-p-432-ex2",
    "C'è il ristorante qui vicino?": "pt-b-439-ex1",
    "Scusi, c'è il ristorante qui vicino?": "pt-b-439-ex2",
    "Vorrei l'ascensore, per favore.": "pt-t-453-ex1",
    "Buonasera, vorrei l'ascensore, per favore.": "pt-t-453-ex2",
    "Provvederò a organizzare una riunione.": "pt-p-433-ex1",
    "Certo, provvederò a organizzare una riunione.": "pt-p-433-ex2",
    "C'è l'hotel qui vicino?": "pt-b-440-ex1",
    "Scusi, c'è l'hotel qui vicino?": "pt-b-440-ex2",
    "Vorrei un letto matrimoniale, per favore.": "pt-t-456-ex1",
    "Buonasera, vorrei un letto matrimoniale, per favore.": "pt-t-456-ex2",
    "Provvederò a ringraziarla per la disponibilità.": "pt-p-434-ex1",
    "Certo, provvederò a ringraziarla per la disponibilità.": "pt-p-434-ex2",
    "C'è la fermata dell'autobus qui vicino?": "pt-b-441-ex1",
    "Scusi, c'è la fermata dell'autobus qui vicino?": "pt-b-441-ex2",
    "Vorrei due letti singoli, per favore.": "pt-t-457-ex1",
    "Buonasera, vorrei due letti singoli, per favore.": "pt-t-457-ex2",
    "Provvederò a inviare la fattura.": "pt-p-435-ex1",
    "Certo, provvederò a inviare la fattura.": "pt-p-435-ex2",
    "C'è il parcheggio qui vicino?": "pt-b-442-ex1",
    "Scusi, c'è il parcheggio qui vicino?": "pt-b-442-ex2",
    "Ho prenotato una camera singola.": "pt-t-461-ex1",
    "Buonasera, ho prenotato una camera singola.": "pt-t-461-ex2",
    "Provvederò a controllare i prezzi.": "pt-p-436-ex1",
    "Certo, provvederò a controllare i prezzi.": "pt-p-436-ex2",
    "C'è la piazza qui vicino?": "pt-b-443-ex1",
    "Scusi, c'è la piazza qui vicino?": "pt-b-443-ex2",
    "Ho prenotato una camera doppia.": "pt-t-462-ex1",
    "Buonasera, ho prenotato una camera doppia.": "pt-t-462-ex2",
    "Provvederò a prenotare un tavolo.": "pt-p-437-ex1",
    "Certo, provvederò a prenotare un tavolo.": "pt-p-437-ex2",
    "C'è il duomo qui vicino?": "pt-b-444-ex1",
    "Scusi, c'è il duomo qui vicino?": "pt-b-444-ex2",
    "Ho prenotato una suite.": "pt-t-463-ex1",
    "Buonasera, ho prenotato una suite.": "pt-t-463-ex2",
    "Provvederò a modificare la prenotazione.": "pt-p-438-ex1",
    "Certo, provvederò a modificare la prenotazione.": "pt-p-438-ex2",
    "C'è il mercato qui vicino?": "pt-b-445-ex1",
    "Scusi, c'è il mercato qui vicino?": "pt-b-445-ex2",
    "Ho prenotato la colazione.": "pt-t-464-ex1",
    "Buonasera, ho prenotato la colazione.": "pt-t-464-ex2",
    "Provvederò a richiedere un rimborso.": "pt-p-439-ex1",
    "Certo, provvederò a richiedere un rimborso.": "pt-p-439-ex2",
    "C'è la spiaggia qui vicino?": "pt-b-446-ex1",
    "Scusi, c'è la spiaggia qui vicino?": "pt-b-446-ex2",
    "Ho prenotato il check-in.": "pt-t-465-ex1",
    "Buonasera, ho prenotato il check-in.": "pt-t-465-ex2",
    "Provvederò a presentare una proposta.": "pt-p-440-ex1",
    "Certo, provvederò a presentare una proposta.": "pt-p-440-ex2",
    "C'è il centro commerciale qui vicino?": "pt-b-447-ex1",
    "Scusi, c'è il centro commerciale qui vicino?": "pt-b-447-ex2",
    "Ho prenotato il check-out.": "pt-t-466-ex1",
    "Buonasera, ho prenotato il check-out.": "pt-t-466-ex2",
    "Provvederò a discutere il contratto.": "pt-p-441-ex1",
    "Certo, provvederò a discutere il contratto.": "pt-p-441-ex2",
    "C'è l'ospedale qui vicino?": "pt-b-448-ex1",
    "Scusi, c'è l'ospedale qui vicino?": "pt-b-448-ex2",
    "Ho prenotato la reception.": "pt-t-467-ex1",
    "Buonasera, ho prenotato la reception.": "pt-t-467-ex2",
    "Provvederò a confermare la consegna.": "pt-p-442-ex1",
    "Certo, provvederò a confermare la consegna.": "pt-p-442-ex2",
    "C'è la biblioteca qui vicino?": "pt-b-449-ex1",
    "Scusi, c'è la biblioteca qui vicino?": "pt-b-449-ex2",
    "Ho prenotato la chiave.": "pt-t-468-ex1",
    "Buonasera, ho prenotato la chiave.": "pt-t-468-ex2",
    "Provvederò a annullare l'ordine.": "pt-p-443-ex1",
    "Certo, provvederò a annullare l'ordine.": "pt-p-443-ex2",
    "C'è il cinema qui vicino?": "pt-b-450-ex1",
    "Scusi, c'è il cinema qui vicino?": "pt-b-450-ex2",
    "Ho prenotato una camera con vista.": "pt-t-469-ex1",
    "Buonasera, ho prenotato una camera con vista.": "pt-t-469-ex2",
    "Provvederò a spostare la scadenza.": "pt-p-444-ex1",
    "Certo, provvederò a spostare la scadenza.": "pt-p-444-ex2",
    "C'è il teatro qui vicino?": "pt-b-451-ex1",
    "Scusi, c'è il teatro qui vicino?": "pt-b-451-ex2",
    "Ho prenotato il passaporto.": "pt-t-470-ex1",
    "Buonasera, ho prenotato il passaporto.": "pt-t-470-ex2",
    "Provvederò a allegare i documenti.": "pt-p-445-ex1",
    "Certo, provvederò a allegare i documenti.": "pt-p-445-ex2",
    "C'è la stazione dei treni qui vicino?": "pt-b-452-ex1",
    "Scusi, c'è la stazione dei treni qui vicino?": "pt-b-452-ex2",
    "Ho prenotato la culla.": "pt-t-471-ex1",
    "Buonasera, ho prenotato la culla.": "pt-t-471-ex2",
    "Provvederò a fissare un incontro.": "pt-p-446-ex1",
    "Certo, provvederò a fissare un incontro.": "pt-p-446-ex2",
    "C'è l'aeroporto qui vicino?": "pt-b-453-ex1",
    "Scusi, c'è l'aeroporto qui vicino?": "pt-b-453-ex2",
    "Ho prenotato l'aria condizionata.": "pt-t-472-ex1",
    "Buonasera, ho prenotato l'aria condizionata.": "pt-t-472-ex2",
    "Provvederò a organizzare il viaggio.": "pt-p-447-ex1",
    "Certo, provvederò a organizzare il viaggio.": "pt-p-447-ex2",
    "C'è la chiesa qui vicino?": "pt-b-454-ex1",
    "Scusi, c'è la chiesa qui vicino?": "pt-b-454-ex2",
    "Ho prenotato il wifi.": "pt-t-473-ex1",
    "Buonasera, ho prenotato il wifi.": "pt-t-473-ex2",
    "Provvederò a verificare la disponibilità.": "pt-p-448-ex1",
    "Certo, provvederò a verificare la disponibilità.": "pt-p-448-ex2",
    "C'è il parco qui vicino?": "pt-b-455-ex1",
    "Scusi, c'è il parco qui vicino?": "pt-b-455-ex2",
    "Ho prenotato il parcheggio.": "pt-t-474-ex1",
    "Buonasera, ho prenotato il parcheggio.": "pt-t-474-ex2",
    "Provvederò a ottenere un rimborso.": "pt-p-449-ex1",
    "Certo, provvederò a ottenere un rimborso.": "pt-p-449-ex2",
    "C'è il ponte qui vicino?": "pt-b-456-ex1",
    "Scusi, c'è il ponte qui vicino?": "pt-b-456-ex2",
    "Ho prenotato la piscina.": "pt-t-475-ex1",
    "Buonasera, ho prenotato la piscina.": "pt-t-475-ex2",
    "Provvederò a avere un preventivo.": "pt-p-450-ex1",
    "Certo, provvederò a avere un preventivo.": "pt-p-450-ex2",
    "C'è il porto qui vicino?": "pt-b-457-ex1",
    "Scusi, c'è il porto qui vicino?": "pt-b-457-ex2",
    "Ho prenotato la palestra.": "pt-t-476-ex1",
    "Buonasera, ho prenotato la palestra.": "pt-t-476-ex2",
    "Provvederò a chiarire una richiesta.": "pt-p-451-ex1",
    "Certo, provvederò a chiarire una richiesta.": "pt-p-451-ex2",
    "C'è il panificio qui vicino?": "pt-b-458-ex1",
    "Scusi, c'è il panificio qui vicino?": "pt-b-458-ex2",
    "Ho prenotato il servizio in camera.": "pt-t-477-ex1",
    "Buonasera, ho prenotato il servizio in camera.": "pt-t-477-ex2",
    "Provvederò a confermare l'ordine.": "pt-p-452-ex1",
    "Certo, provvederò a confermare l'ordine.": "pt-p-452-ex2",
    "C'è la gelateria qui vicino?": "pt-b-459-ex1",
    "Scusi, c'è la gelateria qui vicino?": "pt-b-459-ex2",
    "Ho prenotato un asciugamano pulito.": "pt-t-478-ex1",
    "Buonasera, ho prenotato un asciugamano pulito.": "pt-t-478-ex2",
    "Provvederò a controllare lo stato dell'ordine.": "pt-p-453-ex1",
    "Certo, provvederò a controllare lo stato dell'ordine.": "pt-p-453-ex2",
    "C'è l'edicola qui vicino?": "pt-b-460-ex1",
    "Scusi, c'è l'edicola qui vicino?": "pt-b-460-ex2",
    "Ho prenotato una coperta in più.": "pt-t-479-ex1",
    "Buonasera, ho prenotato una coperta in più.": "pt-t-479-ex2",
    "Provvederò a lasciare un messaggio.": "pt-p-454-ex1",
    "Certo, provvederò a lasciare un messaggio.": "pt-p-454-ex2",
    "Questo è il libro.": "pt-b-461-ex1",
    "Ecco, questo è il libro.": "pt-b-461-ex2",
    "Ho prenotato la vista sul mare.": "pt-t-480-ex1",
    "Buonasera, ho prenotato la vista sul mare.": "pt-t-480-ex2",
    "Provvederò a programmare un colloquio.": "pt-p-455-ex1",
    "Certo, provvederò a programmare un colloquio.": "pt-p-455-ex2",
    "Questo è la chiave.": "pt-b-462-ex1",
    "Ecco, questo è la chiave.": "pt-b-462-ex2",
    "Ho prenotato il balcone.": "pt-t-481-ex1",
    "Buonasera, ho prenotato il balcone.": "pt-t-481-ex2",
    "Provvederò a cambiare la data.": "pt-p-456-ex1",
    "Certo, provvederò a cambiare la data.": "pt-p-456-ex2",
    "Questo è il telefono.": "pt-b-463-ex1",
    "Ecco, questo è il telefono.": "pt-b-463-ex2",
    "Ho prenotato il piano.": "pt-t-482-ex1",
    "Buonasera, ho prenotato il piano.": "pt-t-482-ex2",
    "Provvederò a iniziare una collaborazione.": "pt-p-457-ex1",
    "Certo, provvederò a iniziare una collaborazione.": "pt-p-457-ex2",
    "Questo è la borsa.": "pt-b-464-ex1",
    "Ecco, questo è la borsa.": "pt-b-464-ex2",
    "Ho prenotato l'ascensore.": "pt-t-483-ex1",
    "Buonasera, ho prenotato l'ascensore.": "pt-t-483-ex2",
    "Provvederò a prendere un appuntamento.": "pt-p-458-ex1",
    "Certo, provvederò a prendere un appuntamento.": "pt-p-458-ex2",
    "Questo è il portafoglio.": "pt-b-465-ex1",
    "Ecco, questo è il portafoglio.": "pt-b-465-ex2",
    "Ho prenotato la cassaforte.": "pt-t-484-ex1",
    "Buonasera, ho prenotato la cassaforte.": "pt-t-484-ex2",
    "Provvederò a pagare l'acconto.": "pt-p-459-ex1",
    "Certo, provvederò a pagare l'acconto.": "pt-p-459-ex2",
    "Questo è la bottiglia.": "pt-b-466-ex1",
    "Ecco, questo è la bottiglia.": "pt-b-466-ex2",
    "Ho prenotato la lavanderia.": "pt-t-485-ex1",
    "Buonasera, ho prenotato la lavanderia.": "pt-t-485-ex2",
    "Provvederò a ricevere un preventivo.": "pt-p-460-ex1",
    "Certo, provvederò a ricevere un preventivo.": "pt-p-460-ex2",
    "Questo è il bicchiere.": "pt-b-467-ex1",
    "Ecco, questo è il bicchiere.": "pt-b-467-ex2",
    "Ho prenotato un letto matrimoniale.": "pt-t-486-ex1",
    "Buonasera, ho prenotato un letto matrimoniale.": "pt-t-486-ex2",
    "Abbiamo deciso di confermare l'appuntamento.": "pt-p-461-ex1",
    "In riunione, abbiamo deciso di confermare l'appuntamento.": "pt-p-461-ex2",
    "Questo è il piatto.": "pt-b-468-ex1",
    "Ecco, questo è il piatto.": "pt-b-468-ex2",
    "Ho prenotato due letti singoli.": "pt-t-487-ex1",
    "Buonasera, ho prenotato due letti singoli.": "pt-t-487-ex2",
    "Abbiamo deciso di chiedere un preventivo.": "pt-p-462-ex1",
    "In riunione, abbiamo deciso di chiedere un preventivo.": "pt-p-462-ex2",
    "Questo è la forchetta.": "pt-b-469-ex1",
    "Ecco, questo è la forchetta.": "pt-b-469-ex2",
    "Ho prenotato il minibar.": "pt-t-488-ex1",
    "Buonasera, ho prenotato il minibar.": "pt-t-488-ex2",
    "Abbiamo deciso di organizzare una riunione.": "pt-p-463-ex1",
    "In riunione, abbiamo deciso di organizzare una riunione.": "pt-p-463-ex2",
    "Questo è il coltello.": "pt-b-470-ex1",
    "Ecco, questo è il coltello.": "pt-b-470-ex2",
    "Ho prenotato la doccia.": "pt-t-489-ex1",
    "Buonasera, ho prenotato la doccia.": "pt-t-489-ex2",
    "Abbiamo deciso di ringraziarla per la disponibilità.": "pt-p-464-ex1",
    "In riunione, abbiamo deciso di ringraziarla per la disponibilità.": "pt-p-464-ex2",
    "Questo è il cucchiaio.": "pt-b-471-ex1",
    "Ecco, questo è il cucchiaio.": "pt-b-471-ex2",
    "Ho prenotato un bagno privato.": "pt-t-490-ex1",
    "Buonasera, ho prenotato un bagno privato.": "pt-t-490-ex2",
    "Abbiamo deciso di inviare la fattura.": "pt-p-465-ex1",
    "In riunione, abbiamo deciso di inviare la fattura.": "pt-p-465-ex2",
    "Questo è la tazza.": "pt-b-472-ex1",
    "Ecco, questo è la tazza.": "pt-b-472-ex2",
    "Vorrei prenotare il menù.": "pt-t-492-ex1",
    "Buonasera, vorrei prenotare il menù.": "pt-t-492-ex2",
    "Abbiamo deciso di controllare i prezzi.": "pt-p-466-ex1",
    "In riunione, abbiamo deciso di controllare i prezzi.": "pt-p-466-ex2",
    "Questo è il biglietto.": "pt-b-473-ex1",
    "Ecco, questo è il biglietto.": "pt-b-473-ex2",
    "Vorrei prenotare il menù del giorno.": "pt-t-493-ex1",
    "Buonasera, vorrei prenotare il menù del giorno.": "pt-t-493-ex2",
    "Abbiamo deciso di prenotare un tavolo.": "pt-p-467-ex1",
    "In riunione, abbiamo deciso di prenotare un tavolo.": "pt-p-467-ex2",
    "Questo è la mappa.": "pt-b-474-ex1",
    "Ecco, questo è la mappa.": "pt-b-474-ex2",
    "Vorrei prenotare un antipasto.": "pt-t-494-ex1",
    "Buonasera, vorrei prenotare un antipasto.": "pt-t-494-ex2",
    "Abbiamo deciso di modificare la prenotazione.": "pt-p-468-ex1",
    "In riunione, abbiamo deciso di modificare la prenotazione.": "pt-p-468-ex2",
    "Questo è la giacca.": "pt-b-475-ex1",
    "Ecco, questo è la giacca.": "pt-b-475-ex2",
    "Vorrei prenotare il primo.": "pt-t-495-ex1",
    "Buonasera, vorrei prenotare il primo.": "pt-t-495-ex2",
    "Abbiamo deciso di richiedere un rimborso.": "pt-p-469-ex1",
    "In riunione, abbiamo deciso di richiedere un rimborso.": "pt-p-469-ex2",
    "Questo è l'ombrello.": "pt-b-476-ex1",
    "Ecco, questo è l'ombrello.": "pt-b-476-ex2",
    "Vorrei prenotare il secondo.": "pt-t-496-ex1",
    "Buonasera, vorrei prenotare il secondo.": "pt-t-496-ex2",
    "Abbiamo deciso di presentare una proposta.": "pt-p-470-ex1",
    "In riunione, abbiamo deciso di presentare una proposta.": "pt-p-470-ex2",
    "Questo è la penna.": "pt-b-477-ex1",
    "Ecco, questo è la penna.": "pt-b-477-ex2",
    "Vorrei prenotare il contorno.": "pt-t-497-ex1",
    "Buonasera, vorrei prenotare il contorno.": "pt-t-497-ex2",
    "Abbiamo deciso di discutere il contratto.": "pt-p-471-ex1",
    "In riunione, abbiamo deciso di discutere il contratto.": "pt-p-471-ex2",
    "Questo è il quaderno.": "pt-b-478-ex1",
    "Ecco, questo è il quaderno.": "pt-b-478-ex2",
    "Vorrei prenotare il dolce.": "pt-t-498-ex1",
    "Buonasera, vorrei prenotare il dolce.": "pt-t-498-ex2",
    "Abbiamo deciso di confermare la consegna.": "pt-p-472-ex1",
    "In riunione, abbiamo deciso di confermare la consegna.": "pt-p-472-ex2",
    "Questo è la sedia.": "pt-b-479-ex1",
    "Ecco, questo è la sedia.": "pt-b-479-ex2",
    "Vorrei prenotare il conto.": "pt-t-499-ex1",
    "Buonasera, vorrei prenotare il conto.": "pt-t-499-ex2",
    "Abbiamo deciso di annullare l'ordine.": "pt-p-473-ex1",
    "In riunione, abbiamo deciso di annullare l'ordine.": "pt-p-473-ex2",
    "Questo è il tavolo.": "pt-b-480-ex1",
    "Ecco, questo è il tavolo.": "pt-b-480-ex2",
    "Vorrei prenotare una bottiglia d'acqua.": "pt-t-500-ex1",
    "Buonasera, vorrei prenotare una bottiglia d'acqua.": "pt-t-500-ex2",
    "Abbiamo deciso di spostare la scadenza.": "pt-p-474-ex1",
    "In riunione, abbiamo deciso di spostare la scadenza.": "pt-p-474-ex2",
    "Questo è lo specchio.": "pt-b-481-ex1",
    "Ecco, questo è lo specchio.": "pt-b-481-ex2",
    "Vorrei prenotare il vino della casa.": "pt-t-501-ex1",
    "Buonasera, vorrei prenotare il vino della casa.": "pt-t-501-ex2",
    "Abbiamo deciso di allegare i documenti.": "pt-p-475-ex1",
    "In riunione, abbiamo deciso di allegare i documenti.": "pt-p-475-ex2",
    "Questo è l'asciugamano.": "pt-b-482-ex1",
    "Ecco, questo è l'asciugamano.": "pt-b-482-ex2",
    "Vorrei prenotare una birra alla spina.": "pt-t-502-ex1",
    "Buonasera, vorrei prenotare una birra alla spina.": "pt-t-502-ex2",
    "Abbiamo deciso di fissare un incontro.": "pt-p-476-ex1",
    "In riunione, abbiamo deciso di fissare un incontro.": "pt-p-476-ex2",
    "Questo è lo spazzolino.": "pt-b-483-ex1",
    "Ecco, questo è lo spazzolino.": "pt-b-483-ex2",
    "Vorrei prenotare un caffè.": "pt-t-503-ex1",
    "Buonasera, vorrei prenotare un caffè.": "pt-t-503-ex2",
    "Abbiamo deciso di organizzare il viaggio.": "pt-p-477-ex1",
    "In riunione, abbiamo deciso di organizzare il viaggio.": "pt-p-477-ex2",
    "Questo è la crema.": "pt-b-484-ex1",
    "Ecco, questo è la crema.": "pt-b-484-ex2",
    "Vorrei prenotare un amaro.": "pt-t-504-ex1",
    "Buonasera, vorrei prenotare un amaro.": "pt-t-504-ex2",
    "Abbiamo deciso di verificare la disponibilità.": "pt-p-478-ex1",
    "In riunione, abbiamo deciso di verificare la disponibilità.": "pt-p-478-ex2",
    "Questo è il caricatore.": "pt-b-485-ex1",
    "Ecco, questo è il caricatore.": "pt-b-485-ex2",
    "Vorrei prenotare un tavolo all'aperto.": "pt-t-506-ex1",
    "Buonasera, vorrei prenotare un tavolo all'aperto.": "pt-t-506-ex2",
    "Abbiamo deciso di ottenere un rimborso.": "pt-p-479-ex1",
    "In riunione, abbiamo deciso di ottenere un rimborso.": "pt-p-479-ex2",
    "Questo è le cuffie.": "pt-b-486-ex1",
    "Ecco, questo è le cuffie.": "pt-b-486-ex2",
    "Vorrei prenotare un tavolo vicino alla finestra.": "pt-t-507-ex1",
    "Buonasera, vorrei prenotare un tavolo vicino alla finestra.": "pt-t-507-ex2",
    "Abbiamo deciso di avere un preventivo.": "pt-p-480-ex1",
    "In riunione, abbiamo deciso di avere un preventivo.": "pt-p-480-ex2",
    "Questo è la pila.": "pt-b-487-ex1",
    "Ecco, questo è la pila.": "pt-b-487-ex2",
    "Vorrei prenotare il piatto del giorno.": "pt-t-508-ex1",
    "Buonasera, vorrei prenotare il piatto del giorno.": "pt-t-508-ex2",
    "Abbiamo deciso di chiarire una richiesta.": "pt-p-481-ex1",
    "In riunione, abbiamo deciso di chiarire una richiesta.": "pt-p-481-ex2",
    "Questo è il passaporto.": "pt-b-488-ex1",
    "Ecco, questo è il passaporto.": "pt-b-488-ex2",
    "Vorrei prenotare una porzione abbondante.": "pt-t-509-ex1",
    "Buonasera, vorrei prenotare una porzione abbondante.": "pt-t-509-ex2",
    "Abbiamo deciso di confermare l'ordine.": "pt-p-482-ex1",
    "In riunione, abbiamo deciso di confermare l'ordine.": "pt-p-482-ex2",
    "Questo è la valigia.": "pt-b-489-ex1",
    "Ecco, questo è la valigia.": "pt-b-489-ex2",
    "Vorrei prenotare un piatto senza glutine.": "pt-t-510-ex1",
    "Buonasera, vorrei prenotare un piatto senza glutine.": "pt-t-510-ex2",
    "Abbiamo deciso di controllare lo stato dell'ordine.": "pt-p-483-ex1",
    "In riunione, abbiamo deciso di controllare lo stato dell'ordine.": "pt-p-483-ex2",
    "Questo è la carta.": "pt-b-490-ex1",
    "Ecco, questo è la carta.": "pt-b-490-ex2",
    "Vorrei prenotare un piatto vegetariano.": "pt-t-511-ex1",
    "Buonasera, vorrei prenotare un piatto vegetariano.": "pt-t-511-ex2",
    "Abbiamo deciso di lasciare un messaggio.": "pt-p-484-ex1",
    "In riunione, abbiamo deciso di lasciare un messaggio.": "pt-p-484-ex2",
    "Quanto costa il libro?": "pt-b-491-ex1",
    "Scusi, quanto costa il libro?": "pt-b-491-ex2",
    "Vorrei prenotare una pizza margherita.": "pt-t-512-ex1",
    "Buonasera, vorrei prenotare una pizza margherita.": "pt-t-512-ex2",
    "Abbiamo deciso di programmare un colloquio.": "pt-p-485-ex1",
    "In riunione, abbiamo deciso di programmare un colloquio.": "pt-p-485-ex2",
    "Quanto costa la chiave?": "pt-b-492-ex1",
    "Scusi, quanto costa la chiave?": "pt-b-492-ex2",
    "Vorrei prenotare la pasta del giorno.": "pt-t-513-ex1",
    "Buonasera, vorrei prenotare la pasta del giorno.": "pt-t-513-ex2",
    "Abbiamo deciso di cambiare la data.": "pt-p-486-ex1",
    "In riunione, abbiamo deciso di cambiare la data.": "pt-p-486-ex2",
    "Quanto costa il telefono?": "pt-b-493-ex1",
    "Scusi, quanto costa il telefono?": "pt-b-493-ex2",
    "Vorrei prenotare un'insalata mista.": "pt-t-514-ex1",
    "Buonasera, vorrei prenotare un'insalata mista.": "pt-t-514-ex2",
    "Abbiamo deciso di iniziare una collaborazione.": "pt-p-487-ex1",
    "In riunione, abbiamo deciso di iniziare una collaborazione.": "pt-p-487-ex2",
    "Quanto costa la borsa?": "pt-b-494-ex1",
    "Scusi, quanto costa la borsa?": "pt-b-494-ex2",
    "Vorrei prenotare il pane.": "pt-t-515-ex1",
    "Buonasera, vorrei prenotare il pane.": "pt-t-515-ex2",
    "Abbiamo deciso di prendere un appuntamento.": "pt-p-488-ex1",
    "In riunione, abbiamo deciso di prendere un appuntamento.": "pt-p-488-ex2",
    "Quanto costa il portafoglio?": "pt-b-495-ex1",
    "Scusi, quanto costa il portafoglio?": "pt-b-495-ex2",
    "Vorrei prenotare l'olio d'oliva.": "pt-t-516-ex1",
    "Buonasera, vorrei prenotare l'olio d'oliva.": "pt-t-516-ex2",
    "Abbiamo deciso di pagare l'acconto.": "pt-p-489-ex1",
    "In riunione, abbiamo deciso di pagare l'acconto.": "pt-p-489-ex2",
    "Quanto costa la bottiglia?": "pt-b-496-ex1",
    "Scusi, quanto costa la bottiglia?": "pt-b-496-ex2",
    "Vorrei prenotare il parmigiano.": "pt-t-517-ex1",
    "Buonasera, vorrei prenotare il parmigiano.": "pt-t-517-ex2",
    "Abbiamo deciso di ricevere un preventivo.": "pt-p-490-ex1",
    "In riunione, abbiamo deciso di ricevere un preventivo.": "pt-p-490-ex2",
    "Quanto costa il bicchiere?": "pt-b-497-ex1",
    "Scusi, quanto costa il bicchiere?": "pt-b-497-ex2",
    "Vorrei prenotare il pepe.": "pt-t-518-ex1",
    "Buonasera, vorrei prenotare il pepe.": "pt-t-518-ex2",
    "Vorremmo confermare l'appuntamento.": "pt-p-491-ex1",
    "Buongiorno, vorremmo confermare l'appuntamento.": "pt-p-491-ex2",
    "Quanto costa il piatto?": "pt-b-498-ex1",
    "Scusi, quanto costa il piatto?": "pt-b-498-ex2",
    "Vorrei prenotare il sale.": "pt-t-519-ex1",
    "Buonasera, vorrei prenotare il sale.": "pt-t-519-ex2",
    "Vorremmo chiedere un preventivo.": "pt-p-492-ex1",
    "Buongiorno, vorremmo chiedere un preventivo.": "pt-p-492-ex2",
    "Quanto costa la forchetta?": "pt-b-499-ex1",
    "Scusi, quanto costa la forchetta?": "pt-b-499-ex2",
    "Vorrei prenotare una caraffa d'acqua.": "pt-t-520-ex1",
    "Buonasera, vorrei prenotare una caraffa d'acqua.": "pt-t-520-ex2",
    "Vorremmo organizzare una riunione.": "pt-p-493-ex1",
    "Buongiorno, vorremmo organizzare una riunione.": "pt-p-493-ex2",
    "Quanto costa il coltello?": "pt-b-500-ex1",
    "Scusi, quanto costa il coltello?": "pt-b-500-ex2",
    "Ho prenotato un tavolo per due.": "pt-t-521-ex1",
    "Buonasera, ho prenotato un tavolo per due.": "pt-t-521-ex2",
    "Vorremmo ringraziarla per la disponibilità.": "pt-p-494-ex1",
    "Buongiorno, vorremmo ringraziarla per la disponibilità.": "pt-p-494-ex2",
    "Quanto costa il cucchiaio?": "pt-b-501-ex1",
    "Scusi, quanto costa il cucchiaio?": "pt-b-501-ex2",
    "Ho prenotato il menù.": "pt-t-522-ex1",
    "Buonasera, ho prenotato il menù.": "pt-t-522-ex2",
    "Vorremmo inviare la fattura.": "pt-p-495-ex1",
    "Buongiorno, vorremmo inviare la fattura.": "pt-p-495-ex2",
    "Quanto costa la tazza?": "pt-b-502-ex1",
    "Scusi, quanto costa la tazza?": "pt-b-502-ex2",
    "Ho prenotato il menù del giorno.": "pt-t-523-ex1",
    "Buonasera, ho prenotato il menù del giorno.": "pt-t-523-ex2",
    "Vorremmo controllare i prezzi.": "pt-p-496-ex1",
    "Buongiorno, vorremmo controllare i prezzi.": "pt-p-496-ex2",
    "Domani quanto costa il biglietto?": "pt-b-503-ex1",
    "Scusi, quanto costa il biglietto?": "pt-b-503-ex2",
    "Ho prenotato un antipasto.": "pt-t-524-ex1",
    "Buonasera, ho prenotato un antipasto.": "pt-t-524-ex2",
    "Vorremmo prenotare un tavolo.": "pt-p-497-ex1",
    "Buongiorno, vorremmo prenotare un tavolo.": "pt-p-497-ex2",
    "Quanto costa la mappa?": "pt-b-504-ex1",
    "Scusi, quanto costa la mappa?": "pt-b-504-ex2",
    "Ho prenotato il primo.": "pt-t-525-ex1",
    "Buonasera, ho prenotato il primo.": "pt-t-525-ex2",
    "Vorremmo modificare la prenotazione.": "pt-p-498-ex1",
    "Buongiorno, vorremmo modificare la prenotazione.": "pt-p-498-ex2",
    "Quanto costa la giacca?": "pt-b-505-ex1",
    "Scusi, quanto costa la giacca?": "pt-b-505-ex2",
    "Ho prenotato il secondo.": "pt-t-526-ex1",
    "Buonasera, ho prenotato il secondo.": "pt-t-526-ex2",
    "Vorremmo richiedere un rimborso.": "pt-p-499-ex1",
    "Buongiorno, vorremmo richiedere un rimborso.": "pt-p-499-ex2",
    "Quanto costa l'ombrello?": "pt-b-506-ex1",
    "Scusi, quanto costa l'ombrello?": "pt-b-506-ex2",
    "Ho prenotato il contorno.": "pt-t-527-ex1",
    "Buonasera, ho prenotato il contorno.": "pt-t-527-ex2",
    "Vorremmo presentare una proposta.": "pt-p-500-ex1",
    "Buongiorno, vorremmo presentare una proposta.": "pt-p-500-ex2",
    "Quanto costa la penna?": "pt-b-507-ex1",
    "Scusi, quanto costa la penna?": "pt-b-507-ex2",
    "Ho prenotato il dolce.": "pt-t-528-ex1",
    "Buonasera, ho prenotato il dolce.": "pt-t-528-ex2",
    "Vorremmo discutere il contratto.": "pt-p-501-ex1",
    "Buongiorno, vorremmo discutere il contratto.": "pt-p-501-ex2",
    "Quanto costa il quaderno?": "pt-b-508-ex1",
    "Scusi, quanto costa il quaderno?": "pt-b-508-ex2",
    "Ho prenotato il conto.": "pt-t-529-ex1",
    "Buonasera, ho prenotato il conto.": "pt-t-529-ex2",
    "Vorremmo confermare la consegna.": "pt-p-502-ex1",
    "Buongiorno, vorremmo confermare la consegna.": "pt-p-502-ex2",
    "Quanto costa la sedia?": "pt-b-509-ex1",
    "Scusi, quanto costa la sedia?": "pt-b-509-ex2",
    "Ho prenotato una bottiglia d'acqua.": "pt-t-530-ex1",
    "Buonasera, ho prenotato una bottiglia d'acqua.": "pt-t-530-ex2",
    "Vorremmo annullare l'ordine.": "pt-p-503-ex1",
    "Buongiorno, vorremmo annullare l'ordine.": "pt-p-503-ex2",
    "Quanto costa il tavolo?": "pt-b-510-ex1",
    "Scusi, quanto costa il tavolo?": "pt-b-510-ex2",
    "Ho prenotato il vino della casa.": "pt-t-531-ex1",
    "Buonasera, ho prenotato il vino della casa.": "pt-t-531-ex2",
    "Vorremmo spostare la scadenza.": "pt-p-504-ex1",
    "Buongiorno, vorremmo spostare la scadenza.": "pt-p-504-ex2",
    "Quanto costa lo specchio?": "pt-b-511-ex1",
    "Scusi, quanto costa lo specchio?": "pt-b-511-ex2",
    "Ho prenotato una birra alla spina.": "pt-t-532-ex1",
    "Buonasera, ho prenotato una birra alla spina.": "pt-t-532-ex2",
    "Vorremmo allegare i documenti.": "pt-p-505-ex1",
    "Buongiorno, vorremmo allegare i documenti.": "pt-p-505-ex2",
    "Quanto costa l'asciugamano?": "pt-b-512-ex1",
    "Scusi, quanto costa l'asciugamano?": "pt-b-512-ex2",
    "Ho prenotato un caffè.": "pt-t-533-ex1",
    "Buonasera, ho prenotato un caffè.": "pt-t-533-ex2",
    "Vorremmo fissare un incontro.": "pt-p-506-ex1",
    "Buongiorno, vorremmo fissare un incontro.": "pt-p-506-ex2",
    "Quanto costa lo spazzolino?": "pt-b-513-ex1",
    "Scusi, quanto costa lo spazzolino?": "pt-b-513-ex2",
    "Ho prenotato un amaro.": "pt-t-534-ex1",
    "Buonasera, ho prenotato un amaro.": "pt-t-534-ex2",
    "Vorremmo organizzare il viaggio.": "pt-p-507-ex1",
    "Buongiorno, vorremmo organizzare il viaggio.": "pt-p-507-ex2",
    "Quanto costa la crema?": "pt-b-514-ex1",
    "Scusi, quanto costa la crema?": "pt-b-514-ex2",
    "Ho prenotato un tavolo per quattro.": "pt-t-535-ex1",
    "Buonasera, ho prenotato un tavolo per quattro.": "pt-t-535-ex2",
    "Vorremmo verificare la disponibilità.": "pt-p-508-ex1",
    "Buongiorno, vorremmo verificare la disponibilità.": "pt-p-508-ex2",
    "Quanto costa il caricatore?": "pt-b-515-ex1",
    "Scusi, quanto costa il caricatore?": "pt-b-515-ex2",
    "Ho prenotato un tavolo all'aperto.": "pt-t-536-ex1",
    "Buonasera, ho prenotato un tavolo all'aperto.": "pt-t-536-ex2",
    "Vorremmo ottenere un rimborso.": "pt-p-509-ex1",
    "Buongiorno, vorremmo ottenere un rimborso.": "pt-p-509-ex2",
    "Quanto costa le cuffie?": "pt-b-516-ex1",
    "Scusi, quanto costa le cuffie?": "pt-b-516-ex2",
    "Ho prenotato un tavolo vicino alla finestra.": "pt-t-537-ex1",
    "Buonasera, ho prenotato un tavolo vicino alla finestra.": "pt-t-537-ex2",
    "Vorremmo avere un preventivo.": "pt-p-510-ex1",
    "Buongiorno, vorremmo avere un preventivo.": "pt-p-510-ex2",
    "Quanto costa la pila?": "pt-b-517-ex1",
    "Scusi, quanto costa la pila?": "pt-b-517-ex2",
    "Ho prenotato il piatto del giorno.": "pt-t-538-ex1",
    "Buonasera, ho prenotato il piatto del giorno.": "pt-t-538-ex2",
    "Vorremmo chiarire una richiesta.": "pt-p-511-ex1",
    "Buongiorno, vorremmo chiarire una richiesta.": "pt-p-511-ex2",
    "Quanto costa il passaporto?": "pt-b-518-ex1",
    "Scusi, quanto costa il passaporto?": "pt-b-518-ex2",
    "Ho prenotato una porzione abbondante.": "pt-t-539-ex1",
    "Buonasera, ho prenotato una porzione abbondante.": "pt-t-539-ex2",
    "Vorremmo confermare l'ordine.": "pt-p-512-ex1",
    "Buongiorno, vorremmo confermare l'ordine.": "pt-p-512-ex2",
    "Quanto costa la valigia?": "pt-b-519-ex1",
    "Scusi, quanto costa la valigia?": "pt-b-519-ex2",
    "Ho prenotato un piatto senza glutine.": "pt-t-540-ex1",
    "Buonasera, ho prenotato un piatto senza glutine.": "pt-t-540-ex2",
    "Vorremmo controllare lo stato dell'ordine.": "pt-p-513-ex1",
    "Buongiorno, vorremmo controllare lo stato dell'ordine.": "pt-p-513-ex2",
    "Quanto costa la carta?": "pt-b-520-ex1",
    "Scusi, quanto costa la carta?": "pt-b-520-ex2",
    "Ho prenotato un piatto vegetariano.": "pt-t-541-ex1",
    "Buonasera, ho prenotato un piatto vegetariano.": "pt-t-541-ex2",
    "Vorremmo lasciare un messaggio.": "pt-p-514-ex1",
    "Buongiorno, vorremmo lasciare un messaggio.": "pt-p-514-ex2",
    "Non trovo il libro.": "pt-b-521-ex1",
    "Oggi non trovo il libro.": "pt-b-521-ex2",
    "Ho prenotato una pizza margherita.": "pt-t-542-ex1",
    "Buonasera, ho prenotato una pizza margherita.": "pt-t-542-ex2",
    "Vorremmo programmare un colloquio.": "pt-p-515-ex1",
    "Buongiorno, vorremmo programmare un colloquio.": "pt-p-515-ex2",
    "Non trovo la chiave.": "pt-b-522-ex1",
    "Oggi non trovo la chiave.": "pt-b-522-ex2",
    "Ho prenotato la pasta del giorno.": "pt-t-543-ex1",
    "Buonasera, ho prenotato la pasta del giorno.": "pt-t-543-ex2",
    "Vorremmo cambiare la data.": "pt-p-516-ex1",
    "Buongiorno, vorremmo cambiare la data.": "pt-p-516-ex2",
    "Non trovo il telefono.": "pt-b-523-ex1",
    "Oggi non trovo il telefono.": "pt-b-523-ex2",
    "Ho prenotato un'insalata mista.": "pt-t-544-ex1",
    "Buonasera, ho prenotato un'insalata mista.": "pt-t-544-ex2",
    "Vorremmo iniziare una collaborazione.": "pt-p-517-ex1",
    "Buongiorno, vorremmo iniziare una collaborazione.": "pt-p-517-ex2",
    "Non trovo la borsa.": "pt-b-524-ex1",
    "Oggi non trovo la borsa.": "pt-b-524-ex2",
    "Ho prenotato il pane.": "pt-t-545-ex1",
    "Buonasera, ho prenotato il pane.": "pt-t-545-ex2",
    "Vorremmo prendere un appuntamento.": "pt-p-518-ex1",
    "Buongiorno, vorremmo prendere un appuntamento.": "pt-p-518-ex2",
    "Non trovo il portafoglio.": "pt-b-525-ex1",
    "Oggi non trovo il portafoglio.": "pt-b-525-ex2",
    "Ho prenotato l'olio d'oliva.": "pt-t-546-ex1",
    "Buonasera, ho prenotato l'olio d'oliva.": "pt-t-546-ex2",
    "Vorremmo pagare l'acconto.": "pt-p-519-ex1",
    "Buongiorno, vorremmo pagare l'acconto.": "pt-p-519-ex2",
    "Non trovo la bottiglia.": "pt-b-526-ex1",
    "Oggi non trovo la bottiglia.": "pt-b-526-ex2",
    "Ho prenotato il parmigiano.": "pt-t-547-ex1",
    "Buonasera, ho prenotato il parmigiano.": "pt-t-547-ex2",
    "Vorremmo ricevere un preventivo.": "pt-p-520-ex1",
    "Buongiorno, vorremmo ricevere un preventivo.": "pt-p-520-ex2",
    "Non trovo il bicchiere.": "pt-b-527-ex1",
    "Oggi non trovo il bicchiere.": "pt-b-527-ex2",
    "Ho prenotato il pepe.": "pt-t-548-ex1",
    "Buonasera, ho prenotato il pepe.": "pt-t-548-ex2",
    "Siamo lieti di confermare l'appuntamento.": "pt-p-521-ex1",
    "Gentile cliente, siamo lieti di confermare l'appuntamento.": "pt-p-521-ex2",
    "Non trovo il piatto.": "pt-b-528-ex1",
    "Oggi non trovo il piatto.": "pt-b-528-ex2",
    "Ho prenotato il sale.": "pt-t-549-ex1",
    "Buonasera, ho prenotato il sale.": "pt-t-549-ex2",
    "Siamo lieti di chiedere un preventivo.": "pt-p-522-ex1",
    "Gentile cliente, siamo lieti di chiedere un preventivo.": "pt-p-522-ex2",
    "Non trovo la forchetta.": "pt-b-529-ex1",
    "Oggi non trovo la forchetta.": "pt-b-529-ex2",
    "Ho prenotato una caraffa d'acqua.": "pt-t-550-ex1",
    "Buonasera, ho prenotato una caraffa d'acqua.": "pt-t-550-ex2",
    "Siamo lieti di organizzare una riunione.": "pt-p-523-ex1",
    "Gentile cliente, siamo lieti di organizzare una riunione.": "pt-p-523-ex2",
    "Non trovo il coltello.": "pt-b-530-ex1",
    "Oggi non trovo il coltello.": "pt-b-530-ex2",
    "Vorrei una bottiglia d'acqua.": "pt-t-560-ex1",
    "Allora, vorrei una bottiglia d'acqua.": "pt-t-560-ex2",
    "Siamo lieti di ringraziarla per la disponibilità.": "pt-p-524-ex1",
    "Gentile cliente, siamo lieti di ringraziarla per la disponibilità.": "pt-p-524-ex2",
    "Non trovo il cucchiaio.": "pt-b-531-ex1",
    "Oggi non trovo il cucchiaio.": "pt-b-531-ex2",
    "Domani vorrei un caffè.": "pt-t-563-ex1",
    "Allora, vorrei un caffè.": "pt-t-563-ex2",
    "Siamo lieti di inviare la fattura.": "pt-p-525-ex1",
    "Gentile cliente, siamo lieti di inviare la fattura.": "pt-p-525-ex2",
    "Non trovo la tazza.": "pt-b-532-ex1",
    "Oggi non trovo la tazza.": "pt-b-532-ex2",
    "Vorrei un tavolo all'aperto.": "pt-t-566-ex1",
    "Allora, vorrei un tavolo all'aperto.": "pt-t-566-ex2",
    "Siamo lieti di controllare i prezzi.": "pt-p-526-ex1",
    "Gentile cliente, siamo lieti di controllare i prezzi.": "pt-p-526-ex2",
    "Non trovo il biglietto.": "pt-b-533-ex1",
    "Oggi non trovo il biglietto.": "pt-b-533-ex2",
    "Vorrei un'insalata mista.": "pt-t-574-ex1",
    "Allora, vorrei un'insalata mista.": "pt-t-574-ex2",
    "Siamo lieti di prenotare un tavolo.": "pt-p-527-ex1",
    "Gentile cliente, siamo lieti di prenotare un tavolo.": "pt-p-527-ex2",
    "Non trovo la mappa.": "pt-b-534-ex1",
    "Oggi non trovo la mappa.": "pt-b-534-ex2",
    "Vorrei l'olio d'oliva.": "pt-t-576-ex1",
    "Allora, vorrei l'olio d'oliva.": "pt-t-576-ex2",
    "Siamo lieti di modificare la prenotazione.": "pt-p-528-ex1",
    "Gentile cliente, siamo lieti di modificare la prenotazione.": "pt-p-528-ex2",
    "Non trovo la giacca.": "pt-b-535-ex1",
    "Oggi non trovo la giacca.": "pt-b-535-ex2",
    "Vorrei una caraffa d'acqua.": "pt-t-580-ex1",
    "Allora, vorrei una caraffa d'acqua.": "pt-t-580-ex2",
    "Siamo lieti di richiedere un rimborso.": "pt-p-529-ex1",
    "Gentile cliente, siamo lieti di richiedere un rimborso.": "pt-p-529-ex2",
    "Non trovo l'ombrello.": "pt-b-536-ex1",
    "Oggi non trovo l'ombrello.": "pt-b-536-ex2",
    "Potrei avere una bottiglia d'acqua?": "pt-t-590-ex1",
    "Scusi, potrei avere una bottiglia d'acqua?": "pt-t-590-ex2",
    "Siamo lieti di presentare una proposta.": "pt-p-530-ex1",
    "Gentile cliente, siamo lieti di presentare una proposta.": "pt-p-530-ex2",
    "Non trovo la penna.": "pt-b-537-ex1",
    "Oggi non trovo la penna.": "pt-b-537-ex2",
    "Potrei avere un tavolo all'aperto?": "pt-t-596-ex1",
    "Scusi, potrei avere un tavolo all'aperto?": "pt-t-596-ex2",
    "Siamo lieti di discutere il contratto.": "pt-p-531-ex1",
    "Gentile cliente, siamo lieti di discutere il contratto.": "pt-p-531-ex2",
    "Non trovo il quaderno.": "pt-b-538-ex1",
    "Oggi non trovo il quaderno.": "pt-b-538-ex2",
    "Potrei avere un'insalata mista?": "pt-t-604-ex1",
    "Scusi, potrei avere un'insalata mista?": "pt-t-604-ex2",
    "Siamo lieti di confermare la consegna.": "pt-p-532-ex1",
    "Gentile cliente, siamo lieti di confermare la consegna.": "pt-p-532-ex2",
    "Non trovo la sedia.": "pt-b-539-ex1",
    "Oggi non trovo la sedia.": "pt-b-539-ex2",
    "Potrei avere l'olio d'oliva?": "pt-t-606-ex1",
    "Scusi, potrei avere l'olio d'oliva?": "pt-t-606-ex2",
    "Siamo lieti di annullare l'ordine.": "pt-p-533-ex1",
    "Gentile cliente, siamo lieti di annullare l'ordine.": "pt-p-533-ex2",
    "Non trovo il tavolo.": "pt-b-540-ex1",
    "Oggi non trovo il tavolo.": "pt-b-540-ex2",
    "Potrei avere una caraffa d'acqua?": "pt-t-610-ex1",
    "Scusi, potrei avere una caraffa d'acqua?": "pt-t-610-ex2",
    "Siamo lieti di spostare la scadenza.": "pt-p-534-ex1",
    "Gentile cliente, siamo lieti di spostare la scadenza.": "pt-p-534-ex2",
    "Non trovo lo specchio.": "pt-b-541-ex1",
    "Oggi non trovo lo specchio.": "pt-b-541-ex2",
    "Il bagno è a destra.": "pt-t-611-ex1",
    "Scusi, il bagno è a destra.": "pt-t-611-ex2",
    "Siamo lieti di allegare i documenti.": "pt-p-535-ex1",
    "Gentile cliente, siamo lieti di allegare i documenti.": "pt-p-535-ex2",
    "Non trovo l'asciugamano.": "pt-b-542-ex1",
    "Oggi non trovo l'asciugamano.": "pt-b-542-ex2",
    "Il bagno è a sinistra.": "pt-t-612-ex1",
    "Scusi, il bagno è a sinistra.": "pt-t-612-ex2",
    "Siamo lieti di fissare un incontro.": "pt-p-536-ex1",
    "Gentile cliente, siamo lieti di fissare un incontro.": "pt-p-536-ex2",
    "Non trovo lo spazzolino.": "pt-b-543-ex1",
    "Oggi non trovo lo spazzolino.": "pt-b-543-ex2",
    "Il bagno è sempre dritto.": "pt-t-613-ex1",
    "Scusi, il bagno è sempre dritto.": "pt-t-613-ex2",
    "Siamo lieti di organizzare il viaggio.": "pt-p-537-ex1",
    "Gentile cliente, siamo lieti di organizzare il viaggio.": "pt-p-537-ex2",
    "Non trovo la crema.": "pt-b-544-ex1",
    "Oggi non trovo la crema.": "pt-b-544-ex2",
    "Il bagno è di fronte.": "pt-t-614-ex1",
    "Scusi, il bagno è di fronte.": "pt-t-614-ex2",
    "Siamo lieti di verificare la disponibilità.": "pt-p-538-ex1",
    "Gentile cliente, siamo lieti di verificare la disponibilità.": "pt-p-538-ex2",
    "Non trovo il caricatore.": "pt-b-545-ex1",
    "Oggi non trovo il caricatore.": "pt-b-545-ex2",
    "Il bagno è qui.": "pt-t-615-ex1",
    "Scusi, il bagno è qui.": "pt-t-615-ex2",
    "Siamo lieti di ottenere un rimborso.": "pt-p-539-ex1",
    "Gentile cliente, siamo lieti di ottenere un rimborso.": "pt-p-539-ex2",
    "Non trovo le cuffie.": "pt-b-546-ex1",
    "Oggi non trovo le cuffie.": "pt-b-546-ex2",
    "Il bagno è lì.": "pt-t-616-ex1",
    "Scusi, il bagno è lì.": "pt-t-616-ex2",
    "Siamo lieti di avere un preventivo.": "pt-p-540-ex1",
    "Gentile cliente, siamo lieti di avere un preventivo.": "pt-p-540-ex2",
    "Non trovo la pila.": "pt-b-547-ex1",
    "Oggi non trovo la pila.": "pt-b-547-ex2",
    "Il bagno è vicino.": "pt-t-617-ex1",
    "Scusi, il bagno è vicino.": "pt-t-617-ex2",
    "Siamo lieti di chiarire una richiesta.": "pt-p-541-ex1",
    "Gentile cliente, siamo lieti di chiarire una richiesta.": "pt-p-541-ex2",
    "Non trovo il passaporto.": "pt-b-548-ex1",
    "Oggi non trovo il passaporto.": "pt-b-548-ex2",
    "Il bagno è lontano.": "pt-t-618-ex1",
    "Scusi, il bagno è lontano.": "pt-t-618-ex2",
    "Siamo lieti di confermare l'ordine.": "pt-p-542-ex1",
    "Gentile cliente, siamo lieti di confermare l'ordine.": "pt-p-542-ex2",
    "Non trovo la valigia.": "pt-b-549-ex1",
    "Oggi non trovo la valigia.": "pt-b-549-ex2",
    "Il bagno è all'angolo.": "pt-t-619-ex1",
    "Scusi, il bagno è all'angolo.": "pt-t-619-ex2",
    "Siamo lieti di controllare lo stato dell'ordine.": "pt-p-543-ex1",
    "Gentile cliente, siamo lieti di controllare lo stato dell'ordine.": "pt-p-543-ex2",
    "Non trovo la carta.": "pt-b-550-ex1",
    "Oggi non trovo la carta.": "pt-b-550-ex2",
    "Il bagno è al semaforo.": "pt-t-620-ex1",
    "Scusi, il bagno è al semaforo.": "pt-t-620-ex2",
    "Siamo lieti di lasciare un messaggio.": "pt-p-544-ex1",
    "Gentile cliente, siamo lieti di lasciare un messaggio.": "pt-p-544-ex2",
    "Domani ho fame.": "pt-b-551-ex1",
    "Oggi ho fame.": "pt-b-551-ex2",
    "Il bagno è alla rotonda.": "pt-t-621-ex1",
    "Scusi, il bagno è alla rotonda.": "pt-t-621-ex2",
    "Siamo lieti di programmare un colloquio.": "pt-p-545-ex1",
    "Gentile cliente, siamo lieti di programmare un colloquio.": "pt-p-545-ex2",
    "Ho sete.": "pt-b-552-ex1",
    "Oggi ho sete.": "pt-b-552-ex2",
    "Il bagno è dopo il ponte.": "pt-t-622-ex1",
    "Scusi, il bagno è dopo il ponte.": "pt-t-622-ex2",
    "Siamo lieti di cambiare la data.": "pt-p-546-ex1",
    "Gentile cliente, siamo lieti di cambiare la data.": "pt-p-546-ex2",
    "Domani ho sonno.": "pt-b-553-ex1",
    "Oggi ho sonno.": "pt-b-553-ex2",
    "Il bagno è prima della piazza.": "pt-t-623-ex1",
    "Scusi, il bagno è prima della piazza.": "pt-t-623-ex2",
    "Siamo lieti di iniziare una collaborazione.": "pt-p-547-ex1",
    "Gentile cliente, siamo lieti di iniziare una collaborazione.": "pt-p-547-ex2",
    "Ho freddo.": "pt-b-554-ex1",
    "Oggi ho freddo.": "pt-b-554-ex2",
    "Ho caldo.": "pt-b-555-ex1",
    "Oggi ho caldo.": "pt-b-555-ex2",
    "Il bagno è in fondo.": "pt-t-624-ex1",
    "Scusi, il bagno è in fondo.": "pt-t-624-ex2",
    "Siamo lieti di prendere un appuntamento.": "pt-p-548-ex1",
    "Gentile cliente, siamo lieti di prendere un appuntamento.": "pt-p-548-ex2",
    "Ho paura.": "pt-b-556-ex1",
    "Oggi ho paura.": "pt-b-556-ex2",
    "Il bagno è a due passi.": "pt-t-625-ex1",
    "Scusi, il bagno è a due passi.": "pt-t-625-ex2",
    "Siamo lieti di pagare l'acconto.": "pt-p-549-ex1",
    "Gentile cliente, siamo lieti di pagare l'acconto.": "pt-p-549-ex2",
    "Ho fretta.": "pt-b-557-ex1",
    "Oggi ho fretta.": "pt-b-557-ex2",
    "Il bagno è dall'altra parte.": "pt-t-626-ex1",
    "Scusi, il bagno è dall'altra parte.": "pt-t-626-ex2",
    "Siamo lieti di ricevere un preventivo.": "pt-p-550-ex1",
    "Gentile cliente, siamo lieti di ricevere un preventivo.": "pt-p-550-ex2",
    "Ho ragione.": "pt-b-558-ex1",
    "Oggi ho ragione.": "pt-b-558-ex2",
    "Il bagno è verso il centro.": "pt-t-627-ex1",
    "Scusi, il bagno è verso il centro.": "pt-t-627-ex2",
    "Ho una riunione alle dieci.": "pt-p-551-ex1",
    "Oggi ho una riunione alle dieci.": "pt-p-551-ex2",
    "Ho bisogno.": "pt-b-559-ex1",
    "Oggi ho bisogno.": "pt-b-559-ex2",
    "Il bagno è fuori città.": "pt-t-628-ex1",
    "Scusi, il bagno è fuori città.": "pt-t-628-ex2",
    "Ho una presentazione alle dieci.": "pt-p-552-ex1",
    "Oggi ho una presentazione alle dieci.": "pt-p-552-ex2",
    "Ho voglia.": "pt-b-560-ex1",
    "Oggi ho voglia.": "pt-b-560-ex2",
    "Il bagno è a cinquanta metri.": "pt-t-629-ex1",
    "Scusi, il bagno è a cinquanta metri.": "pt-t-629-ex2",
    "Ho una consegna alle dieci.": "pt-p-553-ex1",
    "Oggi ho una consegna alle dieci.": "pt-p-553-ex2",
    "Ho nausea.": "pt-b-565-ex1",
    "Oggi ho nausea.": "pt-b-565-ex2",
    "Il bagno è a due minuti a piedi.": "pt-t-630-ex1",
    "Scusi, il bagno è a due minuti a piedi.": "pt-t-630-ex2",
    "Ho un appuntamento alle dieci.": "pt-p-554-ex1",
    "Oggi ho un appuntamento alle dieci.": "pt-p-554-ex2",
    "Ho tosse.": "pt-b-566-ex1",
    "Oggi ho tosse.": "pt-b-566-ex2",
    "Il bagno è di fianco.": "pt-t-631-ex1",
    "Scusi, il bagno è di fianco.": "pt-t-631-ex2",
    "Ho una chiamata alle dieci.": "pt-p-555-ex1",
    "Oggi ho una chiamata alle dieci.": "pt-p-555-ex2",
    "Ho febbre.": "pt-b-567-ex1",
    "Oggi ho febbre.": "pt-b-567-ex2",
    "Il bagno è accanto.": "pt-t-632-ex1",
    "Scusi, il bagno è accanto.": "pt-t-632-ex2",
    "Ho un colloquio alle dieci.": "pt-p-556-ex1",
    "Oggi ho un colloquio alle dieci.": "pt-p-556-ex2",
    "Ho allergia.": "pt-b-568-ex1",
    "Oggi ho allergia.": "pt-b-568-ex2",
    "Il bagno è dietro.": "pt-t-633-ex1",
    "Scusi, il bagno è dietro.": "pt-t-633-ex2",
    "Devo preparare una riunione.": "pt-p-557-ex1",
    "Oggi devo preparare una riunione.": "pt-p-557-ex2",
    "Ho influenza.": "pt-b-569-ex1",
    "Oggi ho influenza.": "pt-b-569-ex2",
    "Il bagno è in centro.": "pt-t-634-ex1",
    "Scusi, il bagno è in centro.": "pt-t-634-ex2",
    "Devo preparare un preventivo.": "pt-p-558-ex1",
    "Oggi devo preparare un preventivo.": "pt-p-558-ex2",
    "Ho raffreddore.": "pt-b-570-ex1",
    "Oggi ho raffreddore.": "pt-b-570-ex2",
    "Il bagno è in periferia.": "pt-t-635-ex1",
    "Scusi, il bagno è in periferia.": "pt-t-635-ex2",
    "Devo preparare un progetto.": "pt-p-559-ex1",
    "Oggi devo preparare un progetto.": "pt-p-559-ex2",
    "Ho stanchezza.": "pt-b-571-ex1",
    "Oggi ho stanchezza.": "pt-b-571-ex2",
    "Il bagno è in salita.": "pt-t-636-ex1",
    "Scusi, il bagno è in salita.": "pt-t-636-ex2",
    "Devo preparare un report.": "pt-p-560-ex1",
    "Oggi devo preparare un report.": "pt-p-560-ex2",
    "Ho ansia.": "pt-b-572-ex1",
    "Oggi ho ansia.": "pt-b-572-ex2",
    "Il bagno è in discesa.": "pt-t-637-ex1",
    "Scusi, il bagno è in discesa.": "pt-t-637-ex2",
    "Devo preparare una presentazione.": "pt-p-561-ex1",
    "Oggi devo preparare una presentazione.": "pt-p-561-ex2",
    "Ho stress.": "pt-b-573-ex1",
    "Oggi ho stress.": "pt-b-573-ex2",
    "Il bagno è al piano di sopra.": "pt-t-638-ex1",
    "Scusi, il bagno è al piano di sopra.": "pt-t-638-ex2",
    "Devo preparare una proposta.": "pt-p-562-ex1",
    "Oggi devo preparare una proposta.": "pt-p-562-ex2",
    "Ho pazienza.": "pt-b-574-ex1",
    "Oggi ho pazienza.": "pt-b-574-ex2",
    "Il bagno è al piano di sotto.": "pt-t-639-ex1",
    "Scusi, il bagno è al piano di sotto.": "pt-t-639-ex2",
    "Devo preparare una strategia.": "pt-p-563-ex1",
    "Oggi devo preparare una strategia.": "pt-p-563-ex2",
    "Ho fortuna.": "pt-b-575-ex1",
    "Oggi ho fortuna.": "pt-b-575-ex2",
    "Il bagno è qui vicino.": "pt-t-640-ex1",
    "Scusi, il bagno è qui vicino.": "pt-t-640-ex2",
    "Le ho inviato un'email.": "pt-p-564-ex1",
    "Ieri le ho inviato un'email.": "pt-p-564-ex2",
    "Ho sfortuna.": "pt-b-576-ex1",
    "Oggi ho sfortuna.": "pt-b-576-ex2",
    "Devo andare a destra.": "pt-t-641-ex1",
    "Scusi, devo andare a destra.": "pt-t-641-ex2",
    "Le ho inviato un contratto.": "pt-p-565-ex1",
    "Ieri le ho inviato un contratto.": "pt-p-565-ex2",
    "Ho coraggio.": "pt-b-577-ex1",
    "Oggi ho coraggio.": "pt-b-577-ex2",
    "Devo andare a sinistra.": "pt-t-642-ex1",
    "Scusi, devo andare a sinistra.": "pt-t-642-ex2",
    "Le ho inviato un preventivo.": "pt-p-566-ex1",
    "Ieri le ho inviato un preventivo.": "pt-p-566-ex2",
    "Ho tempo.": "pt-b-578-ex1",
    "Oggi ho tempo.": "pt-b-578-ex2",
    "Devo andare sempre dritto.": "pt-t-643-ex1",
    "Scusi, devo andare sempre dritto.": "pt-t-643-ex2",
    "Le ho inviato una fattura.": "pt-p-567-ex1",
    "Ieri le ho inviato una fattura.": "pt-p-567-ex2",
    "Ho lavoro.": "pt-b-579-ex1",
    "Oggi ho lavoro.": "pt-b-579-ex2",
    "Devo andare di fronte.": "pt-t-644-ex1",
    "Scusi, devo andare di fronte.": "pt-t-644-ex2",
    "Le ho inviato un messaggio.": "pt-p-568-ex1",
    "Ieri le ho inviato un messaggio.": "pt-p-568-ex2",
    "Ho soldi.": "pt-b-580-ex1",
    "Oggi ho soldi.": "pt-b-580-ex2",
    "Devo andare qui.": "pt-t-645-ex1",
    "Scusi, devo andare qui.": "pt-t-645-ex2",
    "Le ho inviato un allegato.": "pt-p-569-ex1",
    "Ieri le ho inviato un allegato.": "pt-p-569-ex2",
    "Non ho fame.": "pt-b-581-ex1",
    "Oggi non ho fame.": "pt-b-581-ex2",
    "Devo andare lì.": "pt-t-646-ex1",
    "Scusi, devo andare lì.": "pt-t-646-ex2",
    "Le ho inviato una proposta.": "pt-p-570-ex1",
    "Ieri le ho inviato una proposta.": "pt-p-570-ex2",
    "Non ho sete.": "pt-b-582-ex1",
    "Oggi non ho sete.": "pt-b-582-ex2",
    "Devo andare vicino.": "pt-t-647-ex1",
    "Scusi, devo andare vicino.": "pt-t-647-ex2",
    "Abbiamo ricevuto un'email.": "pt-p-571-ex1",
    "Oggi abbiamo ricevuto un'email.": "pt-p-571-ex2",
    "Non ho sonno.": "pt-b-583-ex1",
    "Oggi non ho sonno.": "pt-b-583-ex2",
    "Devo andare lontano.": "pt-t-648-ex1",
    "Scusi, devo andare lontano.": "pt-t-648-ex2",
    "Abbiamo ricevuto un contratto.": "pt-p-572-ex1",
    "Oggi abbiamo ricevuto un contratto.": "pt-p-572-ex2",
    "Non ho freddo.": "pt-b-584-ex1",
    "Oggi non ho freddo.": "pt-b-584-ex2",
    "Devo andare all'angolo.": "pt-t-649-ex1",
    "Scusi, devo andare all'angolo.": "pt-t-649-ex2",
    "Abbiamo ricevuto una fattura.": "pt-p-573-ex1",
    "Oggi abbiamo ricevuto una fattura.": "pt-p-573-ex2",
    "Non ho caldo.": "pt-b-585-ex1",
    "Oggi non ho caldo.": "pt-b-585-ex2",
    "Devo andare al semaforo.": "pt-t-650-ex1",
    "Scusi, devo andare al semaforo.": "pt-t-650-ex2",
    "Abbiamo ricevuto un ordine.": "pt-p-574-ex1",
    "Oggi abbiamo ricevuto un ordine.": "pt-p-574-ex2",
    "Non ho paura.": "pt-b-586-ex1",
    "Oggi non ho paura.": "pt-b-586-ex2",
    "Devo andare alla rotonda.": "pt-t-651-ex1",
    "Scusi, devo andare alla rotonda.": "pt-t-651-ex2",
    "Abbiamo ricevuto un pagamento.": "pt-p-575-ex1",
    "Oggi abbiamo ricevuto un pagamento.": "pt-p-575-ex2",
    "Non ho fretta.": "pt-b-587-ex1",
    "Oggi non ho fretta.": "pt-b-587-ex2",
    "Devo andare dopo il ponte.": "pt-t-652-ex1",
    "Scusi, devo andare dopo il ponte.": "pt-t-652-ex2",
    "Abbiamo ricevuto una richiesta.": "pt-p-576-ex1",
    "Oggi abbiamo ricevuto una richiesta.": "pt-p-576-ex2",
    "Non ho ragione.": "pt-b-588-ex1",
    "Oggi non ho ragione.": "pt-b-588-ex2",
    "Devo andare prima della piazza.": "pt-t-653-ex1",
    "Scusi, devo andare prima della piazza.": "pt-t-653-ex2",
    "Abbiamo ricevuto un allegato.": "pt-p-577-ex1",
    "Oggi abbiamo ricevuto un allegato.": "pt-p-577-ex2",
    "Non ho bisogno.": "pt-b-589-ex1",
    "Oggi non ho bisogno.": "pt-b-589-ex2",
    "Devo andare in fondo.": "pt-t-654-ex1",
    "Scusi, devo andare in fondo.": "pt-t-654-ex2",
    "Sto preparando una riunione.": "pt-p-578-ex1",
    "Adesso sto preparando una riunione.": "pt-p-578-ex2",
    "Non ho voglia.": "pt-b-590-ex1",
    "Oggi non ho voglia.": "pt-b-590-ex2",
    "Devo andare a due passi.": "pt-t-655-ex1",
    "Scusi, devo andare a due passi.": "pt-t-655-ex2",
    "Sto preparando un preventivo.": "pt-p-579-ex1",
    "Adesso sto preparando un preventivo.": "pt-p-579-ex2",
    "Non ho mal di testa.": "pt-b-591-ex1",
    "Oggi non ho mal di testa.": "pt-b-591-ex2",
    "Devo andare dall'altra parte.": "pt-t-656-ex1",
    "Scusi, devo andare dall'altra parte.": "pt-t-656-ex2",
    "Sto preparando un progetto.": "pt-p-580-ex1",
    "Adesso sto preparando un progetto.": "pt-p-580-ex2",
    "Non ho mal di gola.": "pt-b-592-ex1",
    "Oggi non ho mal di gola.": "pt-b-592-ex2",
    "Devo andare verso il centro.": "pt-t-657-ex1",
    "Scusi, devo andare verso il centro.": "pt-t-657-ex2",
    "Sto preparando un report.": "pt-p-581-ex1",
    "Adesso sto preparando un report.": "pt-p-581-ex2",
    "Non ho mal di pancia.": "pt-b-593-ex1",
    "Oggi non ho mal di pancia.": "pt-b-593-ex2",
    "Devo andare fuori città.": "pt-t-658-ex1",
    "Scusi, devo andare fuori città.": "pt-t-658-ex2",
    "Sto preparando una presentazione.": "pt-p-582-ex1",
    "Adesso sto preparando una presentazione.": "pt-p-582-ex2",
    "Non ho mal di schiena.": "pt-b-594-ex1",
    "Oggi non ho mal di schiena.": "pt-b-594-ex2",
    "Devo andare a cinquanta metri.": "pt-t-659-ex1",
    "Scusi, devo andare a cinquanta metri.": "pt-t-659-ex2",
    "Sto preparando una proposta.": "pt-p-583-ex1",
    "Adesso sto preparando una proposta.": "pt-p-583-ex2",
    "Non ho nausea.": "pt-b-595-ex1",
    "Oggi non ho nausea.": "pt-b-595-ex2",
    "Devo andare a due minuti a piedi.": "pt-t-660-ex1",
    "Scusi, devo andare a due minuti a piedi.": "pt-t-660-ex2",
    "Sto preparando una strategia.": "pt-p-584-ex1",
    "Adesso sto preparando una strategia.": "pt-p-584-ex2",
    "Non ho tosse.": "pt-b-596-ex1",
    "Oggi non ho tosse.": "pt-b-596-ex2",
    "Devo andare di fianco.": "pt-t-661-ex1",
    "Scusi, devo andare di fianco.": "pt-t-661-ex2",
    "Ho letto un'email.": "pt-p-585-ex1",
    "Ieri ho letto un'email.": "pt-p-585-ex2",
    "Non ho febbre.": "pt-b-597-ex1",
    "Oggi non ho febbre.": "pt-b-597-ex2",
    "Devo andare accanto.": "pt-t-662-ex1",
    "Scusi, devo andare accanto.": "pt-t-662-ex2",
    "Ho letto un contratto.": "pt-p-586-ex1",
    "Ieri ho letto un contratto.": "pt-p-586-ex2",
    "Non ho allergia.": "pt-b-598-ex1",
    "Oggi non ho allergia.": "pt-b-598-ex2",
    "Devo andare dietro.": "pt-t-663-ex1",
    "Scusi, devo andare dietro.": "pt-t-663-ex2",
    "Ho letto un report.": "pt-p-587-ex1",
    "Ieri ho letto un report.": "pt-p-587-ex2",
    "Non ho influenza.": "pt-b-599-ex1",
    "Oggi non ho influenza.": "pt-b-599-ex2",
    "Devo andare in centro.": "pt-t-664-ex1",
    "Scusi, devo andare in centro.": "pt-t-664-ex2",
    "Ho letto una richiesta.": "pt-p-588-ex1",
    "Ieri ho letto una richiesta.": "pt-p-588-ex2",
    "Non ho raffreddore.": "pt-b-600-ex1",
    "Oggi non ho raffreddore.": "pt-b-600-ex2",
    "Devo andare in periferia.": "pt-t-665-ex1",
    "Scusi, devo andare in periferia.": "pt-t-665-ex2",
    "Ho letto un messaggio.": "pt-p-589-ex1",
    "Ieri ho letto un messaggio.": "pt-p-589-ex2",
    "Non ho stanchezza.": "pt-b-601-ex1",
    "Oggi non ho stanchezza.": "pt-b-601-ex2",
    "Devo andare in salita.": "pt-t-666-ex1",
    "Scusi, devo andare in salita.": "pt-t-666-ex2",
    "Ho letto una proposta.": "pt-p-590-ex1",
    "Ieri ho letto una proposta.": "pt-p-590-ex2",
    "Non ho ansia.": "pt-b-602-ex1",
    "Oggi non ho ansia.": "pt-b-602-ex2",
    "Devo andare in discesa.": "pt-t-667-ex1",
    "Scusi, devo andare in discesa.": "pt-t-667-ex2",
    "Attendo un contratto.": "pt-p-591-ex1",
    "Certo, attendo un contratto.": "pt-p-591-ex2",
    "Non ho stress.": "pt-b-603-ex1",
    "Oggi non ho stress.": "pt-b-603-ex2",
    "Devo andare al piano di sopra.": "pt-t-668-ex1",
    "Scusi, devo andare al piano di sopra.": "pt-t-668-ex2",
    "Attendo un preventivo.": "pt-p-592-ex1",
    "Certo, attendo un preventivo.": "pt-p-592-ex2",
    "Non ho pazienza.": "pt-b-604-ex1",
    "Oggi non ho pazienza.": "pt-b-604-ex2",
    "Devo andare al piano di sotto.": "pt-t-669-ex1",
    "Scusi, devo andare al piano di sotto.": "pt-t-669-ex2",
    "Attendo un ordine.": "pt-p-593-ex1",
    "Certo, attendo un ordine.": "pt-p-593-ex2",
    "Non ho fortuna.": "pt-b-605-ex1",
    "Oggi non ho fortuna.": "pt-b-605-ex2",
    "Devo andare qui vicino.": "pt-t-670-ex1",
    "Scusi, devo andare qui vicino.": "pt-t-670-ex2",
    "Attendo una consegna.": "pt-p-594-ex1",
    "Certo, attendo una consegna.": "pt-p-594-ex2",
    "Non ho sfortuna.": "pt-b-606-ex1",
    "Oggi non ho sfortuna.": "pt-b-606-ex2",
    "Quindi devo andare a destra.": "pt-t-671-ex1",
    "Ah, quindi devo andare a destra.": "pt-t-671-ex2",
    "Attendo un pagamento.": "pt-p-595-ex1",
    "Certo, attendo un pagamento.": "pt-p-595-ex2",
    "Non ho coraggio.": "pt-b-607-ex1",
    "Oggi non ho coraggio.": "pt-b-607-ex2",
    "Quindi devo andare a sinistra.": "pt-t-672-ex1",
    "Ah, quindi devo andare a sinistra.": "pt-t-672-ex2",
    "Ho fissato una riunione per lunedì.": "pt-p-596-ex1",
    "Bene, ho fissato una riunione per lunedì.": "pt-p-596-ex2",
    "Domani non ho tempo.": "pt-b-608-ex1",
    "Oggi non ho tempo.": "pt-b-608-ex2",
    "Quindi devo andare sempre dritto.": "pt-t-673-ex1",
    "Ah, quindi devo andare sempre dritto.": "pt-t-673-ex2",
    "Ho fissato una consegna per lunedì.": "pt-p-597-ex1",
    "Bene, ho fissato una consegna per lunedì.": "pt-p-597-ex2",
    "Non ho lavoro.": "pt-b-609-ex1",
    "Oggi non ho lavoro.": "pt-b-609-ex2",
    "Quindi devo andare di fronte.": "pt-t-674-ex1",
    "Ah, quindi devo andare di fronte.": "pt-t-674-ex2",
    "Ho fissato un appuntamento per lunedì.": "pt-p-598-ex1",
    "Bene, ho fissato un appuntamento per lunedì.": "pt-p-598-ex2",
    "Non ho soldi.": "pt-b-610-ex1",
    "Oggi non ho soldi.": "pt-b-610-ex2",
    "Quindi devo andare qui.": "pt-t-675-ex1",
    "Ah, quindi devo andare qui.": "pt-t-675-ex2",
    "Ho fissato una chiamata per lunedì.": "pt-p-599-ex1",
    "Bene, ho fissato una chiamata per lunedì.": "pt-p-599-ex2",
    "Ho due anni.": "pt-b-611-ex1",
    "Oggi ho due anni.": "pt-b-611-ex2",
    "Quindi devo andare lì.": "pt-t-676-ex1",
    "Ah, quindi devo andare lì.": "pt-t-676-ex2",
    "Ho fissato un colloquio per lunedì.": "pt-p-600-ex1",
    "Bene, ho fissato un colloquio per lunedì.": "pt-p-600-ex2",
    "Ho tre anni.": "pt-b-612-ex1",
    "Oggi ho tre anni.": "pt-b-612-ex2",
    "Quindi devo andare vicino.": "pt-t-677-ex1",
    "Ah, quindi devo andare vicino.": "pt-t-677-ex2",
    "Possiamo fissare una riunione?": "pt-p-601-ex1",
    "Buongiorno, possiamo fissare una riunione?": "pt-p-601-ex2",
    "Ho quattro anni.": "pt-b-613-ex1",
    "Oggi ho quattro anni.": "pt-b-613-ex2",
    "Quindi devo andare lontano.": "pt-t-678-ex1",
    "Ah, quindi devo andare lontano.": "pt-t-678-ex2",
    "Possiamo fissare un appuntamento?": "pt-p-602-ex1",
    "Buongiorno, possiamo fissare un appuntamento?": "pt-p-602-ex2",
    "Ho cinque anni.": "pt-b-614-ex1",
    "Oggi ho cinque anni.": "pt-b-614-ex2",
    "Quindi devo andare all'angolo.": "pt-t-679-ex1",
    "Ah, quindi devo andare all'angolo.": "pt-t-679-ex2",
    "Possiamo fissare una chiamata?": "pt-p-603-ex1",
    "Buongiorno, possiamo fissare una chiamata?": "pt-p-603-ex2",
    "Ho sei anni.": "pt-b-615-ex1",
    "Oggi ho sei anni.": "pt-b-615-ex2",
    "Quindi devo andare al semaforo.": "pt-t-680-ex1",
    "Ah, quindi devo andare al semaforo.": "pt-t-680-ex2",
    "Possiamo fissare un colloquio?": "pt-p-604-ex1",
    "Buongiorno, possiamo fissare un colloquio?": "pt-p-604-ex2",
    "Ho sette anni.": "pt-b-616-ex1",
    "Oggi ho sette anni.": "pt-b-616-ex2",
    "Quindi devo andare alla rotonda.": "pt-t-681-ex1",
    "Ah, quindi devo andare alla rotonda.": "pt-t-681-ex2",
    "Le confermo una riunione.": "pt-p-605-ex1",
    "Bene, le confermo una riunione.": "pt-p-605-ex2",
    "Ho otto anni.": "pt-b-617-ex1",
    "Oggi ho otto anni.": "pt-b-617-ex2",
    "Quindi devo andare dopo il ponte.": "pt-t-682-ex1",
    "Ah, quindi devo andare dopo il ponte.": "pt-t-682-ex2",
    "Le confermo un contratto.": "pt-p-606-ex1",
    "Bene, le confermo un contratto.": "pt-p-606-ex2",
    "Ho nove anni.": "pt-b-618-ex1",
    "Oggi ho nove anni.": "pt-b-618-ex2",
    "Quindi devo andare prima della piazza.": "pt-t-683-ex1",
    "Ah, quindi devo andare prima della piazza.": "pt-t-683-ex2",
    "Le confermo un preventivo.": "pt-p-607-ex1",
    "Bene, le confermo un preventivo.": "pt-p-607-ex2",
    "Ho dieci anni.": "pt-b-619-ex1",
    "Oggi ho dieci anni.": "pt-b-619-ex2",
    "Quindi devo andare in fondo.": "pt-t-684-ex1",
    "Ah, quindi devo andare in fondo.": "pt-t-684-ex2",
    "Le confermo un ordine.": "pt-p-608-ex1",
    "Bene, le confermo un ordine.": "pt-p-608-ex2",
    "Ho undici anni.": "pt-b-620-ex1",
    "Oggi ho undici anni.": "pt-b-620-ex2",
    "Quindi devo andare a due passi.": "pt-t-685-ex1",
    "Ah, quindi devo andare a due passi.": "pt-t-685-ex2",
    "Le confermo una consegna.": "pt-p-609-ex1",
    "Bene, le confermo una consegna.": "pt-p-609-ex2",
    "Ho dodici anni.": "pt-b-621-ex1",
    "Oggi ho dodici anni.": "pt-b-621-ex2",
    "Quindi devo andare dall'altra parte.": "pt-t-686-ex1",
    "Ah, quindi devo andare dall'altra parte.": "pt-t-686-ex2",
    "Le confermo un pagamento.": "pt-p-610-ex1",
    "Bene, le confermo un pagamento.": "pt-p-610-ex2",
    "Ho tredici anni.": "pt-b-622-ex1",
    "Oggi ho tredici anni.": "pt-b-622-ex2",
    "Quindi devo andare verso il centro.": "pt-t-687-ex1",
    "Ah, quindi devo andare verso il centro.": "pt-t-687-ex2",
    "Le confermo una richiesta.": "pt-p-611-ex1",
    "Bene, le confermo una richiesta.": "pt-p-611-ex2",
    "Ho quattordici anni.": "pt-b-623-ex1",
    "Oggi ho quattordici anni.": "pt-b-623-ex2",
    "Quindi devo andare fuori città.": "pt-t-688-ex1",
    "Ah, quindi devo andare fuori città.": "pt-t-688-ex2",
    "Le confermo un appuntamento.": "pt-p-612-ex1",
    "Bene, le confermo un appuntamento.": "pt-p-612-ex2",
    "Ho quindici anni.": "pt-b-624-ex1",
    "Oggi ho quindici anni.": "pt-b-624-ex2",
    "Quindi devo andare a cinquanta metri.": "pt-t-689-ex1",
    "Ah, quindi devo andare a cinquanta metri.": "pt-t-689-ex2",
    "La contatto per confermare l'appuntamento.": "pt-p-613-ex1",
    "Gentile cliente, la contatto per confermare l'appuntamento.": "pt-p-613-ex2",
    "Ho sedici anni.": "pt-b-625-ex1",
    "Oggi ho sedici anni.": "pt-b-625-ex2",
    "Quindi devo andare a due minuti a piedi.": "pt-t-690-ex1",
    "Ah, quindi devo andare a due minuti a piedi.": "pt-t-690-ex2",
    "La contatto per chiedere un preventivo.": "pt-p-614-ex1",
    "Gentile cliente, la contatto per chiedere un preventivo.": "pt-p-614-ex2",
    "Ho diciassette anni.": "pt-b-626-ex1",
    "Oggi ho diciassette anni.": "pt-b-626-ex2",
    "Quindi devo andare di fianco.": "pt-t-691-ex1",
    "Ah, quindi devo andare di fianco.": "pt-t-691-ex2",
    "La contatto per organizzare una riunione.": "pt-p-615-ex1",
    "Gentile cliente, la contatto per organizzare una riunione.": "pt-p-615-ex2",
    "Ho diciotto anni.": "pt-b-627-ex1",
    "Oggi ho diciotto anni.": "pt-b-627-ex2",
    "Quindi devo andare accanto.": "pt-t-692-ex1",
    "Ah, quindi devo andare accanto.": "pt-t-692-ex2",
    "La contatto per ringraziarla per la disponibilità.": "pt-p-616-ex1",
    "Gentile cliente, la contatto per ringraziarla per la disponibilità.": "pt-p-616-ex2",
    "Ho diciannove anni.": "pt-b-628-ex1",
    "Oggi ho diciannove anni.": "pt-b-628-ex2",
    "Quindi devo andare dietro.": "pt-t-693-ex1",
    "Ah, quindi devo andare dietro.": "pt-t-693-ex2",
    "La contatto per inviare la fattura.": "pt-p-617-ex1",
    "Gentile cliente, la contatto per inviare la fattura.": "pt-p-617-ex2",
    "Ho venti anni.": "pt-b-629-ex1",
    "Oggi ho venti anni.": "pt-b-629-ex2",
    "Quindi devo andare in centro.": "pt-t-694-ex1",
    "Ah, quindi devo andare in centro.": "pt-t-694-ex2",
    "La contatto per controllare i prezzi.": "pt-p-618-ex1",
    "Gentile cliente, la contatto per controllare i prezzi.": "pt-p-618-ex2",
    "Ho ventuno anni.": "pt-b-630-ex1",
    "Oggi ho ventuno anni.": "pt-b-630-ex2",
    "Quindi devo andare in periferia.": "pt-t-695-ex1",
    "Ah, quindi devo andare in periferia.": "pt-t-695-ex2",
    "La contatto per prenotare un tavolo.": "pt-p-619-ex1",
    "Gentile cliente, la contatto per prenotare un tavolo.": "pt-p-619-ex2",
    "Ho ventidue anni.": "pt-b-631-ex1",
    "Oggi ho ventidue anni.": "pt-b-631-ex2",
    "Quindi devo andare in salita.": "pt-t-696-ex1",
    "Ah, quindi devo andare in salita.": "pt-t-696-ex2",
    "La contatto per modificare la prenotazione.": "pt-p-620-ex1",
    "Gentile cliente, la contatto per modificare la prenotazione.": "pt-p-620-ex2",
    "Ho venticinque anni.": "pt-b-632-ex1",
    "Oggi ho venticinque anni.": "pt-b-632-ex2",
    "Quindi devo andare in discesa.": "pt-t-697-ex1",
    "Ah, quindi devo andare in discesa.": "pt-t-697-ex2",
    "La contatto per richiedere un rimborso.": "pt-p-621-ex1",
    "Gentile cliente, la contatto per richiedere un rimborso.": "pt-p-621-ex2",
    "Ho trenta anni.": "pt-b-633-ex1",
    "Oggi ho trenta anni.": "pt-b-633-ex2",
    "Quindi devo andare al piano di sopra.": "pt-t-698-ex1",
    "Ah, quindi devo andare al piano di sopra.": "pt-t-698-ex2",
    "La contatto per presentare una proposta.": "pt-p-622-ex1",
    "Gentile cliente, la contatto per presentare una proposta.": "pt-p-622-ex2",
    "Ho trentacinque anni.": "pt-b-634-ex1",
    "Oggi ho trentacinque anni.": "pt-b-634-ex2",
    "Quindi devo andare al piano di sotto.": "pt-t-699-ex1",
    "Ah, quindi devo andare al piano di sotto.": "pt-t-699-ex2",
    "La contatto per discutere il contratto.": "pt-p-623-ex1",
    "Gentile cliente, la contatto per discutere il contratto.": "pt-p-623-ex2",
    "Ho quaranta anni.": "pt-b-635-ex1",
    "Oggi ho quaranta anni.": "pt-b-635-ex2",
    "Quindi devo andare qui vicino.": "pt-t-700-ex1",
    "Ah, quindi devo andare qui vicino.": "pt-t-700-ex2",
    "La contatto per confermare la consegna.": "pt-p-624-ex1",
    "Gentile cliente, la contatto per confermare la consegna.": "pt-p-624-ex2",
    "Ho cinquanta anni.": "pt-b-636-ex1",
    "Oggi ho cinquanta anni.": "pt-b-636-ex2",
    "L'autobus va a destra?": "pt-t-701-ex1",
    "Scusi, l'autobus va a destra?": "pt-t-701-ex2",
    "La contatto per annullare l'ordine.": "pt-p-625-ex1",
    "Gentile cliente, la contatto per annullare l'ordine.": "pt-p-625-ex2",
    "Ho sessanta anni.": "pt-b-637-ex1",
    "Oggi ho sessanta anni.": "pt-b-637-ex2",
    "L'autobus va a sinistra?": "pt-t-702-ex1",
    "Scusi, l'autobus va a sinistra?": "pt-t-702-ex2",
    "La contatto per spostare la scadenza.": "pt-p-626-ex1",
    "Gentile cliente, la contatto per spostare la scadenza.": "pt-p-626-ex2",
    "Ho settanta anni.": "pt-b-638-ex1",
    "Oggi ho settanta anni.": "pt-b-638-ex2",
    "L'autobus va sempre dritto?": "pt-t-703-ex1",
    "Scusi, l'autobus va sempre dritto?": "pt-t-703-ex2",
    "La contatto per allegare i documenti.": "pt-p-627-ex1",
    "Gentile cliente, la contatto per allegare i documenti.": "pt-p-627-ex2",
    "Ho ottanta anni.": "pt-b-639-ex1",
    "Oggi ho ottanta anni.": "pt-b-639-ex2",
    "L'autobus va di fronte?": "pt-t-704-ex1",
    "Scusi, l'autobus va di fronte?": "pt-t-704-ex2",
    "La contatto per fissare un incontro.": "pt-p-628-ex1",
    "Gentile cliente, la contatto per fissare un incontro.": "pt-p-628-ex2",
    "Ho cento anni.": "pt-b-640-ex1",
    "Oggi ho cento anni.": "pt-b-640-ex2",
    "L'autobus va qui?": "pt-t-705-ex1",
    "Scusi, l'autobus va qui?": "pt-t-705-ex2",
    "La contatto per organizzare il viaggio.": "pt-p-629-ex1",
    "Gentile cliente, la contatto per organizzare il viaggio.": "pt-p-629-ex2",
    "Vorrei un bicchiere d'acqua, per favore.": "pt-b-644-ex1",
    "Scusi, vorrei un bicchiere d'acqua, per favore.": "pt-b-644-ex2",
    "L'autobus va lì?": "pt-t-706-ex1",
    "Scusi, l'autobus va lì?": "pt-t-706-ex2",
    "La contatto per verificare la disponibilità.": "pt-p-630-ex1",
    "Gentile cliente, la contatto per verificare la disponibilità.": "pt-p-630-ex2",
    "Vorrei una birra, per favore.": "pt-b-645-ex1",
    "Scusi, vorrei una birra, per favore.": "pt-b-645-ex2",
    "L'autobus va vicino?": "pt-t-707-ex1",
    "Scusi, l'autobus va vicino?": "pt-t-707-ex2",
    "La contatto per ottenere un rimborso.": "pt-p-631-ex1",
    "Gentile cliente, la contatto per ottenere un rimborso.": "pt-p-631-ex2",
    "Vorrei un succo d'arancia, per favore.": "pt-b-646-ex1",
    "Scusi, vorrei un succo d'arancia, per favore.": "pt-b-646-ex2",
    "L'autobus va lontano?": "pt-t-708-ex1",
    "Scusi, l'autobus va lontano?": "pt-t-708-ex2",
    "La contatto per avere un preventivo.": "pt-p-632-ex1",
    "Gentile cliente, la contatto per avere un preventivo.": "pt-p-632-ex2",
    "Vorrei un bicchiere di vino, per favore.": "pt-b-648-ex1",
    "Scusi, vorrei un bicchiere di vino, per favore.": "pt-b-648-ex2",
    "L'autobus va all'angolo?": "pt-t-709-ex1",
    "Scusi, l'autobus va all'angolo?": "pt-t-709-ex2",
    "La contatto per chiarire una richiesta.": "pt-p-633-ex1",
    "Gentile cliente, la contatto per chiarire una richiesta.": "pt-p-633-ex2",
    "Vorrei una limonata, per favore.": "pt-b-649-ex1",
    "Scusi, vorrei una limonata, per favore.": "pt-b-649-ex2",
    "L'autobus va al semaforo?": "pt-t-710-ex1",
    "Scusi, l'autobus va al semaforo?": "pt-t-710-ex2",
    "La contatto per confermare l'ordine.": "pt-p-634-ex1",
    "Gentile cliente, la contatto per confermare l'ordine.": "pt-p-634-ex2",
    "Vorrei un'aranciata, per favore.": "pt-b-650-ex1",
    "Scusi, vorrei un'aranciata, per favore.": "pt-b-650-ex2",
    "L'autobus va alla rotonda?": "pt-t-711-ex1",
    "Scusi, l'autobus va alla rotonda?": "pt-t-711-ex2",
    "La contatto per controllare lo stato dell'ordine.": "pt-p-635-ex1",
    "Gentile cliente, la contatto per controllare lo stato dell'ordine.": "pt-p-635-ex2",
    "Vorrei un'acqua frizzante, per favore.": "pt-b-651-ex1",
    "Scusi, vorrei un'acqua frizzante, per favore.": "pt-b-651-ex2",
    "L'autobus va dopo il ponte?": "pt-t-712-ex1",
    "Scusi, l'autobus va dopo il ponte?": "pt-t-712-ex2",
    "La contatto per lasciare un messaggio.": "pt-p-636-ex1",
    "Gentile cliente, la contatto per lasciare un messaggio.": "pt-p-636-ex2",
    "Vorrei una spremuta, per favore.": "pt-b-653-ex1",
    "Scusi, vorrei una spremuta, per favore.": "pt-b-653-ex2",
    "L'autobus va prima della piazza?": "pt-t-713-ex1",
    "Scusi, l'autobus va prima della piazza?": "pt-t-713-ex2",
    "La contatto per programmare un colloquio.": "pt-p-637-ex1",
    "Gentile cliente, la contatto per programmare un colloquio.": "pt-p-637-ex2",
    "Vorrei un tè al limone, per favore.": "pt-b-654-ex1",
    "Scusi, vorrei un tè al limone, per favore.": "pt-b-654-ex2",
    "L'autobus va in fondo?": "pt-t-714-ex1",
    "Scusi, l'autobus va in fondo?": "pt-t-714-ex2",
    "La contatto per cambiare la data.": "pt-p-638-ex1",
    "Gentile cliente, la contatto per cambiare la data.": "pt-p-638-ex2",
    "Vorrei un gelato, per favore.": "pt-b-655-ex1",
    "Scusi, vorrei un gelato, per favore.": "pt-b-655-ex2",
    "L'autobus va a due passi?": "pt-t-715-ex1",
    "Scusi, l'autobus va a due passi?": "pt-t-715-ex2",
    "La contatto per iniziare una collaborazione.": "pt-p-639-ex1",
    "Gentile cliente, la contatto per iniziare una collaborazione.": "pt-p-639-ex2",
    "Vorrei una pizza, per favore.": "pt-b-657-ex1",
    "Scusi, vorrei una pizza, per favore.": "pt-b-657-ex2",
    "L'autobus va dall'altra parte?": "pt-t-716-ex1",
    "Scusi, l'autobus va dall'altra parte?": "pt-t-716-ex2",
    "La contatto per prendere un appuntamento.": "pt-p-640-ex1",
    "Gentile cliente, la contatto per prendere un appuntamento.": "pt-p-640-ex2",
    "Vorrei un piatto di pasta, per favore.": "pt-b-658-ex1",
    "Scusi, vorrei un piatto di pasta, per favore.": "pt-b-658-ex2",
    "L'autobus va verso il centro?": "pt-t-717-ex1",
    "Scusi, l'autobus va verso il centro?": "pt-t-717-ex2",
    "La contatto per pagare l'acconto.": "pt-p-641-ex1",
    "Gentile cliente, la contatto per pagare l'acconto.": "pt-p-641-ex2",
    "Vorrei un dolce, per favore.": "pt-b-659-ex1",
    "Scusi, vorrei un dolce, per favore.": "pt-b-659-ex2",
    "L'autobus va fuori città?": "pt-t-718-ex1",
    "Scusi, l'autobus va fuori città?": "pt-t-718-ex2",
    "La contatto per ricevere un preventivo.": "pt-p-642-ex1",
    "Gentile cliente, la contatto per ricevere un preventivo.": "pt-p-642-ex2",
    "Vorrei il conto, per favore.": "pt-b-660-ex1",
    "Scusi, vorrei il conto, per favore.": "pt-b-660-ex2",
    "L'autobus va a cinquanta metri?": "pt-t-719-ex1",
    "Scusi, l'autobus va a cinquanta metri?": "pt-t-719-ex2",
    "Ci vediamo oggi.": "pt-p-643-ex1",
    "Perfetto, ci vediamo oggi.": "pt-p-643-ex2",
    "Vorrei un cornetto, per favore.": "pt-b-661-ex1",
    "Scusi, vorrei un cornetto, per favore.": "pt-b-661-ex2",
    "L'autobus va a due minuti a piedi?": "pt-t-720-ex1",
    "Scusi, l'autobus va a due minuti a piedi?": "pt-t-720-ex2",
    "Ci vediamo domani.": "pt-p-644-ex1",
    "Perfetto, ci vediamo domani.": "pt-p-644-ex2",
    "Vorrei un toast, per favore.": "pt-b-663-ex1",
    "Scusi, vorrei un toast, per favore.": "pt-b-663-ex2",
    "L'autobus va di fianco?": "pt-t-721-ex1",
    "Scusi, l'autobus va di fianco?": "pt-t-721-ex2",
    "Ci vediamo dopodomani.": "pt-p-645-ex1",
    "Perfetto, ci vediamo dopodomani.": "pt-p-645-ex2",
    "Vorrei un primo, per favore.": "pt-b-664-ex1",
    "Scusi, vorrei un primo, per favore.": "pt-b-664-ex2",
    "L'autobus va accanto?": "pt-t-722-ex1",
    "Scusi, l'autobus va accanto?": "pt-t-722-ex2",
    "Ci vediamo stasera.": "pt-p-646-ex1",
    "Perfetto, ci vediamo stasera.": "pt-p-646-ex2",
    "Vorrei un secondo, per favore.": "pt-b-665-ex1",
    "Scusi, vorrei un secondo, per favore.": "pt-b-665-ex2",
    "L'autobus va dietro?": "pt-t-723-ex1",
    "Scusi, l'autobus va dietro?": "pt-t-723-ex2",
    "Ci vediamo stamattina.": "pt-p-647-ex1",
    "Perfetto, ci vediamo stamattina.": "pt-p-647-ex2",
    "Vorrei un contorno, per favore.": "pt-b-666-ex1",
    "Scusi, vorrei un contorno, per favore.": "pt-b-666-ex2",
    "L'autobus va in centro?": "pt-t-724-ex1",
    "Scusi, l'autobus va in centro?": "pt-t-724-ex2",
    "Ci vediamo questo pomeriggio.": "pt-p-648-ex1",
    "Perfetto, ci vediamo questo pomeriggio.": "pt-p-648-ex2",
    "Vorrei un'insalata, per favore.": "pt-b-667-ex1",
    "Scusi, vorrei un'insalata, per favore.": "pt-b-667-ex2",
    "L'autobus va in periferia?": "pt-t-725-ex1",
    "Scusi, l'autobus va in periferia?": "pt-t-725-ex2",
    "Ci vediamo questa settimana.": "pt-p-649-ex1",
    "Perfetto, ci vediamo questa settimana.": "pt-p-649-ex2",
    "Vorrei un'acqua naturale, per favore.": "pt-b-668-ex1",
    "Scusi, vorrei un'acqua naturale, per favore.": "pt-b-668-ex2",
    "L'autobus va in salita?": "pt-t-726-ex1",
    "Scusi, l'autobus va in salita?": "pt-t-726-ex2",
    "Ci vediamo questo fine settimana.": "pt-p-650-ex1",
    "Perfetto, ci vediamo questo fine settimana.": "pt-p-650-ex2",
    "Vorrei un vino rosso, per favore.": "pt-b-669-ex1",
    "Scusi, vorrei un vino rosso, per favore.": "pt-b-669-ex2",
    "L'autobus va in discesa?": "pt-t-727-ex1",
    "Scusi, l'autobus va in discesa?": "pt-t-727-ex2",
    "Ci vediamo lunedì.": "pt-p-651-ex1",
    "Perfetto, ci vediamo lunedì.": "pt-p-651-ex2",
    "Vorrei un prosecco, per favore.": "pt-b-670-ex1",
    "Scusi, vorrei un prosecco, per favore.": "pt-b-670-ex2",
    "L'autobus va al piano di sopra?": "pt-t-728-ex1",
    "Scusi, l'autobus va al piano di sopra?": "pt-t-728-ex2",
    "Ci vediamo martedì.": "pt-p-652-ex1",
    "Perfetto, ci vediamo martedì.": "pt-p-652-ex2",
    "Prendo un tè, grazie.": "pt-b-672-ex1",
    "Allora, prendo un tè, grazie.": "pt-b-672-ex2",
    "L'autobus va al piano di sotto?": "pt-t-729-ex1",
    "Scusi, l'autobus va al piano di sotto?": "pt-t-729-ex2",
    "Ci vediamo mercoledì.": "pt-p-653-ex1",
    "Perfetto, ci vediamo mercoledì.": "pt-p-653-ex2",
    "Prendo un bicchiere d'acqua, grazie.": "pt-b-674-ex1",
    "Allora, prendo un bicchiere d'acqua, grazie.": "pt-b-674-ex2",
    "L'autobus va qui vicino?": "pt-t-730-ex1",
    "Scusi, l'autobus va qui vicino?": "pt-t-730-ex2",
    "Ci vediamo giovedì.": "pt-p-654-ex1",
    "Perfetto, ci vediamo giovedì.": "pt-p-654-ex2",
    "Prendo una birra, grazie.": "pt-b-675-ex1",
    "Allora, prendo una birra, grazie.": "pt-b-675-ex2",
    "A che ora parte l'autobus?": "pt-t-731-ex1",
    "Scusi, a che ora parte l'autobus?": "pt-t-731-ex2",
    "Ci vediamo venerdì.": "pt-p-655-ex1",
    "Perfetto, ci vediamo venerdì.": "pt-p-655-ex2",
    "Prendo un succo d'arancia, grazie.": "pt-b-676-ex1",
    "Allora, prendo un succo d'arancia, grazie.": "pt-b-676-ex2",
    "A che ora parte l'aereo?": "pt-t-736-ex1",
    "Scusi, a che ora parte l'aereo?": "pt-t-736-ex2",
    "Ci vediamo sabato.": "pt-p-656-ex1",
    "Perfetto, ci vediamo sabato.": "pt-p-656-ex2",
    "Prendo una cioccolata calda, grazie.": "pt-b-677-ex1",
    "Allora, prendo una cioccolata calda, grazie.": "pt-b-677-ex2",
    "A che ora parte il pullman notturno?": "pt-t-745-ex1",
    "Scusi, a che ora parte il pullman notturno?": "pt-t-745-ex2",
    "Ci vediamo domenica.": "pt-p-657-ex1",
    "Perfetto, ci vediamo domenica.": "pt-p-657-ex2",
    "Prendo un bicchiere di vino, grazie.": "pt-b-678-ex1",
    "Allora, prendo un bicchiere di vino, grazie.": "pt-b-678-ex2",
    "Dov'è l'autobus?": "pt-t-746-ex1",
    "Scusi, dov'è l'autobus?": "pt-t-746-ex2",
    "Ci vediamo più tardi.": "pt-p-658-ex1",
    "Perfetto, ci vediamo più tardi.": "pt-p-658-ex2",
    "Prendo una limonata, grazie.": "pt-b-679-ex1",
    "Allora, prendo una limonata, grazie.": "pt-b-679-ex2",
    "Dov'è il treno?": "pt-t-747-ex1",
    "Scusi, dov'è il treno?": "pt-t-747-ex2",
    "Ci vediamo presto.": "pt-p-659-ex1",
    "Perfetto, ci vediamo presto.": "pt-p-659-ex2",
    "Prendo un'aranciata, grazie.": "pt-b-680-ex1",
    "Allora, prendo un'aranciata, grazie.": "pt-b-680-ex2",
    "Dov'è la metro?": "pt-t-748-ex1",
    "Scusi, dov'è la metro?": "pt-t-748-ex2",
    "Ci vediamo alle otto.": "pt-p-660-ex1",
    "Perfetto, ci vediamo alle otto.": "pt-p-660-ex2",
    "Prendo un'acqua frizzante, grazie.": "pt-b-681-ex1",
    "Allora, prendo un'acqua frizzante, grazie.": "pt-b-681-ex2",
    "Dov'è il tram?": "pt-t-749-ex1",
    "Scusi, dov'è il tram?": "pt-t-749-ex2",
    "Ci vediamo alle nove.": "pt-p-661-ex1",
    "Perfetto, ci vediamo alle nove.": "pt-p-661-ex2",
    "Prendo un caffè macchiato, grazie.": "pt-b-682-ex1",
    "Allora, prendo un caffè macchiato, grazie.": "pt-b-682-ex2",
    "Dov'è il taxi?": "pt-t-750-ex1",
    "Scusi, dov'è il taxi?": "pt-t-750-ex2",
    "Ci vediamo alle dieci.": "pt-p-662-ex1",
    "Perfetto, ci vediamo alle dieci.": "pt-p-662-ex2",
    "Prendo una spremuta, grazie.": "pt-b-683-ex1",
    "Allora, prendo una spremuta, grazie.": "pt-b-683-ex2",
    "Dov'è l'aereo?": "pt-t-751-ex1",
    "Scusi, dov'è l'aereo?": "pt-t-751-ex2",
    "Ci vediamo a mezzogiorno.": "pt-p-663-ex1",
    "Perfetto, ci vediamo a mezzogiorno.": "pt-p-663-ex2",
    "Prendo un panino, grazie.": "pt-b-686-ex1",
    "Allora, prendo un panino, grazie.": "pt-b-686-ex2",
    "Dov'è la nave?": "pt-t-752-ex1",
    "Scusi, dov'è la nave?": "pt-t-752-ex2",
    "Ci vediamo a mezzanotte.": "pt-p-664-ex1",
    "Perfetto, ci vediamo a mezzanotte.": "pt-p-664-ex2",
    "Prendo un piatto di pasta, grazie.": "pt-b-688-ex1",
    "Allora, prendo un piatto di pasta, grazie.": "pt-b-688-ex2",
    "Dov'è il traghetto?": "pt-t-753-ex1",
    "Scusi, dov'è il traghetto?": "pt-t-753-ex2",
    "Ci vediamo ogni giorno.": "pt-p-665-ex1",
    "Perfetto, ci vediamo ogni giorno.": "pt-p-665-ex2",
    "Prendo un dolce, grazie.": "pt-b-689-ex1",
    "Allora, prendo un dolce, grazie.": "pt-b-689-ex2",
    "Dov'è la bicicletta?": "pt-t-754-ex1",
    "Scusi, dov'è la bicicletta?": "pt-t-754-ex2",
    "Ci vediamo ogni mattina.": "pt-p-666-ex1",
    "Perfetto, ci vediamo ogni mattina.": "pt-p-666-ex2",
    "Prendo il conto, grazie.": "pt-b-690-ex1",
    "Allora, prendo il conto, grazie.": "pt-b-690-ex2",
    "Dov'è lo scooter?": "pt-t-755-ex1",
    "Scusi, dov'è lo scooter?": "pt-t-755-ex2",
    "Ci vediamo ogni sera.": "pt-p-667-ex1",
    "Perfetto, ci vediamo ogni sera.": "pt-p-667-ex2",
    "Prendo un cornetto, grazie.": "pt-b-691-ex1",
    "Allora, prendo un cornetto, grazie.": "pt-b-691-ex2",
    "Dov'è la macchina?": "pt-t-756-ex1",
    "Scusi, dov'è la macchina?": "pt-t-756-ex2",
    "Ci vediamo una volta a settimana.": "pt-p-668-ex1",
    "Perfetto, ci vediamo una volta a settimana.": "pt-p-668-ex2",
    "Prendo una brioche, grazie.": "pt-b-692-ex1",
    "Allora, prendo una brioche, grazie.": "pt-b-692-ex2",
    "Dov'è il pullman?": "pt-t-757-ex1",
    "Scusi, dov'è il pullman?": "pt-t-757-ex2",
    "Ci vediamo due volte al mese.": "pt-p-669-ex1",
    "Perfetto, ci vediamo due volte al mese.": "pt-p-669-ex2",
    "Prendo un toast, grazie.": "pt-b-693-ex1",
    "Allora, prendo un toast, grazie.": "pt-b-693-ex2",
    "Dov'è la metropolitana?": "pt-t-758-ex1",
    "Scusi, dov'è la metropolitana?": "pt-t-758-ex2",
    "Ci vediamo quest'anno.": "pt-p-670-ex1",
    "Perfetto, ci vediamo quest'anno.": "pt-p-670-ex2",
    "Prendo un primo, grazie.": "pt-b-694-ex1",
    "Allora, prendo un primo, grazie.": "pt-b-694-ex2",
    "Dov'è il volo?": "pt-t-759-ex1",
    "Scusi, dov'è il volo?": "pt-t-759-ex2",
    "Ci vediamo l'anno prossimo.": "pt-p-671-ex1",
    "Perfetto, ci vediamo l'anno prossimo.": "pt-p-671-ex2",
    "Prendo un secondo, grazie.": "pt-b-695-ex1",
    "Allora, prendo un secondo, grazie.": "pt-b-695-ex2",
    "Dov'è il biglietto del treno?": "pt-t-760-ex1",
    "Scusi, dov'è il biglietto del treno?": "pt-t-760-ex2",
    "Ci vediamo il mese prossimo.": "pt-p-672-ex1",
    "Perfetto, ci vediamo il mese prossimo.": "pt-p-672-ex2",
    "Prendo un contorno, grazie.": "pt-b-696-ex1",
    "Allora, prendo un contorno, grazie.": "pt-b-696-ex2",
    "Dov'è il binario?": "pt-t-761-ex1",
    "Scusi, dov'è il binario?": "pt-t-761-ex2",
    "La richiamo oggi.": "pt-p-673-ex1",
    "Certo, la richiamo oggi.": "pt-p-673-ex2",
    "Prendo un'insalata, grazie.": "pt-b-697-ex1",
    "Allora, prendo un'insalata, grazie.": "pt-b-697-ex2",
    "Dov'è la fermata?": "pt-t-762-ex1",
    "Scusi, dov'è la fermata?": "pt-t-762-ex2",
    "La richiamo domani.": "pt-p-674-ex1",
    "Certo, la richiamo domani.": "pt-p-674-ex2",
    "Prendo un'acqua naturale, grazie.": "pt-b-698-ex1",
    "Allora, prendo un'acqua naturale, grazie.": "pt-b-698-ex2",
    "Dov'è la corriera?": "pt-t-763-ex1",
    "Scusi, dov'è la corriera?": "pt-t-763-ex2",
    "La richiamo dopodomani.": "pt-p-675-ex1",
    "Certo, la richiamo dopodomani.": "pt-p-675-ex2",
    "Prendo un vino rosso, grazie.": "pt-b-699-ex1",
    "Allora, prendo un vino rosso, grazie.": "pt-b-699-ex2",
    "Dov'è il treno regionale?": "pt-t-764-ex1",
    "Scusi, dov'è il treno regionale?": "pt-t-764-ex2",
    "La richiamo stasera.": "pt-p-676-ex1",
    "Certo, la richiamo stasera.": "pt-p-676-ex2",
    "Prendo un prosecco, grazie.": "pt-b-700-ex1",
    "Allora, prendo un prosecco, grazie.": "pt-b-700-ex2",
    "Dov'è il vaporetto?": "pt-t-765-ex1",
    "Scusi, dov'è il vaporetto?": "pt-t-765-ex2",
    "La richiamo stamattina.": "pt-p-677-ex1",
    "Certo, la richiamo stamattina.": "pt-p-677-ex2",
    "Domani vado a Roma.": "pt-b-701-ex1",
    "Stasera vado a Roma.": "pt-b-701-ex2",
    "Dov'è il benzinaio?": "pt-t-766-ex1",
    "Scusi, dov'è il benzinaio?": "pt-t-766-ex2",
    "La richiamo questo pomeriggio.": "pt-p-678-ex1",
    "Certo, la richiamo questo pomeriggio.": "pt-p-678-ex2",
    "Vado a Milano.": "pt-b-702-ex1",
    "Domani vado a Milano.": "pt-b-702-ex2",
    "Dov'è il pullman notturno?": "pt-t-767-ex1",
    "Scusi, dov'è il pullman notturno?": "pt-t-767-ex2",
    "La richiamo questa settimana.": "pt-p-679-ex1",
    "Certo, la richiamo questa settimana.": "pt-p-679-ex2",
    "Vado a Napoli.": "pt-b-703-ex1",
    "Domani vado a Napoli.": "pt-b-703-ex2",
    "Dov'è l'autostrada?": "pt-t-768-ex1",
    "Scusi, dov'è l'autostrada?": "pt-t-768-ex2",
    "La richiamo questo fine settimana.": "pt-p-680-ex1",
    "Certo, la richiamo questo fine settimana.": "pt-p-680-ex2",
    "Vado a Firenze.": "pt-b-704-ex1",
    "Domani vado a Firenze.": "pt-b-704-ex2",
    "Dov'è il pedaggio?": "pt-t-769-ex1",
    "Scusi, dov'è il pedaggio?": "pt-t-769-ex2",
    "La richiamo lunedì.": "pt-p-681-ex1",
    "Certo, la richiamo lunedì.": "pt-p-681-ex2",
    "Vado a Venezia.": "pt-b-705-ex1",
    "Domani vado a Venezia.": "pt-b-705-ex2",
    "Dov'è la patente?": "pt-t-770-ex1",
    "Scusi, dov'è la patente?": "pt-t-770-ex2",
    "La richiamo martedì.": "pt-p-682-ex1",
    "Certo, la richiamo martedì.": "pt-p-682-ex2",
    "Vado a Torino.": "pt-b-706-ex1",
    "Domani vado a Torino.": "pt-b-706-ex2",
    "Dov'è la carta d'imbarco?": "pt-t-771-ex1",
    "Scusi, dov'è la carta d'imbarco?": "pt-t-771-ex2",
    "La richiamo mercoledì.": "pt-p-683-ex1",
    "Certo, la richiamo mercoledì.": "pt-p-683-ex2",
    "Vado a Bologna.": "pt-b-707-ex1",
    "Domani vado a Bologna.": "pt-b-707-ex2",
    "Dov'è il bagaglio?": "pt-t-772-ex1",
    "Scusi, dov'è il bagaglio?": "pt-t-772-ex2",
    "La richiamo giovedì.": "pt-p-684-ex1",
    "Certo, la richiamo giovedì.": "pt-p-684-ex2",
    "Vado a Palermo.": "pt-b-708-ex1",
    "Domani vado a Palermo.": "pt-b-708-ex2",
    "Dov'è il posto?": "pt-t-773-ex1",
    "Scusi, dov'è il posto?": "pt-t-773-ex2",
    "La richiamo venerdì.": "pt-p-685-ex1",
    "Certo, la richiamo venerdì.": "pt-p-685-ex2",
    "Vado a Genova.": "pt-b-709-ex1",
    "Domani vado a Genova.": "pt-b-709-ex2",
    "Dov'è il ritardo?": "pt-t-774-ex1",
    "Scusi, dov'è il ritardo?": "pt-t-774-ex2",
    "La richiamo sabato.": "pt-p-686-ex1",
    "Certo, la richiamo sabato.": "pt-p-686-ex2",
    "Vado a Verona.": "pt-b-710-ex1",
    "Domani vado a Verona.": "pt-b-710-ex2",
    "Dov'è la coincidenza?": "pt-t-775-ex1",
    "Scusi, dov'è la coincidenza?": "pt-t-775-ex2",
    "La richiamo domenica.": "pt-p-687-ex1",
    "Certo, la richiamo domenica.": "pt-p-687-ex2",
    "Vado a Pisa.": "pt-b-711-ex1",
    "Domani vado a Pisa.": "pt-b-711-ex2",
    "Quanto costa l'autobus?": "pt-t-776-ex1",
    "Scusi, quanto costa l'autobus?": "pt-t-776-ex2",
    "La richiamo più tardi.": "pt-p-688-ex1",
    "Certo, la richiamo più tardi.": "pt-p-688-ex2",
    "Vado a Siena.": "pt-b-712-ex1",
    "Domani vado a Siena.": "pt-b-712-ex2",
    "Quanto costa l'aereo?": "pt-t-781-ex1",
    "Scusi, quanto costa l'aereo?": "pt-t-781-ex2",
    "La richiamo presto.": "pt-p-689-ex1",
    "Certo, la richiamo presto.": "pt-p-689-ex2",
    "Vado a Bari.": "pt-b-713-ex1",
    "Domani vado a Bari.": "pt-b-713-ex2",
    "Quanto costa il pullman notturno?": "pt-t-797-ex1",
    "Scusi, quanto costa il pullman notturno?": "pt-t-797-ex2",
    "La richiamo a mezzanotte.": "pt-p-694-ex1",
    "Certo, la richiamo a mezzanotte.": "pt-p-694-ex2",
    "Vado a Lecce.": "pt-b-714-ex1",
    "Domani vado a Lecce.": "pt-b-714-ex2",
    "Quanto costa l'autostrada?": "pt-t-798-ex1",
    "Scusi, quanto costa l'autostrada?": "pt-t-798-ex2",
    "La richiamo ogni giorno.": "pt-p-695-ex1",
    "Certo, la richiamo ogni giorno.": "pt-p-695-ex2",
    "Vado a Catania.": "pt-b-715-ex1",
    "Domani vado a Catania.": "pt-b-715-ex2",
    "Quanto costa la carta d'imbarco?": "pt-t-801-ex1",
    "Scusi, quanto costa la carta d'imbarco?": "pt-t-801-ex2",
    "La richiamo ogni mattina.": "pt-p-696-ex1",
    "Certo, la richiamo ogni mattina.": "pt-p-696-ex2",
    "Vado a Trieste.": "pt-b-716-ex1",
    "Domani vado a Trieste.": "pt-b-716-ex2",
    "Ho perso l'autobus.": "pt-t-806-ex1",
    "Scusi, ho perso l'autobus.": "pt-t-806-ex2",
    "La richiamo ogni sera.": "pt-p-697-ex1",
    "Certo, la richiamo ogni sera.": "pt-p-697-ex2",
    "Vado a Padova.": "pt-b-717-ex1",
    "Domani vado a Padova.": "pt-b-717-ex2",
    "Ho perso il treno.": "pt-t-807-ex1",
    "Scusi, ho perso il treno.": "pt-t-807-ex2",
    "La richiamo una volta a settimana.": "pt-p-698-ex1",
    "Certo, la richiamo una volta a settimana.": "pt-p-698-ex2",
    "Vado a Parma.": "pt-b-718-ex1",
    "Domani vado a Parma.": "pt-b-718-ex2",
    "Ho perso la metro.": "pt-t-808-ex1",
    "Scusi, ho perso la metro.": "pt-t-808-ex2",
    "La richiamo due volte al mese.": "pt-p-699-ex1",
    "Certo, la richiamo due volte al mese.": "pt-p-699-ex2",
    "Vado a Modena.": "pt-b-719-ex1",
    "Domani vado a Modena.": "pt-b-719-ex2",
    "Ho perso il tram.": "pt-t-809-ex1",
    "Scusi, ho perso il tram.": "pt-t-809-ex2",
    "La richiamo quest'anno.": "pt-p-700-ex1",
    "Certo, la richiamo quest'anno.": "pt-p-700-ex2",
    "Vado a Perugia.": "pt-b-720-ex1",
    "Domani vado a Perugia.": "pt-b-720-ex2",
    "Ho perso il taxi.": "pt-t-810-ex1",
    "Scusi, ho perso il taxi.": "pt-t-810-ex2",
    "La richiamo l'anno prossimo.": "pt-p-701-ex1",
    "Certo, la richiamo l'anno prossimo.": "pt-p-701-ex2",
    "Vado a Cagliari.": "pt-b-721-ex1",
    "Domani vado a Cagliari.": "pt-b-721-ex2",
    "Ho perso l'aereo.": "pt-t-811-ex1",
    "Scusi, ho perso l'aereo.": "pt-t-811-ex2",
    "La richiamo il mese prossimo.": "pt-p-702-ex1",
    "Certo, la richiamo il mese prossimo.": "pt-p-702-ex2",
    "Vado a Bergamo.": "pt-b-722-ex1",
    "Domani vado a Bergamo.": "pt-b-722-ex2",
    "Ho perso la nave.": "pt-t-812-ex1",
    "Scusi, ho perso la nave.": "pt-t-812-ex2",
    "Possiamo spostare l'appuntamento a oggi?": "pt-p-703-ex1",
    "Scusi, possiamo spostare l'appuntamento a oggi?": "pt-p-703-ex2",
    "Vado a Brescia.": "pt-b-723-ex1",
    "Domani vado a Brescia.": "pt-b-723-ex2",
    "Ho perso il traghetto.": "pt-t-813-ex1",
    "Scusi, ho perso il traghetto.": "pt-t-813-ex2",
    "Possiamo spostare l'appuntamento a domani?": "pt-p-704-ex1",
    "Scusi, possiamo spostare l'appuntamento a domani?": "pt-p-704-ex2",
    "Vado a Como.": "pt-b-724-ex1",
    "Domani vado a Como.": "pt-b-724-ex2",
    "Ho perso la bicicletta.": "pt-t-814-ex1",
    "Scusi, ho perso la bicicletta.": "pt-t-814-ex2",
    "Possiamo spostare l'appuntamento a dopodomani?": "pt-p-705-ex1",
    "Scusi, possiamo spostare l'appuntamento a dopodomani?": "pt-p-705-ex2",
    "Vado a Sorrento.": "pt-b-725-ex1",
    "Domani vado a Sorrento.": "pt-b-725-ex2",
    "Ho perso lo scooter.": "pt-t-815-ex1",
    "Scusi, ho perso lo scooter.": "pt-t-815-ex2",
    "Possiamo spostare l'appuntamento a stasera?": "pt-p-706-ex1",
    "Scusi, possiamo spostare l'appuntamento a stasera?": "pt-p-706-ex2",
    "Vado a Amalfi.": "pt-b-726-ex1",
    "Domani vado a Amalfi.": "pt-b-726-ex2",
    "Ho perso la macchina.": "pt-t-816-ex1",
    "Scusi, ho perso la macchina.": "pt-t-816-ex2",
    "Possiamo spostare l'appuntamento a stamattina?": "pt-p-707-ex1",
    "Scusi, possiamo spostare l'appuntamento a stamattina?": "pt-p-707-ex2",
    "Vado a Capri.": "pt-b-727-ex1",
    "Domani vado a Capri.": "pt-b-727-ex2",
    "Ho perso il pullman.": "pt-t-817-ex1",
    "Scusi, ho perso il pullman.": "pt-t-817-ex2",
    "Possiamo spostare l'appuntamento a questo pomeriggio?": "pt-p-708-ex1",
    "Scusi, possiamo spostare l'appuntamento a questo pomeriggio?": "pt-p-708-ex2",
    "Vado a Taormina.": "pt-b-728-ex1",
    "Domani vado a Taormina.": "pt-b-728-ex2",
    "Ho perso la metropolitana.": "pt-t-818-ex1",
    "Scusi, ho perso la metropolitana.": "pt-t-818-ex2",
    "Possiamo spostare l'appuntamento a questa settimana?": "pt-p-709-ex1",
    "Scusi, possiamo spostare l'appuntamento a questa settimana?": "pt-p-709-ex2",
    "Vado a Matera.": "pt-b-729-ex1",
    "Domani vado a Matera.": "pt-b-729-ex2",
    "Ho perso il volo.": "pt-t-819-ex1",
    "Scusi, ho perso il volo.": "pt-t-819-ex2",
    "Possiamo spostare l'appuntamento a questo fine settimana?": "pt-p-710-ex1",
    "Scusi, possiamo spostare l'appuntamento a questo fine settimana?": "pt-p-710-ex2",
    "Vado a Assisi.": "pt-b-730-ex1",
    "Domani vado a Assisi.": "pt-b-730-ex2",
    "Ho perso il biglietto del treno.": "pt-t-820-ex1",
    "Scusi, ho perso il biglietto del treno.": "pt-t-820-ex2",
    "Possiamo spostare l'appuntamento a lunedì?": "pt-p-711-ex1",
    "Scusi, possiamo spostare l'appuntamento a lunedì?": "pt-p-711-ex2",
    "Vengo da Roma.": "pt-b-731-ex1",
    "Io vengo da Roma.": "pt-b-731-ex2",
    "Ho perso il binario.": "pt-t-821-ex1",
    "Scusi, ho perso il binario.": "pt-t-821-ex2",
    "Possiamo spostare l'appuntamento a martedì?": "pt-p-712-ex1",
    "Scusi, possiamo spostare l'appuntamento a martedì?": "pt-p-712-ex2",
    "Domani vengo da Milano.": "pt-b-732-ex1",
    "Io vengo da Milano.": "pt-b-732-ex2",
    "Ho perso la fermata.": "pt-t-822-ex1",
    "Scusi, ho perso la fermata.": "pt-t-822-ex2",
    "Possiamo spostare l'appuntamento a mercoledì?": "pt-p-713-ex1",
    "Scusi, possiamo spostare l'appuntamento a mercoledì?": "pt-p-713-ex2",
    "Vengo da Napoli.": "pt-b-733-ex1",
    "Io vengo da Napoli.": "pt-b-733-ex2",
    "Ho perso la corriera.": "pt-t-823-ex1",
    "Scusi, ho perso la corriera.": "pt-t-823-ex2",
    "Possiamo spostare l'appuntamento a giovedì?": "pt-p-714-ex1",
    "Scusi, possiamo spostare l'appuntamento a giovedì?": "pt-p-714-ex2",
    "Vengo da Firenze.": "pt-b-734-ex1",
    "Io vengo da Firenze.": "pt-b-734-ex2",
    "Ho perso il treno regionale.": "pt-t-824-ex1",
    "Scusi, ho perso il treno regionale.": "pt-t-824-ex2",
    "Possiamo spostare l'appuntamento a venerdì?": "pt-p-715-ex1",
    "Scusi, possiamo spostare l'appuntamento a venerdì?": "pt-p-715-ex2",
    "Vengo da Venezia.": "pt-b-735-ex1",
    "Io vengo da Venezia.": "pt-b-735-ex2",
    "Ho perso il vaporetto.": "pt-t-825-ex1",
    "Scusi, ho perso il vaporetto.": "pt-t-825-ex2",
    "Possiamo spostare l'appuntamento a sabato?": "pt-p-716-ex1",
    "Scusi, possiamo spostare l'appuntamento a sabato?": "pt-p-716-ex2",
    "Vengo da Torino.": "pt-b-736-ex1",
    "Io vengo da Torino.": "pt-b-736-ex2",
    "Ho perso il benzinaio.": "pt-t-826-ex1",
    "Scusi, ho perso il benzinaio.": "pt-t-826-ex2",
    "Possiamo spostare l'appuntamento a domenica?": "pt-p-717-ex1",
    "Scusi, possiamo spostare l'appuntamento a domenica?": "pt-p-717-ex2",
    "Vengo da Bologna.": "pt-b-737-ex1",
    "Io vengo da Bologna.": "pt-b-737-ex2",
    "Ho perso il pullman notturno.": "pt-t-827-ex1",
    "Scusi, ho perso il pullman notturno.": "pt-t-827-ex2",
    "Vengo da Palermo.": "pt-b-738-ex1",
    "Io vengo da Palermo.": "pt-b-738-ex2",
    "Ho perso l'autostrada.": "pt-t-828-ex1",
    "Scusi, ho perso l'autostrada.": "pt-t-828-ex2",
    "Possiamo spostare l'appuntamento a più tardi?": "pt-p-718-ex1",
    "Scusi, possiamo spostare l'appuntamento a più tardi?": "pt-p-718-ex2",
    "Vengo da Genova.": "pt-b-739-ex1",
    "Io vengo da Genova.": "pt-b-739-ex2",
    "Ho perso il pedaggio.": "pt-t-829-ex1",
    "Scusi, ho perso il pedaggio.": "pt-t-829-ex2",
    "Possiamo spostare l'appuntamento a presto?": "pt-p-719-ex1",
    "Scusi, possiamo spostare l'appuntamento a presto?": "pt-p-719-ex2",
    "Vengo da Verona.": "pt-b-740-ex1",
    "Io vengo da Verona.": "pt-b-740-ex2",
    "Ho perso la patente.": "pt-t-830-ex1",
    "Scusi, ho perso la patente.": "pt-t-830-ex2",
    "Possiamo spostare l'appuntamento alle otto?": "pt-p-720-ex1",
    "Scusi, possiamo spostare l'appuntamento alle otto?": "pt-p-720-ex2",
    "Vengo da Pisa.": "pt-b-741-ex1",
    "Io vengo da Pisa.": "pt-b-741-ex2",
    "Ho perso il bagaglio.": "pt-t-832-ex1",
    "Scusi, ho perso il bagaglio.": "pt-t-832-ex2",
    "Possiamo spostare l'appuntamento alle nove?": "pt-p-721-ex1",
    "Scusi, possiamo spostare l'appuntamento alle nove?": "pt-p-721-ex2",
    "Vengo da Siena.": "pt-b-742-ex1",
    "Io vengo da Siena.": "pt-b-742-ex2",
    "Ho perso il posto.": "pt-t-833-ex1",
    "Scusi, ho perso il posto.": "pt-t-833-ex2",
    "Possiamo spostare l'appuntamento alle dieci?": "pt-p-722-ex1",
    "Scusi, possiamo spostare l'appuntamento alle dieci?": "pt-p-722-ex2",
    "Vengo da Bari.": "pt-b-743-ex1",
    "Io vengo da Bari.": "pt-b-743-ex2",
    "Ho perso il ritardo.": "pt-t-834-ex1",
    "Scusi, ho perso il ritardo.": "pt-t-834-ex2",
    "Possiamo spostare l'appuntamento a mezzogiorno?": "pt-p-723-ex1",
    "Scusi, possiamo spostare l'appuntamento a mezzogiorno?": "pt-p-723-ex2",
    "Vengo da Lecce.": "pt-b-744-ex1",
    "Io vengo da Lecce.": "pt-b-744-ex2",
    "Ho perso la coincidenza.": "pt-t-835-ex1",
    "Scusi, ho perso la coincidenza.": "pt-t-835-ex2",
    "Possiamo spostare l'appuntamento a mezzanotte?": "pt-p-724-ex1",
    "Scusi, possiamo spostare l'appuntamento a mezzanotte?": "pt-p-724-ex2",
    "Vengo da Catania.": "pt-b-745-ex1",
    "Io vengo da Catania.": "pt-b-745-ex2",
    "Dove posso comprare il libro?": "pt-t-836-ex1",
    "Scusi, dove posso comprare il libro?": "pt-t-836-ex2",
    "Possiamo spostare l'appuntamento a ogni giorno?": "pt-p-725-ex1",
    "Scusi, possiamo spostare l'appuntamento a ogni giorno?": "pt-p-725-ex2",
    "Vengo da Trieste.": "pt-b-746-ex1",
    "Io vengo da Trieste.": "pt-b-746-ex2",
    "Dove posso comprare la chiave?": "pt-t-837-ex1",
    "Scusi, dove posso comprare la chiave?": "pt-t-837-ex2",
    "Possiamo spostare l'appuntamento a ogni mattina?": "pt-p-726-ex1",
    "Scusi, possiamo spostare l'appuntamento a ogni mattina?": "pt-p-726-ex2",
    "Vengo da Padova.": "pt-b-747-ex1",
    "Io vengo da Padova.": "pt-b-747-ex2",
    "Dove posso comprare il telefono?": "pt-t-838-ex1",
    "Scusi, dove posso comprare il telefono?": "pt-t-838-ex2",
    "Possiamo spostare l'appuntamento a ogni sera?": "pt-p-727-ex1",
    "Scusi, possiamo spostare l'appuntamento a ogni sera?": "pt-p-727-ex2",
    "Vengo da Parma.": "pt-b-748-ex1",
    "Io vengo da Parma.": "pt-b-748-ex2",
    "Dove posso comprare la borsa?": "pt-t-839-ex1",
    "Scusi, dove posso comprare la borsa?": "pt-t-839-ex2",
    "Possiamo spostare l'appuntamento a una volta a settimana?": "pt-p-728-ex1",
    "Scusi, possiamo spostare l'appuntamento a una volta a settimana?": "pt-p-728-ex2",
    "Vengo da Modena.": "pt-b-749-ex1",
    "Io vengo da Modena.": "pt-b-749-ex2",
    "Dove posso comprare il portafoglio?": "pt-t-840-ex1",
    "Scusi, dove posso comprare il portafoglio?": "pt-t-840-ex2",
    "Possiamo spostare l'appuntamento a due volte al mese?": "pt-p-729-ex1",
    "Scusi, possiamo spostare l'appuntamento a due volte al mese?": "pt-p-729-ex2",
    "Vengo da Perugia.": "pt-b-750-ex1",
    "Io vengo da Perugia.": "pt-b-750-ex2",
    "Dove posso comprare la bottiglia?": "pt-t-841-ex1",
    "Scusi, dove posso comprare la bottiglia?": "pt-t-841-ex2",
    "Possiamo spostare l'appuntamento a quest'anno?": "pt-p-730-ex1",
    "Scusi, possiamo spostare l'appuntamento a quest'anno?": "pt-p-730-ex2",
    "Vengo da Cagliari.": "pt-b-751-ex1",
    "Io vengo da Cagliari.": "pt-b-751-ex2",
    "Dove posso comprare il bicchiere?": "pt-t-842-ex1",
    "Scusi, dove posso comprare il bicchiere?": "pt-t-842-ex2",
    "Possiamo spostare l'appuntamento a l'anno prossimo?": "pt-p-731-ex1",
    "Scusi, possiamo spostare l'appuntamento a l'anno prossimo?": "pt-p-731-ex2",
    "Vengo da Bergamo.": "pt-b-752-ex1",
    "Io vengo da Bergamo.": "pt-b-752-ex2",
    "Dove posso comprare il piatto?": "pt-t-843-ex1",
    "Scusi, dove posso comprare il piatto?": "pt-t-843-ex2",
    "Possiamo spostare l'appuntamento a il mese prossimo?": "pt-p-732-ex1",
    "Scusi, possiamo spostare l'appuntamento a il mese prossimo?": "pt-p-732-ex2",
    "Vengo da Brescia.": "pt-b-753-ex1",
    "Io vengo da Brescia.": "pt-b-753-ex2",
    "Dove posso comprare la forchetta?": "pt-t-844-ex1",
    "Scusi, dove posso comprare la forchetta?": "pt-t-844-ex2",
    "Le scrivo oggi.": "pt-p-733-ex1",
    "Certo, le scrivo oggi.": "pt-p-733-ex2",
    "Vengo da Como.": "pt-b-754-ex1",
    "Io vengo da Como.": "pt-b-754-ex2",
    "Dove posso comprare il coltello?": "pt-t-845-ex1",
    "Scusi, dove posso comprare il coltello?": "pt-t-845-ex2",
    "Le scrivo domani.": "pt-p-734-ex1",
    "Certo, le scrivo domani.": "pt-p-734-ex2",
    "Vengo da Sorrento.": "pt-b-755-ex1",
    "Io vengo da Sorrento.": "pt-b-755-ex2",
    "Dove posso comprare il cucchiaio?": "pt-t-846-ex1",
    "Scusi, dove posso comprare il cucchiaio?": "pt-t-846-ex2",
    "Le scrivo dopodomani.": "pt-p-735-ex1",
    "Certo, le scrivo dopodomani.": "pt-p-735-ex2",
    "Vengo da Amalfi.": "pt-b-756-ex1",
    "Io vengo da Amalfi.": "pt-b-756-ex2",
    "Dove posso comprare la tazza?": "pt-t-847-ex1",
    "Scusi, dove posso comprare la tazza?": "pt-t-847-ex2",
    "Le scrivo stasera.": "pt-p-736-ex1",
    "Certo, le scrivo stasera.": "pt-p-736-ex2",
    "Vengo da Capri.": "pt-b-757-ex1",
    "Io vengo da Capri.": "pt-b-757-ex2",
    "Dove posso comprare il biglietto?": "pt-t-848-ex1",
    "Scusi, dove posso comprare il biglietto?": "pt-t-848-ex2",
    "Le scrivo stamattina.": "pt-p-737-ex1",
    "Certo, le scrivo stamattina.": "pt-p-737-ex2",
    "Vengo da Taormina.": "pt-b-758-ex1",
    "Io vengo da Taormina.": "pt-b-758-ex2",
    "Dove posso comprare la mappa?": "pt-t-849-ex1",
    "Scusi, dove posso comprare la mappa?": "pt-t-849-ex2",
    "Le scrivo questo pomeriggio.": "pt-p-738-ex1",
    "Certo, le scrivo questo pomeriggio.": "pt-p-738-ex2",
    "Vengo da Matera.": "pt-b-759-ex1",
    "Io vengo da Matera.": "pt-b-759-ex2",
    "Dove posso comprare la giacca?": "pt-t-850-ex1",
    "Scusi, dove posso comprare la giacca?": "pt-t-850-ex2",
    "Le scrivo questa settimana.": "pt-p-739-ex1",
    "Certo, le scrivo questa settimana.": "pt-p-739-ex2",
    "Vengo da Assisi.": "pt-b-760-ex1",
    "Io vengo da Assisi.": "pt-b-760-ex2",
    "Dove posso comprare l'ombrello?": "pt-t-851-ex1",
    "Scusi, dove posso comprare l'ombrello?": "pt-t-851-ex2",
    "Le scrivo questo fine settimana.": "pt-p-740-ex1",
    "Certo, le scrivo questo fine settimana.": "pt-p-740-ex2",
    "Sei di Roma?": "pt-b-761-ex1",
    "Scusa, sei di Roma?": "pt-b-761-ex2",
    "Dove posso comprare la penna?": "pt-t-852-ex1",
    "Scusi, dove posso comprare la penna?": "pt-t-852-ex2",
    "Le scrivo lunedì.": "pt-p-741-ex1",
    "Certo, le scrivo lunedì.": "pt-p-741-ex2",
    "Sei di Milano?": "pt-b-762-ex1",
    "Scusa, sei di Milano?": "pt-b-762-ex2",
    "Dove posso comprare il quaderno?": "pt-t-853-ex1",
    "Scusi, dove posso comprare il quaderno?": "pt-t-853-ex2",
    "Le scrivo martedì.": "pt-p-742-ex1",
    "Certo, le scrivo martedì.": "pt-p-742-ex2",
    "Sei di Napoli?": "pt-b-763-ex1",
    "Scusa, sei di Napoli?": "pt-b-763-ex2",
    "Dove posso comprare la sedia?": "pt-t-854-ex1",
    "Scusi, dove posso comprare la sedia?": "pt-t-854-ex2",
    "Le scrivo mercoledì.": "pt-p-743-ex1",
    "Certo, le scrivo mercoledì.": "pt-p-743-ex2",
    "Sei di Firenze?": "pt-b-764-ex1",
    "Scusa, sei di Firenze?": "pt-b-764-ex2",
    "Dove posso comprare il tavolo?": "pt-t-855-ex1",
    "Scusi, dove posso comprare il tavolo?": "pt-t-855-ex2",
    "Le scrivo giovedì.": "pt-p-744-ex1",
    "Certo, le scrivo giovedì.": "pt-p-744-ex2",
    "Sei di Venezia?": "pt-b-765-ex1",
    "Scusa, sei di Venezia?": "pt-b-765-ex2",
    "Dove posso comprare lo specchio?": "pt-t-856-ex1",
    "Scusi, dove posso comprare lo specchio?": "pt-t-856-ex2",
    "Le scrivo venerdì.": "pt-p-745-ex1",
    "Certo, le scrivo venerdì.": "pt-p-745-ex2",
    "Sei di Torino?": "pt-b-766-ex1",
    "Scusa, sei di Torino?": "pt-b-766-ex2",
    "Dove posso comprare l'asciugamano?": "pt-t-857-ex1",
    "Scusi, dove posso comprare l'asciugamano?": "pt-t-857-ex2",
    "Le scrivo sabato.": "pt-p-746-ex1",
    "Certo, le scrivo sabato.": "pt-p-746-ex2",
    "Sei di Bologna?": "pt-b-767-ex1",
    "Scusa, sei di Bologna?": "pt-b-767-ex2",
    "Dove posso comprare lo spazzolino?": "pt-t-858-ex1",
    "Scusi, dove posso comprare lo spazzolino?": "pt-t-858-ex2",
    "Le scrivo domenica.": "pt-p-747-ex1",
    "Certo, le scrivo domenica.": "pt-p-747-ex2",
    "Sei di Palermo?": "pt-b-768-ex1",
    "Scusa, sei di Palermo?": "pt-b-768-ex2",
    "Dove posso comprare la crema?": "pt-t-859-ex1",
    "Scusi, dove posso comprare la crema?": "pt-t-859-ex2",
    "Le scrivo più tardi.": "pt-p-748-ex1",
    "Certo, le scrivo più tardi.": "pt-p-748-ex2",
    "Sei di Genova?": "pt-b-769-ex1",
    "Scusa, sei di Genova?": "pt-b-769-ex2",
    "Dove posso comprare il caricatore?": "pt-t-860-ex1",
    "Scusi, dove posso comprare il caricatore?": "pt-t-860-ex2",
    "Le scrivo presto.": "pt-p-749-ex1",
    "Certo, le scrivo presto.": "pt-p-749-ex2",
    "Sei di Verona?": "pt-b-770-ex1",
    "Scusa, sei di Verona?": "pt-b-770-ex2",
    "Dove posso comprare le cuffie?": "pt-t-861-ex1",
    "Scusi, dove posso comprare le cuffie?": "pt-t-861-ex2",
    "Le scrivo alle otto.": "pt-p-750-ex1",
    "Certo, le scrivo alle otto.": "pt-p-750-ex2",
    "Sei di Pisa?": "pt-b-771-ex1",
    "Scusa, sei di Pisa?": "pt-b-771-ex2",
    "Dove posso comprare la pila?": "pt-t-862-ex1",
    "Scusi, dove posso comprare la pila?": "pt-t-862-ex2",
    "Le scrivo alle nove.": "pt-p-751-ex1",
    "Certo, le scrivo alle nove.": "pt-p-751-ex2",
    "Sei di Siena?": "pt-b-772-ex1",
    "Scusa, sei di Siena?": "pt-b-772-ex2",
    "Dove posso comprare il passaporto?": "pt-t-863-ex1",
    "Scusi, dove posso comprare il passaporto?": "pt-t-863-ex2",
    "Le scrivo alle dieci.": "pt-p-752-ex1",
    "Certo, le scrivo alle dieci.": "pt-p-752-ex2",
    "Sei di Bari?": "pt-b-773-ex1",
    "Scusa, sei di Bari?": "pt-b-773-ex2",
    "Dove posso comprare la valigia?": "pt-t-864-ex1",
    "Scusi, dove posso comprare la valigia?": "pt-t-864-ex2",
    "Le scrivo a mezzogiorno.": "pt-p-753-ex1",
    "Certo, le scrivo a mezzogiorno.": "pt-p-753-ex2",
    "Sei di Lecce?": "pt-b-774-ex1",
    "Scusa, sei di Lecce?": "pt-b-774-ex2",
    "Dove posso comprare la carta?": "pt-t-865-ex1",
    "Scusi, dove posso comprare la carta?": "pt-t-865-ex2",
    "Le scrivo a mezzanotte.": "pt-p-754-ex1",
    "Certo, le scrivo a mezzanotte.": "pt-p-754-ex2",
    "Sei di Catania?": "pt-b-775-ex1",
    "Scusa, sei di Catania?": "pt-b-775-ex2",
    "Quanto costa una camicia?": "pt-t-866-ex1",
    "Scusi, quanto costa una camicia?": "pt-t-866-ex2",
    "Le scrivo ogni giorno.": "pt-p-755-ex1",
    "Certo, le scrivo ogni giorno.": "pt-p-755-ex2",
    "Sei di Trieste?": "pt-b-776-ex1",
    "Scusa, sei di Trieste?": "pt-b-776-ex2",
    "Quanto costa una maglietta?": "pt-t-867-ex1",
    "Scusi, quanto costa una maglietta?": "pt-t-867-ex2",
    "Le scrivo ogni mattina.": "pt-p-756-ex1",
    "Certo, le scrivo ogni mattina.": "pt-p-756-ex2",
    "Sei di Padova?": "pt-b-777-ex1",
    "Scusa, sei di Padova?": "pt-b-777-ex2",
    "Quanto costa un maglione?": "pt-t-868-ex1",
    "Scusi, quanto costa un maglione?": "pt-t-868-ex2",
    "Le scrivo ogni sera.": "pt-p-757-ex1",
    "Certo, le scrivo ogni sera.": "pt-p-757-ex2",
    "Sei di Parma?": "pt-b-778-ex1",
    "Scusa, sei di Parma?": "pt-b-778-ex2",
    "Quanto costa una giacca?": "pt-t-869-ex1",
    "Scusi, quanto costa una giacca?": "pt-t-869-ex2",
    "Le scrivo una volta a settimana.": "pt-p-758-ex1",
    "Certo, le scrivo una volta a settimana.": "pt-p-758-ex2",
    "Sei di Modena?": "pt-b-779-ex1",
    "Scusa, sei di Modena?": "pt-b-779-ex2",
    "Quanto costa un cappotto?": "pt-t-870-ex1",
    "Scusi, quanto costa un cappotto?": "pt-t-870-ex2",
    "Le scrivo due volte al mese.": "pt-p-759-ex1",
    "Certo, le scrivo due volte al mese.": "pt-p-759-ex2",
    "Sei di Perugia?": "pt-b-780-ex1",
    "Scusa, sei di Perugia?": "pt-b-780-ex2",
    "Quanto costa un vestito?": "pt-t-871-ex1",
    "Scusi, quanto costa un vestito?": "pt-t-871-ex2",
    "Le scrivo quest'anno.": "pt-p-760-ex1",
    "Certo, le scrivo quest'anno.": "pt-p-760-ex2",
    "Sei di Cagliari?": "pt-b-781-ex1",
    "Scusa, sei di Cagliari?": "pt-b-781-ex2",
    "Quanto costa una gonna?": "pt-t-872-ex1",
    "Scusi, quanto costa una gonna?": "pt-t-872-ex2",
    "Le scrivo l'anno prossimo.": "pt-p-761-ex1",
    "Certo, le scrivo l'anno prossimo.": "pt-p-761-ex2",
    "Sei di Bergamo?": "pt-b-782-ex1",
    "Scusa, sei di Bergamo?": "pt-b-782-ex2",
    "Quanto costa un paio di pantaloni?": "pt-t-873-ex1",
    "Scusi, quanto costa un paio di pantaloni?": "pt-t-873-ex2",
    "Le scrivo il mese prossimo.": "pt-p-762-ex1",
    "Certo, le scrivo il mese prossimo.": "pt-p-762-ex2",
    "Sei di Brescia?": "pt-b-783-ex1",
    "Scusa, sei di Brescia?": "pt-b-783-ex2",
    "Quanto costa un paio di scarpe?": "pt-t-874-ex1",
    "Scusi, quanto costa un paio di scarpe?": "pt-t-874-ex2",
    "Le scrivo in merito a confermare l'appuntamento.": "pt-p-763-ex1",
    "Gentile cliente, le scrivo in merito a confermare l'appuntamento.": "pt-p-763-ex2",
    "Sei di Como?": "pt-b-784-ex1",
    "Scusa, sei di Como?": "pt-b-784-ex2",
    "Quanto costa un paio di stivali?": "pt-t-875-ex1",
    "Scusi, quanto costa un paio di stivali?": "pt-t-875-ex2",
    "Le scrivo in merito a chiedere un preventivo.": "pt-p-764-ex1",
    "Gentile cliente, le scrivo in merito a chiedere un preventivo.": "pt-p-764-ex2",
    "Sei di Sorrento?": "pt-b-785-ex1",
    "Scusa, sei di Sorrento?": "pt-b-785-ex2",
    "Quanto costa una cravatta?": "pt-t-876-ex1",
    "Scusi, quanto costa una cravatta?": "pt-t-876-ex2",
    "Le scrivo in merito a organizzare una riunione.": "pt-p-765-ex1",
    "Gentile cliente, le scrivo in merito a organizzare una riunione.": "pt-p-765-ex2",
    "Sei di Amalfi?": "pt-b-786-ex1",
    "Scusa, sei di Amalfi?": "pt-b-786-ex2",
    "Quanto costa una sciarpa?": "pt-t-877-ex1",
    "Scusi, quanto costa una sciarpa?": "pt-t-877-ex2",
    "Le scrivo in merito a ringraziarla per la disponibilità.": "pt-p-766-ex1",
    "Gentile cliente, le scrivo in merito a ringraziarla per la disponibilità.": "pt-p-766-ex2",
    "Sei di Capri?": "pt-b-787-ex1",
    "Scusa, sei di Capri?": "pt-b-787-ex2",
    "Quanto costa un cappello?": "pt-t-878-ex1",
    "Scusi, quanto costa un cappello?": "pt-t-878-ex2",
    "Le scrivo in merito a inviare la fattura.": "pt-p-767-ex1",
    "Gentile cliente, le scrivo in merito a inviare la fattura.": "pt-p-767-ex2",
    "Sei di Taormina?": "pt-b-788-ex1",
    "Scusa, sei di Taormina?": "pt-b-788-ex2",
    "Quanto costa dei guanti?": "pt-t-879-ex1",
    "Scusi, quanto costa dei guanti?": "pt-t-879-ex2",
    "Le scrivo in merito a controllare i prezzi.": "pt-p-768-ex1",
    "Gentile cliente, le scrivo in merito a controllare i prezzi.": "pt-p-768-ex2",
    "Sei di Matera?": "pt-b-789-ex1",
    "Scusa, sei di Matera?": "pt-b-789-ex2",
    "Quanto costa un paio di calzini?": "pt-t-880-ex1",
    "Scusi, quanto costa un paio di calzini?": "pt-t-880-ex2",
    "Le scrivo in merito a prenotare un tavolo.": "pt-p-769-ex1",
    "Gentile cliente, le scrivo in merito a prenotare un tavolo.": "pt-p-769-ex2",
    "Sei di Assisi?": "pt-b-790-ex1",
    "Scusa, sei di Assisi?": "pt-b-790-ex2",
    "Quanto costa un paio di occhiali?": "pt-t-881-ex1",
    "Scusi, quanto costa un paio di occhiali?": "pt-t-881-ex2",
    "Le scrivo in merito a modificare la prenotazione.": "pt-p-770-ex1",
    "Gentile cliente, le scrivo in merito a modificare la prenotazione.": "pt-p-770-ex2",
    "Mi piace andare al cinema.": "pt-b-791-ex1",
    "Oggi mi piace andare al cinema.": "pt-b-791-ex2",
    "Quanto costa un orologio?": "pt-t-882-ex1",
    "Scusi, quanto costa un orologio?": "pt-t-882-ex2",
    "Le scrivo in merito a richiedere un rimborso.": "pt-p-771-ex1",
    "Gentile cliente, le scrivo in merito a richiedere un rimborso.": "pt-p-771-ex2",
    "Mi piace fare una passeggiata.": "pt-b-792-ex1",
    "Oggi mi piace fare una passeggiata.": "pt-b-792-ex2",
    "Quanto costa una borsa?": "pt-t-883-ex1",
    "Scusi, quanto costa una borsa?": "pt-t-883-ex2",
    "Le scrivo in merito a presentare una proposta.": "pt-p-772-ex1",
    "Gentile cliente, le scrivo in merito a presentare una proposta.": "pt-p-772-ex2",
    "Mi piace leggere un libro.": "pt-b-793-ex1",
    "Oggi mi piace leggere un libro.": "pt-b-793-ex2",
    "Quanto costa uno zaino?": "pt-t-884-ex1",
    "Scusi, quanto costa uno zaino?": "pt-t-884-ex2",
    "Le scrivo in merito a discutere il contratto.": "pt-p-773-ex1",
    "Gentile cliente, le scrivo in merito a discutere il contratto.": "pt-p-773-ex2",
    "Mi piace ascoltare musica.": "pt-b-794-ex1",
    "Oggi mi piace ascoltare musica.": "pt-b-794-ex2",
    "Quanto costa una cintura?": "pt-t-885-ex1",
    "Scusi, quanto costa una cintura?": "pt-t-885-ex2",
    "Le scrivo in merito a confermare la consegna.": "pt-p-774-ex1",
    "Gentile cliente, le scrivo in merito a confermare la consegna.": "pt-p-774-ex2",
    "Mi piace guardare un film.": "pt-b-795-ex1",
    "Oggi mi piace guardare un film.": "pt-b-795-ex2",
    "Quanto costa un anello?": "pt-t-886-ex1",
    "Scusi, quanto costa un anello?": "pt-t-886-ex2",
    "Le scrivo in merito a annullare l'ordine.": "pt-p-775-ex1",
    "Gentile cliente, le scrivo in merito a annullare l'ordine.": "pt-p-775-ex2",
    "Mi piace cucinare.": "pt-b-796-ex1",
    "Oggi mi piace cucinare.": "pt-b-796-ex2",
    "Quanto costa una collana?": "pt-t-887-ex1",
    "Scusi, quanto costa una collana?": "pt-t-887-ex2",
    "Le scrivo in merito a spostare la scadenza.": "pt-p-776-ex1",
    "Gentile cliente, le scrivo in merito a spostare la scadenza.": "pt-p-776-ex2",
    "Mi piace uscire con gli amici.": "pt-b-797-ex1",
    "Oggi mi piace uscire con gli amici.": "pt-b-797-ex2",
    "Quanto costa un bracciale?": "pt-t-888-ex1",
    "Scusi, quanto costa un bracciale?": "pt-t-888-ex2",
    "Le scrivo in merito a allegare i documenti.": "pt-p-777-ex1",
    "Gentile cliente, le scrivo in merito a allegare i documenti.": "pt-p-777-ex2",
    "Mi piace fare sport.": "pt-b-798-ex1",
    "Oggi mi piace fare sport.": "pt-b-798-ex2",
    "Quanto costa una felpa?": "pt-t-889-ex1",
    "Scusi, quanto costa una felpa?": "pt-t-889-ex2",
    "Le scrivo in merito a fissare un incontro.": "pt-p-778-ex1",
    "Gentile cliente, le scrivo in merito a fissare un incontro.": "pt-p-778-ex2",
    "Mi piace andare in palestra.": "pt-b-799-ex1",
    "Oggi mi piace andare in palestra.": "pt-b-799-ex2",
    "Quanto costa un costume da bagno?": "pt-t-890-ex1",
    "Scusi, quanto costa un costume da bagno?": "pt-t-890-ex2",
    "Le scrivo in merito a organizzare il viaggio.": "pt-p-779-ex1",
    "Gentile cliente, le scrivo in merito a organizzare il viaggio.": "pt-p-779-ex2",
    "Mi piace nuotare.": "pt-b-800-ex1",
    "Oggi mi piace nuotare.": "pt-b-800-ex2",
    "Quanto costa un pigiama?": "pt-t-891-ex1",
    "Scusi, quanto costa un pigiama?": "pt-t-891-ex2",
    "Le scrivo in merito a verificare la disponibilità.": "pt-p-780-ex1",
    "Gentile cliente, le scrivo in merito a verificare la disponibilità.": "pt-p-780-ex2",
    "Mi piace correre.": "pt-b-801-ex1",
    "Oggi mi piace correre.": "pt-b-801-ex2",
    "Quanto costa una tuta?": "pt-t-892-ex1",
    "Scusi, quanto costa una tuta?": "pt-t-892-ex2",
    "Le scrivo in merito a ottenere un rimborso.": "pt-p-781-ex1",
    "Gentile cliente, le scrivo in merito a ottenere un rimborso.": "pt-p-781-ex2",
    "Mi piace andare in bicicletta.": "pt-b-802-ex1",
    "Oggi mi piace andare in bicicletta.": "pt-b-802-ex2",
    "Quanto costa un abito?": "pt-t-893-ex1",
    "Scusi, quanto costa un abito?": "pt-t-893-ex2",
    "Le scrivo in merito a avere un preventivo.": "pt-p-782-ex1",
    "Gentile cliente, le scrivo in merito a avere un preventivo.": "pt-p-782-ex2",
    "Mi piace visitare un museo.": "pt-b-803-ex1",
    "Oggi mi piace visitare un museo.": "pt-b-803-ex2",
    "Quanto costa una polo?": "pt-t-894-ex1",
    "Scusi, quanto costa una polo?": "pt-t-894-ex2",
    "Le scrivo in merito a chiarire una richiesta.": "pt-p-783-ex1",
    "Gentile cliente, le scrivo in merito a chiarire una richiesta.": "pt-p-783-ex2",
    "Mi piace fare shopping.": "pt-b-804-ex1",
    "Oggi mi piace fare shopping.": "pt-b-804-ex2",
    "Quanto costa un paio di jeans?": "pt-t-895-ex1",
    "Scusi, quanto costa un paio di jeans?": "pt-t-895-ex2",
    "Le scrivo in merito a confermare l'ordine.": "pt-p-784-ex1",
    "Gentile cliente, le scrivo in merito a confermare l'ordine.": "pt-p-784-ex2",
    "Mi piace prendere un caffè.": "pt-b-805-ex1",
    "Oggi mi piace prendere un caffè.": "pt-b-805-ex2",
    "Posso provare una camicia?": "pt-t-896-ex1",
    "Scusi, posso provare una camicia?": "pt-t-896-ex2",
    "Le scrivo in merito a controllare lo stato dell'ordine.": "pt-p-785-ex1",
    "Gentile cliente, le scrivo in merito a controllare lo stato dell'ordine.": "pt-p-785-ex2",
    "Mi piace fare una foto.": "pt-b-806-ex1",
    "Oggi mi piace fare una foto.": "pt-b-806-ex2",
    "Posso provare una maglietta?": "pt-t-897-ex1",
    "Scusi, posso provare una maglietta?": "pt-t-897-ex2",
    "Le scrivo in merito a lasciare un messaggio.": "pt-p-786-ex1",
    "Gentile cliente, le scrivo in merito a lasciare un messaggio.": "pt-p-786-ex2",
    "Mi piace giocare a calcio.": "pt-b-807-ex1",
    "Oggi mi piace giocare a calcio.": "pt-b-807-ex2",
    "Posso provare un maglione?": "pt-t-898-ex1",
    "Scusi, posso provare un maglione?": "pt-t-898-ex2",
    "Le scrivo in merito a programmare un colloquio.": "pt-p-787-ex1",
    "Gentile cliente, le scrivo in merito a programmare un colloquio.": "pt-p-787-ex2",
    "Mi piace suonare la chitarra.": "pt-b-808-ex1",
    "Oggi mi piace suonare la chitarra.": "pt-b-808-ex2",
    "Posso provare una giacca?": "pt-t-899-ex1",
    "Scusi, posso provare una giacca?": "pt-t-899-ex2",
    "Le scrivo in merito a cambiare la data.": "pt-p-788-ex1",
    "Gentile cliente, le scrivo in merito a cambiare la data.": "pt-p-788-ex2",
    "Domani mi piace ballare.": "pt-b-809-ex1",
    "Oggi mi piace ballare.": "pt-b-809-ex2",
    "Posso provare un cappotto?": "pt-t-900-ex1",
    "Scusi, posso provare un cappotto?": "pt-t-900-ex2",
    "Le scrivo in merito a iniziare una collaborazione.": "pt-p-789-ex1",
    "Gentile cliente, le scrivo in merito a iniziare una collaborazione.": "pt-p-789-ex2",
    "Mi piace cantare.": "pt-b-810-ex1",
    "Oggi mi piace cantare.": "pt-b-810-ex2",
    "Posso provare un vestito?": "pt-t-901-ex1",
    "Scusi, posso provare un vestito?": "pt-t-901-ex2",
    "Le scrivo in merito a prendere un appuntamento.": "pt-p-790-ex1",
    "Gentile cliente, le scrivo in merito a prendere un appuntamento.": "pt-p-790-ex2",
    "Mi piace dormire fino a tardi.": "pt-b-811-ex1",
    "Oggi mi piace dormire fino a tardi.": "pt-b-811-ex2",
    "Posso provare una gonna?": "pt-t-902-ex1",
    "Scusi, posso provare una gonna?": "pt-t-902-ex2",
    "Le scrivo in merito a pagare l'acconto.": "pt-p-791-ex1",
    "Gentile cliente, le scrivo in merito a pagare l'acconto.": "pt-p-791-ex2",
    "Mi piace fare un viaggio.": "pt-b-812-ex1",
    "Oggi mi piace fare un viaggio.": "pt-b-812-ex2",
    "Posso provare un paio di pantaloni?": "pt-t-903-ex1",
    "Scusi, posso provare un paio di pantaloni?": "pt-t-903-ex2",
    "Le scrivo in merito a ricevere un preventivo.": "pt-p-792-ex1",
    "Gentile cliente, le scrivo in merito a ricevere un preventivo.": "pt-p-792-ex2",
    "Mi piace andare al mare.": "pt-b-813-ex1",
    "Oggi mi piace andare al mare.": "pt-b-813-ex2",
    "Posso provare un paio di scarpe?": "pt-t-904-ex1",
    "Scusi, posso provare un paio di scarpe?": "pt-t-904-ex2",
    "Le chiedo di confermare l'appuntamento.": "pt-p-793-ex1",
    "Gentile cliente, le chiedo di confermare l'appuntamento.": "pt-p-793-ex2",
    "Mi piace andare in montagna.": "pt-b-814-ex1",
    "Oggi mi piace andare in montagna.": "pt-b-814-ex2",
    "Posso provare un paio di stivali?": "pt-t-905-ex1",
    "Scusi, posso provare un paio di stivali?": "pt-t-905-ex2",
    "Le chiedo di chiedere un preventivo.": "pt-p-794-ex1",
    "Gentile cliente, le chiedo di chiedere un preventivo.": "pt-p-794-ex2",
    "Mi piace fare un picnic.": "pt-b-815-ex1",
    "Oggi mi piace fare un picnic.": "pt-b-815-ex2",
    "Posso provare una cravatta?": "pt-t-906-ex1",
    "Scusi, posso provare una cravatta?": "pt-t-906-ex2",
    "Le chiedo di organizzare una riunione.": "pt-p-795-ex1",
    "Gentile cliente, le chiedo di organizzare una riunione.": "pt-p-795-ex2",
    "Mi piace scrivere una lettera.": "pt-b-816-ex1",
    "Oggi mi piace scrivere una lettera.": "pt-b-816-ex2",
    "Posso provare una sciarpa?": "pt-t-907-ex1",
    "Scusi, posso provare una sciarpa?": "pt-t-907-ex2",
    "Le chiedo di ringraziarla per la disponibilità.": "pt-p-796-ex1",
    "Gentile cliente, le chiedo di ringraziarla per la disponibilità.": "pt-p-796-ex2",
    "Mi piace imparare l'italiano.": "pt-b-817-ex1",
    "Oggi mi piace imparare l'italiano.": "pt-b-817-ex2",
    "Posso provare un cappello?": "pt-t-908-ex1",
    "Scusi, posso provare un cappello?": "pt-t-908-ex2",
    "Le chiedo di inviare la fattura.": "pt-p-797-ex1",
    "Gentile cliente, le chiedo di inviare la fattura.": "pt-p-797-ex2",
    "Mi piace fare i compiti.": "pt-b-818-ex1",
    "Oggi mi piace fare i compiti.": "pt-b-818-ex2",
    "Posso provare dei guanti?": "pt-t-909-ex1",
    "Scusi, posso provare dei guanti?": "pt-t-909-ex2",
    "Le chiedo di controllare i prezzi.": "pt-p-798-ex1",
    "Gentile cliente, le chiedo di controllare i prezzi.": "pt-p-798-ex2",
    "Mi piace pulire la casa.": "pt-b-819-ex1",
    "Oggi mi piace pulire la casa.": "pt-b-819-ex2",
    "Posso provare un paio di calzini?": "pt-t-910-ex1",
    "Scusi, posso provare un paio di calzini?": "pt-t-910-ex2",
    "Le chiedo di prenotare un tavolo.": "pt-p-799-ex1",
    "Gentile cliente, le chiedo di prenotare un tavolo.": "pt-p-799-ex2",
    "Mi piace fare la spesa.": "pt-b-820-ex1",
    "Oggi mi piace fare la spesa.": "pt-b-820-ex2",
    "Posso provare un paio di occhiali?": "pt-t-911-ex1",
    "Scusi, posso provare un paio di occhiali?": "pt-t-911-ex2",
    "Le chiedo di modificare la prenotazione.": "pt-p-800-ex1",
    "Gentile cliente, le chiedo di modificare la prenotazione.": "pt-p-800-ex2",
    "Non mi piace andare al cinema.": "pt-b-821-ex1",
    "Proprio non mi piace andare al cinema.": "pt-b-821-ex2",
    "Posso provare un orologio?": "pt-t-912-ex1",
    "Scusi, posso provare un orologio?": "pt-t-912-ex2",
    "Le chiedo di richiedere un rimborso.": "pt-p-801-ex1",
    "Gentile cliente, le chiedo di richiedere un rimborso.": "pt-p-801-ex2",
    "Non mi piace fare una passeggiata.": "pt-b-822-ex1",
    "Proprio non mi piace fare una passeggiata.": "pt-b-822-ex2",
    "Posso provare una borsa?": "pt-t-913-ex1",
    "Scusi, posso provare una borsa?": "pt-t-913-ex2",
    "Le chiedo di presentare una proposta.": "pt-p-802-ex1",
    "Gentile cliente, le chiedo di presentare una proposta.": "pt-p-802-ex2",
    "Non mi piace leggere un libro.": "pt-b-823-ex1",
    "Proprio non mi piace leggere un libro.": "pt-b-823-ex2",
    "Posso provare uno zaino?": "pt-t-914-ex1",
    "Scusi, posso provare uno zaino?": "pt-t-914-ex2",
    "Le chiedo di discutere il contratto.": "pt-p-803-ex1",
    "Gentile cliente, le chiedo di discutere il contratto.": "pt-p-803-ex2",
    "Non mi piace ascoltare musica.": "pt-b-824-ex1",
    "Proprio non mi piace ascoltare musica.": "pt-b-824-ex2",
    "Posso provare una cintura?": "pt-t-915-ex1",
    "Scusi, posso provare una cintura?": "pt-t-915-ex2",
    "Le chiedo di confermare la consegna.": "pt-p-804-ex1",
    "Gentile cliente, le chiedo di confermare la consegna.": "pt-p-804-ex2",
    "Non mi piace guardare un film.": "pt-b-825-ex1",
    "Proprio non mi piace guardare un film.": "pt-b-825-ex2",
    "Posso provare un anello?": "pt-t-916-ex1",
    "Scusi, posso provare un anello?": "pt-t-916-ex2",
    "Le chiedo di annullare l'ordine.": "pt-p-805-ex1",
    "Gentile cliente, le chiedo di annullare l'ordine.": "pt-p-805-ex2",
    "Non mi piace cucinare.": "pt-b-826-ex1",
    "Proprio non mi piace cucinare.": "pt-b-826-ex2",
    "Posso provare una collana?": "pt-t-917-ex1",
    "Scusi, posso provare una collana?": "pt-t-917-ex2",
    "Le chiedo di spostare la scadenza.": "pt-p-806-ex1",
    "Gentile cliente, le chiedo di spostare la scadenza.": "pt-p-806-ex2",
    "Non mi piace uscire con gli amici.": "pt-b-827-ex1",
    "Proprio non mi piace uscire con gli amici.": "pt-b-827-ex2",
    "Posso provare un bracciale?": "pt-t-918-ex1",
    "Scusi, posso provare un bracciale?": "pt-t-918-ex2",
    "Le chiedo di allegare i documenti.": "pt-p-807-ex1",
    "Gentile cliente, le chiedo di allegare i documenti.": "pt-p-807-ex2",
    "Non mi piace fare sport.": "pt-b-828-ex1",
    "Proprio non mi piace fare sport.": "pt-b-828-ex2",
    "Posso provare una felpa?": "pt-t-919-ex1",
    "Scusi, posso provare una felpa?": "pt-t-919-ex2",
    "Le chiedo di fissare un incontro.": "pt-p-808-ex1",
    "Gentile cliente, le chiedo di fissare un incontro.": "pt-p-808-ex2",
    "Non mi piace andare in palestra.": "pt-b-829-ex1",
    "Proprio non mi piace andare in palestra.": "pt-b-829-ex2",
    "Posso provare un costume da bagno?": "pt-t-920-ex1",
    "Scusi, posso provare un costume da bagno?": "pt-t-920-ex2",
    "Le chiedo di organizzare il viaggio.": "pt-p-809-ex1",
    "Gentile cliente, le chiedo di organizzare il viaggio.": "pt-p-809-ex2",
    "Non mi piace nuotare.": "pt-b-830-ex1",
    "Proprio non mi piace nuotare.": "pt-b-830-ex2",
    "Posso provare un pigiama?": "pt-t-921-ex1",
    "Scusi, posso provare un pigiama?": "pt-t-921-ex2",
    "Le chiedo di verificare la disponibilità.": "pt-p-810-ex1",
    "Gentile cliente, le chiedo di verificare la disponibilità.": "pt-p-810-ex2",
    "Non mi piace correre.": "pt-b-831-ex1",
    "Proprio non mi piace correre.": "pt-b-831-ex2",
    "Posso provare una tuta?": "pt-t-922-ex1",
    "Scusi, posso provare una tuta?": "pt-t-922-ex2",
    "Le chiedo di ottenere un rimborso.": "pt-p-811-ex1",
    "Gentile cliente, le chiedo di ottenere un rimborso.": "pt-p-811-ex2",
    "Non mi piace andare in bicicletta.": "pt-b-832-ex1",
    "Proprio non mi piace andare in bicicletta.": "pt-b-832-ex2",
    "Posso provare un abito?": "pt-t-923-ex1",
    "Scusi, posso provare un abito?": "pt-t-923-ex2",
    "Le chiedo di avere un preventivo.": "pt-p-812-ex1",
    "Gentile cliente, le chiedo di avere un preventivo.": "pt-p-812-ex2",
    "Non mi piace visitare un museo.": "pt-b-833-ex1",
    "Proprio non mi piace visitare un museo.": "pt-b-833-ex2",
    "Posso provare una polo?": "pt-t-924-ex1",
    "Scusi, posso provare una polo?": "pt-t-924-ex2",
    "Le chiedo di chiarire una richiesta.": "pt-p-813-ex1",
    "Gentile cliente, le chiedo di chiarire una richiesta.": "pt-p-813-ex2",
    "Non mi piace fare shopping.": "pt-b-834-ex1",
    "Proprio non mi piace fare shopping.": "pt-b-834-ex2",
    "Posso provare un paio di jeans?": "pt-t-925-ex1",
    "Scusi, posso provare un paio di jeans?": "pt-t-925-ex2",
    "Le chiedo di confermare l'ordine.": "pt-p-814-ex1",
    "Gentile cliente, le chiedo di confermare l'ordine.": "pt-p-814-ex2",
    "Non mi piace prendere un caffè.": "pt-b-835-ex1",
    "Proprio non mi piace prendere un caffè.": "pt-b-835-ex2",
    "Cerco un cappello.": "pt-t-938-ex1",
    "Scusi, cerco un cappello.": "pt-t-938-ex2",
    "Le chiedo di controllare lo stato dell'ordine.": "pt-p-815-ex1",
    "Gentile cliente, le chiedo di controllare lo stato dell'ordine.": "pt-p-815-ex2",
    "Non mi piace fare una foto.": "pt-b-836-ex1",
    "Proprio non mi piace fare una foto.": "pt-b-836-ex2",
    "Cerco dei guanti.": "pt-t-939-ex1",
    "Scusi, cerco dei guanti.": "pt-t-939-ex2",
    "Le chiedo di lasciare un messaggio.": "pt-p-816-ex1",
    "Gentile cliente, le chiedo di lasciare un messaggio.": "pt-p-816-ex2",
    "Non mi piace giocare a calcio.": "pt-b-837-ex1",
    "Proprio non mi piace giocare a calcio.": "pt-b-837-ex2",
    "Cerco un paio di calzini.": "pt-t-940-ex1",
    "Scusi, cerco un paio di calzini.": "pt-t-940-ex2",
    "Le chiedo di programmare un colloquio.": "pt-p-817-ex1",
    "Gentile cliente, le chiedo di programmare un colloquio.": "pt-p-817-ex2",
    "Non mi piace suonare la chitarra.": "pt-b-838-ex1",
    "Proprio non mi piace suonare la chitarra.": "pt-b-838-ex2",
    "Cerco un paio di occhiali.": "pt-t-941-ex1",
    "Scusi, cerco un paio di occhiali.": "pt-t-941-ex2",
    "Le chiedo di cambiare la data.": "pt-p-818-ex1",
    "Gentile cliente, le chiedo di cambiare la data.": "pt-p-818-ex2",
    "Non mi piace ballare.": "pt-b-839-ex1",
    "Proprio non mi piace ballare.": "pt-b-839-ex2",
    "Cerco un orologio.": "pt-t-942-ex1",
    "Scusi, cerco un orologio.": "pt-t-942-ex2",
    "Le chiedo di iniziare una collaborazione.": "pt-p-819-ex1",
    "Gentile cliente, le chiedo di iniziare una collaborazione.": "pt-p-819-ex2",
    "Non mi piace cantare.": "pt-b-840-ex1",
    "Proprio non mi piace cantare.": "pt-b-840-ex2",
    "Cerco una borsa.": "pt-t-943-ex1",
    "Scusi, cerco una borsa.": "pt-t-943-ex2",
    "Le chiedo di prendere un appuntamento.": "pt-p-820-ex1",
    "Gentile cliente, le chiedo di prendere un appuntamento.": "pt-p-820-ex2",
    "Non mi piace dormire fino a tardi.": "pt-b-841-ex1",
    "Proprio non mi piace dormire fino a tardi.": "pt-b-841-ex2",
    "Cerco uno zaino.": "pt-t-944-ex1",
    "Scusi, cerco uno zaino.": "pt-t-944-ex2",
    "Le chiedo di pagare l'acconto.": "pt-p-821-ex1",
    "Gentile cliente, le chiedo di pagare l'acconto.": "pt-p-821-ex2",
    "Non mi piace fare un viaggio.": "pt-b-842-ex1",
    "Proprio non mi piace fare un viaggio.": "pt-b-842-ex2",
    "Cerco una cintura.": "pt-t-945-ex1",
    "Scusi, cerco una cintura.": "pt-t-945-ex2",
    "Le chiedo di ricevere un preventivo.": "pt-p-822-ex1",
    "Gentile cliente, le chiedo di ricevere un preventivo.": "pt-p-822-ex2",
    "Non mi piace andare al mare.": "pt-b-843-ex1",
    "Proprio non mi piace andare al mare.": "pt-b-843-ex2",
    "Cerco un anello.": "pt-t-946-ex1",
    "Scusi, cerco un anello.": "pt-t-946-ex2",
    "Volevo chiederle di confermare l'appuntamento.": "pt-p-823-ex1",
    "Gentile cliente, volevo chiederle di confermare l'appuntamento.": "pt-p-823-ex2",
    "Non mi piace andare in montagna.": "pt-b-844-ex1",
    "Proprio non mi piace andare in montagna.": "pt-b-844-ex2",
    "Cerco una collana.": "pt-t-947-ex1",
    "Scusi, cerco una collana.": "pt-t-947-ex2",
    "Volevo chiederle di chiedere un preventivo.": "pt-p-824-ex1",
    "Gentile cliente, volevo chiederle di chiedere un preventivo.": "pt-p-824-ex2",
    "Non mi piace fare un picnic.": "pt-b-845-ex1",
    "Proprio non mi piace fare un picnic.": "pt-b-845-ex2",
    "Cerco un bracciale.": "pt-t-948-ex1",
    "Scusi, cerco un bracciale.": "pt-t-948-ex2",
    "Volevo chiederle di organizzare una riunione.": "pt-p-825-ex1",
    "Gentile cliente, volevo chiederle di organizzare una riunione.": "pt-p-825-ex2",
    "Non mi piace scrivere una lettera.": "pt-b-846-ex1",
    "Proprio non mi piace scrivere una lettera.": "pt-b-846-ex2",
    "Cerco una felpa.": "pt-t-949-ex1",
    "Scusi, cerco una felpa.": "pt-t-949-ex2",
    "Volevo chiederle di ringraziarla per la disponibilità.": "pt-p-826-ex1",
    "Gentile cliente, volevo chiederle di ringraziarla per la disponibilità.": "pt-p-826-ex2",
    "Non mi piace imparare l'italiano.": "pt-b-847-ex1",
    "Proprio non mi piace imparare l'italiano.": "pt-b-847-ex2",
    "Cerco un costume da bagno.": "pt-t-950-ex1",
    "Scusi, cerco un costume da bagno.": "pt-t-950-ex2",
    "Volevo chiederle di inviare la fattura.": "pt-p-827-ex1",
    "Gentile cliente, volevo chiederle di inviare la fattura.": "pt-p-827-ex2",
    "Non mi piace fare i compiti.": "pt-b-848-ex1",
    "Proprio non mi piace fare i compiti.": "pt-b-848-ex2",
    "Cerco un pigiama.": "pt-t-951-ex1",
    "Scusi, cerco un pigiama.": "pt-t-951-ex2",
    "Volevo chiederle di controllare i prezzi.": "pt-p-828-ex1",
    "Gentile cliente, volevo chiederle di controllare i prezzi.": "pt-p-828-ex2",
    "Non mi piace pulire la casa.": "pt-b-849-ex1",
    "Proprio non mi piace pulire la casa.": "pt-b-849-ex2",
    "Cerco una tuta.": "pt-t-952-ex1",
    "Scusi, cerco una tuta.": "pt-t-952-ex2",
    "Volevo chiederle di prenotare un tavolo.": "pt-p-829-ex1",
    "Gentile cliente, volevo chiederle di prenotare un tavolo.": "pt-p-829-ex2",
    "Non mi piace fare la spesa.": "pt-b-850-ex1",
    "Proprio non mi piace fare la spesa.": "pt-b-850-ex2",
    "Cerco un abito.": "pt-t-953-ex1",
    "Scusi, cerco un abito.": "pt-t-953-ex2",
    "Volevo chiederle di modificare la prenotazione.": "pt-p-830-ex1",
    "Gentile cliente, volevo chiederle di modificare la prenotazione.": "pt-p-830-ex2",
    "un caffè è molto buono.": "pt-b-851-ex1",
    "Mmm, un caffè è molto buono.": "pt-b-851-ex2",
    "Cerco una polo.": "pt-t-954-ex1",
    "Scusi, cerco una polo.": "pt-t-954-ex2",
    "Volevo chiederle di richiedere un rimborso.": "pt-p-831-ex1",
    "Gentile cliente, volevo chiederle di richiedere un rimborso.": "pt-p-831-ex2",
    "un tè è molto buono.": "pt-b-852-ex1",
    "Mmm, un tè è molto buono.": "pt-b-852-ex2",
    "Cerco un paio di jeans.": "pt-t-955-ex1",
    "Scusi, cerco un paio di jeans.": "pt-t-955-ex2",
    "Volevo chiederle di presentare una proposta.": "pt-p-832-ex1",
    "Gentile cliente, volevo chiederle di presentare una proposta.": "pt-p-832-ex2",
    "un cappuccino è molto buono.": "pt-b-853-ex1",
    "Mmm, un cappuccino è molto buono.": "pt-b-853-ex2",
    "Avete una camicia in una taglia diversa?": "pt-t-956-ex1",
    "Scusi, avete una camicia in una taglia diversa?": "pt-t-956-ex2",
    "Volevo chiederle di discutere il contratto.": "pt-p-833-ex1",
    "Gentile cliente, volevo chiederle di discutere il contratto.": "pt-p-833-ex2",
    "un bicchiere d'acqua è molto buono.": "pt-b-854-ex1",
    "Mmm, un bicchiere d'acqua è molto buono.": "pt-b-854-ex2",
    "Avete una maglietta in una taglia diversa?": "pt-t-957-ex1",
    "Scusi, avete una maglietta in una taglia diversa?": "pt-t-957-ex2",
    "Volevo chiederle di confermare la consegna.": "pt-p-834-ex1",
    "Gentile cliente, volevo chiederle di confermare la consegna.": "pt-p-834-ex2",
    "una birra è molto buono.": "pt-b-855-ex1",
    "Mmm, una birra è molto buono.": "pt-b-855-ex2",
    "Avete un maglione in una taglia diversa?": "pt-t-958-ex1",
    "Scusi, avete un maglione in una taglia diversa?": "pt-t-958-ex2",
    "Volevo chiederle di annullare l'ordine.": "pt-p-835-ex1",
    "Gentile cliente, volevo chiederle di annullare l'ordine.": "pt-p-835-ex2",
    "un succo d'arancia è molto buono.": "pt-b-856-ex1",
    "Mmm, un succo d'arancia è molto buono.": "pt-b-856-ex2",
    "Avete una giacca in una taglia diversa?": "pt-t-959-ex1",
    "Scusi, avete una giacca in una taglia diversa?": "pt-t-959-ex2",
    "Volevo chiederle di spostare la scadenza.": "pt-p-836-ex1",
    "Gentile cliente, volevo chiederle di spostare la scadenza.": "pt-p-836-ex2",
    "una cioccolata calda è molto buono.": "pt-b-857-ex1",
    "Mmm, una cioccolata calda è molto buono.": "pt-b-857-ex2",
    "Avete un cappotto in una taglia diversa?": "pt-t-960-ex1",
    "Scusi, avete un cappotto in una taglia diversa?": "pt-t-960-ex2",
    "Volevo chiederle di allegare i documenti.": "pt-p-837-ex1",
    "Gentile cliente, volevo chiederle di allegare i documenti.": "pt-p-837-ex2",
    "un bicchiere di vino è molto buono.": "pt-b-858-ex1",
    "Mmm, un bicchiere di vino è molto buono.": "pt-b-858-ex2",
    "Avete un vestito in una taglia diversa?": "pt-t-961-ex1",
    "Scusi, avete un vestito in una taglia diversa?": "pt-t-961-ex2",
    "Volevo chiederle di fissare un incontro.": "pt-p-838-ex1",
    "Gentile cliente, volevo chiederle di fissare un incontro.": "pt-p-838-ex2",
    "una limonata è molto buono.": "pt-b-859-ex1",
    "Mmm, una limonata è molto buono.": "pt-b-859-ex2",
    "Avete una gonna in una taglia diversa?": "pt-t-962-ex1",
    "Scusi, avete una gonna in una taglia diversa?": "pt-t-962-ex2",
    "Volevo chiederle di organizzare il viaggio.": "pt-p-839-ex1",
    "Gentile cliente, volevo chiederle di organizzare il viaggio.": "pt-p-839-ex2",
    "un'aranciata è molto buono.": "pt-b-860-ex1",
    "Mmm, un'aranciata è molto buono.": "pt-b-860-ex2",
    "Avete un paio di pantaloni in una taglia diversa?": "pt-t-963-ex1",
    "Scusi, avete un paio di pantaloni in una taglia diversa?": "pt-t-963-ex2",
    "Volevo chiederle di verificare la disponibilità.": "pt-p-840-ex1",
    "Gentile cliente, volevo chiederle di verificare la disponibilità.": "pt-p-840-ex2",
    "un'acqua frizzante è molto buono.": "pt-b-861-ex1",
    "Mmm, un'acqua frizzante è molto buono.": "pt-b-861-ex2",
    "Avete un paio di scarpe in una taglia diversa?": "pt-t-964-ex1",
    "Scusi, avete un paio di scarpe in una taglia diversa?": "pt-t-964-ex2",
    "Volevo chiederle di ottenere un rimborso.": "pt-p-841-ex1",
    "Gentile cliente, volevo chiederle di ottenere un rimborso.": "pt-p-841-ex2",
    "un caffè macchiato è molto buono.": "pt-b-862-ex1",
    "Mmm, un caffè macchiato è molto buono.": "pt-b-862-ex2",
    "Avete un paio di stivali in una taglia diversa?": "pt-t-965-ex1",
    "Scusi, avete un paio di stivali in una taglia diversa?": "pt-t-965-ex2",
    "Volevo chiederle di avere un preventivo.": "pt-p-842-ex1",
    "Gentile cliente, volevo chiederle di avere un preventivo.": "pt-p-842-ex2",
    "una spremuta è molto buono.": "pt-b-863-ex1",
    "Mmm, una spremuta è molto buono.": "pt-b-863-ex2",
    "Avete una cravatta in una taglia diversa?": "pt-t-966-ex1",
    "Scusi, avete una cravatta in una taglia diversa?": "pt-t-966-ex2",
    "Volevo chiederle di chiarire una richiesta.": "pt-p-843-ex1",
    "Gentile cliente, volevo chiederle di chiarire una richiesta.": "pt-p-843-ex2",
    "un tè al limone è molto buono.": "pt-b-864-ex1",
    "Mmm, un tè al limone è molto buono.": "pt-b-864-ex2",
    "Avete una sciarpa in una taglia diversa?": "pt-t-967-ex1",
    "Scusi, avete una sciarpa in una taglia diversa?": "pt-t-967-ex2",
    "Volevo chiederle di confermare l'ordine.": "pt-p-844-ex1",
    "Gentile cliente, volevo chiederle di confermare l'ordine.": "pt-p-844-ex2",
    "un gelato è molto buono.": "pt-b-865-ex1",
    "Mmm, un gelato è molto buono.": "pt-b-865-ex2",
    "Avete un cappello in una taglia diversa?": "pt-t-968-ex1",
    "Scusi, avete un cappello in una taglia diversa?": "pt-t-968-ex2",
    "Volevo chiederle di controllare lo stato dell'ordine.": "pt-p-845-ex1",
    "Gentile cliente, volevo chiederle di controllare lo stato dell'ordine.": "pt-p-845-ex2",
    "un panino è molto buono.": "pt-b-866-ex1",
    "Mmm, un panino è molto buono.": "pt-b-866-ex2",
    "Avete dei guanti in una taglia diversa?": "pt-t-969-ex1",
    "Scusi, avete dei guanti in una taglia diversa?": "pt-t-969-ex2",
    "Volevo chiederle di lasciare un messaggio.": "pt-p-846-ex1",
    "Gentile cliente, volevo chiederle di lasciare un messaggio.": "pt-p-846-ex2",
    "una pizza è molto buono.": "pt-b-867-ex1",
    "Mmm, una pizza è molto buono.": "pt-b-867-ex2",
    "Avete un paio di calzini in una taglia diversa?": "pt-t-970-ex1",
    "Scusi, avete un paio di calzini in una taglia diversa?": "pt-t-970-ex2",
    "Volevo chiederle di programmare un colloquio.": "pt-p-847-ex1",
    "Gentile cliente, volevo chiederle di programmare un colloquio.": "pt-p-847-ex2",
    "un piatto di pasta è molto buono.": "pt-b-868-ex1",
    "Mmm, un piatto di pasta è molto buono.": "pt-b-868-ex2",
    "Avete un paio di occhiali in una taglia diversa?": "pt-t-971-ex1",
    "Scusi, avete un paio di occhiali in una taglia diversa?": "pt-t-971-ex2",
    "Volevo chiederle di cambiare la data.": "pt-p-848-ex1",
    "Gentile cliente, volevo chiederle di cambiare la data.": "pt-p-848-ex2",
    "un dolce è molto buono.": "pt-b-869-ex1",
    "Mmm, un dolce è molto buono.": "pt-b-869-ex2",
    "Avete un orologio in una taglia diversa?": "pt-t-972-ex1",
    "Scusi, avete un orologio in una taglia diversa?": "pt-t-972-ex2",
    "Volevo chiederle di iniziare una collaborazione.": "pt-p-849-ex1",
    "Gentile cliente, volevo chiederle di iniziare una collaborazione.": "pt-p-849-ex2",
    "il conto è molto buono.": "pt-b-870-ex1",
    "Mmm, il conto è molto buono.": "pt-b-870-ex2",
    "Avete una borsa in una taglia diversa?": "pt-t-973-ex1",
    "Scusi, avete una borsa in una taglia diversa?": "pt-t-973-ex2",
    "Volevo chiederle di prendere un appuntamento.": "pt-p-850-ex1",
    "Gentile cliente, volevo chiederle di prendere un appuntamento.": "pt-p-850-ex2",
    "un cornetto è molto buono.": "pt-b-871-ex1",
    "Mmm, un cornetto è molto buono.": "pt-b-871-ex2",
    "Avete uno zaino in una taglia diversa?": "pt-t-974-ex1",
    "Scusi, avete uno zaino in una taglia diversa?": "pt-t-974-ex2",
    "Volevo chiederle di pagare l'acconto.": "pt-p-851-ex1",
    "Gentile cliente, volevo chiederle di pagare l'acconto.": "pt-p-851-ex2",
    "una brioche è molto buono.": "pt-b-872-ex1",
    "Mmm, una brioche è molto buono.": "pt-b-872-ex2",
    "Avete una cintura in una taglia diversa?": "pt-t-975-ex1",
    "Scusi, avete una cintura in una taglia diversa?": "pt-t-975-ex2",
    "Volevo chiederle di ricevere un preventivo.": "pt-p-852-ex1",
    "Gentile cliente, volevo chiederle di ricevere un preventivo.": "pt-p-852-ex2",
    "un toast è molto buono.": "pt-b-873-ex1",
    "Mmm, un toast è molto buono.": "pt-b-873-ex2",
    "Avete un anello in una taglia diversa?": "pt-t-976-ex1",
    "Scusi, avete un anello in una taglia diversa?": "pt-t-976-ex2",
    "Potrei confermare l'appuntamento?": "pt-p-853-ex1",
    "Buongiorno, potrei confermare l'appuntamento?": "pt-p-853-ex2",
    "un primo è molto buono.": "pt-b-874-ex1",
    "Mmm, un primo è molto buono.": "pt-b-874-ex2",
    "Avete una collana in una taglia diversa?": "pt-t-977-ex1",
    "Scusi, avete una collana in una taglia diversa?": "pt-t-977-ex2",
    "Potrei chiedere un preventivo?": "pt-p-854-ex1",
    "Buongiorno, potrei chiedere un preventivo?": "pt-p-854-ex2",
    "un secondo è molto buono.": "pt-b-875-ex1",
    "Mmm, un secondo è molto buono.": "pt-b-875-ex2",
    "Avete un bracciale in una taglia diversa?": "pt-t-978-ex1",
    "Scusi, avete un bracciale in una taglia diversa?": "pt-t-978-ex2",
    "Potrei organizzare una riunione?": "pt-p-855-ex1",
    "Buongiorno, potrei organizzare una riunione?": "pt-p-855-ex2",
    "un contorno è molto buono.": "pt-b-876-ex1",
    "Mmm, un contorno è molto buono.": "pt-b-876-ex2",
    "Avete una felpa in una taglia diversa?": "pt-t-979-ex1",
    "Scusi, avete una felpa in una taglia diversa?": "pt-t-979-ex2",
    "Potrei ringraziarla per la disponibilità?": "pt-p-856-ex1",
    "Buongiorno, potrei ringraziarla per la disponibilità?": "pt-p-856-ex2",
    "un'insalata è molto buono.": "pt-b-877-ex1",
    "Mmm, un'insalata è molto buono.": "pt-b-877-ex2",
    "Avete un costume da bagno in una taglia diversa?": "pt-t-980-ex1",
    "Scusi, avete un costume da bagno in una taglia diversa?": "pt-t-980-ex2",
    "Potrei inviare la fattura?": "pt-p-857-ex1",
    "Buongiorno, potrei inviare la fattura?": "pt-p-857-ex2",
    "un'acqua naturale è molto buono.": "pt-b-878-ex1",
    "Mmm, un'acqua naturale è molto buono.": "pt-b-878-ex2",
    "Avete un pigiama in una taglia diversa?": "pt-t-981-ex1",
    "Scusi, avete un pigiama in una taglia diversa?": "pt-t-981-ex2",
    "Potrei controllare i prezzi?": "pt-p-858-ex1",
    "Buongiorno, potrei controllare i prezzi?": "pt-p-858-ex2",
    "un vino rosso è molto buono.": "pt-b-879-ex1",
    "Mmm, un vino rosso è molto buono.": "pt-b-879-ex2",
    "Avete una tuta in una taglia diversa?": "pt-t-982-ex1",
    "Scusi, avete una tuta in una taglia diversa?": "pt-t-982-ex2",
    "Potrei prenotare un tavolo?": "pt-p-859-ex1",
    "Buongiorno, potrei prenotare un tavolo?": "pt-p-859-ex2",
    "un prosecco è molto buono.": "pt-b-880-ex1",
    "Mmm, un prosecco è molto buono.": "pt-b-880-ex2",
    "Avete un abito in una taglia diversa?": "pt-t-983-ex1",
    "Scusi, avete un abito in una taglia diversa?": "pt-t-983-ex2",
    "Potrei modificare la prenotazione?": "pt-p-860-ex1",
    "Buongiorno, potrei modificare la prenotazione?": "pt-p-860-ex2",
    "Chi è mia madre?": "pt-b-881-ex1",
    "Scusi, chi è mia madre?": "pt-b-881-ex2",
    "Avete una polo in una taglia diversa?": "pt-t-984-ex1",
    "Scusi, avete una polo in una taglia diversa?": "pt-t-984-ex2",
    "Potrei richiedere un rimborso?": "pt-p-861-ex1",
    "Buongiorno, potrei richiedere un rimborso?": "pt-p-861-ex2",
    "Chi è mio padre?": "pt-b-882-ex1",
    "Scusi, chi è mio padre?": "pt-b-882-ex2",
    "Avete un paio di jeans in una taglia diversa?": "pt-t-985-ex1",
    "Scusi, avete un paio di jeans in una taglia diversa?": "pt-t-985-ex2",
    "Potrei presentare una proposta?": "pt-p-862-ex1",
    "Buongiorno, potrei presentare una proposta?": "pt-p-862-ex2",
    "Chi è mio fratello?": "pt-b-883-ex1",
    "Scusi, chi è mio fratello?": "pt-b-883-ex2",
    "A che ora arriva l'autobus?": "pt-t-986-ex1",
    "Scusi, a che ora arriva l'autobus?": "pt-t-986-ex2",
    "Potrei discutere il contratto?": "pt-p-863-ex1",
    "Buongiorno, potrei discutere il contratto?": "pt-p-863-ex2",
    "Chi è mia sorella?": "pt-b-884-ex1",
    "Scusi, chi è mia sorella?": "pt-b-884-ex2",
    "A che ora arriva l'aereo?": "pt-t-990-ex1",
    "Scusi, a che ora arriva l'aereo?": "pt-t-990-ex2",
    "Potrei confermare la consegna?": "pt-p-864-ex1",
    "Buongiorno, potrei confermare la consegna?": "pt-p-864-ex2",
    "Chi è mio marito?": "pt-b-885-ex1",
    "Scusi, chi è mio marito?": "pt-b-885-ex2",
    "A che ora arriva il pullman notturno?": "pt-t-999-ex1",
    "Scusi, a che ora arriva il pullman notturno?": "pt-t-999-ex2",
    "Potrei annullare l'ordine?": "pt-p-865-ex1",
    "Buongiorno, potrei annullare l'ordine?": "pt-p-865-ex2",
    "Chi è mia moglie?": "pt-b-886-ex1",
    "Scusi, chi è mia moglie?": "pt-b-886-ex2",
    "Potrei spostare la scadenza?": "pt-p-866-ex1",
    "Buongiorno, potrei spostare la scadenza?": "pt-p-866-ex2",
    "Chi è il mio ragazzo?": "pt-b-887-ex1",
    "Scusi, chi è il mio ragazzo?": "pt-b-887-ex2",
    "Potrei allegare i documenti?": "pt-p-867-ex1",
    "Buongiorno, potrei allegare i documenti?": "pt-p-867-ex2",
    "Chi è la mia ragazza?": "pt-b-888-ex1",
    "Scusi, chi è la mia ragazza?": "pt-b-888-ex2",
    "Potrei fissare un incontro?": "pt-p-868-ex1",
    "Buongiorno, potrei fissare un incontro?": "pt-p-868-ex2",
    "Chi è il mio amico?": "pt-b-889-ex1",
    "Scusi, chi è il mio amico?": "pt-b-889-ex2",
    "Potrei organizzare il viaggio?": "pt-p-869-ex1",
    "Buongiorno, potrei organizzare il viaggio?": "pt-p-869-ex2",
    "Chi è la mia amica?": "pt-b-890-ex1",
    "Scusi, chi è la mia amica?": "pt-b-890-ex2",
    "Potrei verificare la disponibilità?": "pt-p-870-ex1",
    "Buongiorno, potrei verificare la disponibilità?": "pt-p-870-ex2",
    "Chi è mio figlio?": "pt-b-891-ex1",
    "Scusi, chi è mio figlio?": "pt-b-891-ex2",
    "Potrei ottenere un rimborso?": "pt-p-871-ex1",
    "Buongiorno, potrei ottenere un rimborso?": "pt-p-871-ex2",
    "Chi è mia figlia?": "pt-b-892-ex1",
    "Scusi, chi è mia figlia?": "pt-b-892-ex2",
    "Potrei avere un preventivo?": "pt-p-872-ex1",
    "Buongiorno, potrei avere un preventivo?": "pt-p-872-ex2",
    "Chi è mio nonno?": "pt-b-893-ex1",
    "Scusi, chi è mio nonno?": "pt-b-893-ex2",
    "Potrei chiarire una richiesta?": "pt-p-873-ex1",
    "Buongiorno, potrei chiarire una richiesta?": "pt-p-873-ex2",
    "Chi è mia nonna?": "pt-b-894-ex1",
    "Scusi, chi è mia nonna?": "pt-b-894-ex2",
    "Potrei confermare l'ordine?": "pt-p-874-ex1",
    "Buongiorno, potrei confermare l'ordine?": "pt-p-874-ex2",
    "Chi è mio zio?": "pt-b-895-ex1",
    "Scusi, chi è mio zio?": "pt-b-895-ex2",
    "Potrei controllare lo stato dell'ordine?": "pt-p-875-ex1",
    "Buongiorno, potrei controllare lo stato dell'ordine?": "pt-p-875-ex2",
    "Chi è mia zia?": "pt-b-896-ex1",
    "Scusi, chi è mia zia?": "pt-b-896-ex2",
    "Potrei lasciare un messaggio?": "pt-p-876-ex1",
    "Buongiorno, potrei lasciare un messaggio?": "pt-p-876-ex2",
    "Chi è mio cugino?": "pt-b-897-ex1",
    "Scusi, chi è mio cugino?": "pt-b-897-ex2",
    "Potrei programmare un colloquio?": "pt-p-877-ex1",
    "Buongiorno, potrei programmare un colloquio?": "pt-p-877-ex2",
    "Chi è il mio capo?": "pt-b-898-ex1",
    "Scusi, chi è il mio capo?": "pt-b-898-ex2",
    "Potrei cambiare la data?": "pt-p-878-ex1",
    "Buongiorno, potrei cambiare la data?": "pt-p-878-ex2",
    "Chi è il mio collega?": "pt-b-899-ex1",
    "Scusi, chi è il mio collega?": "pt-b-899-ex2",
    "Potrei iniziare una collaborazione?": "pt-p-879-ex1",
    "Buongiorno, potrei iniziare una collaborazione?": "pt-p-879-ex2",
    "Chi è il mio insegnante?": "pt-b-900-ex1",
    "Scusi, chi è il mio insegnante?": "pt-b-900-ex2",
    "Potrei prendere un appuntamento?": "pt-p-880-ex1",
    "Buongiorno, potrei prendere un appuntamento?": "pt-p-880-ex2",
    "Chi è il mio vicino di casa?": "pt-b-901-ex1",
    "Scusi, chi è il mio vicino di casa?": "pt-b-901-ex2",
    "Potrei pagare l'acconto?": "pt-p-881-ex1",
    "Buongiorno, potrei pagare l'acconto?": "pt-p-881-ex2",
    "Chi è il cameriere?": "pt-b-902-ex1",
    "Scusi, chi è il cameriere?": "pt-b-902-ex2",
    "Potrei ricevere un preventivo?": "pt-p-882-ex1",
    "Buongiorno, potrei ricevere un preventivo?": "pt-p-882-ex2",
    "Chi è la cameriera?": "pt-b-903-ex1",
    "Scusi, chi è la cameriera?": "pt-b-903-ex2",
    "Dobbiamo confermare l'appuntamento.": "pt-p-883-ex1",
    "Oggi dobbiamo confermare l'appuntamento.": "pt-p-883-ex2",
    "Chi è il medico?": "pt-b-904-ex1",
    "Scusi, chi è il medico?": "pt-b-904-ex2",
    "Dobbiamo chiedere un preventivo.": "pt-p-884-ex1",
    "Oggi dobbiamo chiedere un preventivo.": "pt-p-884-ex2",
    "Chi è il farmacista?": "pt-b-905-ex1",
    "Scusi, chi è il farmacista?": "pt-b-905-ex2",
    "Dobbiamo organizzare una riunione.": "pt-p-885-ex1",
    "Oggi dobbiamo organizzare una riunione.": "pt-p-885-ex2",
    "Chi è il poliziotto?": "pt-b-906-ex1",
    "Scusi, chi è il poliziotto?": "pt-b-906-ex2",
    "Dobbiamo ringraziarla per la disponibilità.": "pt-p-886-ex1",
    "Oggi dobbiamo ringraziarla per la disponibilità.": "pt-p-886-ex2",
    "Chi è il tassista?": "pt-b-907-ex1",
    "Scusi, chi è il tassista?": "pt-b-907-ex2",
    "Dobbiamo inviare la fattura.": "pt-p-887-ex1",
    "Oggi dobbiamo inviare la fattura.": "pt-p-887-ex2",
    "Chi è il controllore?": "pt-b-908-ex1",
    "Scusi, chi è il controllore?": "pt-b-908-ex2",
    "Dobbiamo controllare i prezzi.": "pt-p-888-ex1",
    "Oggi dobbiamo controllare i prezzi.": "pt-p-888-ex2",
    "Chi è il receptionist?": "pt-b-909-ex1",
    "Scusi, chi è il receptionist?": "pt-b-909-ex2",
    "Dobbiamo prenotare un tavolo.": "pt-p-889-ex1",
    "Oggi dobbiamo prenotare un tavolo.": "pt-p-889-ex2",
    "Chi è il commesso?": "pt-b-910-ex1",
    "Scusi, chi è il commesso?": "pt-b-910-ex2",
    "Dobbiamo modificare la prenotazione.": "pt-p-890-ex1",
    "Oggi dobbiamo modificare la prenotazione.": "pt-p-890-ex2",
    "Dov'è mia madre adesso?": "pt-b-911-ex1",
    "Scusi, dov'è mia madre adesso?": "pt-b-911-ex2",
    "Dobbiamo richiedere un rimborso.": "pt-p-891-ex1",
    "Oggi dobbiamo richiedere un rimborso.": "pt-p-891-ex2",
    "Dov'è mio padre adesso?": "pt-b-912-ex1",
    "Scusi, dov'è mio padre adesso?": "pt-b-912-ex2",
    "Dobbiamo presentare una proposta.": "pt-p-892-ex1",
    "Oggi dobbiamo presentare una proposta.": "pt-p-892-ex2",
    "Dov'è mio fratello adesso?": "pt-b-913-ex1",
    "Scusi, dov'è mio fratello adesso?": "pt-b-913-ex2",
    "Dobbiamo discutere il contratto.": "pt-p-893-ex1",
    "Oggi dobbiamo discutere il contratto.": "pt-p-893-ex2",
    "Posso cambiare la fascia oraria?": "svy-delivery-100",
    "Dov'è mia sorella adesso?": "pt-b-914-ex1",
    "Scusi, dov'è mia sorella adesso?": "pt-b-914-ex2",
    "Dobbiamo confermare la consegna.": "pt-p-894-ex1",
    "Oggi dobbiamo confermare la consegna.": "pt-p-894-ex2",
    "Dov'è mio marito adesso?": "pt-b-915-ex1",
    "Scusi, dov'è mio marito adesso?": "pt-b-915-ex2",
    "Dobbiamo annullare l'ordine.": "pt-p-895-ex1",
    "Oggi dobbiamo annullare l'ordine.": "pt-p-895-ex2",
    "Dov'è mia moglie adesso?": "pt-b-916-ex1",
    "Scusi, dov'è mia moglie adesso?": "pt-b-916-ex2",
    "Dobbiamo spostare la scadenza.": "pt-p-896-ex1",
    "Oggi dobbiamo spostare la scadenza.": "pt-p-896-ex2",
    "Dov'è il mio ragazzo adesso?": "pt-b-917-ex1",
    "Scusi, dov'è il mio ragazzo adesso?": "pt-b-917-ex2",
    "Dobbiamo allegare i documenti.": "pt-p-897-ex1",
    "Oggi dobbiamo allegare i documenti.": "pt-p-897-ex2",
    "Dov'è la mia ragazza adesso?": "pt-b-918-ex1",
    "Scusi, dov'è la mia ragazza adesso?": "pt-b-918-ex2",
    "Dobbiamo fissare un incontro.": "pt-p-898-ex1",
    "Oggi dobbiamo fissare un incontro.": "pt-p-898-ex2",
    "Dov'è il mio amico adesso?": "pt-b-919-ex1",
    "Scusi, dov'è il mio amico adesso?": "pt-b-919-ex2",
    "Dobbiamo organizzare il viaggio.": "pt-p-899-ex1",
    "Oggi dobbiamo organizzare il viaggio.": "pt-p-899-ex2",
    "Dov'è la mia amica adesso?": "pt-b-920-ex1",
    "Scusi, dov'è la mia amica adesso?": "pt-b-920-ex2",
    "Dobbiamo verificare la disponibilità.": "pt-p-900-ex1",
    "Oggi dobbiamo verificare la disponibilità.": "pt-p-900-ex2",
    "Dov'è mio figlio adesso?": "pt-b-921-ex1",
    "Scusi, dov'è mio figlio adesso?": "pt-b-921-ex2",
    "Dobbiamo ottenere un rimborso.": "pt-p-901-ex1",
    "Oggi dobbiamo ottenere un rimborso.": "pt-p-901-ex2",
    "Dov'è mia figlia adesso?": "pt-b-922-ex1",
    "Scusi, dov'è mia figlia adesso?": "pt-b-922-ex2",
    "Dobbiamo avere un preventivo.": "pt-p-902-ex1",
    "Oggi dobbiamo avere un preventivo.": "pt-p-902-ex2",
    "Dov'è mio nonno adesso?": "pt-b-923-ex1",
    "Scusi, dov'è mio nonno adesso?": "pt-b-923-ex2",
    "Dobbiamo chiarire una richiesta.": "pt-p-903-ex1",
    "Oggi dobbiamo chiarire una richiesta.": "pt-p-903-ex2",
    "Dov'è mia nonna adesso?": "pt-b-924-ex1",
    "Scusi, dov'è mia nonna adesso?": "pt-b-924-ex2",
    "Dobbiamo confermare l'ordine.": "pt-p-904-ex1",
    "Oggi dobbiamo confermare l'ordine.": "pt-p-904-ex2",
    "Dov'è mio zio adesso?": "pt-b-925-ex1",
    "Scusi, dov'è mio zio adesso?": "pt-b-925-ex2",
    "Dobbiamo controllare lo stato dell'ordine.": "pt-p-905-ex1",
    "Oggi dobbiamo controllare lo stato dell'ordine.": "pt-p-905-ex2",
    "Dov'è mia zia adesso?": "pt-b-926-ex1",
    "Scusi, dov'è mia zia adesso?": "pt-b-926-ex2",
    "Dobbiamo lasciare un messaggio.": "pt-p-906-ex1",
    "Oggi dobbiamo lasciare un messaggio.": "pt-p-906-ex2",
    "Dov'è mio cugino adesso?": "pt-b-927-ex1",
    "Scusi, dov'è mio cugino adesso?": "pt-b-927-ex2",
    "Dobbiamo programmare un colloquio.": "pt-p-907-ex1",
    "Oggi dobbiamo programmare un colloquio.": "pt-p-907-ex2",
    "Dov'è il mio capo adesso?": "pt-b-928-ex1",
    "Scusi, dov'è il mio capo adesso?": "pt-b-928-ex2",
    "Dobbiamo cambiare la data.": "pt-p-908-ex1",
    "Oggi dobbiamo cambiare la data.": "pt-p-908-ex2",
    "Dov'è il mio collega adesso?": "pt-b-929-ex1",
    "Scusi, dov'è il mio collega adesso?": "pt-b-929-ex2",
    "Dobbiamo iniziare una collaborazione.": "pt-p-909-ex1",
    "Oggi dobbiamo iniziare una collaborazione.": "pt-p-909-ex2",
    "Dov'è il mio insegnante adesso?": "pt-b-930-ex1",
    "Scusi, dov'è il mio insegnante adesso?": "pt-b-930-ex2",
    "Dobbiamo prendere un appuntamento.": "pt-p-910-ex1",
    "Oggi dobbiamo prendere un appuntamento.": "pt-p-910-ex2",
    "Dov'è il mio vicino di casa adesso?": "pt-b-931-ex1",
    "Scusi, dov'è il mio vicino di casa adesso?": "pt-b-931-ex2",
    "Dobbiamo pagare l'acconto.": "pt-p-911-ex1",
    "Oggi dobbiamo pagare l'acconto.": "pt-p-911-ex2",
    "Dov'è il cameriere adesso?": "pt-b-932-ex1",
    "Scusi, dov'è il cameriere adesso?": "pt-b-932-ex2",
    "Dobbiamo ricevere un preventivo.": "pt-p-912-ex1",
    "Oggi dobbiamo ricevere un preventivo.": "pt-p-912-ex2",
    "Dov'è la cameriera adesso?": "pt-b-933-ex1",
    "Scusi, dov'è la cameriera adesso?": "pt-b-933-ex2",
    "Saremmo felici di confermare l'appuntamento.": "pt-p-913-ex1",
    "Volentieri, saremmo felici di confermare l'appuntamento.": "pt-p-913-ex2",
    "Dov'è il medico adesso?": "pt-b-934-ex1",
    "Scusi, dov'è il medico adesso?": "pt-b-934-ex2",
    "Saremmo felici di chiedere un preventivo.": "pt-p-914-ex1",
    "Volentieri, saremmo felici di chiedere un preventivo.": "pt-p-914-ex2",
    "Dov'è il farmacista adesso?": "pt-b-935-ex1",
    "Scusi, dov'è il farmacista adesso?": "pt-b-935-ex2",
    "Saremmo felici di organizzare una riunione.": "pt-p-915-ex1",
    "Volentieri, saremmo felici di organizzare una riunione.": "pt-p-915-ex2",
    "Dov'è il poliziotto adesso?": "pt-b-936-ex1",
    "Scusi, dov'è il poliziotto adesso?": "pt-b-936-ex2",
    "Saremmo felici di ringraziarla per la disponibilità.": "pt-p-916-ex1",
    "Volentieri, saremmo felici di ringraziarla per la disponibilità.": "pt-p-916-ex2",
    "Dov'è il tassista adesso?": "pt-b-937-ex1",
    "Scusi, dov'è il tassista adesso?": "pt-b-937-ex2",
    "Saremmo felici di inviare la fattura.": "pt-p-917-ex1",
    "Volentieri, saremmo felici di inviare la fattura.": "pt-p-917-ex2",
    "Dov'è il controllore adesso?": "pt-b-938-ex1",
    "Scusi, dov'è il controllore adesso?": "pt-b-938-ex2",
    "Saremmo felici di controllare i prezzi.": "pt-p-918-ex1",
    "Volentieri, saremmo felici di controllare i prezzi.": "pt-p-918-ex2",
    "Dov'è il receptionist adesso?": "pt-b-939-ex1",
    "Scusi, dov'è il receptionist adesso?": "pt-b-939-ex2",
    "Saremmo felici di prenotare un tavolo.": "pt-p-919-ex1",
    "Volentieri, saremmo felici di prenotare un tavolo.": "pt-p-919-ex2",
    "Dov'è il commesso adesso?": "pt-b-940-ex1",
    "Scusi, dov'è il commesso adesso?": "pt-b-940-ex2",
    "Saremmo felici di modificare la prenotazione.": "pt-p-920-ex1",
    "Volentieri, saremmo felici di modificare la prenotazione.": "pt-p-920-ex2",
    "Ho bisogno di il libro.": "pt-b-941-ex1",
    "Adesso ho bisogno di il libro.": "pt-b-941-ex2",
    "Saremmo felici di richiedere un rimborso.": "pt-p-921-ex1",
    "Volentieri, saremmo felici di richiedere un rimborso.": "pt-p-921-ex2",
    "Ho bisogno di la chiave.": "pt-b-942-ex1",
    "Adesso ho bisogno di la chiave.": "pt-b-942-ex2",
    "Saremmo felici di presentare una proposta.": "pt-p-922-ex1",
    "Volentieri, saremmo felici di presentare una proposta.": "pt-p-922-ex2",
    "Ho bisogno di il telefono.": "pt-b-943-ex1",
    "Adesso ho bisogno di il telefono.": "pt-b-943-ex2",
    "Saremmo felici di discutere il contratto.": "pt-p-923-ex1",
    "Volentieri, saremmo felici di discutere il contratto.": "pt-p-923-ex2",
    "Ho bisogno di la borsa.": "pt-b-944-ex1",
    "Adesso ho bisogno di la borsa.": "pt-b-944-ex2",
    "Saremmo felici di confermare la consegna.": "pt-p-924-ex1",
    "Volentieri, saremmo felici di confermare la consegna.": "pt-p-924-ex2",
    "Ho bisogno di il portafoglio.": "pt-b-945-ex1",
    "Adesso ho bisogno di il portafoglio.": "pt-b-945-ex2",
    "Saremmo felici di annullare l'ordine.": "pt-p-925-ex1",
    "Volentieri, saremmo felici di annullare l'ordine.": "pt-p-925-ex2",
    "Ho bisogno di la bottiglia.": "pt-b-946-ex1",
    "Adesso ho bisogno di la bottiglia.": "pt-b-946-ex2",
    "Saremmo felici di spostare la scadenza.": "pt-p-926-ex1",
    "Volentieri, saremmo felici di spostare la scadenza.": "pt-p-926-ex2",
    "Ho bisogno di il bicchiere.": "pt-b-947-ex1",
    "Adesso ho bisogno di il bicchiere.": "pt-b-947-ex2",
    "Saremmo felici di allegare i documenti.": "pt-p-927-ex1",
    "Volentieri, saremmo felici di allegare i documenti.": "pt-p-927-ex2",
    "Ho bisogno di il piatto.": "pt-b-948-ex1",
    "Adesso ho bisogno di il piatto.": "pt-b-948-ex2",
    "Saremmo felici di fissare un incontro.": "pt-p-928-ex1",
    "Volentieri, saremmo felici di fissare un incontro.": "pt-p-928-ex2",
    "Ho bisogno di la forchetta.": "pt-b-949-ex1",
    "Adesso ho bisogno di la forchetta.": "pt-b-949-ex2",
    "Saremmo felici di organizzare il viaggio.": "pt-p-929-ex1",
    "Volentieri, saremmo felici di organizzare il viaggio.": "pt-p-929-ex2",
    "Ho bisogno di il coltello.": "pt-b-950-ex1",
    "Adesso ho bisogno di il coltello.": "pt-b-950-ex2",
    "Saremmo felici di verificare la disponibilità.": "pt-p-930-ex1",
    "Volentieri, saremmo felici di verificare la disponibilità.": "pt-p-930-ex2",
    "Ho bisogno di il cucchiaio.": "pt-b-951-ex1",
    "Adesso ho bisogno di il cucchiaio.": "pt-b-951-ex2",
    "Saremmo felici di ottenere un rimborso.": "pt-p-931-ex1",
    "Volentieri, saremmo felici di ottenere un rimborso.": "pt-p-931-ex2",
    "Ho bisogno di la tazza.": "pt-b-952-ex1",
    "Adesso ho bisogno di la tazza.": "pt-b-952-ex2",
    "Saremmo felici di avere un preventivo.": "pt-p-932-ex1",
    "Volentieri, saremmo felici di avere un preventivo.": "pt-p-932-ex2",
    "Ho bisogno di il biglietto.": "pt-b-953-ex1",
    "Adesso ho bisogno di il biglietto.": "pt-b-953-ex2",
    "Saremmo felici di chiarire una richiesta.": "pt-p-933-ex1",
    "Volentieri, saremmo felici di chiarire una richiesta.": "pt-p-933-ex2",
    "Ho bisogno di la mappa.": "pt-b-954-ex1",
    "Adesso ho bisogno di la mappa.": "pt-b-954-ex2",
    "Saremmo felici di confermare l'ordine.": "pt-p-934-ex1",
    "Volentieri, saremmo felici di confermare l'ordine.": "pt-p-934-ex2",
    "Ho bisogno di la giacca.": "pt-b-955-ex1",
    "Adesso ho bisogno di la giacca.": "pt-b-955-ex2",
    "Saremmo felici di controllare lo stato dell'ordine.": "pt-p-935-ex1",
    "Volentieri, saremmo felici di controllare lo stato dell'ordine.": "pt-p-935-ex2",
    "Ho bisogno di l'ombrello.": "pt-b-956-ex1",
    "Adesso ho bisogno di l'ombrello.": "pt-b-956-ex2",
    "Saremmo felici di lasciare un messaggio.": "pt-p-936-ex1",
    "Volentieri, saremmo felici di lasciare un messaggio.": "pt-p-936-ex2",
    "Ho bisogno di la penna.": "pt-b-957-ex1",
    "Adesso ho bisogno di la penna.": "pt-b-957-ex2",
    "Saremmo felici di programmare un colloquio.": "pt-p-937-ex1",
    "Volentieri, saremmo felici di programmare un colloquio.": "pt-p-937-ex2",
    "Ho bisogno di il quaderno.": "pt-b-958-ex1",
    "Adesso ho bisogno di il quaderno.": "pt-b-958-ex2",
    "Saremmo felici di cambiare la data.": "pt-p-938-ex1",
    "Volentieri, saremmo felici di cambiare la data.": "pt-p-938-ex2",
    "Ho bisogno di la sedia.": "pt-b-959-ex1",
    "Adesso ho bisogno di la sedia.": "pt-b-959-ex2",
    "Saremmo felici di iniziare una collaborazione.": "pt-p-939-ex1",
    "Volentieri, saremmo felici di iniziare una collaborazione.": "pt-p-939-ex2",
    "Ho bisogno di il tavolo.": "pt-b-960-ex1",
    "Adesso ho bisogno di il tavolo.": "pt-b-960-ex2",
    "Saremmo felici di prendere un appuntamento.": "pt-p-940-ex1",
    "Volentieri, saremmo felici di prendere un appuntamento.": "pt-p-940-ex2",
    "Ho bisogno di lo specchio.": "pt-b-961-ex1",
    "Adesso ho bisogno di lo specchio.": "pt-b-961-ex2",
    "Saremmo felici di pagare l'acconto.": "pt-p-941-ex1",
    "Volentieri, saremmo felici di pagare l'acconto.": "pt-p-941-ex2",
    "Ho bisogno di l'asciugamano.": "pt-b-962-ex1",
    "Adesso ho bisogno di l'asciugamano.": "pt-b-962-ex2",
    "Saremmo felici di ricevere un preventivo.": "pt-p-942-ex1",
    "Volentieri, saremmo felici di ricevere un preventivo.": "pt-p-942-ex2",
    "Ho bisogno di lo spazzolino.": "pt-b-963-ex1",
    "Adesso ho bisogno di lo spazzolino.": "pt-b-963-ex2",
    "Non vediamo l'ora di confermare l'appuntamento.": "pt-p-943-ex1",
    "Certo, non vediamo l'ora di confermare l'appuntamento.": "pt-p-943-ex2",
    "Ho bisogno di la crema.": "pt-b-964-ex1",
    "Adesso ho bisogno di la crema.": "pt-b-964-ex2",
    "Non vediamo l'ora di chiedere un preventivo.": "pt-p-944-ex1",
    "Certo, non vediamo l'ora di chiedere un preventivo.": "pt-p-944-ex2",
    "Ho bisogno di il caricatore.": "pt-b-965-ex1",
    "Adesso ho bisogno di il caricatore.": "pt-b-965-ex2",
    "Non vediamo l'ora di organizzare una riunione.": "pt-p-945-ex1",
    "Certo, non vediamo l'ora di organizzare una riunione.": "pt-p-945-ex2",
    "Ho bisogno di le cuffie.": "pt-b-966-ex1",
    "Adesso ho bisogno di le cuffie.": "pt-b-966-ex2",
    "Non vediamo l'ora di ringraziarla per la disponibilità.": "pt-p-946-ex1",
    "Certo, non vediamo l'ora di ringraziarla per la disponibilità.": "pt-p-946-ex2",
    "Ho bisogno di la pila.": "pt-b-967-ex1",
    "Adesso ho bisogno di la pila.": "pt-b-967-ex2",
    "Non vediamo l'ora di inviare la fattura.": "pt-p-947-ex1",
    "Certo, non vediamo l'ora di inviare la fattura.": "pt-p-947-ex2",
    "Ho bisogno di il passaporto.": "pt-b-968-ex1",
    "Adesso ho bisogno di il passaporto.": "pt-b-968-ex2",
    "Non vediamo l'ora di controllare i prezzi.": "pt-p-948-ex1",
    "Certo, non vediamo l'ora di controllare i prezzi.": "pt-p-948-ex2",
    "Ho bisogno di la valigia.": "pt-b-969-ex1",
    "Adesso ho bisogno di la valigia.": "pt-b-969-ex2",
    "Non vediamo l'ora di prenotare un tavolo.": "pt-p-949-ex1",
    "Certo, non vediamo l'ora di prenotare un tavolo.": "pt-p-949-ex2",
    "Ho bisogno di la carta.": "pt-b-970-ex1",
    "Adesso ho bisogno di la carta.": "pt-b-970-ex2",
    "Non vediamo l'ora di modificare la prenotazione.": "pt-p-950-ex1",
    "Certo, non vediamo l'ora di modificare la prenotazione.": "pt-p-950-ex2",
    "Cerco il libro.": "pt-b-971-ex1",
    "Scusi, cerco il libro.": "pt-b-971-ex2",
    "Non vediamo l'ora di richiedere un rimborso.": "pt-p-951-ex1",
    "Certo, non vediamo l'ora di richiedere un rimborso.": "pt-p-951-ex2",
    "Cerco la chiave.": "pt-b-972-ex1",
    "Scusi, cerco la chiave.": "pt-b-972-ex2",
    "Non vediamo l'ora di presentare una proposta.": "pt-p-952-ex1",
    "Certo, non vediamo l'ora di presentare una proposta.": "pt-p-952-ex2",
    "Cerco il telefono.": "pt-b-973-ex1",
    "Scusi, cerco il telefono.": "pt-b-973-ex2",
    "Non vediamo l'ora di discutere il contratto.": "pt-p-953-ex1",
    "Certo, non vediamo l'ora di discutere il contratto.": "pt-p-953-ex2",
    "Cerco la borsa.": "pt-b-974-ex1",
    "Scusi, cerco la borsa.": "pt-b-974-ex2",
    "Non vediamo l'ora di confermare la consegna.": "pt-p-954-ex1",
    "Certo, non vediamo l'ora di confermare la consegna.": "pt-p-954-ex2",
    "Cerco il portafoglio.": "pt-b-975-ex1",
    "Scusi, cerco il portafoglio.": "pt-b-975-ex2",
    "Non vediamo l'ora di annullare l'ordine.": "pt-p-955-ex1",
    "Certo, non vediamo l'ora di annullare l'ordine.": "pt-p-955-ex2",
    "Cerco la bottiglia.": "pt-b-976-ex1",
    "Scusi, cerco la bottiglia.": "pt-b-976-ex2",
    "Non vediamo l'ora di spostare la scadenza.": "pt-p-956-ex1",
    "Certo, non vediamo l'ora di spostare la scadenza.": "pt-p-956-ex2",
    "Cerco il bicchiere.": "pt-b-977-ex1",
    "Scusi, cerco il bicchiere.": "pt-b-977-ex2",
    "Non vediamo l'ora di allegare i documenti.": "pt-p-957-ex1",
    "Certo, non vediamo l'ora di allegare i documenti.": "pt-p-957-ex2",
    "Cerco il piatto.": "pt-b-978-ex1",
    "Scusi, cerco il piatto.": "pt-b-978-ex2",
    "Non vediamo l'ora di fissare un incontro.": "pt-p-958-ex1",
    "Certo, non vediamo l'ora di fissare un incontro.": "pt-p-958-ex2",
    "Cerco la forchetta.": "pt-b-979-ex1",
    "Scusi, cerco la forchetta.": "pt-b-979-ex2",
    "Non vediamo l'ora di organizzare il viaggio.": "pt-p-959-ex1",
    "Certo, non vediamo l'ora di organizzare il viaggio.": "pt-p-959-ex2",
    "Cerco il coltello.": "pt-b-980-ex1",
    "Scusi, cerco il coltello.": "pt-b-980-ex2",
    "Non vediamo l'ora di verificare la disponibilità.": "pt-p-960-ex1",
    "Certo, non vediamo l'ora di verificare la disponibilità.": "pt-p-960-ex2",
    "Cerco il cucchiaio.": "pt-b-981-ex1",
    "Scusi, cerco il cucchiaio.": "pt-b-981-ex2",
    "Non vediamo l'ora di ottenere un rimborso.": "pt-p-961-ex1",
    "Certo, non vediamo l'ora di ottenere un rimborso.": "pt-p-961-ex2",
    "Cerco la tazza.": "pt-b-982-ex1",
    "Scusi, cerco la tazza.": "pt-b-982-ex2",
    "Non vediamo l'ora di avere un preventivo.": "pt-p-962-ex1",
    "Certo, non vediamo l'ora di avere un preventivo.": "pt-p-962-ex2",
    "Cerco il biglietto.": "pt-b-983-ex1",
    "Scusi, cerco il biglietto.": "pt-b-983-ex2",
    "Non vediamo l'ora di chiarire una richiesta.": "pt-p-963-ex1",
    "Certo, non vediamo l'ora di chiarire una richiesta.": "pt-p-963-ex2",
    "Cerco la mappa.": "pt-b-984-ex1",
    "Scusi, cerco la mappa.": "pt-b-984-ex2",
    "Non vediamo l'ora di confermare l'ordine.": "pt-p-964-ex1",
    "Certo, non vediamo l'ora di confermare l'ordine.": "pt-p-964-ex2",
    "Cerco la giacca.": "pt-b-985-ex1",
    "Scusi, cerco la giacca.": "pt-b-985-ex2",
    "Non vediamo l'ora di controllare lo stato dell'ordine.": "pt-p-965-ex1",
    "Certo, non vediamo l'ora di controllare lo stato dell'ordine.": "pt-p-965-ex2",
    "Cerco l'ombrello.": "pt-b-986-ex1",
    "Scusi, cerco l'ombrello.": "pt-b-986-ex2",
    "Non vediamo l'ora di lasciare un messaggio.": "pt-p-966-ex1",
    "Certo, non vediamo l'ora di lasciare un messaggio.": "pt-p-966-ex2",
    "Cerco la penna.": "pt-b-987-ex1",
    "Scusi, cerco la penna.": "pt-b-987-ex2",
    "Non vediamo l'ora di programmare un colloquio.": "pt-p-967-ex1",
    "Certo, non vediamo l'ora di programmare un colloquio.": "pt-p-967-ex2",
    "Cerco il quaderno.": "pt-b-988-ex1",
    "Scusi, cerco il quaderno.": "pt-b-988-ex2",
    "Non vediamo l'ora di cambiare la data.": "pt-p-968-ex1",
    "Certo, non vediamo l'ora di cambiare la data.": "pt-p-968-ex2",
    "Cerco la sedia.": "pt-b-989-ex1",
    "Scusi, cerco la sedia.": "pt-b-989-ex2",
    "Non vediamo l'ora di iniziare una collaborazione.": "pt-p-969-ex1",
    "Certo, non vediamo l'ora di iniziare una collaborazione.": "pt-p-969-ex2",
    "Cerco il tavolo.": "pt-b-990-ex1",
    "Scusi, cerco il tavolo.": "pt-b-990-ex2",
    "Non vediamo l'ora di prendere un appuntamento.": "pt-p-970-ex1",
    "Certo, non vediamo l'ora di prendere un appuntamento.": "pt-p-970-ex2",
    "Cerco lo specchio.": "pt-b-991-ex1",
    "Scusi, cerco lo specchio.": "pt-b-991-ex2",
    "Non vediamo l'ora di pagare l'acconto.": "pt-p-971-ex1",
    "Certo, non vediamo l'ora di pagare l'acconto.": "pt-p-971-ex2",
    "Cerco l'asciugamano.": "pt-b-992-ex1",
    "Scusi, cerco l'asciugamano.": "pt-b-992-ex2",
    "Non vediamo l'ora di ricevere un preventivo.": "pt-p-972-ex1",
    "Certo, non vediamo l'ora di ricevere un preventivo.": "pt-p-972-ex2",
    "Cerco lo spazzolino.": "pt-b-993-ex1",
    "Scusi, cerco lo spazzolino.": "pt-b-993-ex2",
    "Siamo disponibili a confermare l'appuntamento.": "pt-p-973-ex1",
    "Certamente, siamo disponibili a confermare l'appuntamento.": "pt-p-973-ex2",
    "Cerco la crema.": "pt-b-994-ex1",
    "Scusi, cerco la crema.": "pt-b-994-ex2",
    "Siamo disponibili a chiedere un preventivo.": "pt-p-974-ex1",
    "Certamente, siamo disponibili a chiedere un preventivo.": "pt-p-974-ex2",
    "Cerco il caricatore.": "pt-b-995-ex1",
    "Scusi, cerco il caricatore.": "pt-b-995-ex2",
    "Siamo disponibili a organizzare una riunione.": "pt-p-975-ex1",
    "Certamente, siamo disponibili a organizzare una riunione.": "pt-p-975-ex2",
    "Cerco le cuffie.": "pt-b-996-ex1",
    "Scusi, cerco le cuffie.": "pt-b-996-ex2",
    "Siamo disponibili a ringraziarla per la disponibilità.": "pt-p-976-ex1",
    "Certamente, siamo disponibili a ringraziarla per la disponibilità.": "pt-p-976-ex2",
    "Cerco la pila.": "pt-b-997-ex1",
    "Scusi, cerco la pila.": "pt-b-997-ex2",
    "Siamo disponibili a inviare la fattura.": "pt-p-977-ex1",
    "Certamente, siamo disponibili a inviare la fattura.": "pt-p-977-ex2",
    "Cerco il passaporto.": "pt-b-998-ex1",
    "Scusi, cerco il passaporto.": "pt-b-998-ex2",
    "Siamo disponibili a controllare i prezzi.": "pt-p-978-ex1",
    "Certamente, siamo disponibili a controllare i prezzi.": "pt-p-978-ex2",
    "Cerco la valigia.": "pt-b-999-ex1",
    "Scusi, cerco la valigia.": "pt-b-999-ex2",
    "Siamo disponibili a prenotare un tavolo.": "pt-p-979-ex1",
    "Certamente, siamo disponibili a prenotare un tavolo.": "pt-p-979-ex2",
    "Cerco la carta.": "pt-b-1000-ex1",
    "Scusi, cerco la carta.": "pt-b-1000-ex2",
    "Siamo disponibili a modificare la prenotazione.": "pt-p-980-ex1",
    "Certamente, siamo disponibili a modificare la prenotazione.": "pt-p-980-ex2",
    "Siamo disponibili a richiedere un rimborso.": "pt-p-981-ex1",
    "Certamente, siamo disponibili a richiedere un rimborso.": "pt-p-981-ex2",
    "Siamo disponibili a presentare una proposta.": "pt-p-982-ex1",
    "Certamente, siamo disponibili a presentare una proposta.": "pt-p-982-ex2",
    "Siamo disponibili a discutere il contratto.": "pt-p-983-ex1",
    "Certamente, siamo disponibili a discutere il contratto.": "pt-p-983-ex2",
    "Siamo disponibili a confermare la consegna.": "pt-p-984-ex1",
    "Certamente, siamo disponibili a confermare la consegna.": "pt-p-984-ex2",
    "Siamo disponibili a annullare l'ordine.": "pt-p-985-ex1",
    "Certamente, siamo disponibili a annullare l'ordine.": "pt-p-985-ex2",
    "Siamo disponibili a spostare la scadenza.": "pt-p-986-ex1",
    "Certamente, siamo disponibili a spostare la scadenza.": "pt-p-986-ex2",
    "Siamo disponibili a allegare i documenti.": "pt-p-987-ex1",
    "Certamente, siamo disponibili a allegare i documenti.": "pt-p-987-ex2",
    "Siamo disponibili a fissare un incontro.": "pt-p-988-ex1",
    "Certamente, siamo disponibili a fissare un incontro.": "pt-p-988-ex2",
    "Siamo disponibili a organizzare il viaggio.": "pt-p-989-ex1",
    "Certamente, siamo disponibili a organizzare il viaggio.": "pt-p-989-ex2",
    "Siamo disponibili a verificare la disponibilità.": "pt-p-990-ex1",
    "Certamente, siamo disponibili a verificare la disponibilità.": "pt-p-990-ex2",
    "Siamo disponibili a ottenere un rimborso.": "pt-p-991-ex1",
    "Certamente, siamo disponibili a ottenere un rimborso.": "pt-p-991-ex2",
    "Siamo disponibili a avere un preventivo.": "pt-p-992-ex1",
    "Certamente, siamo disponibili a avere un preventivo.": "pt-p-992-ex2",
    "Siamo disponibili a chiarire una richiesta.": "pt-p-993-ex1",
    "Certamente, siamo disponibili a chiarire una richiesta.": "pt-p-993-ex2",
    "Siamo disponibili a confermare l'ordine.": "pt-p-994-ex1",
    "Certamente, siamo disponibili a confermare l'ordine.": "pt-p-994-ex2",
    "Siamo disponibili a controllare lo stato dell'ordine.": "pt-p-995-ex1",
    "Certamente, siamo disponibili a controllare lo stato dell'ordine.": "pt-p-995-ex2",
    "Siamo disponibili a lasciare un messaggio.": "pt-p-996-ex1",
    "Certamente, siamo disponibili a lasciare un messaggio.": "pt-p-996-ex2",
    "Siamo disponibili a programmare un colloquio.": "pt-p-997-ex1",
    "Certamente, siamo disponibili a programmare un colloquio.": "pt-p-997-ex2",
    "Siamo disponibili a cambiare la data.": "pt-p-998-ex1",
    "Certamente, siamo disponibili a cambiare la data.": "pt-p-998-ex2",
    "Siamo disponibili a iniziare una collaborazione.": "pt-p-999-ex1",
    "Certamente, siamo disponibili a iniziare una collaborazione.": "pt-p-999-ex2",
    "Siamo disponibili a prendere un appuntamento.": "pt-p-1000-ex1",
    "Certamente, siamo disponibili a prendere un appuntamento.": "pt-p-1000-ex2",
    "Mi piace tanto come ridi.": "rz-cute-03",
    "Con te, anche la fila è divertente.": "rz-cute-04",
    "Hai degli occhi bellissimi.": "rz-cute-05",
    "Sei ancora più bello quando sorridi.": "rz-cute-06",
    "Mi sento meglio solo a vederti.": "rz-cute-07",
    "Il tuo accento è adorabile.": "rz-cute-08",
    "Il caffè è più buono con te.": "rz-cute-09",
    "Sei così gentile con tutti.": "rz-cute-10",
    "Posso offrirti da bere?": "rz-smooth-03",
    "Conosci un buon ristorante qui vicino?": "rz-smooth-04",
    "È strano quanto ci somigliamo.": "rz-smooth-05",
    "Dovremmo finire questa conversazione davanti a un caffè.": "rz-smooth-06",
    "Posso avere il tuo numero?": "rz-smooth-07",
    "Che fai venerdì sera?": "rz-smooth-08",
    "Mi piace il tuo stile.": "rz-smooth-09",
    "Ci vediamo la prossima settimana?": "rz-smooth-10",
    "Permetta che le dica quanto è elegante.": "rz-classy-03",
    "È raro incontrare una persona così interessante.": "rz-classy-04",
    "Sarei lieto di rivederla.": "rz-classy-05",
    "Il suo sorriso è il suo tratto più bello.": "rz-classy-06",
    "Ammiro la sua passione per ciò che fa.": "rz-classy-07",
    "È stato un vero piacere conoscerla.": "rz-classy-08",
    "Lei ha un gusto davvero raffinato.": "rz-classy-09",
    "Le auguro una splendida serata, a presto.": "rz-classy-10",
    "Sei più dolce di un tiramisù.": "rz-cute-25",
    "Il tuo abbraccio è il mio posto sicuro.": "rz-cute-26",
    "Mi piace come ti prendi cura di me.": "rz-cute-27",
    "Sei come il sole d’inverno.": "rz-cute-28",
    "Con te mi sento finalmente me stesso.": "rz-cute-29",
    "Sei la mia piccola felicità quotidiana.": "rz-cute-30",
    "Mi fai battere il cuore forte.": "rz-cute-31",
    "Hai un cuore d’oro.": "rz-cute-32",
    "Sei bello anche quando dormi.": "rz-cute-33",
    "Sei la mia persona preferita al mondo.": "rz-cute-34",
    "Mi fai sentire speciale.": "rz-cute-35",
    "Adoro la tua risata.": "rz-cute-36",
    "Sei un capolavoro.": "rz-cute-37",
    "Con te anche il silenzio è bello.": "rz-cute-38",
    "Mi piace il tuo profumo.": "rz-cute-39",
    "Sei il mio sogno che si avvera.": "rz-cute-40",
    "Posso chiederti il numero?": "rz-smooth-25",
    "Vuoi venire a sentire un concerto?": "rz-smooth-26",
    "Ti andrebbe di fare un giro in bicicletta?": "rz-smooth-27",
    "Posso portarti da qualche parte?": "rz-smooth-28",
    "Hai voglia di un dolce?": "rz-smooth-29",
    "Ci vediamo al mercato sabato?": "rz-smooth-30",
    "Posso chiamarti più tardi?": "rz-smooth-31",
    "Ti va un caffè dopo pranzo?": "rz-smooth-32",
    "Conosci un bel posto qui?": "rz-smooth-33",
    "Ci incontriamo davanti al cinema?": "rz-smooth-34",
    "Ti piace il mare? Andiamo domenica?": "rz-smooth-35",
    "Posso scriverti quando arrivo?": "rz-smooth-36",
    "Ti andrebbe di provare quel nuovo ristorante?": "rz-smooth-37",
    "Vuoi venire a vedere una partita?": "rz-smooth-38",
    "Posso offrirti il pranzo?": "rz-smooth-39",
    "Ci rivediamo presto?": "rz-smooth-40",
    "Lei ha un animo nobile.": "rz-classy-25",
    "È raro trovare una persona così fine.": "rz-classy-26",
    "La sua presenza illumina la sala.": "rz-classy-27",
    "Le esprimo la mia più sincera ammirazione.": "rz-classy-28",
    "Lei possiede un charme naturale.": "rz-classy-29",
    "Il suo sorriso è di una rara bellezza.": "rz-classy-30",
    "Ammiro la sua discrezione.": "rz-classy-31",
    "La sua voce è piacevolissima.": "rz-classy-32",
    "Sarei lieto di approfondire la conoscenza.": "rz-classy-33",
    "Lei è una presenza davvero speciale.": "rz-classy-34",
    "La ringrazio per la sua squisita gentilezza.": "rz-classy-35",
    "Spero di cuore di rivederla presto.": "rz-classy-36",
    "La sua intelligenza è fuori dal comune.": "rz-classy-37",
    "Lei dona luce a ogni conversazione.": "rz-classy-38",
    "Con lei il tempo sembra volare.": "rz-classy-39",
    "Le auguro una giornata all’altezza del suo sorriso.": "rz-classy-40",
    "Scusa, mi sono distratto: mi perdevo nei tuoi occhi.": "rz-crush-01",
    "Da quando ti ho visto, sorrido senza motivo.": "rz-crush-02",
    "Mi batte il cuore ogni volta che scrivi.": "rz-crush-03",
    "Non riesco a smettere di pensarti.": "rz-crush-04",
    "Sei tu il motivo della mia distrazione.": "rz-crush-05",
    "Mi metti di buon umore con un messaggio.": "rz-crush-06",
    "Ho aspettato tutto il giorno la tua risposta.": "rz-crush-07",
    "Sei il mio pensiero preferito.": "rz-crush-08",
    "Mi fai venire le farfalle nello stomaco.": "rz-crush-09",
    "Sei speciale, davvero.": "rz-crush-10",
    "Mi è sembrato di volare tornando a casa.": "rz-crush-25",
    "Hai un modo di guardarmi che mi disarma.": "rz-crush-26",
    "Mi piacerebbe passare più tempo con te.": "rz-crush-27",
    "Sei come una canzone che non mi esce dalla testa.": "rz-crush-28",
    "Ho voglia di raccontarti tutto di me.": "rz-crush-29",
    "Con te la giornata passa troppo in fretta.": "rz-crush-30",
    "Mi fai sentire qualcosa di nuovo.": "rz-crush-31",
    "Sei la mia persona preferita da poco, ma già tanto.": "rz-crush-32",
    "Mi piace come mi fai sentire.": "rz-crush-33",
    "Ti penso più di quanto dovrei.": "rz-crush-34",
    "Non riesco a non guardarti.": "rz-crush-35",
    "Sei il mio motivo per arrivare prima.": "rz-crush-36",
    "Mi fai contare i giorni che mancano.": "rz-crush-37",
    "Mi piace il tuo modo di ridere.": "rz-crush-38",
    "Sei così bello che mi imbarazzo.": "rz-crush-39",
    "Sei la mia cotta preferita, ormai è chiaro.": "rz-crush-40",
    "Ti va un pic-nic domenica?": "rz-couple-01",
    "Ho pensato a qualcosa di speciale per stasera.": "rz-couple-02",
    "Prendiamo un aperitivo insieme?": "rz-couple-03",
    "Ti va di ballare con me?": "rz-couple-04",
    "Ti piacerebbe una serata al cinema?": "rz-couple-05",
    "Andiamo a vedere il tramonto?": "rz-couple-06",
    "Ti va di cucinare insieme stasera?": "rz-couple-07",
    "Posso prepararti la colazione?": "rz-couple-08",
    "Vuoi che ti porti un caffè?": "rz-couple-09",
    "Ti va una passeggiata dopo cena?": "rz-couple-10",
    "Ti scelgo ogni giorno.": "rz-couple-25",
    "Grazie di esserci.": "rz-couple-26",
    "Ti voglio bene, davvero.": "rz-couple-27",
    "Con te mi sento a casa.": "rz-couple-28",
    "Sei la mia squadra.": "rz-couple-29",
    "Non so cosa farei senza di te.": "rz-couple-30",
    "Mi fai ridere come nessuno.": "rz-couple-31",
    "Ti va una cena romantica?": "rz-couple-32",
    "Ho una sorpresa per te.": "rz-couple-33",
    "Posso tenerti la mano?": "rz-couple-34",
    "Ti va di guardare un film sul divano?": "rz-couple-35",
    "Andiamo a ballare questo weekend?": "rz-couple-36",
    "Sei il mio stato d’animo preferito.": "rz-couple-37",
    "Ti amo, semplicemente.": "rz-couple-38",
    "Con te è tutto più bello.": "rz-couple-39",
    "Sei il mio per sempre.": "rz-couple-40",
    "Ciao, io sono Giulia.": "vb-greeting-02-casual",
    "Buongiorno, mi chiamo Giulia. Piacere.": "vb-greeting-02-polite",
    "Buongiorno, mi presento: Giulia Bianchi.": "vb-greeting-02-formal",
    "Ciao!": "vb-greeting-03-casual",
    "Buongiorno!": "vb-greeting-03-polite",
    "Buongiorno, scusi il disturbo.": "vb-greeting-03-formal",
    "Ehi, come va?": "vb-greeting-04-casual",
    "Buongiorno, tutto bene?": "vb-greeting-04-polite",
    "Buongiorno signora, spero stia bene.": "vb-greeting-04-formal",
    "Dai, ciao!": "vb-greeting-05-casual",
    "Arrivederci, buona giornata!": "vb-greeting-05-polite",
    "Arrivederci, le auguro una splendida giornata.": "vb-greeting-05-formal",
    "Scusi, qual è la password del wifi?": "vb-cafe-02-polite",
    "Potrebbe indicarmi la password del wifi?": "vb-cafe-02-formal",
    "Avete il latte d'avena?": "vb-cafe-03-casual",
    "Scusi, avete il latte d'avena?": "vb-cafe-03-polite",
    "Avreste del latte d'avena?": "vb-cafe-03-formal",
    "Il conto, quando puoi.": "vb-cafe-04-casual",
    "Potrebbe portarmi il conto, per favore?": "vb-cafe-04-formal",
    "Buonissimo!": "vb-cafe-05-casual",
    "È davvero delizioso, grazie.": "vb-cafe-05-polite",
    "Mi complimenti, questo caffè è eccellente.": "vb-cafe-05-formal",
    "Scusa, dov'è la stazione?": "vb-request-02-casual",
    "Mi scusi, sa dov'è la stazione?": "vb-request-02-polite",
    "Potrebbe indicarmi la strada per la stazione?": "vb-request-02-formal",
    "Può ripetere più lentamente, per favore?": "vb-request-03-polite",
    "Potrebbe ripetere più lentamente, per favore?": "vb-request-03-formal",
    "Ci fai una foto?": "vb-request-04-casual",
    "Potrebbe farci una foto, per favore?": "vb-request-04-polite",
    "Le spiacerebbe scattarci una fotografia?": "vb-request-04-formal",
    "Hai una penna?": "vb-request-05-casual",
    "Scusa, mi presti una penna?": "vb-request-05-polite",
    "Potrebbe prestarmi una penna, per favore?": "vb-request-05-formal",
    "Ops, scusa!": "vb-apology-02-casual",
    "Mi scusi, non l'avevo visto.": "vb-apology-02-polite",
    "La prego di scusarmi, è stata una disattenzione.": "vb-apology-02-formal",
    "Scusa, non avevo visto il messaggio.": "vb-apology-03-casual",
    "Mi dispiace, non ho visto il messaggio prima.": "vb-apology-03-polite",
    "Mi scuso per non averle risposto tempestivamente.": "vb-apology-03-formal",
    "Ah no, scusa! Te lo ripago.": "vb-apology-04-casual",
    "Mi dispiace molto, cercherò di rimediare.": "vb-apology-04-polite",
    "Le porgo le mie scuse, la risarcirò subito.": "vb-apology-04-formal",
    "Scusa, posso dirti una cosa?": "vb-apology-05-casual",
    "Mi scusi, posso interromperla un attimo?": "vb-apology-05-polite",
    "Le chiedo scusa per l'interruzione.": "vb-apology-05-formal",
    "Grazie, buonissimo!": "vb-thanks-02-casual",
    "Grazie per il servizio, è stato ottimo.": "vb-thanks-02-polite",
    "La ringrazio per l'attenzione e il servizio.": "vb-thanks-02-formal",
    "Grazie, mi hai salvato!": "vb-thanks-03-casual",
    "Grazie per il supporto.": "vb-thanks-03-polite",
    "La ringrazio per la preziosa collaborazione.": "vb-thanks-03-formal",
    "Grazie! Mi piace tantissimo!": "vb-thanks-04-casual",
    "Grazie mille, è un pensiero bellissimo.": "vb-thanks-04-polite",
    "La ringrazio sentitamente per il gradito pensiero.": "vb-thanks-04-formal",
    "Figurati!": "vb-thanks-05-casual",
    "Di niente, figurati.": "vb-thanks-05-polite",
    "È stato un piacere, non c'è di che.": "vb-thanks-05-formal",
    "Com'è andato il fine settimana?": "vb-smalltalk-02-casual",
    "Hai fatto qualcosa di bello nel fine settimana?": "vb-smalltalk-02-polite",
    "Ha trascorso un buon fine settimana?": "vb-smalltalk-02-formal",
    "Hai visto il nuovo film? È assurdo!": "vb-smalltalk-03-casual",
    "Hai visto l'ultimo film al cinema?": "vb-smalltalk-03-polite",
    "Le consiglio questo film, è davvero notevole.": "vb-smalltalk-03-formal",
    "Di dove sei?": "vb-smalltalk-04-casual",
    "Di dove sei, se posso chiedere?": "vb-smalltalk-04-polite",
    "Da quale città proviene?": "vb-smalltalk-04-formal",
    "Dai, ci sentiamo!": "vb-smalltalk-05-casual",
    "È stato un piacere chiacchierare, a presto!": "vb-smalltalk-05-polite",
    "La ringrazio per la piacevole conversazione.": "vb-smalltalk-05-formal",
    "Secondo me dovremmo provare così.": "vb-work-02-casual",
    "Propongo di provare questa soluzione.": "vb-work-02-polite",
    "Vorrei sottoporre alla vostra attenzione una proposta.": "vb-work-02-formal",
    "Ci vediamo domani alle dieci?": "vb-work-03-casual",
    "Possiamo fissare la riunione per domani alle dieci?": "vb-work-03-polite",
    "Le chiedo di confermare l'orario della riunione di domani.": "vb-work-03-formal",
    "Posso avere un altro giorno?": "vb-work-04-casual",
    "Avrei bisogno di qualche giorno in più, se fosse possibile.": "vb-work-04-polite",
    "Chiedo una breve proroga del termine di consegna.": "vb-work-04-formal",
    "Ok, ci aggiorniamo dopo!": "vb-work-05-casual",
    "Grazie, ci aggiorniamo più tardi.": "vb-work-05-polite",
    "La ringrazio e rimango in attesa di un suo riscontro.": "vb-work-05-formal",
    "Pronto, chi è?": "vb-phone-02-casual",
    "Pronto, mi scusi, con chi parlo?": "vb-phone-02-polite",
    "Buongiorno, sono Giulia Bianchi, come posso aiutarla?": "vb-phone-02-formal",
    "Gli dici che ho chiamato?": "vb-phone-03-casual",
    "Potrebbe dirgli che ho chiamato, per favore?": "vb-phone-03-polite",
    "Le chiedo di riferirgli che ho telefonato.": "vb-phone-03-formal",
    "Ti sento male, puoi ripetere?": "vb-phone-04-casual",
    "La sento poco, potrebbe ripetere?": "vb-phone-04-polite",
    "La linea è disturbata, le dispiacerebbe ripetere?": "vb-phone-04-formal",
    "Dai, ciao, a dopo!": "vb-phone-05-casual",
    "Grazie per la chiamata, a presto.": "vb-phone-05-polite",
    "La ringrazio, buona giornata e a presto.": "vb-phone-05-formal",
    "Ti va un caffè insieme?": "vb-dating-02-casual",
    "Ti andrebbe di prendere un caffè con me?": "vb-dating-02-polite",
    "Sarei onorato di poterla invitare a cena.": "vb-dating-02-formal",
    "Sei bellissimo/a, lo sai?": "vb-dating-03-casual",
    "Stai molto bene questa sera.": "vb-dating-03-polite",
    "Lei è davvero affascinante questa sera.": "vb-dating-03-formal",
    "Com'è andata? Ci rifacciamo?": "vb-dating-04-casual",
    "È stata una bella serata, ci rivediamo?": "vb-dating-04-polite",
    "Le scrivo perché ho trascorso una magnifica serata.": "vb-dating-04-formal",
    "Stasera no, va bene un'altra volta?": "vb-dating-05-casual",
    "Stasera purtroppo non posso, ti va un altro giorno?": "vb-dating-05-polite",
    "Mi dispiace, stasera non mi è possibile; spero in un'altra occasione.": "vb-dating-05-formal",
    "Scusi, ma questo è rotto!": "vb-conflict-02-casual",
    "Mi scusi, vorrei segnalare un problema con questo articolo.": "vb-conflict-02-polite",
    "Desidero presentare un reclamo per questo prodotto.": "vb-conflict-02-formal",
    "Dai, calma, parliamone.": "vb-conflict-03-casual",
    "Cerchiamo di parlarne con calma.": "vb-conflict-03-polite",
    "Propongo di affrontare la questione con serenità.": "vb-conflict-03-formal",
    "No, così non va bene.": "vb-conflict-04-casual",
    "Preferirei che non succedesse di nuovo.": "vb-conflict-04-polite",
    "Le chiedo di rispettare le mie decisioni.": "vb-conflict-04-formal",
    "Scusa, avevi ragione tu.": "vb-conflict-05-casual",
    "Mi dispiace per come è andata, scusa.": "vb-conflict-05-polite",
    "Le porgo le mie scuse per la discussione di prima.": "vb-conflict-05-formal",
    "Ehi, ciao! Come va?": "vb-greeting-06-casual",
    "Buongiorno, signora, come sta?": "vb-greeting-06-formal",
    "Ciao! Entra pure!": "vb-greeting-07-casual",
    "Benvenuto! Prego, si accomodi.": "vb-greeting-07-polite",
    "Benvenuto nella nostra casa, si accomodi pure.": "vb-greeting-07-formal",
    "Ciao, io sono Marco!": "vb-greeting-08-casual",
    "Piacere, mi chiamo Marco.": "vb-greeting-08-polite",
    "Buongiorno, mi presento: Marco Rossi.": "vb-greeting-08-formal",
    "Ci sentiamo, ciao!": "vb-greeting-09-casual",
    "Arrivederci, buon viaggio!": "vb-greeting-09-polite",
    "Le auguro un buon viaggio e arrivederci.": "vb-greeting-09-formal",
    "Buongiorno! Un caffè!": "vb-greeting-10-casual",
    "Buongiorno, un caffè per favore.": "vb-greeting-10-polite",
    "Buongiorno, sarebbe possibile avere un caffè?": "vb-greeting-10-formal",
    "Avete un tavolino per due?": "vb-cafe-06-casual",
    "Un tavolo per due, per favore.": "vb-cafe-06-polite",
    "Sarebbe disponibile un tavolo per due?": "vb-cafe-06-formal",
    "Facciamo un altro caffè?": "vb-cafe-07-casual",
    "Vorrei un altro caffè, per favore.": "vb-cafe-07-polite",
    "Potrei avere un altro caffè, se possibile?": "vb-cafe-07-formal",
    "Accettate la carta di credito?": "vb-cafe-08-polite",
    "Sarebbe possibile saldare con la carta?": "vb-cafe-08-formal",
    "Me lo fai da portare?": "vb-cafe-09-casual",
    "Lo vorrei da portare via, per favore.": "vb-cafe-09-polite",
    "Sarebbe possibile prepararlo da asporto?": "vb-cafe-09-formal",
    "Che mi consigli?": "vb-cafe-10-casual",
    "Che cosa suggerirebbe di provare?": "vb-cafe-10-formal",
    "Apri la finestra?": "vb-request-06-casual",
    "Posso aprire la finestra?": "vb-request-06-polite",
    "Le dispiacerebbe se aprissi la finestra?": "vb-request-06-formal",
    "Mi dai un bicchiere d’acqua?": "vb-request-07-casual",
    "Potrei avere un bicchiere d’acqua?": "vb-request-07-polite",
    "Sarebbe possibile avere un bicchiere d’acqua?": "vb-request-07-formal",
    "Mi aiuti con la valigia?": "vb-request-08-casual",
    "Potrebbe aiutarmi con la valigia?": "vb-request-08-polite",
    "Le sarei grato se potesse aiutarmi con il bagaglio.": "vb-request-08-formal",
    "Mi tieni il posto?": "vb-request-09-casual",
    "Mi terrebbe il posto un attimo?": "vb-request-09-polite",
    "Le dispiacerebbe custodirmi il posto per un momento?": "vb-request-09-formal",
    "Posso caricare il telefono?": "vb-request-10-casual",
    "Potrei caricare il telefono qui?": "vb-request-10-polite",
    "Ci sarebbe una presa per caricare il telefono?": "vb-request-10-formal",
    "Scusa, non ho visto il telefono.": "vb-apology-06-casual",
    "Mi scusi per il ritardo nella risposta.": "vb-apology-06-polite",
    "Le porgo le mie scuse per la risposta tardiva.": "vb-apology-06-formal",
    "Ops, scusa, ho sbagliato chat!": "vb-apology-07-casual",
    "Scusi, ho sbagliato destinatario.": "vb-apology-07-polite",
    "Chiedo scusa, ho inviato il messaggio alla persona sbagliata.": "vb-apology-07-formal",
    "Scusa per il rumore!": "vb-apology-08-casual",
    "Mi scusi per il disturbo di stanotte.": "vb-apology-08-polite",
    "La prego di scusarmi per il disturbo arrecato.": "vb-apology-08-formal",
    "Scusa, me ne sono dimenticato!": "vb-apology-09-casual",
    "Mi dispiace, ho dimenticato l’appuntamento.": "vb-apology-09-polite",
    "Le chiedo scusa per aver dimenticato l’appuntamento.": "vb-apology-09-formal",
    "Scusa il ritardo, c’era traffico.": "vb-apology-10-casual",
    "Mi scusi per il ritardo, c’era traffico.": "vb-apology-10-polite",
    "Le porgo le mie scuse per il ritardo dovuto al traffico.": "vb-apology-10-formal",
    "Grazie mille, sei gentilissimo!": "vb-thanks-06-casual",
    "Grazie, molto gentile.": "vb-thanks-06-polite",
    "La ringrazio per la cortese indicazione.": "vb-thanks-06-formal",
    "Grazie, cena fantastica!": "vb-thanks-07-casual",
    "Grazie per la splendida cena.": "vb-thanks-07-polite",
    "La ringrazio molto per l’ospitalità e la gradevole serata.": "vb-thanks-07-formal",
    "Grazie prof, mi hai aiutato tanto!": "vb-thanks-08-casual",
    "La ringrazio per il suo aiuto.": "vb-thanks-08-polite",
    "Le sono molto grato per il Suo prezioso insegnamento.": "vb-thanks-08-formal",
    "Grazie dottore!": "vb-thanks-09-casual",
    "Grazie mille per la disponibilità, dottore.": "vb-thanks-09-polite",
    "La ringrazio sentitamente per le sue cure.": "vb-thanks-09-formal",
    "Figurati, nessun problema!": "vb-thanks-10-casual",
    "Non c’è di che.": "vb-thanks-10-polite",
    "Non c’è di che, è stato un piacere.": "vb-thanks-10-formal",
    "Che fai quest’estate?": "vb-smalltalk-06-casual",
    "Ha già programmi per le vacanze?": "vb-smalltalk-06-polite",
    "Lei prevede qualche viaggio per le prossime vacanze?": "vb-smalltalk-06-formal",
    "Le piace la cucina italiana?": "vb-smalltalk-07-polite",
    "Lei apprezza la cucina italiana?": "vb-smalltalk-07-formal",
    "Che traffico oggi, eh?": "vb-smalltalk-08-casual",
    "C’è molto traffico oggi, vero?": "vb-smalltalk-08-polite",
    "Oggi il traffico è particolarmente intenso, non trova?": "vb-smalltalk-08-formal",
    "Giochi a calcio?": "vb-smalltalk-09-casual",
    "Le piace lo sport?": "vb-smalltalk-09-polite",
    "Lei coltiva qualche attività sportiva?": "vb-smalltalk-09-formal",
    "Dai, ci sentiamo presto!": "vb-smalltalk-10-casual",
    "È stato un piacere, ci sentiamo.": "vb-smalltalk-10-polite",
    "È stato un vero piacere, le auguro una buona giornata.": "vb-smalltalk-10-formal",
    "Ciao Luca, ti scrivo per…": "vb-work-06-casual",
    "Gentile Luca, le scrivo in merito a…": "vb-work-06-polite",
    "Gentile Dott. Rossi, Le scrivo in merito a…": "vb-work-06-formal",
    "Mi dai un altro giorno?": "vb-work-07-casual",
    "Sarebbe possibile avere qualche giorno in più?": "vb-work-07-polite",
    "Le chiedo gentilmente una breve proroga della scadenza.": "vb-work-07-formal",
    "Non posso venire alla riunione.": "vb-work-08-casual",
    "Purtroppo non potrò partecipare alla riunione.": "vb-work-08-polite",
    "Con mio rammarico, non mi sarà possibile partecipare alla riunione.": "vb-work-08-formal",
    "Confermo per domani alle dieci.": "vb-work-09-casual",
    "Le confermo l’appuntamento per domani alle dieci.": "vb-work-09-polite",
    "Le confermo con la presente l’appuntamento di domani alle ore dieci.": "vb-work-09-formal",
    "Dai un’occhiata a questo, per favore?": "vb-work-10-casual",
    "Potresti dare un’occhiata a questo documento?": "vb-work-10-polite",
    "Le chiederei cortesemente di rivedere questo documento.": "vb-work-10-formal",
    "Ciao, richiamami quando puoi.": "vb-phone-06-casual",
    "Buongiorno, mi richiami quando possibile.": "vb-phone-06-polite",
    "Buongiorno, La prego di ricontattarmi non appena possibile.": "vb-phone-06-formal",
    "Aspetta un attimo, eh?": "vb-phone-07-casual",
    "Può attendere un attimo, per favore?": "vb-phone-07-polite",
    "Le chiedo di attendere in linea, per favore.": "vb-phone-07-formal",
    "Scusa, non ti sento.": "vb-phone-08-casual",
    "Mi scusi, la linea è disturbata, potrebbe ripetere?": "vb-phone-08-formal",
    "Buonasera, un tavolo per due?": "vb-phone-09-casual",
    "Buonasera, vorrei prenotare un tavolo per due.": "vb-phone-09-polite",
    "Buonasera, sarei grato di poter prenotare un tavolo per due.": "vb-phone-09-formal",
    "Scusa, ho sbagliato numero.": "vb-phone-10-casual",
    "La prego di scusarmi, ho composto un numero errato.": "vb-phone-10-formal",
    "Ti va di rivederci?": "vb-dating-06-casual",
    "Ti piacerebbe rivederci?": "vb-dating-06-polite",
    "Le sarei grato se volesse concedermi un altro incontro.": "vb-dating-06-formal",
    "Buongiorno, come hai dormito?": "vb-dating-07-casual",
    "Buongiorno, spero tu abbia dormito bene.": "vb-dating-07-polite",
    "Le auguro un buon mattino e una splendida giornata.": "vb-dating-07-formal",
    "Che bella serata!": "vb-dating-08-casual",
    "È stata davvero una bella serata.": "vb-dating-08-polite",
    "È stata una serata davvero piacevole.": "vb-dating-08-formal",
    "Ci vediamo stasera?": "vb-dating-09-casual",
    "Ti andrebbe di vederci stasera?": "vb-dating-09-polite",
    "Le andrebbe di incontrarci questa sera?": "vb-dating-09-formal",
    "Dai, ci sentiamo domani!": "vb-dating-10-casual",
    "È tardi, ci sentiamo domani.": "vb-dating-10-polite",
    "Si è fatto tardi, la saluto cordialmente.": "vb-dating-10-formal",
    "Scusa, ma l’ordine è in ritardo!": "vb-conflict-06-casual",
    "Scusi, l’ordine è in ritardo di una settimana.": "vb-conflict-06-polite",
    "Le segnalo cortesemente il notevole ritardo della consegna.": "vb-conflict-06-formal",
    "Puoi abbassare la musica?": "vb-conflict-07-casual",
    "Potrebbe abbassare il volume, per favore?": "vb-conflict-07-polite",
    "Le dispiacerebbe abbassare il volume?": "vb-conflict-07-formal",
    "Mi dispiace, non posso proprio.": "vb-conflict-08-polite",
    "Purtroppo non mi è possibile accogliere la richiesta.": "vb-conflict-08-formal",
    "Non è vero, ascoltami!": "vb-conflict-09-casual",
    "Capisco, ma la penso diversamente.": "vb-conflict-09-polite",
    "Comprendo la sua posizione, ma ritengo di dover dissentire.": "vb-conflict-09-formal",
    "Mi rimborsi?": "vb-conflict-10-casual",
    "Vorrei chiedere un rimborso.": "vb-conflict-10-polite",
    "Le chiedo formalmente il rimborso della somma versata.": "vb-conflict-10-formal",
    "Gentile cliente, Le scrivo per modificare la prenotazione.": "bz-005",
    "Gentile cliente, Le scrivo per annullare l’ordine.": "bz-006",
    "La ringrazio per la Sua email.": "bz-007",
    "In allegato trova il documento richiesto.": "bz-008",
    "In attesa di un Suo gentile riscontro, La saluto cordialmente.": "bz-009",
    "Resto a disposizione per qualsiasi chiarimento.": "bz-010",
    "Le confermo di aver ricevuto la Sua email.": "bz-011",
    "La informo che la pratica è in lavorazione.": "bz-012",
    "Le scrivo in merito alla Sua richiesta del 12 corrente.": "bz-013",
    "Purtroppo devo informarla che l’articolo è esaurito.": "bz-014",
    "La ringrazio per la pazienza e la disponibilità.": "bz-015",
    "Le invio il preventivo richiesto in allegato.": "bz-016",
    "Cordiali saluti, Marco Rossi": "bz-017",
    "Come da accordi Le invio il contratto.": "bz-018",
    "Le chiedo gentilmente di confermare la ricezione.": "bz-019",
    "La ricontatterò nei prossimi giorni.": "bz-020",
    "Per qualsiasi domanda non esiti a contattarmi.": "bz-021",
    "Le scrivo per sollecitare la consegna dell’ordine.": "bz-022",
    "La prego di scusarmi per il ritardo nella risposta.": "bz-023",
    "Grazie per la collaborazione e buon lavoro.": "bz-024",
    "In risposta alla Sua email, Le comunico quanto segue.": "bz-025",
    "Le confermo la ricezione del pagamento.": "bz-026",
    "Le allego la fattura relativa al mese di dicembre.": "bz-027",
    "Le auguro una buona giornata e resto a disposizione.": "bz-028",
    "Mi scusi, può ripetere l’ultimo punto?": "bz-033",
    "Facciamo il punto sulla situazione attuale.": "bz-034",
    "Chi si occupa di questo punto?": "bz-035",
    "Avete domande prima di andare avanti?": "bz-036",
    "Direi che possiamo passare al punto successivo.": "bz-037",
    "Mi scuso per il ritardo, ho avuto un imprevisto.": "bz-038",
    "Torno a breve, nel frattempo andate avanti.": "bz-039",
    "Possiamo fissare la prossima riunione?": "bz-040",
    "Qualcuno ha obiezioni?": "bz-041",
    "Vorrei chiarire un aspetto importante.": "bz-042",
    "Facciamo una pausa di dieci minuti.": "bz-043",
    "Riprendiamo tra cinque minuti.": "bz-044",
    "Prendo nota di questo punto.": "bz-045",
    "Le invierò il verbale della riunione.": "bz-046",
    "Ci aggiorniamo via email.": "bz-047",
    "Chi prende appunti?": "bz-048",
    "Vediamo se tutti sono presenti.": "bz-049",
    "Manca qualcuno all’appello?": "bz-050",
    "Concludiamo qui, grazie a tutti.": "bz-051",
    "Il punto è rimandato alla prossima riunione.": "bz-052",
    "Voto a favore di questa proposta.": "bz-053",
    "Mi astengo dalla votazione.": "bz-054",
    "Direi che siamo tutti d’accordo.": "bz-055",
    "Possiamo chiudere in anticipo.": "bz-056",
    "Sarebbe possibile anticipare l’incontro?": "bz-061",
    "La richiamo per confermare l’orario.": "bz-062",
    "Le confermo l’appuntamento per venerdì alle nove.": "bz-063",
    "Devo purtroppo disdire l’appuntamento di domani.": "bz-064",
    "Possiamo rimandare la scadenza di una settimana?": "bz-065",
    "Le propongo due possibili date.": "bz-066",
    "Ha disponibilità mercoledì alle quindici?": "bz-067",
    "Mi scuso, ho un impegno improrogabile.": "bz-068",
    "Posso chiamarla più tardi per organizzare?": "bz-069",
    "Le invio un invito in calendario.": "bz-070",
    "Ho ricevuto l’invito, confermo la mia presenza.": "bz-071",
    "Il mio calendario è pieno fino a giovedì.": "bz-072",
    "Facciamo alle quattordici e trenta?": "bz-073",
    "Arrivo con dieci minuti di anticipo.": "bz-074",
    "Purtroppo sono bloccato nel traffico, arrivo subito.": "bz-075",
    "Ci vediamo direttamente in sala riunioni.": "bz-076",
    "Possiamo fare una videochiamata?": "bz-077",
    "Qual è l’orario migliore per lei?": "bz-078",
    "Le mando in anticipo l’ordine del giorno.": "bz-079",
    "Per oggi ho già altri appuntamenti.": "bz-080",
    "Rimandiamo a lunedì prossimo.": "bz-081",
    "Possiamo fissare una breve call domani mattina?": "bz-082",
    "Grazie, l’orario mi va benissimo.": "bz-083",
    "A presto, a giovedì alle undici.": "bz-084",
    "Siamo aperti a trattare sul prezzo.": "bz-089",
    "Qual è il termine di consegna?": "bz-090",
    "Possiamo concordare un pagamento a trenta giorni?": "bz-091",
    "Il prezzo include l’IVA?": "bz-092",
    "Siamo interessati a un ordine più grande.": "bz-093",
    "Qual è lo sconto per grandi quantità?": "bz-094",
    "Possiamo accordarci per una fornitura annuale?": "bz-095",
    "Le condizioni attuali non ci soddisfano.": "bz-096",
    "Siamo pronti a firmare il contratto.": "bz-097",
    "Preferiremmo includere la spedizione nel prezzo.": "bz-098",
    "Le chiedo di rivedere le condizioni di pagamento.": "bz-099",
    "Possiamo provare un primo ordine di prova?": "bz-100",
    "Qual è la durata del contratto?": "bz-101",
    "Vorremmo una clausola di uscita anticipata.": "bz-102",
    "Il concorrente offre un prezzo più basso.": "bz-103",
    "Se abbassate il prezzo, possiamo ordinare subito.": "bz-104",
    "La garanzia è compresa?": "bz-105",
    "Possiamo avere il listino prezzi aggiornato?": "bz-106",
    "Resto in attesa di una Sua controproposta.": "bz-107",
    "La nostra proposta resta valida fino a venerdì.": "bz-108",
    "Confermiamo l’accordo al ribasso del cinque per cento.": "bz-109",
    "Siamo soddisfatti dell’accordo raggiunto.": "bz-110",
    "Le invieremo l’ordine d’acquisto domani.": "bz-111",
    "Grazie per la trattativa, a presto.": "bz-112",
    "Mi scusi per il disturbo, professore.": "bz-117",
    "Cordiali saluti, dottor Ferrari.": "bz-118",
    "Gentile Direttore, Le scrivo in merito a…": "bz-119",
    "Egregio Dottore, la ringrazio per la disponibilità.": "bz-120",
    "Gentile Dottoressa, Le auguro buon lavoro.": "bz-121",
    "Il signor Bianchi la riceverà tra poco.": "bz-122",
    "Le passo il mio collega, la dottoressa Verdi.": "bz-123",
    "Come devo chiamarla, signore?": "bz-124",
    "Posso darle del tu?": "bz-125",
    "Da oggi diamoci del tu.": "bz-126",
    "La chiamo semplicemente Marco.": "bz-127",
    "Parla con la segretaria, signora Russo.": "bz-128",
    "Sono il nuovo assistente del direttore.": "bz-129",
    "La presentazione è a cura del responsabile marketing.": "bz-130",
    "Le faccio i complimenti per la promozione, dottore.": "bz-131",
    "Le auguro un buon fine settimana, direttrice.": "bz-132",
    "Mi scusi, deve firmare qui, dottore.": "bz-133",
    "Il cliente ha chiesto di parlare con il titolare.": "bz-134",
    "Sono a disposizione del signor direttore.": "bz-135",
    "Grazie per l’opportunità, dottor Bianchi.": "bz-136",
    "È un onore lavorare con lei, professoressa.": "bz-137",
    "Le presento la nostra amministratrice delegata.": "bz-138",
    "Il consiglio di amministrazione si riunisce domani.": "bz-139",
    "Cordiali saluti a lei e a tutto lo staff.": "bz-140",
    "Ti faccio sapere.": "hm-005",
    "Sì, forse.": "hm-006",
    "Interessante.": "hm-007",
    "Ci penso.": "hm-008",
    "Adesso non è il momento.": "hm-009",
    "Sarebbe bello.": "hm-010",
    "Vedrò cosa posso fare.": "hm-011",
    "Fammi pensare.": "hm-012",
    "Non saprei.": "hm-013",
    "Se proprio vuoi.": "hm-014",
    "Può darsi.": "hm-015",
    "Rimandiamo.": "hm-016",
    "Bisogna vedere.": "hm-017",
    "Per ora va bene così.": "hm-018",
    "Non è il caso.": "hm-019",
    "Meglio di no.": "hm-020",
    "Niente male davvero.": "hm-025",
    "È passabile.": "hm-026",
    "Non è male come inizio.": "hm-027",
    "Va bene, dai.": "hm-028",
    "C’è di meglio.": "hm-029",
    "Non mi dispiace.": "hm-030",
    "Direi che basta.": "hm-031",
    "Fa il suo dovere.": "hm-032",
    "Ci si può lavorare.": "hm-033",
    "Non è proprio il massimo.": "hm-034",
    "Mi aspettavo qualcosa in più.": "hm-035",
    "È un po’ caro.": "hm-036",
    "Non è proprio vicinissimo.": "hm-037",
    "Ho visto di meglio.": "hm-038",
    "Diciamo che è particolare.": "hm-039",
    "Non è il mio genere.": "hm-040",
    "Bravo, bravissimo!": "hm-045",
    "Ma che bella sorpresa!": "hm-046",
    "Proprio come immaginavo.": "hm-047",
    "Sì, sì, come no.": "hm-048",
    "Che giornata meravigliosa!": "hm-049",
    "Ottimo lavoro, davvero.": "hm-050",
    "Ci mancava anche questa!": "hm-051",
    "Prego, fai pure.": "hm-052",
    "Che bello, proprio.": "hm-053",
    "Ma certo, sicuramente.": "hm-054",
    "Grazie, eh!": "hm-055",
    "Sì, va bene.": "hm-056",
    "Ma per carità!": "hm-057",
    "Che fortuna!": "hm-058",
    "Sarà contenta mia madre…": "hm-059",
    "Come volevasi dimostrare.": "hm-060",
    "Paura, eh?": "hm-065",
    "Guarda chi si vede!": "hm-066",
    "Ti sei perso?": "hm-067",
    "Ma quante storie!": "hm-068",
    "Non ne azzecchi una!": "hm-069",
    "Grande, eh!": "hm-070",
    "Ma che hai fatto?": "hm-071",
    "Sei proprio una volpe!": "hm-072",
    "Ma quanto parli!": "hm-073",
    "Sei un caso perso!": "hm-074",
    "Ma chi te ha chiesto niente?": "hm-075",
    "Sicuro di aver capito?": "hm-076",
    "Ma che fortuna!": "hm-077",
    "Sei la solita!": "hm-078",
    "Dai, confessa!": "hm-079",
    "Ma quanto sei simpatico quando vuoi!": "hm-080",
    "È fuori di testa.": "hm-085",
    "Avere le mani bucate.": "hm-086",
    "Essere al verde.": "hm-087",
    "Dare una mano.": "hm-088",
    "Fare orecchie da mercante.": "hm-089",
    "Avere la testa tra le nuvole.": "hm-090",
    "Essere una volpe.": "hm-091",
    "Avere un diavolo per capello.": "hm-092",
    "Essere come cane e gatto.": "hm-093",
    "Avere il cuore in gola.": "hm-094",
    "Essere al settimo cielo.": "hm-095",
    "Toccare il cielo con un dito.": "hm-096",
    "Non è pane per i tuoi denti.": "hm-097",
    "Avere l’acqua alla gola.": "hm-098",
    "Cadere dalle nuvole.": "hm-099",
    "Essere un pezzo di pane.": "hm-100",
    "Penso che sia vero.": "lt-005",
    "Se avessi tempo, verrei.": "lt-006",
    "Vuole che io faccia.": "lt-008",
    "È importante che tu venga.": "lt-009",
    "C’è molta gente.": "lt-010",
    "Ti amo tantissimo.": "lt-011",
    "Vorrei un altro caffè.": "lt-012",
    "Non ho visto nessuno.": "lt-013",
    "Ogni giorno vado a lavorare.": "lt-014",
    "Questo è migliore.": "lt-015",
    "Ho 20 anni.": "lt-016",
    "Mi sono lavato le mani.": "lt-017",
    "Sono rimasto a casa.": "lt-018",
    "Sono partito alle otto.": "lt-019",
    "Sono uscito con gli amici.": "lt-020",
    "Posso fare una domanda?": "lt-025",
    "Dove abiti?": "lt-026",
    "Come ti chiami?": "lt-027",
    "Che fai stasera?": "lt-028",
    "Ho molta fame.": "lt-029",
    "Viene anche lei?": "lt-030",
    "Il mio amico mi ha dato un regalo.": "lt-031",
    "Ti voglio bene.": "lt-032",
    "Questo libro mi piace molto.": "lt-033",
    "Perché non vieni con noi?": "lt-034",
    "Chi è?": "lt-036",
    "Per favore, mi dai il pane?": "lt-037",
    "Per due persone, per favore.": "sv-phone-048",
    "Per quattro persone, per favore.": "sv-phone-049",
    "Per una notte, per favore.": "sv-phone-050",
    "Per due notti, per favore.": "sv-phone-051",
    "Per tre giorni, per favore.": "sv-phone-052",
    "Vorrei aprire il conto risparmio.": "pt2-bn-011-ex1",
    "Vorrei aprire il conto risparmio, è possibile?": "pt2-bn-011-ex2",
    "Il problema è la tapparella.": "pt2-ho-011-ex1",
    "Il guasto è la tapparella.": "pt2-ho-011-ex2",
    "Sono qui per il medico.": "pt2-cl-011-ex1",
    "Sono qui solo per il medico.": "pt2-cl-011-ex2",
    "Dove noleggiano la sdraio?": "pt2-be-011-ex1",
    "Qui vicino noleggiano la sdraio?": "pt2-be-011-ex2",
    "Devo ritirare il corriere.": "pt2-dl-011-ex1",
    "Devo ritirare il corriere entro stasera.": "pt2-dl-011-ex2",
    "Il veterinario controlla il gattino.": "pt2-pa-011-ex1",
    "Il veterinario deve controllare il gattino.": "pt2-pa-011-ex2",
    "Ho pubblicato il reel.": "pt2-sm-011-ex1",
    "Ho appena pubblicato il reel.": "pt2-sm-011-ex2",
    "Devo prenotare la palestra.": "pt2-sp-011-ex1",
    "Devo prenotare la palestra per sabato.": "pt2-sp-011-ex2",
    "Domani arriva la pioggia.": "pt2-na-011-ex1",
    "Domani pomeriggio arriva la pioggia.": "pt2-na-011-ex2",
    "Devo finire l'interrogazione.": "pt2-ed-011-ex1",
    "Devo finire l'interrogazione entro domani.": "pt2-ed-011-ex2",
    "Devo firmare il documento.": "pt2-lg-011-ex1",
    "Devo firmare il documento entro venerdì.": "pt2-lg-011-ex2",
    "Devo chiudere il conto risparmio.": "pt2-bn-012-ex1",
    "Devo chiudere il conto risparmio entro fine mese.": "pt2-bn-012-ex2",
    "Puoi aiutarmi con la tapparella?": "pt2-ho-012-ex1",
    "Mi può aiutare con la tapparella?": "pt2-ho-012-ex2",
    "Dov'è il medico?": "pt2-cl-012-ex1",
    "Scusi, dov'è il medico?": "pt2-cl-012-ex2",
    "Prendiamo la sdraio per oggi?": "pt2-be-012-ex1",
    "Prendiamo anche la sdraio per oggi?": "pt2-be-012-ex2",
    "Manca il corriere.": "pt2-dl-012-ex1",
    "Manca solo il corriere.": "pt2-dl-012-ex2",
    "Devo comprare il gattino.": "pt2-pa-012-ex1",
    "Devo comprare un nuovo gattino.": "pt2-pa-012-ex2",
    "Devo eliminare il reel.": "pt2-sm-012-ex1",
    "Devo eliminare il reel subito.": "pt2-sm-012-ex2",
    "Domani c'è la palestra.": "pt2-sp-012-ex1",
    "Domani pomeriggio c'è la palestra.": "pt2-sp-012-ex2",
    "C'è la pioggia in montagna.": "pt2-na-012-ex1",
    "In montagna c'è sempre la pioggia.": "pt2-na-012-ex2",
    "Domani c'è l'interrogazione.": "pt2-ed-012-ex1",
    "Domani mattina c'è l'interrogazione.": "pt2-ed-012-ex2",
    "Mi serve il documento.": "pt2-lg-012-ex1",
    "Mi servirebbe anche il documento.": "pt2-lg-012-ex2",
    "Ho dimenticato il conto risparmio a casa.": "pt2-bn-013-ex1",
    "Ho dimenticato il conto risparmio, mi scusi.": "pt2-bn-013-ex2",
    "Devo chiamare qualcuno per la tapparella.": "pt2-ho-013-ex1",
    "Chiamo qualcuno per la tapparella.": "pt2-ho-013-ex2",
    "Mi serve il medico.": "pt2-cl-013-ex1",
    "Mi servirebbe il medico.": "pt2-cl-013-ex2",
    "Mi serve la sdraio per il mare.": "pt2-be-013-ex1",
    "Mi serve anche la sdraio per il mare.": "pt2-be-013-ex2",
    "Devo tracciare il corriere.": "pt2-dl-013-ex1",
    "Sto tracciando il corriere.": "pt2-dl-013-ex2",
    "Dove comprano il gattino?": "pt2-pa-013-ex1",
    "Qui vicino vendono il gattino?": "pt2-pa-013-ex2",
    "Mi piace il reel.": "pt2-sm-013-ex1",
    "Non mi piace il reel.": "pt2-sm-013-ex2",
    "Mi serve la palestra per allenarmi.": "pt2-sp-013-ex1",
    "Mi serve anche la palestra per allenarmi.": "pt2-sp-013-ex2",
    "Con la pioggia resto a casa.": "pt2-na-013-ex1",
    "Con la pioggia non esco.": "pt2-na-013-ex2",
    "L'insegnante ha corretto l'interrogazione.": "pt2-ed-013-ex1",
    "L'insegnante ha già corretto l'interrogazione.": "pt2-ed-013-ex2",
    "Dove presento il documento?": "pt2-lg-013-ex1",
    "Qui si presenta il documento?": "pt2-lg-013-ex2",
    "Puoi controllare il conto risparmio?": "pt2-bn-014-ex1",
    "Mi scusi, può controllare il conto risparmio, per favore?": "pt2-bn-014-ex2",
    "Prima controlla la tapparella.": "pt2-ho-014-ex1",
    "Prima di tutto, controlla la tapparella.": "pt2-ho-014-ex2",
    "Quanto costa il medico?": "pt2-cl-014-ex1",
    "Quanto costa il medico, in tutto?": "pt2-cl-014-ex2",
    "Dov'è la sdraio?": "pt2-be-014-ex1",
    "Scusi, dov'è la sdraio?": "pt2-be-014-ex2",
    "Devo firmare il corriere?": "pt2-dl-014-ex1",
    "Devo firmare il corriere adesso?": "pt2-dl-014-ex2",
    "Mi serve il gattino per il viaggio.": "pt2-pa-014-ex1",
    "Mi serve anche il gattino per il viaggio.": "pt2-pa-014-ex2",
    "Puoi condividere il reel?": "pt2-sm-014-ex1",
    "Mi puoi condividere il reel?": "pt2-sm-014-ex2",
    "Dove compro la palestra?": "pt2-sp-014-ex1",
    "Qui vicino vendono la palestra?": "pt2-sp-014-ex2",
    "La previsione annuncia la pioggia.": "pt2-na-014-ex1",
    "La previsione di stasera annuncia la pioggia.": "pt2-na-014-ex2",
    "Devo portare l'interrogazione.": "pt2-ed-014-ex1",
    "Devo portare anche l'interrogazione.": "pt2-ed-014-ex2",
    "Devo portare il documento?": "pt2-lg-014-ex1",
    "Devo portare anche il documento?": "pt2-lg-014-ex2",
    "Dov'è il conto risparmio?": "pt2-bn-015-ex1",
    "Scusi, dov'è il conto risparmio?": "pt2-bn-015-ex2",
    "Ogni giorno uso la tapparella.": "pt2-ho-015-ex1",
    "Uso la tapparella tutti i giorni.": "pt2-ho-015-ex2",
    "Devo portare il medico?": "pt2-cl-015-ex1",
    "Devo portare anche il medico?": "pt2-cl-015-ex2",
    "Puoi mettere la sdraio vicino all'acqua?": "pt2-be-015-ex1",
    "Possiamo mettere la sdraio vicino all'acqua?": "pt2-be-015-ex2",
    "Quando arriva il corriere?": "pt2-dl-015-ex1",
    "Quando arriva esattamente il corriere?": "pt2-dl-015-ex2",
    "Vorrei il gattino.": "pt2-pa-015-ex1",
    "Vorrei anche il gattino.": "pt2-pa-015-ex2",
    "Non funziona il reel.": "pt2-sm-015-ex1",
    "Il reel non funziona più.": "pt2-sm-015-ex2",
    "Quanto costa la palestra?": "pt2-sp-015-ex1",
    "Quanto costa la palestra a mese?": "pt2-sp-015-ex2",
    "Non mi piace la pioggia.": "pt2-na-015-ex1",
    "Non mi piace per niente la pioggia.": "pt2-na-015-ex2",
    "Dov'è l'interrogazione?": "pt2-ed-015-ex1",
    "Scusi, dov'è l'interrogazione?": "pt2-ed-015-ex2",
    "Dov'è il documento?": "pt2-lg-015-ex1",
    "Scusi, dov'è il documento?": "pt2-lg-015-ex2",
    "Quanto costa il conto risparmio?": "pt2-bn-016-ex1",
    "Quanto costa il conto risparmio, in tutto?": "pt2-bn-016-ex2",
    "Vorrei cambiare la tapparella.": "pt2-ho-016-ex1",
    "Si può cambiare la tapparella?": "pt2-ho-016-ex2",
    "Quanto devo aspettare per il medico?": "pt2-cl-016-ex1",
    "È lunga l'attesa per il medico?": "pt2-cl-016-ex2",
    "Quanto costa la sdraio?": "pt2-be-016-ex1",
    "Quanto costa la sdraio per la giornata?": "pt2-be-016-ex2",
    "Vorrei il corriere.": "pt2-dl-016-ex1",
    "Vorrei anche il corriere.": "pt2-dl-016-ex2",
    "Quanto costa il gattino?": "pt2-pa-016-ex1",
    "Quanto costa il gattino, in tutto?": "pt2-pa-016-ex2",
    "Non trovo più il reel.": "pt2-sm-016-ex1",
    "Dov'è finito il reel?": "pt2-sm-016-ex2",
    "L'allenamento inizia con la palestra.": "pt2-sp-016-ex1",
    "Ogni seduta inizia con la palestra.": "pt2-sp-016-ex2",
    "Mi piace la pioggia.": "pt2-na-016-ex1",
    "Adoro la pioggia.": "pt2-na-016-ex2",
    "Mi serve l'interrogazione per studiare.": "pt2-ed-016-ex1",
    "Mi serve anche l'interrogazione per studiare.": "pt2-ed-016-ex2",
    "Quanto costa il documento?": "pt2-lg-016-ex1",
    "Quanto costa il documento, in tutto?": "pt2-lg-016-ex2",
    "Non funziona il conto risparmio.": "pt2-bn-017-ex1",
    "Il conto risparmio non funziona più.": "pt2-bn-017-ex2",
    "Bisogna sistemare la tapparella.": "pt2-ho-017-ex1",
    "È urgente sistemare la tapparella.": "pt2-ho-017-ex2",
    "Può aiutarmi con il medico?": "pt2-cl-017-ex1",
    "Mi può aiutare con il medico?": "pt2-cl-017-ex2",
    "Ho perso la sdraio in spiaggia.": "pt2-be-017-ex1",
    "Non trovo più la sdraio in spiaggia.": "pt2-be-017-ex2",
    "Ho perso il corriere.": "pt2-dl-017-ex1",
    "Non trovo più il corriere.": "pt2-dl-017-ex2",
    "Hai visto il gattino?": "pt2-pa-017-ex1",
    "Hai visto per caso il gattino?": "pt2-pa-017-ex2",
    "Vorrei il reel.": "pt2-sm-017-ex1",
    "Vorrei anche il reel.": "pt2-sm-017-ex2",
    "Ho perso la palestra in palestra.": "pt2-sp-017-ex1",
    "Non trovo più la palestra in palestra.": "pt2-sp-017-ex2",
    "Dov'è la pioggia?": "pt2-na-017-ex1",
    "Scusi, dov'è la pioggia?": "pt2-na-017-ex2",
    "Ho perso l'interrogazione.": "pt2-ed-017-ex1",
    "Non trovo più l'interrogazione.": "pt2-ed-017-ex2",
    "Devo mostrare il documento?": "pt2-lg-017-ex1",
    "Devo mostrare anche il documento?": "pt2-lg-017-ex2",
    "Ho perso il conto risparmio.": "pt2-bn-018-ex1",
    "Non trovo più il conto risparmio.": "pt2-bn-018-ex2",
    "Quanto costa riparare la tapparella?": "pt2-ho-018-ex1",
    "Si può riparare la tapparella?": "pt2-ho-018-ex2",
    "Prendo appuntamento per il medico.": "pt2-cl-018-ex1",
    "Prendiamo appuntamento per il medico.": "pt2-cl-018-ex2",
    "Hai visto la sdraio?": "pt2-be-018-ex1",
    "Hai visto per caso la sdraio?": "pt2-be-018-ex2",
    "Dov'è il corriere?": "pt2-dl-018-ex1",
    "Scusi, dov'è il corriere?": "pt2-dl-018-ex2",
    "Dov'è il gattino?": "pt2-pa-018-ex1",
    "Scusi, dov'è il gattino?": "pt2-pa-018-ex2",
    "Devo controllare il reel.": "pt2-sm-018-ex1",
    "Devo controllare il reel ogni giorno.": "pt2-sm-018-ex2",
    "Dov'è la palestra?": "pt2-sp-018-ex1",
    "Scusi, dov'è la palestra?": "pt2-sp-018-ex2",
    "Ho perso la pioggia.": "pt2-na-018-ex1",
    "Non trovo più la pioggia.": "pt2-na-018-ex2",
    "Quanto costa l'interrogazione?": "pt2-ed-018-ex1",
    "Quanto costa l'interrogazione per l'anno?": "pt2-ed-018-ex2",
    "Ho perso il documento.": "pt2-lg-018-ex1",
    "Non trovo più il documento.": "pt2-lg-018-ex2",
    "Posso usare il conto risparmio qui?": "pt2-bn-019-ex1",
    "Si può usare il conto risparmio qui?": "pt2-bn-019-ex2",
    "Non funziona la tapparella.": "pt2-ho-019-ex1",
    "La tapparella non funziona più.": "pt2-ho-019-ex2",
    "Devo mostrare il medico?": "pt2-cl-019-ex1",
    "Devo mostrare anche il medico?": "pt2-cl-019-ex2",
    "Vorrei la sdraio.": "pt2-be-019-ex1",
    "Vorrei anche la sdraio.": "pt2-be-019-ex2",
    "Può aiutarmi con il corriere?": "pt2-dl-019-ex1",
    "Mi può aiutare con il corriere?": "pt2-dl-019-ex2",
    "Puoi dare il gattino al cane?": "pt2-pa-019-ex1",
    "Le posso dare il gattino?": "pt2-pa-019-ex2",
    "Ogni giorno uso il reel.": "pt2-sm-019-ex1",
    "Uso il reel tutti i giorni.": "pt2-sm-019-ex2",
    "Puoi portare la palestra?": "pt2-sp-019-ex1",
    "Mi puoi portare la palestra?": "pt2-sp-019-ex2",
    "Bisogna aspettare la pioggia.": "pt2-na-019-ex1",
    "Bisogna ancora aspettare la pioggia.": "pt2-na-019-ex2",
    "Puoi prestarmi l'interrogazione?": "pt2-ed-019-ex1",
    "Mi puoi prestare l'interrogazione fino a domani?": "pt2-ed-019-ex2",
    "Può controllare il documento?": "pt2-lg-019-ex1",
    "Mi scusi, può controllare il documento, per favore?": "pt2-lg-019-ex2",
    "Mi serve il conto risparmio per il pagamento.": "pt2-bn-020-ex1",
    "Mi serve anche il conto risparmio per il pagamento.": "pt2-bn-020-ex2",
    "Hai visto la tapparella?": "pt2-ho-020-ex1",
    "Hai visto per caso la tapparella?": "pt2-ho-020-ex2",
    "Ho già fatto il medico.": "pt2-cl-020-ex1",
    "Ho appena fatto il medico.": "pt2-cl-020-ex2",
    "Non funziona la sdraio.": "pt2-be-020-ex1",
    "La sdraio non funziona più.": "pt2-be-020-ex2",
    "Non funziona il corriere.": "pt2-dl-020-ex1",
    "Il corriere non funziona più.": "pt2-dl-020-ex2",
    "Bisogna sistemare il gattino.": "pt2-pa-020-ex1",
    "È urgente sistemare il gattino.": "pt2-pa-020-ex2",
    "Hai visto il reel?": "pt2-sm-020-ex1",
    "Hai visto per caso il reel?": "pt2-sm-020-ex2",
    "Mi piace la palestra.": "pt2-sp-020-ex1",
    "Non mi piace la palestra.": "pt2-sp-020-ex2",
    "Hai visto la pioggia?": "pt2-na-020-ex1",
    "Hai visto per caso la pioggia?": "pt2-na-020-ex2",
    "Mi piace l'interrogazione.": "pt2-ed-020-ex1",
    "Non mi piace l'interrogazione.": "pt2-ed-020-ex2",
    "Quando è pronto il documento?": "pt2-lg-020-ex1",
    "Quando è pronto il documento, esattamente?": "pt2-lg-020-ex2",
    "Vorrei aprire la carta di credito.": "pt2-bn-021-ex1",
    "Vorrei aprire la carta di credito, è possibile?": "pt2-bn-021-ex2",
    "Il problema è la finestra.": "pt2-ho-021-ex1",
    "Il guasto è la finestra.": "pt2-ho-021-ex2",
    "Sono qui per il referto.": "pt2-cl-021-ex1",
    "Sono qui solo per il referto.": "pt2-cl-021-ex2",
    "Dove noleggiano il telo mare?": "pt2-be-021-ex1",
    "Qui vicino noleggiano il telo mare?": "pt2-be-021-ex2",
    "Devo ritirare il ritiro.": "pt2-dl-021-ex1",
    "Devo ritirare il ritiro entro stasera.": "pt2-dl-021-ex2",
    "Il veterinario controlla il pappagallo.": "pt2-pa-021-ex1",
    "Il veterinario deve controllare il pappagallo.": "pt2-pa-021-ex2",
    "Ho pubblicato la storia.": "pt2-sm-021-ex1",
    "Ho appena pubblicato la storia.": "pt2-sm-021-ex2",
    "Devo prenotare il tappeto.": "pt2-sp-021-ex1",
    "Devo prenotare il tappeto per sabato.": "pt2-sp-021-ex2",
    "Domani arriva il vento.": "pt2-na-021-ex1",
    "Domani pomeriggio arriva il vento.": "pt2-na-021-ex2",
    "Devo finire il voto.": "pt2-ed-021-ex1",
    "Devo finire il voto entro domani.": "pt2-ed-021-ex2",
    "Devo firmare la copia.": "pt2-lg-021-ex1",
    "Devo firmare la copia entro venerdì.": "pt2-lg-021-ex2",
    "Devo chiudere la carta di credito.": "pt2-bn-022-ex1",
    "Devo chiudere la carta di credito entro fine mese.": "pt2-bn-022-ex2",
    "Puoi aiutarmi con la finestra?": "pt2-ho-022-ex1",
    "Mi può aiutare con la finestra?": "pt2-ho-022-ex2",
    "Dov'è il referto?": "pt2-cl-022-ex1",
    "Scusi, dov'è il referto?": "pt2-cl-022-ex2",
    "Prendiamo il telo mare per oggi?": "pt2-be-022-ex1",
    "Prendiamo anche il telo mare per oggi?": "pt2-be-022-ex2",
    "Manca il ritiro.": "pt2-dl-022-ex1",
    "Manca solo il ritiro.": "pt2-dl-022-ex2",
    "Devo comprare il pappagallo.": "pt2-pa-022-ex1",
    "Devo comprare un nuovo pappagallo.": "pt2-pa-022-ex2",
    "Devo eliminare la storia.": "pt2-sm-022-ex1",
    "Devo eliminare la storia subito.": "pt2-sm-022-ex2",
    "Domani c'è il tappeto.": "pt2-sp-022-ex1",
    "Domani pomeriggio c'è il tappeto.": "pt2-sp-022-ex2",
    "C'è il vento in montagna.": "pt2-na-022-ex1",
    "In montagna c'è sempre il vento.": "pt2-na-022-ex2",
    "Domani c'è il voto.": "pt2-ed-022-ex1",
    "Domani mattina c'è il voto.": "pt2-ed-022-ex2",
    "Mi serve la copia.": "pt2-lg-022-ex1",
    "Mi servirebbe anche la copia.": "pt2-lg-022-ex2",
    "Ho dimenticato la carta di credito a casa.": "pt2-bn-023-ex1",
    "Ho dimenticato la carta di credito, mi scusi.": "pt2-bn-023-ex2",
    "Devo chiamare qualcuno per la finestra.": "pt2-ho-023-ex1",
    "Chiamo qualcuno per la finestra.": "pt2-ho-023-ex2",
    "Mi serve il referto.": "pt2-cl-023-ex1",
    "Mi servirebbe il referto.": "pt2-cl-023-ex2",
    "Mi serve il telo mare per il mare.": "pt2-be-023-ex1",
    "Mi serve anche il telo mare per il mare.": "pt2-be-023-ex2",
    "Devo tracciare il ritiro.": "pt2-dl-023-ex1",
    "Sto tracciando il ritiro.": "pt2-dl-023-ex2",
    "Dove comprano il pappagallo?": "pt2-pa-023-ex1",
    "Qui vicino vendono il pappagallo?": "pt2-pa-023-ex2",
    "Mi piace la storia.": "pt2-sm-023-ex1",
    "Non mi piace la storia.": "pt2-sm-023-ex2",
    "Mi serve il tappeto per allenarmi.": "pt2-sp-023-ex1",
    "Mi serve anche il tappeto per allenarmi.": "pt2-sp-023-ex2",
    "Con il vento resto a casa.": "pt2-na-023-ex1",
    "Con il vento non esco.": "pt2-na-023-ex2",
    "L'insegnante ha corretto il voto.": "pt2-ed-023-ex1",
    "L'insegnante ha già corretto il voto.": "pt2-ed-023-ex2",
    "Dove presento la copia?": "pt2-lg-023-ex1",
    "Qui si presenta la copia?": "pt2-lg-023-ex2",
    "Puoi controllare la carta di credito?": "pt2-bn-024-ex1",
    "Mi scusi, può controllare la carta di credito, per favore?": "pt2-bn-024-ex2",
    "Prima controlla la finestra.": "pt2-ho-024-ex1",
    "Prima di tutto, controlla la finestra.": "pt2-ho-024-ex2",
    "Quanto costa il referto?": "pt2-cl-024-ex1",
    "Quanto costa il referto, in tutto?": "pt2-cl-024-ex2",
    "Dov'è il telo mare?": "pt2-be-024-ex1",
    "Scusi, dov'è il telo mare?": "pt2-be-024-ex2",
    "Devo firmare il ritiro?": "pt2-dl-024-ex1",
    "Devo firmare il ritiro adesso?": "pt2-dl-024-ex2",
    "Mi serve il pappagallo per il viaggio.": "pt2-pa-024-ex1",
    "Mi serve anche il pappagallo per il viaggio.": "pt2-pa-024-ex2",
    "Puoi condividere la storia?": "pt2-sm-024-ex1",
    "Mi puoi condividere la storia?": "pt2-sm-024-ex2",
    "Dove compro il tappeto?": "pt2-sp-024-ex1",
    "Qui vicino vendono il tappeto?": "pt2-sp-024-ex2",
    "La previsione annuncia il vento.": "pt2-na-024-ex1",
    "La previsione di stasera annuncia il vento.": "pt2-na-024-ex2",
    "Devo portare il voto.": "pt2-ed-024-ex1",
    "Devo portare anche il voto.": "pt2-ed-024-ex2",
    "Devo portare la copia?": "pt2-lg-024-ex1",
    "Devo portare anche la copia?": "pt2-lg-024-ex2",
    "Dov'è la carta di credito?": "pt2-bn-025-ex1",
    "Scusi, dov'è la carta di credito?": "pt2-bn-025-ex2",
    "Ogni giorno uso la finestra.": "pt2-ho-025-ex1",
    "Uso la finestra tutti i giorni.": "pt2-ho-025-ex2",
    "Devo portare il referto?": "pt2-cl-025-ex1",
    "Devo portare anche il referto?": "pt2-cl-025-ex2",
    "Puoi mettere il telo mare vicino all'acqua?": "pt2-be-025-ex1",
    "Possiamo mettere il telo mare vicino all'acqua?": "pt2-be-025-ex2",
    "Quando arriva il ritiro?": "pt2-dl-025-ex1",
    "Quando arriva esattamente il ritiro?": "pt2-dl-025-ex2",
    "Vorrei il pappagallo.": "pt2-pa-025-ex1",
    "Vorrei anche il pappagallo.": "pt2-pa-025-ex2",
    "Non funziona la storia.": "pt2-sm-025-ex1",
    "La storia non funziona più.": "pt2-sm-025-ex2",
    "Quanto costa il tappeto?": "pt2-sp-025-ex1",
    "Quanto costa il tappeto a mese?": "pt2-sp-025-ex2",
    "Non mi piace il vento.": "pt2-na-025-ex1",
    "Non mi piace per niente il vento.": "pt2-na-025-ex2",
    "Dov'è il voto?": "pt2-ed-025-ex1",
    "Scusi, dov'è il voto?": "pt2-ed-025-ex2",
    "Dov'è la copia?": "pt2-lg-025-ex1",
    "Scusi, dov'è la copia?": "pt2-lg-025-ex2",
    "Quanto costa la carta di credito?": "pt2-bn-026-ex1",
    "Quanto costa la carta di credito, in tutto?": "pt2-bn-026-ex2",
    "Vorrei cambiare la finestra.": "pt2-ho-026-ex1",
    "Si può cambiare la finestra?": "pt2-ho-026-ex2",
    "Quanto devo aspettare per il referto?": "pt2-cl-026-ex1",
    "È lunga l'attesa per il referto?": "pt2-cl-026-ex2",
    "Quanto costa il telo mare?": "pt2-be-026-ex1",
    "Quanto costa il telo mare per la giornata?": "pt2-be-026-ex2",
    "Vorrei il ritiro.": "pt2-dl-026-ex1",
    "Vorrei anche il ritiro.": "pt2-dl-026-ex2",
    "Quanto costa il pappagallo?": "pt2-pa-026-ex1",
    "Quanto costa il pappagallo, in tutto?": "pt2-pa-026-ex2",
    "Non trovo più la storia.": "pt2-sm-026-ex1",
    "Dov'è finito la storia?": "pt2-sm-026-ex2",
    "L'allenamento inizia con il tappeto.": "pt2-sp-026-ex1",
    "Ogni seduta inizia con il tappeto.": "pt2-sp-026-ex2",
    "Mi piace il vento.": "pt2-na-026-ex1",
    "Adoro il vento.": "pt2-na-026-ex2",
    "Mi serve il voto per studiare.": "pt2-ed-026-ex1",
    "Mi serve anche il voto per studiare.": "pt2-ed-026-ex2",
    "Quanto costa la copia?": "pt2-lg-026-ex1",
    "Quanto costa la copia, in tutto?": "pt2-lg-026-ex2",
    "Non funziona la carta di credito.": "pt2-bn-027-ex1",
    "La carta di credito non funziona più.": "pt2-bn-027-ex2",
    "Bisogna sistemare la finestra.": "pt2-ho-027-ex1",
    "È urgente sistemare la finestra.": "pt2-ho-027-ex2",
    "Può aiutarmi con il referto?": "pt2-cl-027-ex1",
    "Mi può aiutare con il referto?": "pt2-cl-027-ex2",
    "Ho perso il telo mare in spiaggia.": "pt2-be-027-ex1",
    "Non trovo più il telo mare in spiaggia.": "pt2-be-027-ex2",
    "Ho perso il ritiro.": "pt2-dl-027-ex1",
    "Non trovo più il ritiro.": "pt2-dl-027-ex2",
    "Hai visto il pappagallo?": "pt2-pa-027-ex1",
    "Hai visto per caso il pappagallo?": "pt2-pa-027-ex2",
    "Vorrei la storia.": "pt2-sm-027-ex1",
    "Vorrei anche la storia.": "pt2-sm-027-ex2",
    "Ho perso il tappeto in palestra.": "pt2-sp-027-ex1",
    "Non trovo più il tappeto in palestra.": "pt2-sp-027-ex2",
    "Dov'è il vento?": "pt2-na-027-ex1",
    "Scusi, dov'è il vento?": "pt2-na-027-ex2",
    "Ho perso il voto.": "pt2-ed-027-ex1",
    "Non trovo più il voto.": "pt2-ed-027-ex2",
    "Devo mostrare la copia?": "pt2-lg-027-ex1",
    "Devo mostrare anche la copia?": "pt2-lg-027-ex2",
    "Ho perso la carta di credito.": "pt2-bn-028-ex1",
    "Non trovo più la carta di credito.": "pt2-bn-028-ex2",
    "Quanto costa riparare la finestra?": "pt2-ho-028-ex1",
    "Si può riparare la finestra?": "pt2-ho-028-ex2",
    "Prendo appuntamento per il referto.": "pt2-cl-028-ex1",
    "Prendiamo appuntamento per il referto.": "pt2-cl-028-ex2",
    "Hai visto il telo mare?": "pt2-be-028-ex1",
    "Hai visto per caso il telo mare?": "pt2-be-028-ex2",
    "Dov'è il ritiro?": "pt2-dl-028-ex1",
    "Scusi, dov'è il ritiro?": "pt2-dl-028-ex2",
    "Dov'è il pappagallo?": "pt2-pa-028-ex1",
    "Scusi, dov'è il pappagallo?": "pt2-pa-028-ex2",
    "Devo controllare la storia.": "pt2-sm-028-ex1",
    "Devo controllare la storia ogni giorno.": "pt2-sm-028-ex2",
    "Dov'è il tappeto?": "pt2-sp-028-ex1",
    "Scusi, dov'è il tappeto?": "pt2-sp-028-ex2",
    "Ho perso il vento.": "pt2-na-028-ex1",
    "Non trovo più il vento.": "pt2-na-028-ex2",
    "Quanto costa il voto?": "pt2-ed-028-ex1",
    "Quanto costa il voto per l'anno?": "pt2-ed-028-ex2",
    "Ho perso la copia.": "pt2-lg-028-ex1",
    "Non trovo più la copia.": "pt2-lg-028-ex2",
    "Posso usare la carta di credito qui?": "pt2-bn-029-ex1",
    "Si può usare la carta di credito qui?": "pt2-bn-029-ex2",
    "Non funziona la finestra.": "pt2-ho-029-ex1",
    "La finestra non funziona più.": "pt2-ho-029-ex2",
    "Devo mostrare il referto?": "pt2-cl-029-ex1",
    "Devo mostrare anche il referto?": "pt2-cl-029-ex2",
    "Vorrei il telo mare.": "pt2-be-029-ex1",
    "Vorrei anche il telo mare.": "pt2-be-029-ex2",
    "Può aiutarmi con il ritiro?": "pt2-dl-029-ex1",
    "Mi può aiutare con il ritiro?": "pt2-dl-029-ex2",
    "Puoi dare il pappagallo al cane?": "pt2-pa-029-ex1",
    "Le posso dare il pappagallo?": "pt2-pa-029-ex2",
    "Ogni giorno uso la storia.": "pt2-sm-029-ex1",
    "Uso la storia tutti i giorni.": "pt2-sm-029-ex2",
    "Puoi portare il tappeto?": "pt2-sp-029-ex1",
    "Mi puoi portare il tappeto?": "pt2-sp-029-ex2",
    "Bisogna aspettare il vento.": "pt2-na-029-ex1",
    "Bisogna ancora aspettare il vento.": "pt2-na-029-ex2",
    "Puoi prestarmi il voto?": "pt2-ed-029-ex1",
    "Mi puoi prestare il voto fino a domani?": "pt2-ed-029-ex2",
    "Può controllare la copia?": "pt2-lg-029-ex1",
    "Mi scusi, può controllare la copia, per favore?": "pt2-lg-029-ex2",
    "Mi serve la carta di credito per il pagamento.": "pt2-bn-030-ex1",
    "Mi serve anche la carta di credito per il pagamento.": "pt2-bn-030-ex2",
    "Hai visto la finestra?": "pt2-ho-030-ex1",
    "Hai visto per caso la finestra?": "pt2-ho-030-ex2",
    "Ho già fatto il referto.": "pt2-cl-030-ex1",
    "Ho appena fatto il referto.": "pt2-cl-030-ex2",
    "Non funziona il telo mare.": "pt2-be-030-ex1",
    "Il telo mare non funziona più.": "pt2-be-030-ex2",
    "Non funziona il ritiro.": "pt2-dl-030-ex1",
    "Il ritiro non funziona più.": "pt2-dl-030-ex2",
    "Bisogna sistemare il pappagallo.": "pt2-pa-030-ex1",
    "È urgente sistemare il pappagallo.": "pt2-pa-030-ex2",
    "Hai visto la storia?": "pt2-sm-030-ex1",
    "Hai visto per caso la storia?": "pt2-sm-030-ex2",
    "Mi piace il tappeto.": "pt2-sp-030-ex1",
    "Non mi piace il tappeto.": "pt2-sp-030-ex2",
    "Hai visto il vento?": "pt2-na-030-ex1",
    "Hai visto per caso il vento?": "pt2-na-030-ex2",
    "Mi piace il voto.": "pt2-ed-030-ex1",
    "Non mi piace il voto.": "pt2-ed-030-ex2",
    "Quando è pronto la copia?": "pt2-lg-030-ex1",
    "Quando è pronto la copia, esattamente?": "pt2-lg-030-ex2",
    "Vorrei aprire il bancomat.": "pt2-bn-031-ex1",
    "Vorrei aprire il bancomat, è possibile?": "pt2-bn-031-ex2",
    "Il problema è la porta.": "pt2-ho-031-ex1",
    "Il guasto è la porta.": "pt2-ho-031-ex2",
    "Sono qui per la ricetta.": "pt2-cl-031-ex1",
    "Sono qui solo per la ricetta.": "pt2-cl-031-ex2",
    "Dove noleggiano il costume da bagno?": "pt2-be-031-ex1",
    "Qui vicino noleggiano il costume da bagno?": "pt2-be-031-ex2",
    "Devo ritirare la consegna.": "pt2-dl-031-ex1",
    "Devo ritirare la consegna entro stasera.": "pt2-dl-031-ex2",
    "Il veterinario controlla il criceto.": "pt2-pa-031-ex1",
    "Il veterinario deve controllare il criceto.": "pt2-pa-031-ex2",
    "Ho pubblicato il profilo.": "pt2-sm-031-ex1",
    "Ho appena pubblicato il profilo.": "pt2-sm-031-ex2",
    "Devo prenotare il bilanciere.": "pt2-sp-031-ex1",
    "Devo prenotare il bilanciere per sabato.": "pt2-sp-031-ex2",
    "Domani arriva la nebbia.": "pt2-na-031-ex1",
    "Domani pomeriggio arriva la nebbia.": "pt2-na-031-ex2",
    "Devo finire la verifica.": "pt2-ed-031-ex1",
    "Devo finire la verifica entro domani.": "pt2-ed-031-ex2",
    "Devo firmare il timbro.": "pt2-lg-031-ex1",
    "Devo firmare il timbro entro venerdì.": "pt2-lg-031-ex2",
    "Devo chiudere il bancomat.": "pt2-bn-032-ex1",
    "Devo chiudere il bancomat entro fine mese.": "pt2-bn-032-ex2",
    "Puoi aiutarmi con la porta?": "pt2-ho-032-ex1",
    "Mi può aiutare con la porta?": "pt2-ho-032-ex2",
    "Dov'è la ricetta?": "pt2-cl-032-ex1",
    "Scusi, dov'è la ricetta?": "pt2-cl-032-ex2",
    "Prendiamo il costume da bagno per oggi?": "pt2-be-032-ex1",
    "Prendiamo anche il costume da bagno per oggi?": "pt2-be-032-ex2",
    "Manca la consegna.": "pt2-dl-032-ex1",
    "Manca solo la consegna.": "pt2-dl-032-ex2",
    "Devo comprare il criceto.": "pt2-pa-032-ex1",
    "Devo comprare un nuovo criceto.": "pt2-pa-032-ex2",
    "Devo eliminare il profilo.": "pt2-sm-032-ex1",
    "Devo eliminare il profilo subito.": "pt2-sm-032-ex2",
    "Domani c'è il bilanciere.": "pt2-sp-032-ex1",
    "Domani pomeriggio c'è il bilanciere.": "pt2-sp-032-ex2",
    "C'è la nebbia in montagna.": "pt2-na-032-ex1",
    "In montagna c'è sempre la nebbia.": "pt2-na-032-ex2",
    "Domani c'è la verifica.": "pt2-ed-032-ex1",
    "Domani mattina c'è la verifica.": "pt2-ed-032-ex2",
    "Mi serve il timbro.": "pt2-lg-032-ex1",
    "Mi servirebbe anche il timbro.": "pt2-lg-032-ex2",
    "Ho dimenticato il bancomat a casa.": "pt2-bn-033-ex1",
    "Ho dimenticato il bancomat, mi scusi.": "pt2-bn-033-ex2",
    "Devo chiamare qualcuno per la porta.": "pt2-ho-033-ex1",
    "Chiamo qualcuno per la porta.": "pt2-ho-033-ex2",
    "Mi serve la ricetta.": "pt2-cl-033-ex1",
    "Mi servirebbe la ricetta.": "pt2-cl-033-ex2",
    "Mi serve il costume da bagno per il mare.": "pt2-be-033-ex1",
    "Mi serve anche il costume da bagno per il mare.": "pt2-be-033-ex2",
    "Devo tracciare la consegna.": "pt2-dl-033-ex1",
    "Sto tracciando la consegna.": "pt2-dl-033-ex2",
    "Dove comprano il criceto?": "pt2-pa-033-ex1",
    "Qui vicino vendono il criceto?": "pt2-pa-033-ex2",
    "Mi piace il profilo.": "pt2-sm-033-ex1",
    "Non mi piace il profilo.": "pt2-sm-033-ex2",
    "Mi serve il bilanciere per allenarmi.": "pt2-sp-033-ex1",
    "Mi serve anche il bilanciere per allenarmi.": "pt2-sp-033-ex2",
    "Con la nebbia resto a casa.": "pt2-na-033-ex1",
    "Con la nebbia non esco.": "pt2-na-033-ex2",
    "L'insegnante ha corretto la verifica.": "pt2-ed-033-ex1",
    "L'insegnante ha già corretto la verifica.": "pt2-ed-033-ex2",
    "Dove presento il timbro?": "pt2-lg-033-ex1",
    "Qui si presenta il timbro?": "pt2-lg-033-ex2",
    "Puoi controllare il bancomat?": "pt2-bn-034-ex1",
    "Mi scusi, può controllare il bancomat, per favore?": "pt2-bn-034-ex2",
    "Prima controlla la porta.": "pt2-ho-034-ex1",
    "Prima di tutto, controlla la porta.": "pt2-ho-034-ex2",
    "Quanto costa la ricetta?": "pt2-cl-034-ex1",
    "Quanto costa la ricetta, in tutto?": "pt2-cl-034-ex2",
    "Dov'è il costume da bagno?": "pt2-be-034-ex1",
    "Scusi, dov'è il costume da bagno?": "pt2-be-034-ex2",
    "Devo firmare la consegna?": "pt2-dl-034-ex1",
    "Devo firmare la consegna adesso?": "pt2-dl-034-ex2",
    "Mi serve il criceto per il viaggio.": "pt2-pa-034-ex1",
    "Mi serve anche il criceto per il viaggio.": "pt2-pa-034-ex2",
    "Puoi condividere il profilo?": "pt2-sm-034-ex1",
    "Mi puoi condividere il profilo?": "pt2-sm-034-ex2",
    "Dove compro il bilanciere?": "pt2-sp-034-ex1",
    "Qui vicino vendono il bilanciere?": "pt2-sp-034-ex2",
    "La previsione annuncia la nebbia.": "pt2-na-034-ex1",
    "La previsione di stasera annuncia la nebbia.": "pt2-na-034-ex2",
    "Devo portare la verifica.": "pt2-ed-034-ex1",
    "Devo portare anche la verifica.": "pt2-ed-034-ex2",
    "Devo portare il timbro?": "pt2-lg-034-ex1",
    "Devo portare anche il timbro?": "pt2-lg-034-ex2",
    "Dov'è il bancomat?": "pt2-bn-035-ex1",
    "Scusi, dov'è il bancomat?": "pt2-bn-035-ex2",
    "Ogni giorno uso la porta.": "pt2-ho-035-ex1",
    "Uso la porta tutti i giorni.": "pt2-ho-035-ex2",
    "Devo portare la ricetta?": "pt2-cl-035-ex1",
    "Devo portare anche la ricetta?": "pt2-cl-035-ex2",
    "Puoi mettere il costume da bagno vicino all'acqua?": "pt2-be-035-ex1",
    "Possiamo mettere il costume da bagno vicino all'acqua?": "pt2-be-035-ex2",
    "Quando arriva la consegna?": "pt2-dl-035-ex1",
    "Quando arriva esattamente la consegna?": "pt2-dl-035-ex2",
    "Vorrei il criceto.": "pt2-pa-035-ex1",
    "Vorrei anche il criceto.": "pt2-pa-035-ex2",
    "Non funziona il profilo.": "pt2-sm-035-ex1",
    "Il profilo non funziona più.": "pt2-sm-035-ex2",
    "Quanto costa il bilanciere?": "pt2-sp-035-ex1",
    "Quanto costa il bilanciere a mese?": "pt2-sp-035-ex2",
    "Non mi piace la nebbia.": "pt2-na-035-ex1",
    "Non mi piace per niente la nebbia.": "pt2-na-035-ex2",
    "Dov'è la verifica?": "pt2-ed-035-ex1",
    "Scusi, dov'è la verifica?": "pt2-ed-035-ex2",
    "Dov'è il timbro?": "pt2-lg-035-ex1",
    "Scusi, dov'è il timbro?": "pt2-lg-035-ex2",
    "Quanto costa il bancomat?": "pt2-bn-036-ex1",
    "Quanto costa il bancomat, in tutto?": "pt2-bn-036-ex2",
    "Vorrei cambiare la porta.": "pt2-ho-036-ex1",
    "Si può cambiare la porta?": "pt2-ho-036-ex2",
    "Quanto devo aspettare per la ricetta?": "pt2-cl-036-ex1",
    "È lunga l'attesa per la ricetta?": "pt2-cl-036-ex2",
    "Quanto costa il costume da bagno?": "pt2-be-036-ex1",
    "Quanto costa il costume da bagno per la giornata?": "pt2-be-036-ex2",
    "Vorrei la consegna.": "pt2-dl-036-ex1",
    "Vorrei anche la consegna.": "pt2-dl-036-ex2",
    "Quanto costa il criceto?": "pt2-pa-036-ex1",
    "Quanto costa il criceto, in tutto?": "pt2-pa-036-ex2",
    "Non trovo più il profilo.": "pt2-sm-036-ex1",
    "Dov'è finito il profilo?": "pt2-sm-036-ex2",
    "L'allenamento inizia con il bilanciere.": "pt2-sp-036-ex1",
    "Ogni seduta inizia con il bilanciere.": "pt2-sp-036-ex2",
    "Mi piace la nebbia.": "pt2-na-036-ex1",
    "Adoro la nebbia.": "pt2-na-036-ex2",
    "Mi serve la verifica per studiare.": "pt2-ed-036-ex1",
    "Mi serve anche la verifica per studiare.": "pt2-ed-036-ex2",
    "Quanto costa il timbro?": "pt2-lg-036-ex1",
    "Quanto costa il timbro, in tutto?": "pt2-lg-036-ex2",
    "Non funziona il bancomat.": "pt2-bn-037-ex1",
    "Il bancomat non funziona più.": "pt2-bn-037-ex2",
    "Bisogna sistemare la porta.": "pt2-ho-037-ex1",
    "È urgente sistemare la porta.": "pt2-ho-037-ex2",
    "Può aiutarmi con la ricetta?": "pt2-cl-037-ex1",
    "Mi può aiutare con la ricetta?": "pt2-cl-037-ex2",
    "Ho perso il costume da bagno in spiaggia.": "pt2-be-037-ex1",
    "Non trovo più il costume da bagno in spiaggia.": "pt2-be-037-ex2",
    "Ho perso la consegna.": "pt2-dl-037-ex1",
    "Non trovo più la consegna.": "pt2-dl-037-ex2",
    "Hai visto il criceto?": "pt2-pa-037-ex1",
    "Hai visto per caso il criceto?": "pt2-pa-037-ex2",
    "Vorrei il profilo.": "pt2-sm-037-ex1",
    "Vorrei anche il profilo.": "pt2-sm-037-ex2",
    "Ho perso il bilanciere in palestra.": "pt2-sp-037-ex1",
    "Non trovo più il bilanciere in palestra.": "pt2-sp-037-ex2",
    "Dov'è la nebbia?": "pt2-na-037-ex1",
    "Scusi, dov'è la nebbia?": "pt2-na-037-ex2",
    "Ho perso la verifica.": "pt2-ed-037-ex1",
    "Non trovo più la verifica.": "pt2-ed-037-ex2",
    "Devo mostrare il timbro?": "pt2-lg-037-ex1",
    "Devo mostrare anche il timbro?": "pt2-lg-037-ex2",
    "Ho perso il bancomat.": "pt2-bn-038-ex1",
    "Non trovo più il bancomat.": "pt2-bn-038-ex2",
    "Quanto costa riparare la porta?": "pt2-ho-038-ex1",
    "Si può riparare la porta?": "pt2-ho-038-ex2",
    "Prendo appuntamento per la ricetta.": "pt2-cl-038-ex1",
    "Prendiamo appuntamento per la ricetta.": "pt2-cl-038-ex2",
    "Hai visto il costume da bagno?": "pt2-be-038-ex1",
    "Hai visto per caso il costume da bagno?": "pt2-be-038-ex2",
    "Dov'è la consegna?": "pt2-dl-038-ex1",
    "Scusi, dov'è la consegna?": "pt2-dl-038-ex2",
    "Dov'è il criceto?": "pt2-pa-038-ex1",
    "Scusi, dov'è il criceto?": "pt2-pa-038-ex2",
    "Devo controllare il profilo.": "pt2-sm-038-ex1",
    "Devo controllare il profilo ogni giorno.": "pt2-sm-038-ex2",
    "Dov'è il bilanciere?": "pt2-sp-038-ex1",
    "Scusi, dov'è il bilanciere?": "pt2-sp-038-ex2",
    "Ho perso la nebbia.": "pt2-na-038-ex1",
    "Non trovo più la nebbia.": "pt2-na-038-ex2",
    "Quanto costa la verifica?": "pt2-ed-038-ex1",
    "Quanto costa la verifica per l'anno?": "pt2-ed-038-ex2",
    "Ho perso il timbro.": "pt2-lg-038-ex1",
    "Non trovo più il timbro.": "pt2-lg-038-ex2",
    "Posso usare il bancomat qui?": "pt2-bn-039-ex1",
    "Si può usare il bancomat qui?": "pt2-bn-039-ex2",
    "Non funziona la porta.": "pt2-ho-039-ex1",
    "La porta non funziona più.": "pt2-ho-039-ex2",
    "Devo mostrare la ricetta?": "pt2-cl-039-ex1",
    "Devo mostrare anche la ricetta?": "pt2-cl-039-ex2",
    "Vorrei il costume da bagno.": "pt2-be-039-ex1",
    "Vorrei anche il costume da bagno.": "pt2-be-039-ex2",
    "Può aiutarmi con la consegna?": "pt2-dl-039-ex1",
    "Mi può aiutare con la consegna?": "pt2-dl-039-ex2",
    "Puoi dare il criceto al cane?": "pt2-pa-039-ex1",
    "Le posso dare il criceto?": "pt2-pa-039-ex2",
    "Ogni giorno uso il profilo.": "pt2-sm-039-ex1",
    "Uso il profilo tutti i giorni.": "pt2-sm-039-ex2",
    "Puoi portare il bilanciere?": "pt2-sp-039-ex1",
    "Mi puoi portare il bilanciere?": "pt2-sp-039-ex2",
    "Bisogna aspettare la nebbia.": "pt2-na-039-ex1",
    "Bisogna ancora aspettare la nebbia.": "pt2-na-039-ex2",
    "Puoi prestarmi la verifica?": "pt2-ed-039-ex1",
    "Mi puoi prestare la verifica fino a domani?": "pt2-ed-039-ex2",
    "Può controllare il timbro?": "pt2-lg-039-ex1",
    "Mi scusi, può controllare il timbro, per favore?": "pt2-lg-039-ex2",
    "Mi serve il bancomat per il pagamento.": "pt2-bn-040-ex1",
    "Mi serve anche il bancomat per il pagamento.": "pt2-bn-040-ex2",
    "Hai visto la porta?": "pt2-ho-040-ex1",
    "Hai visto per caso la porta?": "pt2-ho-040-ex2",
    "Ho già fatto la ricetta.": "pt2-cl-040-ex1",
    "Ho appena fatto la ricetta.": "pt2-cl-040-ex2",
    "Non funziona il costume da bagno.": "pt2-be-040-ex1",
    "Il costume da bagno non funziona più.": "pt2-be-040-ex2",
    "Non funziona la consegna.": "pt2-dl-040-ex1",
    "La consegna non funziona più.": "pt2-dl-040-ex2",
    "Bisogna sistemare il criceto.": "pt2-pa-040-ex1",
    "È urgente sistemare il criceto.": "pt2-pa-040-ex2",
    "Hai visto il profilo?": "pt2-sm-040-ex1",
    "Hai visto per caso il profilo?": "pt2-sm-040-ex2",
    "Mi piace il bilanciere.": "pt2-sp-040-ex1",
    "Non mi piace il bilanciere.": "pt2-sp-040-ex2",
    "Hai visto la nebbia?": "pt2-na-040-ex1",
    "Hai visto per caso la nebbia?": "pt2-na-040-ex2",
    "Mi piace la verifica.": "pt2-ed-040-ex1",
    "Non mi piace la verifica.": "pt2-ed-040-ex2",
    "Quando è pronto il timbro?": "pt2-lg-040-ex1",
    "Quando è pronto il timbro, esattamente?": "pt2-lg-040-ex2",
    "Vorrei aprire il prelievo.": "pt2-bn-041-ex1",
    "Vorrei aprire il prelievo, è possibile?": "pt2-bn-041-ex2",
    "Il problema è il vetro.": "pt2-ho-041-ex1",
    "Il guasto è il vetro.": "pt2-ho-041-ex2",
    "Sono qui per la puntura.": "pt2-cl-041-ex1",
    "Sono qui solo per la puntura.": "pt2-cl-041-ex2",
    "Dove noleggiano la crema solare?": "pt2-be-041-ex1",
    "Qui vicino noleggiano la crema solare?": "pt2-be-041-ex2",
    "Devo ritirare il tracciamento.": "pt2-dl-041-ex1",
    "Devo ritirare il tracciamento entro stasera.": "pt2-dl-041-ex2",
    "Il veterinario controlla il coniglio.": "pt2-pa-041-ex1",
    "Il veterinario deve controllare il coniglio.": "pt2-pa-041-ex2",
    "Ho pubblicato il follower.": "pt2-sm-041-ex1",
    "Ho appena pubblicato il follower.": "pt2-sm-041-ex2",
    "Devo prenotare il tapis roulant.": "pt2-sp-041-ex1",
    "Devo prenotare il tapis roulant per sabato.": "pt2-sp-041-ex2",
    "Domani arriva il temporale.": "pt2-na-041-ex1",
    "Domani pomeriggio arriva il temporale.": "pt2-na-041-ex2",
    "Devo finire il libro di testo.": "pt2-ed-041-ex1",
    "Devo finire il libro di testo entro domani.": "pt2-ed-041-ex2",
    "Devo firmare la firma.": "pt2-lg-041-ex1",
    "Devo firmare la firma entro venerdì.": "pt2-lg-041-ex2",
    "Devo chiudere il prelievo.": "pt2-bn-042-ex1",
    "Devo chiudere il prelievo entro fine mese.": "pt2-bn-042-ex2",
    "Puoi aiutarmi con il vetro?": "pt2-ho-042-ex1",
    "Mi può aiutare con il vetro?": "pt2-ho-042-ex2",
    "Dov'è la puntura?": "pt2-cl-042-ex1",
    "Scusi, dov'è la puntura?": "pt2-cl-042-ex2",
    "Prendiamo la crema solare per oggi?": "pt2-be-042-ex1",
    "Prendiamo anche la crema solare per oggi?": "pt2-be-042-ex2",
    "Manca il tracciamento.": "pt2-dl-042-ex1",
    "Manca solo il tracciamento.": "pt2-dl-042-ex2",
    "Devo comprare il coniglio.": "pt2-pa-042-ex1",
    "Devo comprare un nuovo coniglio.": "pt2-pa-042-ex2",
    "Devo eliminare il follower.": "pt2-sm-042-ex1",
    "Devo eliminare il follower subito.": "pt2-sm-042-ex2",
    "Domani c'è il tapis roulant.": "pt2-sp-042-ex1",
    "Domani pomeriggio c'è il tapis roulant.": "pt2-sp-042-ex2",
    "C'è il temporale in montagna.": "pt2-na-042-ex1",
    "In montagna c'è sempre il temporale.": "pt2-na-042-ex2",
    "Domani c'è il libro di testo.": "pt2-ed-042-ex1",
    "Domani mattina c'è il libro di testo.": "pt2-ed-042-ex2",
    "Mi serve la firma.": "pt2-lg-042-ex1",
    "Mi servirebbe anche la firma.": "pt2-lg-042-ex2",
    "Ho dimenticato il prelievo a casa.": "pt2-bn-043-ex1",
    "Ho dimenticato il prelievo, mi scusi.": "pt2-bn-043-ex2",
    "Devo chiamare qualcuno per il vetro.": "pt2-ho-043-ex1",
    "Chiamo qualcuno per il vetro.": "pt2-ho-043-ex2",
    "Mi serve la puntura.": "pt2-cl-043-ex1",
    "Mi servirebbe la puntura.": "pt2-cl-043-ex2",
    "Mi serve la crema solare per il mare.": "pt2-be-043-ex1",
    "Mi serve anche la crema solare per il mare.": "pt2-be-043-ex2",
    "Devo tracciare il tracciamento.": "pt2-dl-043-ex1",
    "Sto tracciando il tracciamento.": "pt2-dl-043-ex2",
    "Dove comprano il coniglio?": "pt2-pa-043-ex1",
    "Qui vicino vendono il coniglio?": "pt2-pa-043-ex2",
    "Mi piace il follower.": "pt2-sm-043-ex1",
    "Non mi piace il follower.": "pt2-sm-043-ex2",
    "Mi serve il tapis roulant per allenarmi.": "pt2-sp-043-ex1",
    "Mi serve anche il tapis roulant per allenarmi.": "pt2-sp-043-ex2",
    "Con il temporale resto a casa.": "pt2-na-043-ex1",
    "Con il temporale non esco.": "pt2-na-043-ex2",
    "L'insegnante ha corretto il libro di testo.": "pt2-ed-043-ex1",
    "L'insegnante ha già corretto il libro di testo.": "pt2-ed-043-ex2",
    "Dove presento la firma?": "pt2-lg-043-ex1",
    "Qui si presenta la firma?": "pt2-lg-043-ex2",
    "Puoi controllare il prelievo?": "pt2-bn-044-ex1",
    "Mi scusi, può controllare il prelievo, per favore?": "pt2-bn-044-ex2",
    "Prima controlla il vetro.": "pt2-ho-044-ex1",
    "Prima di tutto, controlla il vetro.": "pt2-ho-044-ex2",
    "Quanto costa la puntura?": "pt2-cl-044-ex1",
    "Quanto costa la puntura, in tutto?": "pt2-cl-044-ex2",
    "Dov'è la crema solare?": "pt2-be-044-ex1",
    "Scusi, dov'è la crema solare?": "pt2-be-044-ex2",
    "Devo firmare il tracciamento?": "pt2-dl-044-ex1",
    "Devo firmare il tracciamento adesso?": "pt2-dl-044-ex2",
    "Mi serve il coniglio per il viaggio.": "pt2-pa-044-ex1",
    "Mi serve anche il coniglio per il viaggio.": "pt2-pa-044-ex2",
    "Puoi condividere il follower?": "pt2-sm-044-ex1",
    "Mi puoi condividere il follower?": "pt2-sm-044-ex2",
    "Dove compro il tapis roulant?": "pt2-sp-044-ex1",
    "Qui vicino vendono il tapis roulant?": "pt2-sp-044-ex2",
    "La previsione annuncia il temporale.": "pt2-na-044-ex1",
    "La previsione di stasera annuncia il temporale.": "pt2-na-044-ex2",
    "Devo portare il libro di testo.": "pt2-ed-044-ex1",
    "Devo portare anche il libro di testo.": "pt2-ed-044-ex2",
    "Devo portare la firma?": "pt2-lg-044-ex1",
    "Devo portare anche la firma?": "pt2-lg-044-ex2",
    "Dov'è il prelievo?": "pt2-bn-045-ex1",
    "Scusi, dov'è il prelievo?": "pt2-bn-045-ex2",
    "Ogni giorno uso il vetro.": "pt2-ho-045-ex1",
    "Uso il vetro tutti i giorni.": "pt2-ho-045-ex2",
    "Devo portare la puntura?": "pt2-cl-045-ex1",
    "Devo portare anche la puntura?": "pt2-cl-045-ex2",
    "Puoi mettere la crema solare vicino all'acqua?": "pt2-be-045-ex1",
    "Possiamo mettere la crema solare vicino all'acqua?": "pt2-be-045-ex2",
    "Quando arriva il tracciamento?": "pt2-dl-045-ex1",
    "Quando arriva esattamente il tracciamento?": "pt2-dl-045-ex2",
    "Vorrei il coniglio.": "pt2-pa-045-ex1",
    "Vorrei anche il coniglio.": "pt2-pa-045-ex2",
    "Non funziona il follower.": "pt2-sm-045-ex1",
    "Il follower non funziona più.": "pt2-sm-045-ex2",
    "Quanto costa il tapis roulant?": "pt2-sp-045-ex1",
    "Quanto costa il tapis roulant a mese?": "pt2-sp-045-ex2",
    "Non mi piace il temporale.": "pt2-na-045-ex1",
    "Non mi piace per niente il temporale.": "pt2-na-045-ex2",
    "Dov'è il libro di testo?": "pt2-ed-045-ex1",
    "Scusi, dov'è il libro di testo?": "pt2-ed-045-ex2",
    "Dov'è la firma?": "pt2-lg-045-ex1",
    "Scusi, dov'è la firma?": "pt2-lg-045-ex2",
    "Quanto costa il prelievo?": "pt2-bn-046-ex1",
    "Quanto costa il prelievo, in tutto?": "pt2-bn-046-ex2",
    "Vorrei cambiare il vetro.": "pt2-ho-046-ex1",
    "Si può cambiare il vetro?": "pt2-ho-046-ex2",
    "Quanto devo aspettare per la puntura?": "pt2-cl-046-ex1",
    "È lunga l'attesa per la puntura?": "pt2-cl-046-ex2",
    "Quanto costa la crema solare?": "pt2-be-046-ex1",
    "Quanto costa la crema solare per la giornata?": "pt2-be-046-ex2",
    "Vorrei il tracciamento.": "pt2-dl-046-ex1",
    "Vorrei anche il tracciamento.": "pt2-dl-046-ex2",
    "Quanto costa il coniglio?": "pt2-pa-046-ex1",
    "Quanto costa il coniglio, in tutto?": "pt2-pa-046-ex2",
    "Non trovo più il follower.": "pt2-sm-046-ex1",
    "Dov'è finito il follower?": "pt2-sm-046-ex2",
    "L'allenamento inizia con il tapis roulant.": "pt2-sp-046-ex1",
    "Ogni seduta inizia con il tapis roulant.": "pt2-sp-046-ex2",
    "Mi piace il temporale.": "pt2-na-046-ex1",
    "Adoro il temporale.": "pt2-na-046-ex2",
    "Mi serve il libro di testo per studiare.": "pt2-ed-046-ex1",
    "Mi serve anche il libro di testo per studiare.": "pt2-ed-046-ex2",
    "Quanto costa la firma?": "pt2-lg-046-ex1",
    "Quanto costa la firma, in tutto?": "pt2-lg-046-ex2",
    "Non funziona il prelievo.": "pt2-bn-047-ex1",
    "Il prelievo non funziona più.": "pt2-bn-047-ex2",
    "Bisogna sistemare il vetro.": "pt2-ho-047-ex1",
    "È urgente sistemare il vetro.": "pt2-ho-047-ex2",
    "Può aiutarmi con la puntura?": "pt2-cl-047-ex1",
    "Mi può aiutare con la puntura?": "pt2-cl-047-ex2",
    "Ho perso la crema solare in spiaggia.": "pt2-be-047-ex1",
    "Non trovo più la crema solare in spiaggia.": "pt2-be-047-ex2",
    "Ho perso il tracciamento.": "pt2-dl-047-ex1",
    "Non trovo più il tracciamento.": "pt2-dl-047-ex2",
    "Hai visto il coniglio?": "pt2-pa-047-ex1",
    "Hai visto per caso il coniglio?": "pt2-pa-047-ex2",
    "Vorrei il follower.": "pt2-sm-047-ex1",
    "Vorrei anche il follower.": "pt2-sm-047-ex2",
    "Ho perso il tapis roulant in palestra.": "pt2-sp-047-ex1",
    "Non trovo più il tapis roulant in palestra.": "pt2-sp-047-ex2",
    "Dov'è il temporale?": "pt2-na-047-ex1",
    "Scusi, dov'è il temporale?": "pt2-na-047-ex2",
    "Ho perso il libro di testo.": "pt2-ed-047-ex1",
    "Non trovo più il libro di testo.": "pt2-ed-047-ex2",
    "Devo mostrare la firma?": "pt2-lg-047-ex1",
    "Devo mostrare anche la firma?": "pt2-lg-047-ex2",
    "Ho perso il prelievo.": "pt2-bn-048-ex1",
    "Non trovo più il prelievo.": "pt2-bn-048-ex2",
    "Quanto costa riparare il vetro?": "pt2-ho-048-ex1",
    "Si può riparare il vetro?": "pt2-ho-048-ex2",
    "Prendo appuntamento per la puntura.": "pt2-cl-048-ex1",
    "Prendiamo appuntamento per la puntura.": "pt2-cl-048-ex2",
    "Hai visto la crema solare?": "pt2-be-048-ex1",
    "Hai visto per caso la crema solare?": "pt2-be-048-ex2",
    "Dov'è il tracciamento?": "pt2-dl-048-ex1",
    "Scusi, dov'è il tracciamento?": "pt2-dl-048-ex2",
    "Dov'è il coniglio?": "pt2-pa-048-ex1",
    "Scusi, dov'è il coniglio?": "pt2-pa-048-ex2",
    "Devo controllare il follower.": "pt2-sm-048-ex1",
    "Devo controllare il follower ogni giorno.": "pt2-sm-048-ex2",
    "Dov'è il tapis roulant?": "pt2-sp-048-ex1",
    "Scusi, dov'è il tapis roulant?": "pt2-sp-048-ex2",
    "Ho perso il temporale.": "pt2-na-048-ex1",
    "Non trovo più il temporale.": "pt2-na-048-ex2",
    "Quanto costa il libro di testo?": "pt2-ed-048-ex1",
    "Quanto costa il libro di testo per l'anno?": "pt2-ed-048-ex2",
    "Ho perso la firma.": "pt2-lg-048-ex1",
    "Non trovo più la firma.": "pt2-lg-048-ex2",
    "Posso usare il prelievo qui?": "pt2-bn-049-ex1",
    "Si può usare il prelievo qui?": "pt2-bn-049-ex2",
    "Non funziona il vetro.": "pt2-ho-049-ex1",
    "Il vetro non funziona più.": "pt2-ho-049-ex2",
    "Devo mostrare la puntura?": "pt2-cl-049-ex1",
    "Devo mostrare anche la puntura?": "pt2-cl-049-ex2",
    "Vorrei la crema solare.": "pt2-be-049-ex1",
    "Vorrei anche la crema solare.": "pt2-be-049-ex2",
    "Può aiutarmi con il tracciamento?": "pt2-dl-049-ex1",
    "Mi può aiutare con il tracciamento?": "pt2-dl-049-ex2",
    "Puoi dare il coniglio al cane?": "pt2-pa-049-ex1",
    "Le posso dare il coniglio?": "pt2-pa-049-ex2",
    "Ogni giorno uso il follower.": "pt2-sm-049-ex1",
    "Uso il follower tutti i giorni.": "pt2-sm-049-ex2",
    "Puoi portare il tapis roulant?": "pt2-sp-049-ex1",
    "Mi puoi portare il tapis roulant?": "pt2-sp-049-ex2",
    "Bisogna aspettare il temporale.": "pt2-na-049-ex1",
    "Bisogna ancora aspettare il temporale.": "pt2-na-049-ex2",
    "Puoi prestarmi il libro di testo?": "pt2-ed-049-ex1",
    "Mi puoi prestare il libro di testo fino a domani?": "pt2-ed-049-ex2",
    "Può controllare la firma?": "pt2-lg-049-ex1",
    "Mi scusi, può controllare la firma, per favore?": "pt2-lg-049-ex2",
    "Mi serve il prelievo per il pagamento.": "pt2-bn-050-ex1",
    "Mi serve anche il prelievo per il pagamento.": "pt2-bn-050-ex2",
    "Hai visto il vetro?": "pt2-ho-050-ex1",
    "Hai visto per caso il vetro?": "pt2-ho-050-ex2",
    "Ho già fatto la puntura.": "pt2-cl-050-ex1",
    "Ho appena fatto la puntura.": "pt2-cl-050-ex2",
    "Non funziona la crema solare.": "pt2-be-050-ex1",
    "La crema solare non funziona più.": "pt2-be-050-ex2",
    "Non funziona il tracciamento.": "pt2-dl-050-ex1",
    "Il tracciamento non funziona più.": "pt2-dl-050-ex2",
    "Bisogna sistemare il coniglio.": "pt2-pa-050-ex1",
    "È urgente sistemare il coniglio.": "pt2-pa-050-ex2",
    "Hai visto il follower?": "pt2-sm-050-ex1",
    "Hai visto per caso il follower?": "pt2-sm-050-ex2",
    "Mi piace il tapis roulant.": "pt2-sp-050-ex1",
    "Non mi piace il tapis roulant.": "pt2-sp-050-ex2",
    "Hai visto il temporale?": "pt2-na-050-ex1",
    "Hai visto per caso il temporale?": "pt2-na-050-ex2",
    "Mi piace il libro di testo.": "pt2-ed-050-ex1",
    "Non mi piace il libro di testo.": "pt2-ed-050-ex2",
    "Quando è pronto la firma?": "pt2-lg-050-ex1",
    "Quando è pronto la firma, esattamente?": "pt2-lg-050-ex2",
    "Vorrei aprire il bonifico.": "pt2-bn-051-ex1",
    "Vorrei aprire il bonifico, è possibile?": "pt2-bn-051-ex2",
    "Il problema è il pavimento.": "pt2-ho-051-ex1",
    "Il guasto è il pavimento.": "pt2-ho-051-ex2",
    "Sono qui per la flebo.": "pt2-cl-051-ex1",
    "Sono qui solo per la flebo.": "pt2-cl-051-ex2",
    "Dove noleggiano il bagnino?": "pt2-be-051-ex1",
    "Qui vicino noleggiano il bagnino?": "pt2-be-051-ex2",
    "Devo ritirare il codice.": "pt2-dl-051-ex1",
    "Devo ritirare il codice entro stasera.": "pt2-dl-051-ex2",
    "Il veterinario controlla il pesciolino.": "pt2-pa-051-ex1",
    "Il veterinario deve controllare il pesciolino.": "pt2-pa-051-ex2",
    "Ho pubblicato il commento.": "pt2-sm-051-ex1",
    "Ho appena pubblicato il commento.": "pt2-sm-051-ex2",
    "Devo prenotare la maglietta.": "pt2-sp-051-ex1",
    "Devo prenotare la maglietta per sabato.": "pt2-sp-051-ex2",
    "Domani arriva la neve.": "pt2-na-051-ex1",
    "Domani pomeriggio arriva la neve.": "pt2-na-051-ex2",
    "Devo finire il quaderno rilegato.": "pt2-ed-051-ex1",
    "Devo finire il quaderno rilegato entro domani.": "pt2-ed-051-ex2",
    "Devo firmare il notaio.": "pt2-lg-051-ex1",
    "Devo firmare il notaio entro venerdì.": "pt2-lg-051-ex2",
    "Devo chiudere il bonifico.": "pt2-bn-052-ex1",
    "Devo chiudere il bonifico entro fine mese.": "pt2-bn-052-ex2",
    "Puoi aiutarmi con il pavimento?": "pt2-ho-052-ex1",
    "Mi può aiutare con il pavimento?": "pt2-ho-052-ex2",
    "Dov'è la flebo?": "pt2-cl-052-ex1",
    "Scusi, dov'è la flebo?": "pt2-cl-052-ex2",
    "Prendiamo il bagnino per oggi?": "pt2-be-052-ex1",
    "Prendiamo anche il bagnino per oggi?": "pt2-be-052-ex2",
    "Manca il codice.": "pt2-dl-052-ex1",
    "Manca solo il codice.": "pt2-dl-052-ex2",
    "Devo comprare il pesciolino.": "pt2-pa-052-ex1",
    "Devo comprare un nuovo pesciolino.": "pt2-pa-052-ex2",
    "Devo eliminare il commento.": "pt2-sm-052-ex1",
    "Devo eliminare il commento subito.": "pt2-sm-052-ex2",
    "Domani c'è la maglietta.": "pt2-sp-052-ex1",
    "Domani pomeriggio c'è la maglietta.": "pt2-sp-052-ex2",
    "C'è la neve in montagna.": "pt2-na-052-ex1",
    "In montagna c'è sempre la neve.": "pt2-na-052-ex2",
    "Domani c'è il quaderno rilegato.": "pt2-ed-052-ex1",
    "Domani mattina c'è il quaderno rilegato.": "pt2-ed-052-ex2",
    "Mi serve il notaio.": "pt2-lg-052-ex1",
    "Mi servirebbe anche il notaio.": "pt2-lg-052-ex2",
    "Ho dimenticato il bonifico a casa.": "pt2-bn-053-ex1",
    "Ho dimenticato il bonifico, mi scusi.": "pt2-bn-053-ex2",
    "Devo chiamare qualcuno per il pavimento.": "pt2-ho-053-ex1",
    "Chiamo qualcuno per il pavimento.": "pt2-ho-053-ex2",
    "Mi serve la flebo.": "pt2-cl-053-ex1",
    "Mi servirebbe la flebo.": "pt2-cl-053-ex2",
    "Mi serve il bagnino per il mare.": "pt2-be-053-ex1",
    "Mi serve anche il bagnino per il mare.": "pt2-be-053-ex2",
    "Devo tracciare il codice.": "pt2-dl-053-ex1",
    "Sto tracciando il codice.": "pt2-dl-053-ex2",
    "Dove comprano il pesciolino?": "pt2-pa-053-ex1",
    "Qui vicino vendono il pesciolino?": "pt2-pa-053-ex2",
    "Mi piace il commento.": "pt2-sm-053-ex1",
    "Non mi piace il commento.": "pt2-sm-053-ex2",
    "Mi serve la maglietta per allenarmi.": "pt2-sp-053-ex1",
    "Mi serve anche la maglietta per allenarmi.": "pt2-sp-053-ex2",
    "Con la neve resto a casa.": "pt2-na-053-ex1",
    "Con la neve non esco.": "pt2-na-053-ex2",
    "L'insegnante ha corretto il quaderno rilegato.": "pt2-ed-053-ex1",
    "L'insegnante ha già corretto il quaderno rilegato.": "pt2-ed-053-ex2",
    "Dove presento il notaio?": "pt2-lg-053-ex1",
    "Qui si presenta il notaio?": "pt2-lg-053-ex2",
    "Puoi controllare il bonifico?": "pt2-bn-054-ex1",
    "Mi scusi, può controllare il bonifico, per favore?": "pt2-bn-054-ex2",
    "Prima controlla il pavimento.": "pt2-ho-054-ex1",
    "Prima di tutto, controlla il pavimento.": "pt2-ho-054-ex2",
    "Quanto costa la flebo?": "pt2-cl-054-ex1",
    "Quanto costa la flebo, in tutto?": "pt2-cl-054-ex2",
    "Dov'è il bagnino?": "pt2-be-054-ex1",
    "Scusi, dov'è il bagnino?": "pt2-be-054-ex2",
    "Devo firmare il codice?": "pt2-dl-054-ex1",
    "Devo firmare il codice adesso?": "pt2-dl-054-ex2",
    "Mi serve il pesciolino per il viaggio.": "pt2-pa-054-ex1",
    "Mi serve anche il pesciolino per il viaggio.": "pt2-pa-054-ex2",
    "Puoi condividere il commento?": "pt2-sm-054-ex1",
    "Mi puoi condividere il commento?": "pt2-sm-054-ex2",
    "Dove compro la maglietta?": "pt2-sp-054-ex1",
    "Qui vicino vendono la maglietta?": "pt2-sp-054-ex2",
    "La previsione annuncia la neve.": "pt2-na-054-ex1",
    "La previsione di stasera annuncia la neve.": "pt2-na-054-ex2",
    "Devo portare il quaderno rilegato.": "pt2-ed-054-ex1",
    "Devo portare anche il quaderno rilegato.": "pt2-ed-054-ex2",
    "Devo portare il notaio?": "pt2-lg-054-ex1",
    "Devo portare anche il notaio?": "pt2-lg-054-ex2",
    "Dov'è il bonifico?": "pt2-bn-055-ex1",
    "Scusi, dov'è il bonifico?": "pt2-bn-055-ex2",
    "Ogni giorno uso il pavimento.": "pt2-ho-055-ex1",
    "Uso il pavimento tutti i giorni.": "pt2-ho-055-ex2",
    "Devo portare la flebo?": "pt2-cl-055-ex1",
    "Devo portare anche la flebo?": "pt2-cl-055-ex2",
    "Puoi mettere il bagnino vicino all'acqua?": "pt2-be-055-ex1",
    "Possiamo mettere il bagnino vicino all'acqua?": "pt2-be-055-ex2",
    "Quando arriva il codice?": "pt2-dl-055-ex1",
    "Quando arriva esattamente il codice?": "pt2-dl-055-ex2",
    "Vorrei il pesciolino.": "pt2-pa-055-ex1",
    "Vorrei anche il pesciolino.": "pt2-pa-055-ex2",
    "Non funziona il commento.": "pt2-sm-055-ex1",
    "Il commento non funziona più.": "pt2-sm-055-ex2",
    "Quanto costa la maglietta?": "pt2-sp-055-ex1",
    "Quanto costa la maglietta a mese?": "pt2-sp-055-ex2",
    "Non mi piace la neve.": "pt2-na-055-ex1",
    "Non mi piace per niente la neve.": "pt2-na-055-ex2",
    "Dov'è il quaderno rilegato?": "pt2-ed-055-ex1",
    "Scusi, dov'è il quaderno rilegato?": "pt2-ed-055-ex2",
    "Dov'è il notaio?": "pt2-lg-055-ex1",
    "Scusi, dov'è il notaio?": "pt2-lg-055-ex2",
    "Quanto costa il bonifico?": "pt2-bn-056-ex1",
    "Quanto costa il bonifico, in tutto?": "pt2-bn-056-ex2",
    "Vorrei cambiare il pavimento.": "pt2-ho-056-ex1",
    "Si può cambiare il pavimento?": "pt2-ho-056-ex2",
    "Quanto devo aspettare per la flebo?": "pt2-cl-056-ex1",
    "È lunga l'attesa per la flebo?": "pt2-cl-056-ex2",
    "Quanto costa il bagnino?": "pt2-be-056-ex1",
    "Quanto costa il bagnino per la giornata?": "pt2-be-056-ex2",
    "Vorrei il codice.": "pt2-dl-056-ex1",
    "Vorrei anche il codice.": "pt2-dl-056-ex2",
    "Non funziona il bonifico.": "pt2-bn-057-ex1",
    "Il bonifico non funziona più.": "pt2-bn-057-ex2",
    "Bisogna sistemare il pavimento.": "pt2-ho-057-ex1",
    "È urgente sistemare il pavimento.": "pt2-ho-057-ex2",
    "Può aiutarmi con la flebo?": "pt2-cl-057-ex1",
    "Mi può aiutare con la flebo?": "pt2-cl-057-ex2",
    "Ho perso il bagnino in spiaggia.": "pt2-be-057-ex1",
    "Non trovo più il bagnino in spiaggia.": "pt2-be-057-ex2",
    "Ho perso il codice.": "pt2-dl-057-ex1",
    "Non trovo più il codice.": "pt2-dl-057-ex2",
    "Quanto costa il pesciolino?": "pt2-pa-056-ex1",
    "Quanto costa il pesciolino, in tutto?": "pt2-pa-056-ex2",
    "Non trovo più il commento.": "pt2-sm-056-ex1",
    "Dov'è finito il commento?": "pt2-sm-056-ex2",
    "L'allenamento inizia con la maglietta.": "pt2-sp-056-ex1",
    "Ogni seduta inizia con la maglietta.": "pt2-sp-056-ex2",
    "Mi piace la neve.": "pt2-na-056-ex1",
    "Adoro la neve.": "pt2-na-056-ex2",
    "Mi serve il quaderno rilegato per studiare.": "pt2-ed-056-ex1",
    "Mi serve anche il quaderno rilegato per studiare.": "pt2-ed-056-ex2",
    "Quanto costa il notaio?": "pt2-lg-056-ex1",
    "Quanto costa il notaio, in tutto?": "pt2-lg-056-ex2",
    "Ho perso il bonifico.": "pt2-bn-058-ex1",
    "Non trovo più il bonifico.": "pt2-bn-058-ex2",
    "Quanto costa riparare il pavimento?": "pt2-ho-058-ex1",
    "Si può riparare il pavimento?": "pt2-ho-058-ex2",
    "Prendo appuntamento per la flebo.": "pt2-cl-058-ex1",
    "Prendiamo appuntamento per la flebo.": "pt2-cl-058-ex2",
    "Hai visto il bagnino?": "pt2-be-058-ex1",
    "Hai visto per caso il bagnino?": "pt2-be-058-ex2",
    "Dov'è il codice?": "pt2-dl-058-ex1",
    "Scusi, dov'è il codice?": "pt2-dl-058-ex2",
    "Hai visto il pesciolino?": "pt2-pa-057-ex1",
    "Hai visto per caso il pesciolino?": "pt2-pa-057-ex2",
    "Vorrei il commento.": "pt2-sm-057-ex1",
    "Vorrei anche il commento.": "pt2-sm-057-ex2",
    "Ho perso la maglietta in palestra.": "pt2-sp-057-ex1",
    "Non trovo più la maglietta in palestra.": "pt2-sp-057-ex2",
    "Dov'è la neve?": "pt2-na-057-ex1",
    "Scusi, dov'è la neve?": "pt2-na-057-ex2",
    "Ho perso il quaderno rilegato.": "pt2-ed-057-ex1",
    "Non trovo più il quaderno rilegato.": "pt2-ed-057-ex2",
    "Devo mostrare il notaio?": "pt2-lg-057-ex1",
    "Devo mostrare anche il notaio?": "pt2-lg-057-ex2",
    "Posso usare il bonifico qui?": "pt2-bn-059-ex1",
    "Si può usare il bonifico qui?": "pt2-bn-059-ex2",
    "Non funziona il pavimento.": "pt2-ho-059-ex1",
    "Il pavimento non funziona più.": "pt2-ho-059-ex2",
    "Devo mostrare la flebo?": "pt2-cl-059-ex1",
    "Devo mostrare anche la flebo?": "pt2-cl-059-ex2",
    "Vorrei il bagnino.": "pt2-be-059-ex1",
    "Vorrei anche il bagnino.": "pt2-be-059-ex2",
    "Può aiutarmi con il codice?": "pt2-dl-059-ex1",
    "Mi può aiutare con il codice?": "pt2-dl-059-ex2",
    "Dov'è il pesciolino?": "pt2-pa-058-ex1",
    "Scusi, dov'è il pesciolino?": "pt2-pa-058-ex2",
    "Devo controllare il commento.": "pt2-sm-058-ex1",
    "Devo controllare il commento ogni giorno.": "pt2-sm-058-ex2",
    "Dov'è la maglietta?": "pt2-sp-058-ex1",
    "Scusi, dov'è la maglietta?": "pt2-sp-058-ex2",
    "Ho perso la neve.": "pt2-na-058-ex1",
    "Non trovo più la neve.": "pt2-na-058-ex2",
    "Quanto costa il quaderno rilegato?": "pt2-ed-058-ex1",
    "Quanto costa il quaderno rilegato per l'anno?": "pt2-ed-058-ex2",
    "Ho perso il notaio.": "pt2-lg-058-ex1",
    "Non trovo più il notaio.": "pt2-lg-058-ex2",
    "Mi serve il bonifico per il pagamento.": "pt2-bn-060-ex1",
    "Mi serve anche il bonifico per il pagamento.": "pt2-bn-060-ex2",
    "Hai visto il pavimento?": "pt2-ho-060-ex1",
    "Hai visto per caso il pavimento?": "pt2-ho-060-ex2",
    "Ho già fatto la flebo.": "pt2-cl-060-ex1",
    "Ho appena fatto la flebo.": "pt2-cl-060-ex2",
    "Non funziona il bagnino.": "pt2-be-060-ex1",
    "Il bagnino non funziona più.": "pt2-be-060-ex2",
    "Non funziona il codice.": "pt2-dl-060-ex1",
    "Il codice non funziona più.": "pt2-dl-060-ex2",
    "Puoi dare il pesciolino al cane?": "pt2-pa-059-ex1",
    "Le posso dare il pesciolino?": "pt2-pa-059-ex2",
    "Ogni giorno uso il commento.": "pt2-sm-059-ex1",
    "Uso il commento tutti i giorni.": "pt2-sm-059-ex2",
    "Puoi portare la maglietta?": "pt2-sp-059-ex1",
    "Mi puoi portare la maglietta?": "pt2-sp-059-ex2",
    "Bisogna aspettare la neve.": "pt2-na-059-ex1",
    "Bisogna ancora aspettare la neve.": "pt2-na-059-ex2",
    "Puoi prestarmi il quaderno rilegato?": "pt2-ed-059-ex1",
    "Mi puoi prestare il quaderno rilegato fino a domani?": "pt2-ed-059-ex2",
    "Può controllare il notaio?": "pt2-lg-059-ex1",
    "Mi scusi, può controllare il notaio, per favore?": "pt2-lg-059-ex2",
    "Vorrei aprire il bollettino.": "pt2-bn-061-ex1",
    "Vorrei aprire il bollettino, è possibile?": "pt2-bn-061-ex2",
    "Il problema è il soffitto.": "pt2-ho-061-ex1",
    "Il guasto è il soffitto.": "pt2-ho-061-ex2",
    "Sono qui per il campione.": "pt2-cl-061-ex1",
    "Sono qui solo per il campione.": "pt2-cl-061-ex2",
    "Dove noleggiano la boa?": "pt2-be-061-ex1",
    "Qui vicino noleggiano la boa?": "pt2-be-061-ex2",
    "Devo ritirare l'etichetta.": "pt2-dl-061-ex1",
    "Devo ritirare l'etichetta entro stasera.": "pt2-dl-061-ex2",
    "Bisogna sistemare il pesciolino.": "pt2-pa-060-ex1",
    "È urgente sistemare il pesciolino.": "pt2-pa-060-ex2",
    "Hai visto il commento?": "pt2-sm-060-ex1",
    "Hai visto per caso il commento?": "pt2-sm-060-ex2",
    "Mi piace la maglietta.": "pt2-sp-060-ex1",
    "Non mi piace la maglietta.": "pt2-sp-060-ex2",
    "Hai visto la neve?": "pt2-na-060-ex1",
    "Hai visto per caso la neve?": "pt2-na-060-ex2",
    "Mi piace il quaderno rilegato.": "pt2-ed-060-ex1",
    "Non mi piace il quaderno rilegato.": "pt2-ed-060-ex2",
    "Quando è pronto il notaio?": "pt2-lg-060-ex1",
    "Quando è pronto il notaio, esattamente?": "pt2-lg-060-ex2",
    "Devo chiudere il bollettino.": "pt2-bn-062-ex1",
    "Devo chiudere il bollettino entro fine mese.": "pt2-bn-062-ex2",
    "Puoi aiutarmi con il soffitto?": "pt2-ho-062-ex1",
    "Mi può aiutare con il soffitto?": "pt2-ho-062-ex2",
    "Dov'è il campione?": "pt2-cl-062-ex1",
    "Scusi, dov'è il campione?": "pt2-cl-062-ex2",
    "Prendiamo la boa per oggi?": "pt2-be-062-ex1",
    "Prendiamo anche la boa per oggi?": "pt2-be-062-ex2",
    "Manca l'etichetta.": "pt2-dl-062-ex1",
    "Manca solo l'etichetta.": "pt2-dl-062-ex2",
    "Il veterinario controlla la cuccia.": "pt2-pa-061-ex1",
    "Il veterinario deve controllare la cuccia.": "pt2-pa-061-ex2",
    "Ho pubblicato il messaggio.": "pt2-sm-061-ex1",
    "Ho appena pubblicato il messaggio.": "pt2-sm-061-ex2",
    "Devo prenotare la scarpa.": "pt2-sp-061-ex1",
    "Devo prenotare la scarpa per sabato.": "pt2-sp-061-ex2",
    "Domani arriva il ghiaccio.": "pt2-na-061-ex1",
    "Domani pomeriggio arriva il ghiaccio.": "pt2-na-061-ex2",
    "Devo finire la gomma.": "pt2-ed-061-ex1",
    "Devo finire la gomma entro domani.": "pt2-ed-061-ex2",
    "Devo firmare l'ufficio.": "pt2-lg-061-ex1",
    "Devo firmare l'ufficio entro venerdì.": "pt2-lg-061-ex2",
    "Ho dimenticato il bollettino a casa.": "pt2-bn-063-ex1",
    "Ho dimenticato il bollettino, mi scusi.": "pt2-bn-063-ex2",
    "Devo chiamare qualcuno per il soffitto.": "pt2-ho-063-ex1",
    "Chiamo qualcuno per il soffitto.": "pt2-ho-063-ex2",
    "Mi serve il campione.": "pt2-cl-063-ex1",
    "Mi servirebbe il campione.": "pt2-cl-063-ex2",
    "Mi serve la boa per il mare.": "pt2-be-063-ex1",
    "Mi serve anche la boa per il mare.": "pt2-be-063-ex2",
    "Devo tracciare l'etichetta.": "pt2-dl-063-ex1",
    "Sto tracciando l'etichetta.": "pt2-dl-063-ex2",
    "Devo comprare la cuccia.": "pt2-pa-062-ex1",
    "Devo comprare un nuovo cuccia.": "pt2-pa-062-ex2",
    "Devo eliminare il messaggio.": "pt2-sm-062-ex1",
    "Devo eliminare il messaggio subito.": "pt2-sm-062-ex2",
    "Domani c'è la scarpa.": "pt2-sp-062-ex1",
    "Domani pomeriggio c'è la scarpa.": "pt2-sp-062-ex2",
    "C'è il ghiaccio in montagna.": "pt2-na-062-ex1",
    "In montagna c'è sempre il ghiaccio.": "pt2-na-062-ex2",
    "Domani c'è la gomma.": "pt2-ed-062-ex1",
    "Domani mattina c'è la gomma.": "pt2-ed-062-ex2",
    "Mi serve l'ufficio.": "pt2-lg-062-ex1",
    "Mi servirebbe anche l'ufficio.": "pt2-lg-062-ex2",
    "Puoi controllare il bollettino?": "pt2-bn-064-ex1",
    "Mi scusi, può controllare il bollettino, per favore?": "pt2-bn-064-ex2",
    "Prima controlla il soffitto.": "pt2-ho-064-ex1",
    "Prima di tutto, controlla il soffitto.": "pt2-ho-064-ex2",
    "Quanto costa il campione?": "pt2-cl-064-ex1",
    "Quanto costa il campione, in tutto?": "pt2-cl-064-ex2",
    "Dov'è la boa?": "pt2-be-064-ex1",
    "Scusi, dov'è la boa?": "pt2-be-064-ex2",
    "Devo firmare l'etichetta?": "pt2-dl-064-ex1",
    "Devo firmare l'etichetta adesso?": "pt2-dl-064-ex2",
    "Dove comprano la cuccia?": "pt2-pa-063-ex1",
    "Qui vicino vendono la cuccia?": "pt2-pa-063-ex2",
    "Mi piace il messaggio.": "pt2-sm-063-ex1",
    "Non mi piace il messaggio.": "pt2-sm-063-ex2",
    "Mi serve la scarpa per allenarmi.": "pt2-sp-063-ex1",
    "Mi serve anche la scarpa per allenarmi.": "pt2-sp-063-ex2",
    "Con il ghiaccio resto a casa.": "pt2-na-063-ex1",
    "Con il ghiaccio non esco.": "pt2-na-063-ex2",
    "L'insegnante ha corretto la gomma.": "pt2-ed-063-ex1",
    "L'insegnante ha già corretto la gomma.": "pt2-ed-063-ex2",
    "Dove presento l'ufficio?": "pt2-lg-063-ex1",
    "Qui si presenta l'ufficio?": "pt2-lg-063-ex2",
    "Dov'è il bollettino?": "pt2-bn-065-ex1",
    "Scusi, dov'è il bollettino?": "pt2-bn-065-ex2",
    "Ogni giorno uso il soffitto.": "pt2-ho-065-ex1",
    "Uso il soffitto tutti i giorni.": "pt2-ho-065-ex2",
    "Devo portare il campione?": "pt2-cl-065-ex1",
    "Devo portare anche il campione?": "pt2-cl-065-ex2",
    "Puoi mettere la boa vicino all'acqua?": "pt2-be-065-ex1",
    "Possiamo mettere la boa vicino all'acqua?": "pt2-be-065-ex2",
    "Quando arriva l'etichetta?": "pt2-dl-065-ex1",
    "Quando arriva esattamente l'etichetta?": "pt2-dl-065-ex2",
    "Mi serve la cuccia per il viaggio.": "pt2-pa-064-ex1",
    "Mi serve anche la cuccia per il viaggio.": "pt2-pa-064-ex2",
    "Puoi condividere il messaggio?": "pt2-sm-064-ex1",
    "Mi puoi condividere il messaggio?": "pt2-sm-064-ex2",
    "Dove compro la scarpa?": "pt2-sp-064-ex1",
    "Qui vicino vendono la scarpa?": "pt2-sp-064-ex2",
    "La previsione annuncia il ghiaccio.": "pt2-na-064-ex1",
    "La previsione di stasera annuncia il ghiaccio.": "pt2-na-064-ex2",
    "Devo portare la gomma.": "pt2-ed-064-ex1",
    "Devo portare anche la gomma.": "pt2-ed-064-ex2",
    "Devo portare l'ufficio?": "pt2-lg-064-ex1",
    "Devo portare anche l'ufficio?": "pt2-lg-064-ex2",
    "Quanto costa il bollettino?": "pt2-bn-066-ex1",
    "Quanto costa il bollettino, in tutto?": "pt2-bn-066-ex2",
    "Vorrei cambiare il soffitto.": "pt2-ho-066-ex1",
    "Si può cambiare il soffitto?": "pt2-ho-066-ex2",
    "Quanto devo aspettare per il campione?": "pt2-cl-066-ex1",
    "È lunga l'attesa per il campione?": "pt2-cl-066-ex2",
    "Quanto costa la boa?": "pt2-be-066-ex1",
    "Quanto costa la boa per la giornata?": "pt2-be-066-ex2",
    "Vorrei l'etichetta.": "pt2-dl-066-ex1",
    "Vorrei anche l'etichetta.": "pt2-dl-066-ex2",
    "Vorrei la cuccia.": "pt2-pa-065-ex1",
    "Vorrei anche la cuccia.": "pt2-pa-065-ex2",
    "Non funziona il messaggio.": "pt2-sm-065-ex1",
    "Il messaggio non funziona più.": "pt2-sm-065-ex2",
    "Quanto costa la scarpa?": "pt2-sp-065-ex1",
    "Quanto costa la scarpa a mese?": "pt2-sp-065-ex2",
    "Non mi piace il ghiaccio.": "pt2-na-065-ex1",
    "Non mi piace per niente il ghiaccio.": "pt2-na-065-ex2",
    "Dov'è la gomma?": "pt2-ed-065-ex1",
    "Scusi, dov'è la gomma?": "pt2-ed-065-ex2",
    "Dov'è l'ufficio?": "pt2-lg-065-ex1",
    "Scusi, dov'è l'ufficio?": "pt2-lg-065-ex2",
    "Non funziona il bollettino.": "pt2-bn-067-ex1",
    "Il bollettino non funziona più.": "pt2-bn-067-ex2",
    "Bisogna sistemare il soffitto.": "pt2-ho-067-ex1",
    "È urgente sistemare il soffitto.": "pt2-ho-067-ex2",
    "Può aiutarmi con il campione?": "pt2-cl-067-ex1",
    "Mi può aiutare con il campione?": "pt2-cl-067-ex2",
    "Ho perso la boa in spiaggia.": "pt2-be-067-ex1",
    "Non trovo più la boa in spiaggia.": "pt2-be-067-ex2",
    "Ho perso l'etichetta.": "pt2-dl-067-ex1",
    "Non trovo più l'etichetta.": "pt2-dl-067-ex2",
    "Quanto costa la cuccia?": "pt2-pa-066-ex1",
    "Quanto costa la cuccia, in tutto?": "pt2-pa-066-ex2",
    "Non trovo più il messaggio.": "pt2-sm-066-ex1",
    "Dov'è finito il messaggio?": "pt2-sm-066-ex2",
    "L'allenamento inizia con la scarpa.": "pt2-sp-066-ex1",
    "Ogni seduta inizia con la scarpa.": "pt2-sp-066-ex2",
    "Mi piace il ghiaccio.": "pt2-na-066-ex1",
    "Adoro il ghiaccio.": "pt2-na-066-ex2",
    "Mi serve la gomma per studiare.": "pt2-ed-066-ex1",
    "Mi serve anche la gomma per studiare.": "pt2-ed-066-ex2",
    "Quanto costa l'ufficio?": "pt2-lg-066-ex1",
    "Quanto costa l'ufficio, in tutto?": "pt2-lg-066-ex2",
    "Ho perso il bollettino.": "pt2-bn-068-ex1",
    "Non trovo più il bollettino.": "pt2-bn-068-ex2",
    "Quanto costa riparare il soffitto?": "pt2-ho-068-ex1",
    "Si può riparare il soffitto?": "pt2-ho-068-ex2",
    "Prendo appuntamento per il campione.": "pt2-cl-068-ex1",
    "Prendiamo appuntamento per il campione.": "pt2-cl-068-ex2",
    "Hai visto la boa?": "pt2-be-068-ex1",
    "Hai visto per caso la boa?": "pt2-be-068-ex2",
    "Dov'è l'etichetta?": "pt2-dl-068-ex1",
    "Scusi, dov'è l'etichetta?": "pt2-dl-068-ex2",
    "Hai visto la cuccia?": "pt2-pa-067-ex1",
    "Hai visto per caso la cuccia?": "pt2-pa-067-ex2",
    "Vorrei il messaggio.": "pt2-sm-067-ex1",
    "Vorrei anche il messaggio.": "pt2-sm-067-ex2",
    "Ho perso la scarpa in palestra.": "pt2-sp-067-ex1",
    "Non trovo più la scarpa in palestra.": "pt2-sp-067-ex2",
    "Dov'è il ghiaccio?": "pt2-na-067-ex1",
    "Scusi, dov'è il ghiaccio?": "pt2-na-067-ex2",
    "Ho perso la gomma.": "pt2-ed-067-ex1",
    "Non trovo più la gomma.": "pt2-ed-067-ex2",
    "Devo mostrare l'ufficio?": "pt2-lg-067-ex1",
    "Devo mostrare anche l'ufficio?": "pt2-lg-067-ex2",
    "Posso usare il bollettino qui?": "pt2-bn-069-ex1",
    "Si può usare il bollettino qui?": "pt2-bn-069-ex2",
    "Non funziona il soffitto.": "pt2-ho-069-ex1",
    "Il soffitto non funziona più.": "pt2-ho-069-ex2",
    "Devo mostrare il campione?": "pt2-cl-069-ex1",
    "Devo mostrare anche il campione?": "pt2-cl-069-ex2",
    "Vorrei la boa.": "pt2-be-069-ex1",
    "Vorrei anche la boa.": "pt2-be-069-ex2",
    "Può aiutarmi con l'etichetta?": "pt2-dl-069-ex1",
    "Mi può aiutare con l'etichetta?": "pt2-dl-069-ex2",
    "Dov'è la cuccia?": "pt2-pa-068-ex1",
    "Scusi, dov'è la cuccia?": "pt2-pa-068-ex2",
    "Devo controllare il messaggio.": "pt2-sm-068-ex1",
    "Devo controllare il messaggio ogni giorno.": "pt2-sm-068-ex2",
    "Dov'è la scarpa?": "pt2-sp-068-ex1",
    "Scusi, dov'è la scarpa?": "pt2-sp-068-ex2",
    "Ho perso il ghiaccio.": "pt2-na-068-ex1",
    "Non trovo più il ghiaccio.": "pt2-na-068-ex2",
    "Quanto costa la gomma?": "pt2-ed-068-ex1",
    "Quanto costa la gomma per l'anno?": "pt2-ed-068-ex2",
    "Ho perso l'ufficio.": "pt2-lg-068-ex1",
    "Non trovo più l'ufficio.": "pt2-lg-068-ex2",
    "Mi serve il bollettino per il pagamento.": "pt2-bn-070-ex1",
    "Mi serve anche il bollettino per il pagamento.": "pt2-bn-070-ex2",
    "Hai visto il soffitto?": "pt2-ho-070-ex1",
    "Hai visto per caso il soffitto?": "pt2-ho-070-ex2",
    "Ho già fatto il campione.": "pt2-cl-070-ex1",
    "Ho appena fatto il campione.": "pt2-cl-070-ex2",
    "Non funziona la boa.": "pt2-be-070-ex1",
    "La boa non funziona più.": "pt2-be-070-ex2",
    "Non funziona l'etichetta.": "pt2-dl-070-ex1",
    "L'etichetta non funziona più.": "pt2-dl-070-ex2",
    "Puoi dare la cuccia al cane?": "pt2-pa-069-ex1",
    "Le posso dare la cuccia?": "pt2-pa-069-ex2",
    "Ogni giorno uso il messaggio.": "pt2-sm-069-ex1",
    "Uso il messaggio tutti i giorni.": "pt2-sm-069-ex2",
    "Puoi portare la scarpa?": "pt2-sp-069-ex1",
    "Mi puoi portare la scarpa?": "pt2-sp-069-ex2",
    "Bisogna aspettare il ghiaccio.": "pt2-na-069-ex1",
    "Bisogna ancora aspettare il ghiaccio.": "pt2-na-069-ex2",
    "Puoi prestarmi la gomma?": "pt2-ed-069-ex1",
    "Mi puoi prestare la gomma fino a domani?": "pt2-ed-069-ex2",
    "Può controllare l'ufficio?": "pt2-lg-069-ex1",
    "Mi scusi, può controllare l'ufficio, per favore?": "pt2-lg-069-ex2",
    "Vorrei aprire la filiale.": "pt2-bn-071-ex1",
    "Vorrei aprire la filiale, è possibile?": "pt2-bn-071-ex2",
    "Il problema è l'interruttore.": "pt2-ho-071-ex1",
    "Il guasto è l'interruttore.": "pt2-ho-071-ex2",
    "Sono qui per la fila.": "pt2-cl-071-ex1",
    "Sono qui solo per la fila.": "pt2-cl-071-ex2",
    "Dove noleggiano la pinna?": "pt2-be-071-ex1",
    "Qui vicino noleggiano la pinna?": "pt2-be-071-ex2",
    "Devo ritirare il cartone.": "pt2-dl-071-ex1",
    "Devo ritirare il cartone entro stasera.": "pt2-dl-071-ex2",
    "Bisogna sistemare la cuccia.": "pt2-pa-070-ex1",
    "È urgente sistemare la cuccia.": "pt2-pa-070-ex2",
    "Hai visto il messaggio?": "pt2-sm-070-ex1",
    "Hai visto per caso il messaggio?": "pt2-sm-070-ex2",
    "Mi piace la scarpa.": "pt2-sp-070-ex1",
    "Non mi piace la scarpa.": "pt2-sp-070-ex2",
    "Hai visto il ghiaccio?": "pt2-na-070-ex1",
    "Hai visto per caso il ghiaccio?": "pt2-na-070-ex2",
    "Mi piace la gomma.": "pt2-ed-070-ex1",
    "Non mi piace la gomma.": "pt2-ed-070-ex2",
    "Quando è pronto l'ufficio?": "pt2-lg-070-ex1",
    "Quando è pronto l'ufficio, esattamente?": "pt2-lg-070-ex2",
    "Devo chiudere la filiale.": "pt2-bn-072-ex1",
    "Devo chiudere la filiale entro fine mese.": "pt2-bn-072-ex2",
    "Puoi aiutarmi con l'interruttore?": "pt2-ho-072-ex1",
    "Mi può aiutare con l'interruttore?": "pt2-ho-072-ex2",
    "Dov'è la fila?": "pt2-cl-072-ex1",
    "Scusi, dov'è la fila?": "pt2-cl-072-ex2",
    "Prendiamo la pinna per oggi?": "pt2-be-072-ex1",
    "Prendiamo anche la pinna per oggi?": "pt2-be-072-ex2",
    "Manca il cartone.": "pt2-dl-072-ex1",
    "Manca solo il cartone.": "pt2-dl-072-ex2",
    "Il veterinario controlla il guinzaglio.": "pt2-pa-071-ex1",
    "Il veterinario deve controllare il guinzaglio.": "pt2-pa-071-ex2",
    "Ho pubblicato la chat.": "pt2-sm-071-ex1",
    "Ho appena pubblicato la chat.": "pt2-sm-071-ex2",
    "Devo prenotare il casco.": "pt2-sp-071-ex1",
    "Devo prenotare il casco per sabato.": "pt2-sp-071-ex2",
    "Domani arriva la grandine.": "pt2-na-071-ex1",
    "Domani pomeriggio arriva la grandine.": "pt2-na-071-ex2",
    "Devo finire la matita.": "pt2-ed-071-ex1",
    "Devo finire la matita entro domani.": "pt2-ed-071-ex2",
    "Devo firmare la ricevuta.": "pt2-lg-071-ex1",
    "Devo firmare la ricevuta entro venerdì.": "pt2-lg-071-ex2",
    "Ho dimenticato la filiale a casa.": "pt2-bn-073-ex1",
    "Ho dimenticato la filiale, mi scusi.": "pt2-bn-073-ex2",
    "Devo chiamare qualcuno per l'interruttore.": "pt2-ho-073-ex1",
    "Chiamo qualcuno per l'interruttore.": "pt2-ho-073-ex2",
    "Mi serve la fila.": "pt2-cl-073-ex1",
    "Mi servirebbe la fila.": "pt2-cl-073-ex2",
    "Mi serve la pinna per il mare.": "pt2-be-073-ex1",
    "Mi serve anche la pinna per il mare.": "pt2-be-073-ex2",
    "Devo tracciare il cartone.": "pt2-dl-073-ex1",
    "Sto tracciando il cartone.": "pt2-dl-073-ex2",
    "Devo comprare il guinzaglio.": "pt2-pa-072-ex1",
    "Devo comprare un nuovo guinzaglio.": "pt2-pa-072-ex2",
    "Devo eliminare la chat.": "pt2-sm-072-ex1",
    "Devo eliminare la chat subito.": "pt2-sm-072-ex2",
    "Domani c'è il casco.": "pt2-sp-072-ex1",
    "Domani pomeriggio c'è il casco.": "pt2-sp-072-ex2",
    "C'è la grandine in montagna.": "pt2-na-072-ex1",
    "In montagna c'è sempre la grandine.": "pt2-na-072-ex2",
    "Domani c'è la matita.": "pt2-ed-072-ex1",
    "Domani mattina c'è la matita.": "pt2-ed-072-ex2",
    "Dove presento la ricevuta?": "pt2-lg-073-ex1",
    "Qui si presenta la ricevuta?": "pt2-lg-073-ex2",
    "Puoi controllare la filiale?": "pt2-bn-074-ex1",
    "Mi scusi, può controllare la filiale, per favore?": "pt2-bn-074-ex2",
    "Prima controlla l'interruttore.": "pt2-ho-074-ex1",
    "Prima di tutto, controlla l'interruttore.": "pt2-ho-074-ex2",
    "Quanto costa la fila?": "pt2-cl-074-ex1",
    "Quanto costa la fila, in tutto?": "pt2-cl-074-ex2",
    "Dov'è la pinna?": "pt2-be-074-ex1",
    "Scusi, dov'è la pinna?": "pt2-be-074-ex2",
    "Devo firmare il cartone?": "pt2-dl-074-ex1",
    "Devo firmare il cartone adesso?": "pt2-dl-074-ex2",
    "Dove comprano il guinzaglio?": "pt2-pa-073-ex1",
    "Qui vicino vendono il guinzaglio?": "pt2-pa-073-ex2",
    "Mi piace la chat.": "pt2-sm-073-ex1",
    "Non mi piace la chat.": "pt2-sm-073-ex2",
    "Mi serve il casco per allenarmi.": "pt2-sp-073-ex1",
    "Mi serve anche il casco per allenarmi.": "pt2-sp-073-ex2",
    "Con la grandine resto a casa.": "pt2-na-073-ex1",
    "Con la grandine non esco.": "pt2-na-073-ex2",
    "L'insegnante ha corretto la matita.": "pt2-ed-073-ex1",
    "L'insegnante ha già corretto la matita.": "pt2-ed-073-ex2",
    "Devo portare la ricevuta?": "pt2-lg-074-ex1",
    "Devo portare anche la ricevuta?": "pt2-lg-074-ex2",
    "Dov'è la filiale?": "pt2-bn-075-ex1",
    "Scusi, dov'è la filiale?": "pt2-bn-075-ex2",
    "Ogni giorno uso l'interruttore.": "pt2-ho-075-ex1",
    "Uso l'interruttore tutti i giorni.": "pt2-ho-075-ex2",
    "Devo portare la fila?": "pt2-cl-075-ex1",
    "Devo portare anche la fila?": "pt2-cl-075-ex2",
    "Puoi mettere la pinna vicino all'acqua?": "pt2-be-075-ex1",
    "Possiamo mettere la pinna vicino all'acqua?": "pt2-be-075-ex2",
    "Quando arriva il cartone?": "pt2-dl-075-ex1",
    "Quando arriva esattamente il cartone?": "pt2-dl-075-ex2",
    "Mi serve il guinzaglio per il viaggio.": "pt2-pa-074-ex1",
    "Mi serve anche il guinzaglio per il viaggio.": "pt2-pa-074-ex2",
    "Puoi condividere la chat?": "pt2-sm-074-ex1",
    "Mi puoi condividere la chat?": "pt2-sm-074-ex2",
    "Dove compro il casco?": "pt2-sp-074-ex1",
    "Qui vicino vendono il casco?": "pt2-sp-074-ex2",
    "La previsione annuncia la grandine.": "pt2-na-074-ex1",
    "La previsione di stasera annuncia la grandine.": "pt2-na-074-ex2",
    "Devo portare la matita.": "pt2-ed-074-ex1",
    "Devo portare anche la matita.": "pt2-ed-074-ex2",
    "Dov'è la ricevuta?": "pt2-lg-075-ex1",
    "Scusi, dov'è la ricevuta?": "pt2-lg-075-ex2",
    "Quanto costa la filiale?": "pt2-bn-076-ex1",
    "Quanto costa la filiale, in tutto?": "pt2-bn-076-ex2",
    "Vorrei cambiare l'interruttore.": "pt2-ho-076-ex1",
    "Si può cambiare l'interruttore?": "pt2-ho-076-ex2",
    "Quanto devo aspettare per la fila?": "pt2-cl-076-ex1",
    "È lunga l'attesa per la fila?": "pt2-cl-076-ex2",
    "Quanto costa la pinna?": "pt2-be-076-ex1",
    "Quanto costa la pinna per la giornata?": "pt2-be-076-ex2",
    "Vorrei il cartone.": "pt2-dl-076-ex1",
    "Vorrei anche il cartone.": "pt2-dl-076-ex2",
    "Vorrei il guinzaglio.": "pt2-pa-075-ex1",
    "Vorrei anche il guinzaglio.": "pt2-pa-075-ex2",
    "Non funziona la chat.": "pt2-sm-075-ex1",
    "La chat non funziona più.": "pt2-sm-075-ex2",
    "Quanto costa il casco?": "pt2-sp-075-ex1",
    "Quanto costa il casco a mese?": "pt2-sp-075-ex2",
    "Non mi piace la grandine.": "pt2-na-075-ex1",
    "Non mi piace per niente la grandine.": "pt2-na-075-ex2",
    "Mi serve la matita per studiare.": "pt2-ed-076-ex1",
    "Mi serve anche la matita per studiare.": "pt2-ed-076-ex2",
    "Quanto costa la ricevuta?": "pt2-lg-076-ex1",
    "Quanto costa la ricevuta, in tutto?": "pt2-lg-076-ex2",
    "Non funziona la filiale.": "pt2-bn-077-ex1",
    "La filiale non funziona più.": "pt2-bn-077-ex2",
    "Bisogna sistemare l'interruttore.": "pt2-ho-077-ex1",
    "È urgente sistemare l'interruttore.": "pt2-ho-077-ex2",
    "Può aiutarmi con la fila?": "pt2-cl-077-ex1",
    "Mi può aiutare con la fila?": "pt2-cl-077-ex2",
    "Ho perso la pinna in spiaggia.": "pt2-be-077-ex1",
    "Non trovo più la pinna in spiaggia.": "pt2-be-077-ex2",
    "Ho perso il cartone.": "pt2-dl-077-ex1",
    "Non trovo più il cartone.": "pt2-dl-077-ex2",
    "Quanto costa il guinzaglio?": "pt2-pa-076-ex1",
    "Quanto costa il guinzaglio, in tutto?": "pt2-pa-076-ex2",
    "Non trovo più la chat.": "pt2-sm-076-ex1",
    "Dov'è finito la chat?": "pt2-sm-076-ex2",
    "L'allenamento inizia con il casco.": "pt2-sp-076-ex1",
    "Ogni seduta inizia con il casco.": "pt2-sp-076-ex2",
    "Mi piace la grandine.": "pt2-na-076-ex1",
    "Adoro la grandine.": "pt2-na-076-ex2",
    "Ho perso la matita.": "pt2-ed-077-ex1",
    "Non trovo più la matita.": "pt2-ed-077-ex2",
    "Devo mostrare la ricevuta?": "pt2-lg-077-ex1",
    "Devo mostrare anche la ricevuta?": "pt2-lg-077-ex2",
    "Ho perso la filiale.": "pt2-bn-078-ex1",
    "Non trovo più la filiale.": "pt2-bn-078-ex2",
    "Quanto costa riparare l'interruttore?": "pt2-ho-078-ex1",
    "Si può riparare l'interruttore?": "pt2-ho-078-ex2",
    "Prendo appuntamento per la fila.": "pt2-cl-078-ex1",
    "Prendiamo appuntamento per la fila.": "pt2-cl-078-ex2",
    "Hai visto la pinna?": "pt2-be-078-ex1",
    "Hai visto per caso la pinna?": "pt2-be-078-ex2",
    "Dov'è il cartone?": "pt2-dl-078-ex1",
    "Scusi, dov'è il cartone?": "pt2-dl-078-ex2",
    "Hai visto il guinzaglio?": "pt2-pa-077-ex1",
    "Hai visto per caso il guinzaglio?": "pt2-pa-077-ex2",
    "Vorrei la chat.": "pt2-sm-077-ex1",
    "Vorrei anche la chat.": "pt2-sm-077-ex2",
    "Ho perso il casco in palestra.": "pt2-sp-077-ex1",
    "Non trovo più il casco in palestra.": "pt2-sp-077-ex2",
    "Dov'è la grandine?": "pt2-na-077-ex1",
    "Scusi, dov'è la grandine?": "pt2-na-077-ex2",
    "Quanto costa la matita?": "pt2-ed-078-ex1",
    "Quanto costa la matita per l'anno?": "pt2-ed-078-ex2",
    "Ho perso la ricevuta.": "pt2-lg-078-ex1",
    "Non trovo più la ricevuta.": "pt2-lg-078-ex2",
    "Posso usare la filiale qui?": "pt2-bn-079-ex1",
    "Si può usare la filiale qui?": "pt2-bn-079-ex2",
    "Non funziona l'interruttore.": "pt2-ho-079-ex1",
    "L'interruttore non funziona più.": "pt2-ho-079-ex2",
    "Devo mostrare la fila?": "pt2-cl-079-ex1",
    "Devo mostrare anche la fila?": "pt2-cl-079-ex2",
    "Vorrei la pinna.": "pt2-be-079-ex1",
    "Vorrei anche la pinna.": "pt2-be-079-ex2",
    "Può aiutarmi con il cartone?": "pt2-dl-079-ex1",
    "Mi può aiutare con il cartone?": "pt2-dl-079-ex2",
    "Dov'è il guinzaglio?": "pt2-pa-078-ex1",
    "Scusi, dov'è il guinzaglio?": "pt2-pa-078-ex2",
    "Devo controllare la chat.": "pt2-sm-078-ex1",
    "Devo controllare la chat ogni giorno.": "pt2-sm-078-ex2",
    "Dov'è il casco?": "pt2-sp-078-ex1",
    "Scusi, dov'è il casco?": "pt2-sp-078-ex2",
    "Ho perso la grandine.": "pt2-na-078-ex1",
    "Non trovo più la grandine.": "pt2-na-078-ex2",
    "Puoi prestarmi la matita?": "pt2-ed-079-ex1",
    "Mi puoi prestare la matita fino a domani?": "pt2-ed-079-ex2",
    "Può controllare la ricevuta?": "pt2-lg-079-ex1",
    "Mi scusi, può controllare la ricevuta, per favore?": "pt2-lg-079-ex2",
    "Mi serve la filiale per il pagamento.": "pt2-bn-080-ex1",
    "Mi serve anche la filiale per il pagamento.": "pt2-bn-080-ex2",
    "Hai visto l'interruttore?": "pt2-ho-080-ex1",
    "Hai visto per caso l'interruttore?": "pt2-ho-080-ex2",
    "Ho già fatto la fila.": "pt2-cl-080-ex1",
    "Ho appena fatto la fila.": "pt2-cl-080-ex2",
    "Non funziona la pinna.": "pt2-be-080-ex1",
    "La pinna non funziona più.": "pt2-be-080-ex2",
    "Non funziona il cartone.": "pt2-dl-080-ex1",
    "Il cartone non funziona più.": "pt2-dl-080-ex2",
    "Puoi dare il guinzaglio al cane?": "pt2-pa-079-ex1",
    "Le posso dare il guinzaglio?": "pt2-pa-079-ex2",
    "Ogni giorno uso la chat.": "pt2-sm-079-ex1",
    "Uso la chat tutti i giorni.": "pt2-sm-079-ex2",
    "Puoi portare il casco?": "pt2-sp-079-ex1",
    "Mi puoi portare il casco?": "pt2-sp-079-ex2",
    "Bisogna aspettare la grandine.": "pt2-na-079-ex1",
    "Bisogna ancora aspettare la grandine.": "pt2-na-079-ex2",
    "Mi piace la matita.": "pt2-ed-080-ex1",
    "Non mi piace la matita.": "pt2-ed-080-ex2",
    "Quando è pronto la ricevuta?": "pt2-lg-080-ex1",
    "Quando è pronto la ricevuta, esattamente?": "pt2-lg-080-ex2",
    "Vorrei aprire il cassiere.": "pt2-bn-081-ex1",
    "Vorrei aprire il cassiere, è possibile?": "pt2-bn-081-ex2",
    "Il problema è la lampadina.": "pt2-ho-081-ex1",
    "Il guasto è la lampadina.": "pt2-ho-081-ex2",
    "Sono qui per la tessera sanitaria.": "pt2-cl-081-ex1",
    "Sono qui solo per la tessera sanitaria.": "pt2-cl-081-ex2",
    "Dove noleggiano la maschera?": "pt2-be-081-ex1",
    "Qui vicino noleggiano la maschera?": "pt2-be-081-ex2",
    "Devo ritirare il reso.": "pt2-dl-081-ex1",
    "Devo ritirare il reso entro stasera.": "pt2-dl-081-ex2",
    "Bisogna sistemare il guinzaglio.": "pt2-pa-080-ex1",
    "È urgente sistemare il guinzaglio.": "pt2-pa-080-ex2",
    "Hai visto la chat?": "pt2-sm-080-ex1",
    "Hai visto per caso la chat?": "pt2-sm-080-ex2",
    "Mi piace il casco.": "pt2-sp-080-ex1",
    "Non mi piace il casco.": "pt2-sp-080-ex2",
    "Hai visto la grandine?": "pt2-na-080-ex1",
    "Hai visto per caso la grandine?": "pt2-na-080-ex2",
    "Devo finire lo zaino.": "pt2-ed-081-ex1",
    "Devo finire lo zaino entro domani.": "pt2-ed-081-ex2",
    "Devo firmare il modulo.": "pt2-lg-081-ex1",
    "Devo firmare il modulo entro venerdì.": "pt2-lg-081-ex2",
    "Devo chiudere il cassiere.": "pt2-bn-082-ex1",
    "Devo chiudere il cassiere entro fine mese.": "pt2-bn-082-ex2",
    "Puoi aiutarmi con la lampadina?": "pt2-ho-082-ex1",
    "Mi può aiutare con la lampadina?": "pt2-ho-082-ex2",
    "Dov'è la tessera sanitaria?": "pt2-cl-082-ex1",
    "Scusi, dov'è la tessera sanitaria?": "pt2-cl-082-ex2",
    "Prendiamo la maschera per oggi?": "pt2-be-082-ex1",
    "Prendiamo anche la maschera per oggi?": "pt2-be-082-ex2",
    "Manca il reso.": "pt2-dl-082-ex1",
    "Manca solo il reso.": "pt2-dl-082-ex2",
    "Il veterinario controlla la ciotola.": "pt2-pa-081-ex1",
    "Il veterinario deve controllare la ciotola.": "pt2-pa-081-ex2",
    "Ho pubblicato la notifica.": "pt2-sm-081-ex1",
    "Ho appena pubblicato la notifica.": "pt2-sm-081-ex2",
    "Devo prenotare la e-bike.": "pt2-sp-081-ex1",
    "Devo prenotare la e-bike per sabato.": "pt2-sp-081-ex2",
    "Domani arriva l'arcobaleno.": "pt2-na-081-ex1",
    "Domani pomeriggio arriva l'arcobaleno.": "pt2-na-081-ex2",
    "Domani c'è lo zaino.": "pt2-ed-082-ex1",
    "Domani mattina c'è lo zaino.": "pt2-ed-082-ex2",
    "Mi serve il modulo.": "pt2-lg-082-ex1",
    "Mi servirebbe anche il modulo.": "pt2-lg-082-ex2",
    "Ho dimenticato il cassiere a casa.": "pt2-bn-083-ex1",
    "Ho dimenticato il cassiere, mi scusi.": "pt2-bn-083-ex2",
    "Devo chiamare qualcuno per la lampadina.": "pt2-ho-083-ex1",
    "Chiamo qualcuno per la lampadina.": "pt2-ho-083-ex2",
    "Mi serve la tessera sanitaria.": "pt2-cl-083-ex1",
    "Mi servirebbe la tessera sanitaria.": "pt2-cl-083-ex2",
    "Mi serve la maschera per il mare.": "pt2-be-083-ex1",
    "Mi serve anche la maschera per il mare.": "pt2-be-083-ex2",
    "Devo tracciare il reso.": "pt2-dl-083-ex1",
    "Sto tracciando il reso.": "pt2-dl-083-ex2",
    "Devo comprare la ciotola.": "pt2-pa-082-ex1",
    "Devo comprare un nuovo ciotola.": "pt2-pa-082-ex2",
    "Devo eliminare la notifica.": "pt2-sm-082-ex1",
    "Devo eliminare la notifica subito.": "pt2-sm-082-ex2",
    "Domani c'è la e-bike.": "pt2-sp-082-ex1",
    "Domani pomeriggio c'è la e-bike.": "pt2-sp-082-ex2",
    "C'è l'arcobaleno in montagna.": "pt2-na-082-ex1",
    "In montagna c'è sempre l'arcobaleno.": "pt2-na-082-ex2",
    "L'insegnante ha corretto lo zaino.": "pt2-ed-083-ex1",
    "L'insegnante ha già corretto lo zaino.": "pt2-ed-083-ex2",
    "Dove presento il modulo?": "pt2-lg-083-ex1",
    "Qui si presenta il modulo?": "pt2-lg-083-ex2",
    "Puoi controllare il cassiere?": "pt2-bn-084-ex1",
    "Mi scusi, può controllare il cassiere, per favore?": "pt2-bn-084-ex2",
    "Prima controlla la lampadina.": "pt2-ho-084-ex1",
    "Prima di tutto, controlla la lampadina.": "pt2-ho-084-ex2",
    "Quanto costa la tessera sanitaria?": "pt2-cl-084-ex1",
    "Quanto costa la tessera sanitaria, in tutto?": "pt2-cl-084-ex2",
    "Dov'è la maschera?": "pt2-be-084-ex1",
    "Scusi, dov'è la maschera?": "pt2-be-084-ex2",
    "Devo firmare il reso?": "pt2-dl-084-ex1",
    "Devo firmare il reso adesso?": "pt2-dl-084-ex2",
    "Dove comprano la ciotola?": "pt2-pa-083-ex1",
    "Qui vicino vendono la ciotola?": "pt2-pa-083-ex2",
    "Mi piace la notifica.": "pt2-sm-083-ex1",
    "Non mi piace la notifica.": "pt2-sm-083-ex2",
    "Mi serve la e-bike per allenarmi.": "pt2-sp-083-ex1",
    "Mi serve anche la e-bike per allenarmi.": "pt2-sp-083-ex2",
    "Con l'arcobaleno resto a casa.": "pt2-na-083-ex1",
    "Con l'arcobaleno non esco.": "pt2-na-083-ex2",
    "Devo portare lo zaino.": "pt2-ed-084-ex1",
    "Devo portare anche lo zaino.": "pt2-ed-084-ex2",
    "Devo portare il modulo?": "pt2-lg-084-ex1",
    "Devo portare anche il modulo?": "pt2-lg-084-ex2",
    "Dov'è il cassiere?": "pt2-bn-085-ex1",
    "Scusi, dov'è il cassiere?": "pt2-bn-085-ex2",
    "Ogni giorno uso la lampadina.": "pt2-ho-085-ex1",
    "Uso la lampadina tutti i giorni.": "pt2-ho-085-ex2",
    "Devo portare la tessera sanitaria?": "pt2-cl-085-ex1",
    "Devo portare anche la tessera sanitaria?": "pt2-cl-085-ex2",
    "Puoi mettere la maschera vicino all'acqua?": "pt2-be-085-ex1",
    "Possiamo mettere la maschera vicino all'acqua?": "pt2-be-085-ex2",
    "Quando arriva il reso?": "pt2-dl-085-ex1",
    "Quando arriva esattamente il reso?": "pt2-dl-085-ex2",
    "Mi serve la ciotola per il viaggio.": "pt2-pa-084-ex1",
    "Mi serve anche la ciotola per il viaggio.": "pt2-pa-084-ex2",
    "Puoi condividere la notifica?": "pt2-sm-084-ex1",
    "Mi puoi condividere la notifica?": "pt2-sm-084-ex2",
    "Dove compro la e-bike?": "pt2-sp-084-ex1",
    "Qui vicino vendono la e-bike?": "pt2-sp-084-ex2",
    "La previsione annuncia l'arcobaleno.": "pt2-na-084-ex1",
    "La previsione di stasera annuncia l'arcobaleno.": "pt2-na-084-ex2",
    "Dov'è lo zaino?": "pt2-ed-085-ex1",
    "Scusi, dov'è lo zaino?": "pt2-ed-085-ex2",
    "Dov'è il modulo?": "pt2-lg-085-ex1",
    "Scusi, dov'è il modulo?": "pt2-lg-085-ex2",
    "Quanto costa il cassiere?": "pt2-bn-086-ex1",
    "Quanto costa il cassiere, in tutto?": "pt2-bn-086-ex2",
    "Vorrei cambiare la lampadina.": "pt2-ho-086-ex1",
    "Si può cambiare la lampadina?": "pt2-ho-086-ex2",
    "Quanto devo aspettare per la tessera sanitaria?": "pt2-cl-086-ex1",
    "È lunga l'attesa per la tessera sanitaria?": "pt2-cl-086-ex2",
    "Ho perso la maschera in spiaggia.": "pt2-be-087-ex1",
    "Non trovo più la maschera in spiaggia.": "pt2-be-087-ex2",
    "Vorrei il reso.": "pt2-dl-086-ex1",
    "Vorrei anche il reso.": "pt2-dl-086-ex2",
    "Vorrei la ciotola.": "pt2-pa-085-ex1",
    "Vorrei anche la ciotola.": "pt2-pa-085-ex2",
    "Non funziona la notifica.": "pt2-sm-085-ex1",
    "La notifica non funziona più.": "pt2-sm-085-ex2",
    "Quanto costa la e-bike?": "pt2-sp-085-ex1",
    "Quanto costa la e-bike a mese?": "pt2-sp-085-ex2",
    "Non mi piace l'arcobaleno.": "pt2-na-085-ex1",
    "Non mi piace per niente l'arcobaleno.": "pt2-na-085-ex2",
    "Mi serve lo zaino per studiare.": "pt2-ed-086-ex1",
    "Mi serve anche lo zaino per studiare.": "pt2-ed-086-ex2",
    "Quanto costa il modulo?": "pt2-lg-086-ex1",
    "Quanto costa il modulo, in tutto?": "pt2-lg-086-ex2",
    "Non funziona il cassiere.": "pt2-bn-087-ex1",
    "Il cassiere non funziona più.": "pt2-bn-087-ex2",
    "Bisogna sistemare la lampadina.": "pt2-ho-087-ex1",
    "È urgente sistemare la lampadina.": "pt2-ho-087-ex2",
    "Può aiutarmi con la tessera sanitaria?": "pt2-cl-087-ex1",
    "Mi può aiutare con la tessera sanitaria?": "pt2-cl-087-ex2",
    "Hai visto la maschera?": "pt2-be-088-ex1",
    "Hai visto per caso la maschera?": "pt2-be-088-ex2",
    "Ho perso il reso.": "pt2-dl-087-ex1",
    "Non trovo più il reso.": "pt2-dl-087-ex2",
    "Quanto costa la ciotola?": "pt2-pa-086-ex1",
    "Quanto costa la ciotola, in tutto?": "pt2-pa-086-ex2",
    "Non trovo più la notifica.": "pt2-sm-086-ex1",
    "Dov'è finito la notifica?": "pt2-sm-086-ex2",
    "L'allenamento inizia con la e-bike.": "pt2-sp-086-ex1",
    "Ogni seduta inizia con la e-bike.": "pt2-sp-086-ex2",
    "Mi piace l'arcobaleno.": "pt2-na-086-ex1",
    "Adoro l'arcobaleno.": "pt2-na-086-ex2",
    "Ho perso lo zaino.": "pt2-ed-087-ex1",
    "Non trovo più lo zaino.": "pt2-ed-087-ex2",
    "Devo mostrare il modulo?": "pt2-lg-087-ex1",
    "Devo mostrare anche il modulo?": "pt2-lg-087-ex2",
    "Ho perso il cassiere.": "pt2-bn-088-ex1",
    "Non trovo più il cassiere.": "pt2-bn-088-ex2",
    "Quanto costa riparare la lampadina?": "pt2-ho-088-ex1",
    "Si può riparare la lampadina?": "pt2-ho-088-ex2",
    "Prendo appuntamento per la tessera sanitaria.": "pt2-cl-088-ex1",
    "Prendiamo appuntamento per la tessera sanitaria.": "pt2-cl-088-ex2",
    "Vorrei la maschera.": "pt2-be-089-ex1",
    "Vorrei anche la maschera.": "pt2-be-089-ex2",
    "Dov'è il reso?": "pt2-dl-088-ex1",
    "Scusi, dov'è il reso?": "pt2-dl-088-ex2",
    "Hai visto la ciotola?": "pt2-pa-087-ex1",
    "Hai visto per caso la ciotola?": "pt2-pa-087-ex2",
    "Vorrei la notifica.": "pt2-sm-087-ex1",
    "Vorrei anche la notifica.": "pt2-sm-087-ex2",
    "Ho perso la e-bike in palestra.": "pt2-sp-087-ex1",
    "Non trovo più la e-bike in palestra.": "pt2-sp-087-ex2",
    "Dov'è l'arcobaleno?": "pt2-na-087-ex1",
    "Scusi, dov'è l'arcobaleno?": "pt2-na-087-ex2",
    "Quanto costa lo zaino?": "pt2-ed-088-ex1",
    "Quanto costa lo zaino per l'anno?": "pt2-ed-088-ex2",
    "Ho perso il modulo.": "pt2-lg-088-ex1",
    "Non trovo più il modulo.": "pt2-lg-088-ex2",
    "Posso usare il cassiere qui?": "pt2-bn-089-ex1",
    "Si può usare il cassiere qui?": "pt2-bn-089-ex2",
    "Non funziona la lampadina.": "pt2-ho-089-ex1",
    "La lampadina non funziona più.": "pt2-ho-089-ex2",
    "Devo mostrare la tessera sanitaria?": "pt2-cl-089-ex1",
    "Devo mostrare anche la tessera sanitaria?": "pt2-cl-089-ex2",
    "Non funziona la maschera.": "pt2-be-090-ex1",
    "La maschera non funziona più.": "pt2-be-090-ex2",
    "Può aiutarmi con il reso?": "pt2-dl-089-ex1",
    "Mi può aiutare con il reso?": "pt2-dl-089-ex2",
    "Dov'è la ciotola?": "pt2-pa-088-ex1",
    "Scusi, dov'è la ciotola?": "pt2-pa-088-ex2",
    "Devo controllare la notifica.": "pt2-sm-088-ex1",
    "Devo controllare la notifica ogni giorno.": "pt2-sm-088-ex2",
    "Dov'è la e-bike?": "pt2-sp-088-ex1",
    "Scusi, dov'è la e-bike?": "pt2-sp-088-ex2",
    "Ho perso l'arcobaleno.": "pt2-na-088-ex1",
    "Non trovo più l'arcobaleno.": "pt2-na-088-ex2",
    "Puoi prestarmi lo zaino?": "pt2-ed-089-ex1",
    "Mi puoi prestare lo zaino fino a domani?": "pt2-ed-089-ex2",
    "Può controllare il modulo?": "pt2-lg-089-ex1",
    "Mi scusi, può controllare il modulo, per favore?": "pt2-lg-089-ex2",
    "Mi serve il cassiere per il pagamento.": "pt2-bn-090-ex1",
    "Mi serve anche il cassiere per il pagamento.": "pt2-bn-090-ex2",
    "Hai visto la lampadina?": "pt2-ho-090-ex1",
    "Hai visto per caso la lampadina?": "pt2-ho-090-ex2",
    "Ho già fatto la tessera sanitaria.": "pt2-cl-090-ex1",
    "Ho appena fatto la tessera sanitaria.": "pt2-cl-090-ex2",
    "Dove noleggiano il boccaglio?": "pt2-be-091-ex1",
    "Qui vicino noleggiano il boccaglio?": "pt2-be-091-ex2",
    "Non funziona il reso.": "pt2-dl-090-ex1",
    "Il reso non funziona più.": "pt2-dl-090-ex2",
    "Puoi dare la ciotola al cane?": "pt2-pa-089-ex1",
    "Le posso dare la ciotola?": "pt2-pa-089-ex2",
    "Ogni giorno uso la notifica.": "pt2-sm-089-ex1",
    "Uso la notifica tutti i giorni.": "pt2-sm-089-ex2",
    "Puoi portare la e-bike?": "pt2-sp-089-ex1",
    "Mi puoi portare la e-bike?": "pt2-sp-089-ex2",
    "Bisogna aspettare l'arcobaleno.": "pt2-na-089-ex1",
    "Bisogna ancora aspettare l'arcobaleno.": "pt2-na-089-ex2",
    "Mi piace lo zaino.": "pt2-ed-090-ex1",
    "Non mi piace lo zaino.": "pt2-ed-090-ex2",
    "Quando è pronto il modulo?": "pt2-lg-090-ex1",
    "Quando è pronto il modulo, esattamente?": "pt2-lg-090-ex2",
    "Vorrei aprire il tasso.": "pt2-bn-091-ex1",
    "Vorrei aprire il tasso, è possibile?": "pt2-bn-091-ex2",
    "Il problema è il lampadario.": "pt2-ho-091-ex1",
    "Il guasto è il lampadario.": "pt2-ho-091-ex2",
    "Sono qui per il ticket.": "pt2-cl-091-ex1",
    "Sono qui solo per il ticket.": "pt2-cl-091-ex2",
    "Prendiamo il boccaglio per oggi?": "pt2-be-092-ex1",
    "Prendiamo anche il boccaglio per oggi?": "pt2-be-092-ex2",
    "Devo ritirare il rimborso.": "pt2-dl-091-ex1",
    "Devo ritirare il rimborso entro stasera.": "pt2-dl-091-ex2",
    "Bisogna sistemare la ciotola.": "pt2-pa-090-ex1",
    "È urgente sistemare la ciotola.": "pt2-pa-090-ex2",
    "Hai visto la notifica?": "pt2-sm-090-ex1",
    "Hai visto per caso la notifica?": "pt2-sm-090-ex2",
    "Mi piace la e-bike.": "pt2-sp-090-ex1",
    "Non mi piace la e-bike.": "pt2-sp-090-ex2",
    "Hai visto l'arcobaleno?": "pt2-na-090-ex1",
    "Hai visto per caso l'arcobaleno?": "pt2-na-090-ex2",
    "Devo finire la lezione.": "pt2-ed-091-ex1",
    "Devo finire la lezione entro domani.": "pt2-ed-091-ex2",
    "Devo firmare la busta.": "pt2-lg-091-ex1",
    "Devo firmare la busta entro venerdì.": "pt2-lg-091-ex2",
    "Devo chiudere il tasso.": "pt2-bn-092-ex1",
    "Devo chiudere il tasso entro fine mese.": "pt2-bn-092-ex2",
    "Puoi aiutarmi con il lampadario?": "pt2-ho-092-ex1",
    "Mi può aiutare con il lampadario?": "pt2-ho-092-ex2",
    "Dov'è il ticket?": "pt2-cl-092-ex1",
    "Scusi, dov'è il ticket?": "pt2-cl-092-ex2",
    "Mi serve il boccaglio per il mare.": "pt2-be-093-ex1",
    "Mi serve anche il boccaglio per il mare.": "pt2-be-093-ex2",
    "Manca il rimborso.": "pt2-dl-092-ex1",
    "Manca solo il rimborso.": "pt2-dl-092-ex2",
    "Il veterinario controlla il cibo.": "pt2-pa-091-ex1",
    "Il veterinario deve controllare il cibo.": "pt2-pa-091-ex2",
    "Ho pubblicato il like.": "pt2-sm-091-ex1",
    "Ho appena pubblicato il like.": "pt2-sm-091-ex2",
    "Devo prenotare il campo.": "pt2-sp-091-ex1",
    "Devo prenotare il campo per sabato.": "pt2-sp-091-ex2",
    "Domani arriva il clima.": "pt2-na-091-ex1",
    "Domani pomeriggio arriva il clima.": "pt2-na-091-ex2",
    "Domani c'è la lezione.": "pt2-ed-092-ex1",
    "Domani mattina c'è la lezione.": "pt2-ed-092-ex2",
    "Mi serve la busta.": "pt2-lg-092-ex1",
    "Mi servirebbe anche la busta.": "pt2-lg-092-ex2",
    "Ho dimenticato il tasso a casa.": "pt2-bn-093-ex1",
    "Ho dimenticato il tasso, mi scusi.": "pt2-bn-093-ex2",
    "Devo chiamare qualcuno per il lampadario.": "pt2-ho-093-ex1",
    "Chiamo qualcuno per il lampadario.": "pt2-ho-093-ex2",
    "Mi serve il ticket.": "pt2-cl-093-ex1",
    "Mi servirebbe il ticket.": "pt2-cl-093-ex2",
    "Dov'è il boccaglio?": "pt2-be-094-ex1",
    "Scusi, dov'è il boccaglio?": "pt2-be-094-ex2",
    "Devo tracciare il rimborso.": "pt2-dl-093-ex1",
    "Sto tracciando il rimborso.": "pt2-dl-093-ex2",
    "Devo comprare il cibo.": "pt2-pa-092-ex1",
    "Devo comprare un nuovo cibo.": "pt2-pa-092-ex2",
    "Devo eliminare il like.": "pt2-sm-092-ex1",
    "Devo eliminare il like subito.": "pt2-sm-092-ex2",
    "Domani c'è il campo.": "pt2-sp-092-ex1",
    "Domani pomeriggio c'è il campo.": "pt2-sp-092-ex2",
    "C'è il clima in montagna.": "pt2-na-092-ex1",
    "In montagna c'è sempre il clima.": "pt2-na-092-ex2",
    "L'insegnante ha corretto la lezione.": "pt2-ed-093-ex1",
    "L'insegnante ha già corretto la lezione.": "pt2-ed-093-ex2",
    "Dove presento la busta?": "pt2-lg-093-ex1",
    "Qui si presenta la busta?": "pt2-lg-093-ex2",
    "Puoi controllare il tasso?": "pt2-bn-094-ex1",
    "Mi scusi, può controllare il tasso, per favore?": "pt2-bn-094-ex2",
    "Prima controlla il lampadario.": "pt2-ho-094-ex1",
    "Prima di tutto, controlla il lampadario.": "pt2-ho-094-ex2",
    "Quanto costa il ticket?": "pt2-cl-094-ex1",
    "Quanto costa il ticket, in tutto?": "pt2-cl-094-ex2",
    "Puoi mettere il boccaglio vicino all'acqua?": "pt2-be-095-ex1",
    "Possiamo mettere il boccaglio vicino all'acqua?": "pt2-be-095-ex2",
    "Devo firmare il rimborso?": "pt2-dl-094-ex1",
    "Devo firmare il rimborso adesso?": "pt2-dl-094-ex2",
    "Dove comprano il cibo?": "pt2-pa-093-ex1",
    "Qui vicino vendono il cibo?": "pt2-pa-093-ex2",
    "Mi piace il like.": "pt2-sm-093-ex1",
    "Non mi piace il like.": "pt2-sm-093-ex2",
    "Mi serve il campo per allenarmi.": "pt2-sp-093-ex1",
    "Mi serve anche il campo per allenarmi.": "pt2-sp-093-ex2",
    "Con il clima resto a casa.": "pt2-na-093-ex1",
    "Con il clima non esco.": "pt2-na-093-ex2",
    "Devo portare la lezione.": "pt2-ed-094-ex1",
    "Devo portare anche la lezione.": "pt2-ed-094-ex2",
    "Devo portare la busta?": "pt2-lg-094-ex1",
    "Devo portare anche la busta?": "pt2-lg-094-ex2",
    "Dov'è il tasso?": "pt2-bn-095-ex1",
    "Scusi, dov'è il tasso?": "pt2-bn-095-ex2",
    "Ogni giorno uso il lampadario.": "pt2-ho-095-ex1",
    "Uso il lampadario tutti i giorni.": "pt2-ho-095-ex2",
    "Devo portare il ticket?": "pt2-cl-095-ex1",
    "Devo portare anche il ticket?": "pt2-cl-095-ex2",
    "Quanto costa il boccaglio?": "pt2-be-096-ex1",
    "Quanto costa il boccaglio per la giornata?": "pt2-be-096-ex2",
    "Quando arriva il rimborso?": "pt2-dl-095-ex1",
    "Quando arriva esattamente il rimborso?": "pt2-dl-095-ex2",
    "Mi serve il cibo per il viaggio.": "pt2-pa-094-ex1",
    "Mi serve anche il cibo per il viaggio.": "pt2-pa-094-ex2",
    "Puoi condividere il like?": "pt2-sm-094-ex1",
    "Mi puoi condividere il like?": "pt2-sm-094-ex2",
    "Dove compro il campo?": "pt2-sp-094-ex1",
    "Qui vicino vendono il campo?": "pt2-sp-094-ex2",
    "La previsione annuncia il clima.": "pt2-na-094-ex1",
    "La previsione di stasera annuncia il clima.": "pt2-na-094-ex2",
    "Dov'è la lezione?": "pt2-ed-095-ex1",
    "Scusi, dov'è la lezione?": "pt2-ed-095-ex2",
    "Dov'è la busta?": "pt2-lg-095-ex1",
    "Scusi, dov'è la busta?": "pt2-lg-095-ex2",
    "Quanto costa il tasso?": "pt2-bn-096-ex1",
    "Quanto costa il tasso, in tutto?": "pt2-bn-096-ex2",
    "Vorrei cambiare il lampadario.": "pt2-ho-096-ex1",
    "Si può cambiare il lampadario?": "pt2-ho-096-ex2",
    "Quanto devo aspettare per il ticket?": "pt2-cl-096-ex1",
    "È lunga l'attesa per il ticket?": "pt2-cl-096-ex2",
    "Ho perso il boccaglio in spiaggia.": "pt2-be-097-ex1",
    "Non trovo più il boccaglio in spiaggia.": "pt2-be-097-ex2",
    "Vorrei il rimborso.": "pt2-dl-096-ex1",
    "Vorrei anche il rimborso.": "pt2-dl-096-ex2",
    "Vorrei il cibo.": "pt2-pa-095-ex1",
    "Vorrei anche il cibo.": "pt2-pa-095-ex2",
    "Non funziona il like.": "pt2-sm-095-ex1",
    "Il like non funziona più.": "pt2-sm-095-ex2",
    "Quanto costa il campo?": "pt2-sp-095-ex1",
    "Quanto costa il campo a mese?": "pt2-sp-095-ex2",
    "Non mi piace il clima.": "pt2-na-095-ex1",
    "Non mi piace per niente il clima.": "pt2-na-095-ex2",
    "Mi serve la lezione per studiare.": "pt2-ed-096-ex1",
    "Mi serve anche la lezione per studiare.": "pt2-ed-096-ex2",
    "Quanto costa la busta?": "pt2-lg-096-ex1",
    "Quanto costa la busta, in tutto?": "pt2-lg-096-ex2",
    "Non funziona il tasso.": "pt2-bn-097-ex1",
    "Il tasso non funziona più.": "pt2-bn-097-ex2",
    "Bisogna sistemare il lampadario.": "pt2-ho-097-ex1",
    "È urgente sistemare il lampadario.": "pt2-ho-097-ex2",
    "Può aiutarmi con il ticket?": "pt2-cl-097-ex1",
    "Mi può aiutare con il ticket?": "pt2-cl-097-ex2",
    "Hai visto il boccaglio?": "pt2-be-098-ex1",
    "Hai visto per caso il boccaglio?": "pt2-be-098-ex2",
    "Ho perso il rimborso.": "pt2-dl-097-ex1",
    "Non trovo più il rimborso.": "pt2-dl-097-ex2",
    "Quanto costa il cibo?": "pt2-pa-096-ex1",
    "Quanto costa il cibo, in tutto?": "pt2-pa-096-ex2",
    "Non trovo più il like.": "pt2-sm-096-ex1",
    "Dov'è finito il like?": "pt2-sm-096-ex2",
    "L'allenamento inizia con il campo.": "pt2-sp-096-ex1",
    "Ogni seduta inizia con il campo.": "pt2-sp-096-ex2",
    "Mi piace il clima.": "pt2-na-096-ex1",
    "Adoro il clima.": "pt2-na-096-ex2",
    "Ho perso la lezione.": "pt2-ed-097-ex1",
    "Non trovo più la lezione.": "pt2-ed-097-ex2",
    "Devo mostrare la busta?": "pt2-lg-097-ex1",
    "Devo mostrare anche la busta?": "pt2-lg-097-ex2",
    "Ho perso il tasso.": "pt2-bn-098-ex1",
    "Non trovo più il tasso.": "pt2-bn-098-ex2",
    "Quanto costa riparare il lampadario?": "pt2-ho-098-ex1",
    "Si può riparare il lampadario?": "pt2-ho-098-ex2",
    "Prendo appuntamento per il ticket.": "pt2-cl-098-ex1",
    "Prendiamo appuntamento per il ticket.": "pt2-cl-098-ex2",
    "Vorrei il boccaglio.": "pt2-be-099-ex1",
    "Vorrei anche il boccaglio.": "pt2-be-099-ex2",
    "Dov'è il rimborso?": "pt2-dl-098-ex1",
    "Scusi, dov'è il rimborso?": "pt2-dl-098-ex2",
    "Hai visto il cibo?": "pt2-pa-097-ex1",
    "Hai visto per caso il cibo?": "pt2-pa-097-ex2",
    "Vorrei il like.": "pt2-sm-097-ex1",
    "Vorrei anche il like.": "pt2-sm-097-ex2",
    "Ho perso il campo in palestra.": "pt2-sp-097-ex1",
    "Non trovo più il campo in palestra.": "pt2-sp-097-ex2",
    "Dov'è il clima?": "pt2-na-097-ex1",
    "Scusi, dov'è il clima?": "pt2-na-097-ex2",
    "Quanto costa la lezione?": "pt2-ed-098-ex1",
    "Quanto costa la lezione per l'anno?": "pt2-ed-098-ex2",
    "Ho perso la busta.": "pt2-lg-098-ex1",
    "Non trovo più la busta.": "pt2-lg-098-ex2",
    "Posso usare il tasso qui?": "pt2-bn-099-ex1",
    "Si può usare il tasso qui?": "pt2-bn-099-ex2",
    "Non funziona il lampadario.": "pt2-ho-099-ex1",
    "Il lampadario non funziona più.": "pt2-ho-099-ex2",
    "Devo mostrare il ticket?": "pt2-cl-099-ex1",
    "Devo mostrare anche il ticket?": "pt2-cl-099-ex2",
    "Non funziona il boccaglio.": "pt2-be-100-ex1",
    "Il boccaglio non funziona più.": "pt2-be-100-ex2",
    "Può aiutarmi con il rimborso?": "pt2-dl-099-ex1",
    "Mi può aiutare con il rimborso?": "pt2-dl-099-ex2",
    "Dov'è il cibo?": "pt2-pa-098-ex1",
    "Scusi, dov'è il cibo?": "pt2-pa-098-ex2",
    "Devo controllare il like.": "pt2-sm-098-ex1",
    "Devo controllare il like ogni giorno.": "pt2-sm-098-ex2",
    "Dov'è il campo?": "pt2-sp-098-ex1",
    "Scusi, dov'è il campo?": "pt2-sp-098-ex2",
    "Ho perso il clima.": "pt2-na-098-ex1",
    "Non trovo più il clima.": "pt2-na-098-ex2",
    "Puoi prestarmi la lezione?": "pt2-ed-099-ex1",
    "Mi puoi prestare la lezione fino a domani?": "pt2-ed-099-ex2",
    "Può controllare la busta?": "pt2-lg-099-ex1",
    "Mi scusi, può controllare la busta, per favore?": "pt2-lg-099-ex2",
    "Mi serve il tasso per il pagamento.": "pt2-bn-100-ex1",
    "Mi serve anche il tasso per il pagamento.": "pt2-bn-100-ex2",
    "Hai visto il lampadario?": "pt2-ho-100-ex1",
    "Hai visto per caso il lampadario?": "pt2-ho-100-ex2",
    "Ho già fatto il ticket.": "pt2-cl-100-ex1",
    "Ho appena fatto il ticket.": "pt2-cl-100-ex2",
    "Dove noleggiano il pedalò?": "pt2-be-101-ex1",
    "Qui vicino noleggiano il pedalò?": "pt2-be-101-ex2",
    "Non funziona il rimborso.": "pt2-dl-100-ex1",
    "Il rimborso non funziona più.": "pt2-dl-100-ex2",
    "Puoi dare il cibo al cane?": "pt2-pa-099-ex1",
    "Le posso dare il cibo?": "pt2-pa-099-ex2",
    "Ogni giorno uso il like.": "pt2-sm-099-ex1",
    "Uso il like tutti i giorni.": "pt2-sm-099-ex2",
    "Puoi portare il campo?": "pt2-sp-099-ex1",
    "Mi puoi portare il campo?": "pt2-sp-099-ex2",
    "Bisogna aspettare il clima.": "pt2-na-099-ex1",
    "Bisogna ancora aspettare il clima.": "pt2-na-099-ex2",
    "Mi piace la lezione.": "pt2-ed-100-ex1",
    "Non mi piace la lezione.": "pt2-ed-100-ex2",
    "Quando è pronto la busta?": "pt2-lg-100-ex1",
    "Quando è pronto la busta, esattamente?": "pt2-lg-100-ex2",
    "Vorrei aprire il mutuo.": "pt2-bn-101-ex1",
    "Vorrei aprire il mutuo, è possibile?": "pt2-bn-101-ex2",
    "Il problema è la presa.": "pt2-ho-101-ex1",
    "Il guasto è la presa.": "pt2-ho-101-ex2",
    "Sono qui per la sala d'attesa.": "pt2-cl-101-ex1",
    "Sono qui solo per la sala d'attesa.": "pt2-cl-101-ex2",
    "Prendiamo il pedalò per oggi?": "pt2-be-102-ex1",
    "Prendiamo anche il pedalò per oggi?": "pt2-be-102-ex2",
    "Devo ritirare l'ordine.": "pt2-dl-101-ex1",
    "Devo ritirare l'ordine entro stasera.": "pt2-dl-101-ex2",
    "Bisogna sistemare il cibo.": "pt2-pa-100-ex1",
    "È urgente sistemare il cibo.": "pt2-pa-100-ex2",
    "Hai visto il like?": "pt2-sm-100-ex1",
    "Hai visto per caso il like?": "pt2-sm-100-ex2",
    "Mi piace il campo.": "pt2-sp-100-ex1",
    "Non mi piace il campo.": "pt2-sp-100-ex2",
    "Hai visto il clima?": "pt2-na-100-ex1",
    "Hai visto per caso il clima?": "pt2-na-100-ex2",
    "Devo finire la materia.": "pt2-ed-101-ex1",
    "Devo finire la materia entro domani.": "pt2-ed-101-ex2",
    "Devo firmare l'ufficiale.": "pt2-lg-101-ex1",
    "Devo firmare l'ufficiale entro venerdì.": "pt2-lg-101-ex2",
    "Devo chiudere il mutuo.": "pt2-bn-102-ex1",
    "Devo chiudere il mutuo entro fine mese.": "pt2-bn-102-ex2",
    "Puoi aiutarmi con la presa?": "pt2-ho-102-ex1",
    "Mi può aiutare con la presa?": "pt2-ho-102-ex2",
    "Mi serve la sala d'attesa.": "pt2-cl-103-ex1",
    "Mi servirebbe la sala d'attesa.": "pt2-cl-103-ex2",
    "Mi serve il pedalò per il mare.": "pt2-be-103-ex1",
    "Mi serve anche il pedalò per il mare.": "pt2-be-103-ex2",
    "Manca l'ordine.": "pt2-dl-102-ex1",
    "Manca solo l'ordine.": "pt2-dl-102-ex2"
  };
  function b2AudioFor(text) {
    var k = String(text == null ? '' : text).replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '');
    return B2_AUDIO_MAP[k] ? B2_AUDIO_BASE + B2_AUDIO_DIR + B2_AUDIO_MAP[k] + '.mp3' : null;
  }
  function sampleAudioFile(text) {
    var s = String(text == null ? '' : text);
    if (SAMPLE_AUDIO_MAP[s]) return SAMPLE_AUDIO_MAP[s];
    var k = s.replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '');
    if (SAMPLE_AUDIO_MAP[k]) return SAMPLE_AUDIO_MAP[k];
    return b2AudioFor(s) || b2AudioFor(k);
  }
  function stopSampleAudio() {
    sampleAudio.token++;
    sampleAudio.playing = null;
    if (sampleAudio.el) {
      try { sampleAudio.el.onended = null; sampleAudio.el.onerror = null; sampleAudio.el.pause(); } catch (e) {}
      try { sampleAudio.el.currentTime = 0; } catch (e) {}
    }
  }
  function sampleAudioPlay(text, rate, onEnd, onFail, keepLoop) {
    var file = sampleAudioFile(text);
    if (!file) return false;
    rate = rate || 1;
    try {
      if (loop.active && !keepLoop) stopLoop(true);
      try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
      if (!sampleAudio.el) {
        var a = new window.Audio();
        a.preload = 'auto';
        sampleAudio.el = a;
      }
      var el = sampleAudio.el;
      var tok = ++sampleAudio.token;
      var done = false;
      el.onended = function () { if (done || tok !== sampleAudio.token) return; done = true; sampleAudio.playing = null; if (onEnd) onEnd('done'); };
      el.onerror = function () { if (done || tok !== sampleAudio.token) return; done = true; sampleAudio.playing = null; if (onFail) onFail('error'); };
      try { el.pause(); } catch (e) {}
      el.src = file;
      try {
        el.playbackRate = rate; el.defaultPlaybackRate = rate;
        el.preservesPitch = true; el.mozPreservesPitch = true; el.webkitPreservesPitch = true;
      } catch (e) {}
      el.onloadedmetadata = function () { try { el.playbackRate = rate; } catch (e) {} };
      sampleAudio.playing = { text: String(text), file: file, rate: rate };
      sampleAudio.last = { text: String(text), file: file, rate: rate, t: Date.now() };
      var p = el.play();
      if (p && typeof p.then === 'function') {
        p.catch(function () {
          if (done || tok !== sampleAudio.token) return;
          done = true; sampleAudio.playing = null;
          if (onFail) onFail('error');
        });
      }
      return true;
    } catch (e) { return false; }
  }
  function speakTTS(text, rate, lang) {
    if (!('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance !== 'function') {
      showToast(t('ttsUnsupported'));
      return false;
    }
    try {
      if (loop.active) stopLoop(true);
      window.speechSynthesis.cancel();
      var u = new window.SpeechSynthesisUtterance(String(text));
      u.lang = lang;
      u.rate = rate;
      u.pitch = 1;
      applyVoice(u, lang);
      u.onerror = function () {};
      window.speechSynthesis.speak(u);
      questStep('listen');
      return true;
    } catch (e) { return false; }
  }
  function speakOnce(text, rate, lang, onEnd) {
    if (sampleAudioFile(text)) {
      if (sampleAudioPlay(text, rate, onEnd, function () { speakRaw(text, rate, lang, onEnd); }, true)) return true;
    }
    speakRaw(text, rate, lang, onEnd);
    return false;
  }
  function speak(text, rate, lang) {
    rate = rate || 1;
    lang = lang || 'it-IT';
    if (sampleAudioFile(text) && sampleAudioPlay(text, rate, null, function () { speakTTS(text, rate, lang); })) {
      questStep('listen');
      return true;
    }
    return speakTTS(text, rate, lang);
  }
  /* ── /Native sample MP3 ── */
  function pulse(btn) {
    if (!btn) return;
    btn.classList.add('is-playing');
    window.setTimeout(function () { btn.classList.remove('is-playing'); }, 650);
  }

  /* ═══════════════ 🔁 3x loop (1.0x → 0.8x → 1.0x) ═══════════════ */
  var loop = { active: false, btn: null, timers: [], token: 0, lang: 'it-IT' };
  function loopSupported() {
    return ('speechSynthesis' in window) && typeof window.SpeechSynthesisUtterance === 'function';
  }
  function clearLoopTimers() {
    for (var i = 0; i < loop.timers.length; i++) window.clearTimeout(loop.timers[i]);
    loop.timers = [];
  }
  function resetLoopBtn() {
    if (!loop.btn) return;
    loop.btn.classList.remove('is-looping');
    loop.btn.classList.remove('is-playing');
    loop.btn.setAttribute('aria-label', t('loop3Aria'));
    loop.btn = null;
  }
  function stopLoop(silent) {
    loop.token++;
    loop.active = false;
    clearLoopTimers();
    resetLoopBtn();
    stopSampleAudio();
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
  }
  function speakRaw(text, rate, lang, onEnd) {
    var u = new window.SpeechSynthesisUtterance(String(text));
    u.lang = lang || 'it-IT'; u.rate = rate; u.pitch = 1;
    applyVoice(u, u.lang);
    var done = false;
    function fin() { if (done) return; done = true; if (onEnd) onEnd(); }
    u.onend = fin;
    u.onerror = fin;
    try { window.speechSynthesis.speak(u); } catch (e) { window.setTimeout(fin, 60); }
  }
  function speakLoop3(text, btn) {
    if (loop.active && loop.btn === btn) { stopLoop(); return; }
    stopLoop(true);
    if (!loopSupported() && !sampleAudioFile(text)) { showToast(t('ttsUnsupported')); return; }
    var my = ++loop.token;
    loop.active = true; loop.btn = btn;
    btn.classList.add('is-looping');
    btn.setAttribute('aria-label', t('loopStopAria'));
    questStep('listen');
    var rates = [1, 0.8, 1], i = 0;
    function step() {
      if (loop.token !== my) return;
      if (i >= rates.length) {
        loop.active = false;
        btn.classList.remove('is-looping');
        btn.classList.remove('is-playing');
        btn.setAttribute('aria-label', t('loop3Aria'));
        if (loop.btn === btn) loop.btn = null;
        return;
      }
      var rate = rates[i++];
      btn.classList.add('is-playing');
      var adv = false, fb = null;
      function next() {
        if (adv || loop.token !== my) return;
        adv = true;
        if (fb) window.clearTimeout(fb);
        btn.classList.remove('is-playing');
        var wait = window.setTimeout(function () { if (loop.token === my) step(); }, 280);
        loop.timers.push(wait);
      }
      speakOnce(text, rate, 'it-IT', next);
      var est = Math.min(12000, 900 + String(text).length * 230 / rate);
      fb = window.setTimeout(next, est);
      loop.timers.push(fb);
    }
    try { window.speechSynthesis.cancel(); } catch (e) {}
    step();
  }

  /* ═══════════════ dates ═══════════════ */
  function dayStr(d) {
    var y = d.getFullYear(), m = ('0' + (d.getMonth() + 1)).slice(-2), dd = ('0' + d.getDate()).slice(-2);
    return y + '-' + m + '-' + dd;
  }
  function todayStr() { return dayStr(new Date()); }

  /* ═══════════════ Streak ═══════════════ */
  function updateStreakBadge() {
    var q = questState || questLoad();
    var badge = $('#streakBadge');
    if (badge) badge.textContent = q.streak > 0 ? fmt('streakMany', { n: q.streak }) : t('streakOne');
  }
  function updateStreak() { updateStreakBadge(); }

  /* ═══════════════ Pro entitlement ═══════════════ */
  function isPro() {
    try { var p = JSON.parse(store.get(LS.pro) || 'null'); return !!(p && p.pro); } catch (e) { return false; }
  }
  function updateProPill() {
    var on = isPro();
    var pill = $('#proTopBtn');
    if (pill) { pill.classList.toggle('is-on', on); pill.setAttribute('aria-pressed', on ? 'true' : 'false'); }
    var qa = $('#qaToggleBtn');
    if (qa) qa.textContent = on ? t('qaLock') : t('qaUnlock');
  }
  function setPro(on) {
    if (on) store.set(LS.pro, JSON.stringify({ pro: true, plan: 'qa', checkedAt: Date.now() }));
    else store.remove(LS.pro);
    updateProPill();
    renderPron();
    renderPatterns();
    renderSurv();
    renderRegional();
    renderTextbook();
    renderVocab();
    renderVibe();
    if (!$('#proModal').hidden) updateProView();
    refreshSrsButtons();
    updateMicUI();
  }

  /* ═══════════════ Static i18n ═══════════════ */
  function applyStaticI18n() {
    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $$('[data-i18n-html]').forEach(function (el) { el.innerHTML = t(el.getAttribute('data-i18n-html')); });
    $$('[data-i18n-ph]').forEach(function (el) { el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph'))); });
    $$('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))); });
    $$('[data-i18n-title]').forEach(function (el) { el.setAttribute('title', t(el.getAttribute('data-i18n-title'))); });
    $$('[data-i18n-alt]').forEach(function (el) { el.setAttribute('alt', t(el.getAttribute('data-i18n-alt'))); });
  }
  function setLang(l) {
    if (LANGS.indexOf(l) === -1) l = 'en';
    state.lang = l;
    store.set(LS.lang, l);
    document.documentElement.lang = l;
    $$('#langSwitch .lang-btn').forEach(function (b) {
      var on = b.getAttribute('data-lang') === l;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    applyStaticI18n();
    updateStreakBadge();
    updateMicUI();
    if (hf.active) hfUpdateBar();
    if (state.quiz.view !== 'levels') { state.quiz.view = 'levels'; state.quiz.level = null; }
    renderTab(state.tab);
    renderQuiz();
    renderQuest();
    if ($('#gSearchModal') && !$('#gSearchModal').hidden) gsRender();
    if ($('#srsModal') && !$('#srsModal').hidden && srsSession) renderSrs();
    if ($('#vibeLabModal') && !$('#vibeLabModal').hidden && tqState) renderTq();
  }

  /* ═══════════════ Tabs ═══════════════ */
  var TAB_IDS = ['pron', 'vocab', 'vibe', 'patterns', 'survival', 'regional', 'textbook', 'business', 'humor', 'literal', 'connectors', 'quiz'];
  function renderTab(tab) {
    if (tab === 'pron') renderPron();
    else if (tab === 'vocab') renderVocab();
    else if (tab === 'vibe') renderVibe();
    else if (tab === 'patterns') { ensureData('patx', function () { if (state.tab === 'patterns') renderPatterns(); }); renderPatterns(); }
    else if (tab === 'survival') { ensureData('survx', function () { if (state.tab === 'survival') renderSurv(); }); renderSurv(); }
    else if (tab === 'regional') renderRegional();
    else if (tab === 'textbook') renderTextbook();
    else if (tab === 'business') { ensureData('biz', function () { if (state.tab === 'business') renderBusiness(); }); renderBusiness(); }
    else if (tab === 'humor') { ensureData('hum', function () { if (state.tab === 'humor') renderHumor(); }); renderHumor(); }
    else if (tab === 'literal') { ensureData('lit', function () { if (state.tab === 'literal') renderLiteral(); }); renderLiteral(); }
    else if (tab === 'connectors') { ensureData('con', function () { if (state.tab === 'connectors') renderConnectors(); }); renderConnectors(); }
    else if (tab === 'quiz') renderQuiz();
  }
  function selectTab(tab) {
    if (TAB_IDS.indexOf(tab) === -1) tab = 'pron';
    state.tab = tab;
    $$('.mode-tab').forEach(function (b) {
      var on = b.getAttribute('data-tab') === tab;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    TAB_IDS.forEach(function (id) {
      var p = document.getElementById('panel-' + id);
      if (p) p.hidden = (id !== tab);
    });
    renderTab(tab);
  }

  /* ═══════════════ PRONUNCIATION CHEAT SHEET (45) ═══════════════ */
  function prFiltered() {
    var items = pronData().items;
    if (state.prFilter === 'all') return items;
    return items.filter(function (x) { return x.g === state.prFilter; });
  }
  function renderPron() {
    if (!$('#panel-pron')) return;
    var pills = $('#prPills');
    if (pills) {
      var items = pronData().items;
      var html = '<button class="pill' + (state.prFilter === 'all' ? ' is-active' : '') + '" type="button" data-pr-filter="all">' + esc(fmt('pronAll', { n: items.length })) + '</button>';
      pronData().groups.forEach(function (g) {
        var n = items.filter(function (x) { return x.g === g.id; }).length;
        html += '<button class="pill pr-g-' + esc(g.id) + (state.prFilter === g.id ? ' is-active' : '') + '" type="button" data-pr-filter="' + esc(g.id) + '">' + esc(g.icon + ' ' + pickL(g, 'name')) + ' · ' + n + '</button>';
      });
      pills.innerHTML = html;
    }
    var list = prFiltered();
    if (!list.some(function (x) { return x.id === state.prSel; })) state.prSel = list.length ? list[0].id : null;
    renderPrDetail();
    var grid = $('#prGrid');
    if (grid) {
      grid.innerHTML = list.map(function (it) {
        var on = state.prSel === it.id;
        var g = pronGroup(it.g);
        return '<button class="py-tile pr-tile' + (on ? ' is-sel' : '') + '" type="button" data-pr="' + esc(it.id) + '" aria-pressed="' + on + '">' +
          '<span class="pt-char pr-tile-head notranslate" lang="it" translate="no">' + esc(it.head.split(' · ')[0]) + '</span>' +
          '<span class="pt-rom notranslate" translate="no">' + esc(g ? g.icon : '') + ' ' + esc(it.say.split(' · ')[0]) + '</span></button>';
      }).join('');
    }
    var count = $('#prCount');
    if (count) count.textContent = list.length === 1 ? t('pronCountOne') : fmt('pronCount', { n: list.length });
  }
  function renderPrDetail() {
    var box = $('#prDetail');
    if (!box) return;
    var it = pronById(state.prSel);
    if (!it) { box.innerHTML = ''; return; }
    var g = pronGroup(it.g);
    var ex = it.ex || [];
    box.innerHTML =
      '<div class="kd-main">' +
        '<div class="kd-char kd-pr-ico" aria-hidden="true">' + esc(g ? g.icon : '🔤') + '</div>' +
        '<div class="kd-info">' +
          '<span class="kd-script">' + esc(g ? pickL(g, 'name') : '') + '</span>' +
          '<div class="kd-rom notranslate" lang="it" translate="no">' + esc(it.head) + '</div>' +
          '<div class="kd-pr-ipa notranslate" translate="no"><span class="kd-word-lbl">' + esc(t('pronIpa')) + '</span> ' + esc(it.ipa) + '</div>' +
          '<div class="kd-word"><span class="kd-word-lbl">' + esc(t('pronSay')) + '</span> <b class="notranslate" translate="no">' + esc(it.say) + '</b></div>' +
          '<div class="kd-acts">' +
            '<button class="act act-primary" type="button" data-speak="' + esc(it.head.split(' · ')[0]) + '" data-lang="it-IT" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
            '<button class="act act-soft" type="button" data-speak="' + esc(it.head.split(' · ')[0]) + '" data-lang="it-IT" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
            '<button class="act act-loop" type="button" data-loop3="' + esc(it.head.split(' · ')[0]) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('pronTip')) + '</span><p class="notranslate" lang="it" translate="no">' + esc(it.tip) + '</p></div>' +
      '<div class="pr-ex-wrap"><div class="voc-ex-lbl">' + esc(t('pronEx')) + '</div>' +
        ex.map(function (s) {
          return '<div class="pr-ex-row">' +
            '<span class="pr-ex-t notranslate" lang="it" translate="no">' + esc(s) + '</span>' +
            '<button class="act act-primary pr-ex-act" type="button" data-speak="' + esc(s) + '" data-lang="it-IT" data-rate="1" data-pulse="1" aria-label="' + esc(t('listen')) + '">🔊</button>' +
            '<button class="act act-soft pr-ex-act" type="button" data-speak="' + esc(s) + '" data-lang="it-IT" data-rate="0.8" data-pulse="1" aria-label="' + esc(t('slow')) + '">🐢</button>' +
          '</div>';
        }).join('') +
      '</div>';
  }

  /* ═══════════════ Text normalization for search ═══════════════ */
  function norm(s) {
    s = String(s || '').toLowerCase();
    try { s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) {}
    var out = '';
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i);
      if (/[\s、。・，,.!?！？「」『』（）()\-—–~〜:：;；"'“”‘’…·]/.test(ch)) continue;
      out += ch;
    }
    return out;
  }

  /* ═══════════════ SURVIVAL (240) ═══════════════ */
  function loadSaved() {
    var arr = [];
    try { arr = JSON.parse(store.get(LS.saved) || '[]') || []; } catch (e) {}
    state.saved = {};
    arr.forEach(function (id) { state.saved[id] = true; });
  }
  function saveSaved() {
    var arr = [];
    for (var k in state.saved) if (state.saved[k]) arr.push(k);
    store.set(LS.saved, JSON.stringify(arr));
  }
  function savedCount() { var n = 0; for (var k in state.saved) if (state.saved[k]) n++; return n; }

  function survFiltered() {
    var items = survival().items;
    var q = norm(state.survQuery);
    return items.filter(function (it) {
      if (state.survCat === 'saved') { if (!state.saved[it.id]) return false; }
      else if (state.survCat !== 'all' && it.cat !== state.survCat) return false;
      if (!q) return true;
      var c = survCat(it.cat);
      var hay = [it.en, it.tip, c ? pickL(c, 'name') : ''].join(' ');
      return norm(hay).indexOf(q) !== -1 || norm(it.en).indexOf(q) !== -1;
    });
  }
  function renderSurvPills() {
    var box = $('#survPills');
    if (!box) return;
    var items = survival().items;
    var html = '<button class="pill' + (state.survCat === 'all' ? ' is-active' : '') + '" type="button" data-surv-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    survival().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.survCat === c.id ? ' is-active' : '') + '" type="button" data-surv-cat="' + esc(c.id) + '">' + esc(c.icon) + ' ' + esc(pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    html += '<button class="pill pill-saved' + (state.survCat === 'saved' ? ' is-active' : '') + '" type="button" data-surv-cat="saved">' + esc(fmt('survSaved', { n: savedCount() })) + '</button>';
    box.innerHTML = html;
  }
  function renderSurvBanner() {
    var el = $('#survBanner');
    if (!el) return;
    if (state.survCat === 'all' || state.survCat === 'saved') {
      var txt = state.survCat === 'all' ? t('catAllDesc') : t('catSavedDesc');
      el.hidden = false;
      el.innerHTML = '<span class="cat-ico tint-sky">' + (state.survCat === 'all' ? '🧳' : '⭐') + '</span><div class="cat-txt"><b>' + esc(state.survCat === 'all' ? t('survTitle') : fmt('survSaved', { n: savedCount() })) + '</b><small>' + esc(txt) + '</small></div>';
      el.className = 'cat-banner';
      return;
    }
    var c = survCat(state.survCat);
    if (!c) { el.hidden = true; return; }
    var rows = survival().items.filter(function (it) { return it.cat === c.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false;
    el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'sand') + '">' + esc(c.icon) + '</span>' +
      '<div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small>' + esc(c.desc_en || '') + '</small></div>' +
      '<span class="cat-free">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }
  function survCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = survCat(it.cat);
    var on = !!state.saved[it.id];
    return '<article class="card surv-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip cat-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : '') + '</span>' +
        (it.tier === 'sample'
          ? '<span class="sample-badge">' + esc(t('sample')) + '</span>'
          : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
        '<button class="star-btn' + (on ? ' is-on' : '') + '" type="button" data-star="' + esc(it.id) + '" aria-pressed="' + on + '" aria-label="' + esc(on ? t('starAriaOn') : t('starAria')) + '">' + (on ? '★' : '☆') + '</button>' +
      '</div>' +
      '<div class="jp-row">' +
        '<div class="jp-main">' +
          '<div class="jp-big notranslate" lang="it" translate="no">' + esc(it.en) + '</div>' +
        '</div>' +
        '<button class="speak-big" type="button" data-speak="' + esc(it.en) + '" data-lang="it-IT" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
      '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('tipTag')) + '</span><p class="notranslate" lang="it" translate="no">' + esc(it.tip) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.en) + '" data-lang="it-IT" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.en) + '" data-lang="it-IT" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.en) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('s:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="survival">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderSurv() {
    if (!$('#survList')) return;
    renderSurvPills();
    renderSurvBanner();
    var list = survFiltered();
    var box = $('#survList');
    var empty = $('#survEmpty');
    var more = $('#survMore');
    var count = $('#survCount');
    var hint = $('#survHint');
    var all = survival().items;
    var sCount = all.filter(function (x) { return x.tier === 'sample'; }).length;
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    if (count) count.textContent = list.length === 1 ? t('survCountOne') : fmt('survCount', { n: list.length });
    var inp = $('#survSearch');
    if (inp && inp.value !== state.survQuery) inp.value = state.survQuery;
    var clr = $('#survSearchClear');
    if (clr) clr.hidden = !state.survQuery;
    var show = list.slice(0, state.survPage * PAGE);
    box.innerHTML = show.map(survCard).join('');
    if (!list.length) {
      empty.hidden = false;
      empty.textContent = state.survCat === 'saved' && !state.survQuery.trim() ? t('survEmptySaved') : (state.survQuery.trim() ? t('survEmptySearch') : t('survEmptyCat'));
    } else { empty.hidden = true; }
    if (more) {
      var left = list.length - show.length;
      if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); }
      else more.hidden = true;
    }
  }

  /* ═══════════════ STANDARD ITALIAN vs REGIONAL (400) ═══════════════ */
  function dialFiltered() {
    var items = regionalData().items;
    if (state.dialRegion === 'all') return items;
    return items.filter(function (it) { return it.region === state.dialRegion; });
  }
  function regionShort(id) {
    var r = regionalRegion(id);
    if (!r) return id;
    return pickL(r, 'name');
  }
  function renderDialPills() {
    var box = $('#dialPills');
    if (!box) return;
    var items = regionalData().items;
    var html = '<button class="pill' + (state.dialRegion === 'all' ? ' is-active' : '') + '" type="button" data-dial-region="all">' + esc(fmt('dialAll', { n: items.length })) + '</button>';
    regionalData().regions.forEach(function (r) {
      var n = items.filter(function (it) { return it.region === r.id; }).length;
      html += '<button class="pill reg r-' + esc(r.id) + (state.dialRegion === r.id ? ' is-active' : '') + '" type="button" data-dial-region="' + esc(r.id) + '">' + esc(r.flag) + ' ' + esc(regionShort(r.id)) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderDialBanner() {
    var el = $('#dialBanner');
    if (!el) return;
    if (state.dialRegion === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">🌍</span><div class="cat-txt"><b>' + esc(t('dialTitle')) + '</b><small>' + esc(t('dialSub')) + '</small></div>';
      return;
    }
    var r = regionalRegion(state.dialRegion);
    if (!r) { el.hidden = true; return; }
    var n = regionalData().items.filter(function (it) { return it.region === r.id; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(r.tint || 'coral') + '">' + esc(r.flag) + '</span><div class="cat-txt"><b>' + esc(pickL(r, 'name')) + '</b><small>' + esc(r.desc_en || '') + '</small></div><span class="cat-free">' + n + '</span>';
  }
  function dialCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var open = state.dialOpen === it.id;
    var reg = regionalRegion(it.region);
    var rname = reg ? regionShort(it.region) : it.region;
    var flag = reg ? reg.flag : '';
    var la = '🇮🇹 Standard IT';
    var lb = flag + ' ' + (reg ? pickL(reg, 'name') : rname);
    var num = it.id.split('-').pop();
    var lang = regionLang(it.region);
    return '<article class="cmp-card dl-' + esc(it.region) + (open ? ' is-open' : '') + (locked ? ' is-locked' : '') + '" data-dial="' + esc(it.id) + '">' +
      '<button class="cmp-head" type="button" data-dial-toggle="' + esc(it.id) + '" aria-expanded="' + open + '">' +
        '<span class="cmp-head-main">' +
          '<span class="cmp-tags"><span class="chip region-chip">' + esc(flag + ' ' + rname) + '</span><span class="cmp-num">#' + esc(num) + '</span>' +
          (it.tier === 'sample' ? '<span class="sample-badge">' + esc(t('sample')) + '</span>' : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') + '</span>' +
          '<span class="cmp-title">' + esc(it.scene) + '</span>' +
          '<span class="cmp-preview notranslate" lang="it" translate="no">' + esc(it.other) + '</span>' +
        '</span>' +
        '<span class="cmp-chev" aria-hidden="true">▾</span>' +
      '</button>' +
      '<div class="cmp-body"' + (open ? '' : ' hidden') + '>' +
        '<div class="cmp-row cmpr-a">' +
          '<span class="cmp-region">' + esc(la) + '</span>' +
          '<span class="cmp-phrase"><span class="cmp-jp notranslate" lang="it" translate="no">' + esc(it.us) + '</span></span>' +
          '<button class="cmp-listen" type="button" data-speak="' + esc(it.us) + '" data-lang="it-IT" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
        '</div>' +
        '<div class="cmp-row cmpr-dial">' +
          '<span class="cmp-region">' + esc(lb) + '</span>' +
          '<span class="cmp-phrase"><span class="cmp-jp notranslate" lang="it" translate="no">' + esc(it.other) + '</span></span>' +
          '<button class="cmp-listen" type="button" data-speak="' + esc(it.other) + '" data-lang="' + esc(lang) + '" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
        '</div>' +
        '<div class="cmp-meaning"><span class="cmp-mean-lbl">' + esc(t('dialMeaning')) + '</span> <span class="notranslate" lang="it" translate="no">' + esc(it.note) + '</span></div>' +
        '<div class="actions cmp-acts">' +
          '<button class="act act-soft" type="button" data-speak="' + esc(it.us) + '" data-lang="it-IT" data-rate="0.8" data-pulse="1">🐢 🇮🇹 IT 0.8x</button>' +
          '<button class="act act-soft" type="button" data-speak="' + esc(it.other) + '" data-lang="' + esc(lang) + '" data-rate="0.8" data-pulse="1">🐢 ' + esc(flag) + ' 0.8x</button>' +
          srsBtnHTML('rg:' + it.id) +
        '</div>' +
        (locked ? '<button class="lock-row cmp-lock" type="button" data-pro="regional">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
      '</div>' +
    '</article>';
  }
  function renderRegional() {
    if (!$('#dialList')) return;
    renderDialPills();
    renderDialBanner();
    var list = dialFiltered();
    if (!state.dialOpen || !list.some(function (x) { return x.id === state.dialOpen; })) {
      state.dialOpen = list.length ? list[0].id : null;
    }
    $('#dialList').innerHTML = list.map(dialCard).join('');
    var empty = $('#dialEmpty');
    if (empty) empty.hidden = list.length > 0;
    var all = regionalData().items;
    var s = all.filter(function (x) { return x.tier === 'sample'; }).length;
    var count = $('#dialCount');
    if (count) count.textContent = fmt('survCount', { n: list.length });
    var hint = $('#dialHint');
    if (hint) hint.textContent = fmt('metaHint', { s: s, p: all.length - s });
  }

  /* ═══════════════ TEXTBOOK VS REAL (60) ═══════════════ */
  function tbCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    return '<article class="card tb-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip tb-num">#' + esc(it.id.split('-').pop()) + '</span>' +
        '<span class="chip tb-scene">' + esc(it.scene) + '</span>' +
        (it.tier === 'sample' ? '<span class="sample-badge">' + esc(t('sample')) + '</span>' : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
      '</div>' +
      '<div class="tb-row tb-textbook">' +
        '<span class="tb-tag">📖 ' + esc(t('textbookTextbook')) + '</span>' +
        '<div class="tb-phrase"><div class="tb-jp notranslate" lang="it" translate="no">' + esc(it.textbook) + '</div></div>' +
        '<button class="cmp-listen" type="button" data-speak="' + esc(it.textbook) + '" data-lang="it-IT" data-rate="1" data-pulse="1" aria-label="Listen textbook line">🔊</button>' +
      '</div>' +
      '<div class="tb-row tb-real">' +
        '<span class="tb-tag">🧑 ' + esc(t('textbookReal')) + '</span>' +
        '<div class="tb-phrase"><div class="tb-jp notranslate" lang="it" translate="no">' + esc(it.real) + '</div></div>' +
        '<button class="cmp-listen" type="button" data-speak="' + esc(it.real) + '" data-lang="it-IT" data-rate="1" data-pulse="1" aria-label="Listen real line">🔊</button>' +
      '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('noteTag')) + '</span><p class="notranslate" lang="it" translate="no">' + esc(it.note) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.real) + '" data-lang="it-IT" data-rate="0.8" data-pulse="1">🐢 0.8x</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.real) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('tb:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="textbook">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderTextbook() {
    if (!$('#textbookList')) return;
    var list = textbookData().items;
    $('#textbookList').innerHTML = list.map(tbCard).join('');
    var s = list.filter(function (x) { return x.tier === 'sample'; }).length;
    var hint = $('#textbookHint');
    if (hint) hint.textContent = fmt('metaHint', { s: s, p: list.length - s });
    var count = $('#textbookCount');
    if (count) count.textContent = fmt('survCount', { n: list.length });
  }

  /* ═══════════════ CORE PATTERNS (300) ═══════════════ */
  function formulaHtml(f) {
    return esc(f).replace(/\[([^\]]+)\]/g, '<span class="slot">[$1]</span>');
  }
  function patFiltered() {
    var items = patternsData().items;
    var q = norm(state.patQuery);
    return items.filter(function (it) {
      if (state.patLevel !== 'all' && it.level !== state.patLevel) return false;
      if (!q) return true;
      var lv = patLevel(it.level);
      var parts = [it.formula, it.slot, it.nuance, lv ? pickL(lv, 'name') : ''];
      (it.ex || []).forEach(function (e) { parts.push(e.h, e.n); });
      return norm(parts.join(' ')).indexOf(q) !== -1;
    });
  }
  function renderPatPills() {
    var box = $('#patPills');
    if (!box) return;
    var items = patternsData().items;
    var html = '<button class="pill' + (state.patLevel === 'all' ? ' is-active' : '') + '" type="button" data-pat-level="all">' + esc(fmt('patPillAll', { n: items.length })) + '</button>';
    patternsData().levels.forEach(function (lv) {
      var n = items.filter(function (it) { return it.level === lv.id; }).length;
      html += '<button class="pill' + (state.patLevel === lv.id ? ' is-active' : '') + '" type="button" data-pat-level="' + esc(lv.id) + '">' + esc(lv.icon) + ' ' + esc(pickL(lv, 'name')) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderPatBanner() {
    var el = $('#patBanner');
    if (!el) return;
    if (state.patLevel === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">🧩</span><div class="cat-txt"><b>' + esc(t('patTitle')) + '</b><small>' + esc(t('patAllDesc')) + '</small></div>';
      return;
    }
    var lv = patLevel(state.patLevel);
    if (!lv) { el.hidden = true; return; }
    var rows = patternsData().items.filter(function (it) { return it.level === lv.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(lv.tint || 'sand') + '">' + esc(lv.icon) + '</span>' +
      '<div class="cat-txt"><b>' + esc(pickL(lv, 'name')) + '</b><small>' + esc(lv.desc_en || '') + '</small></div>' +
      '<span class="cat-free">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }
  function patExHtml(ex, idx, pid) {
    return '<div class="pat-ex">' +
      '<div class="pat-ex-h notranslate" lang="it" translate="no">' + esc(ex.h) + '</div>' +
      '<div class="pat-ex-t"><span class="notranslate" lang="it" translate="no">' + esc(ex.n) + '</span></div>' +
      '<div class="pat-ex-acts">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(ex.h) + '" data-lang="it-IT" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(ex.h) + '" data-lang="it-IT" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(ex.h) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('p:' + pid + ':' + idx) +
      '</div>' +
    '</div>';
  }
  function patCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var lv = patLevel(it.level);
    var num = it.id.split('-').pop();
    return '<article class="card pat-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="pat-top">' +
        '<span class="chip pat-lv">' + esc(lv ? lv.icon + ' ' + pickL(lv, 'name') : it.level) + '</span>' +
        '<span class="chip pat-num">#' + esc(num) + '</span>' +
        (it.tier === 'sample' ? '<span class="sample-badge">' + esc(t('sample')) + '</span>' : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
      '</div>' +
      '<div class="pat-formula notranslate" lang="it" translate="no">' + formulaHtml(it.formula) + '</div>' +
      '<div class="pat-slot"><span class="pat-slot-lbl">' + esc(t('patSlotTag')) + '</span><p class="notranslate" lang="it" translate="no">' + esc(it.slot) + '</p></div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('patNuanceTag')) + '</span><p class="notranslate" lang="it" translate="no">' + esc(it.nuance) + '</p></div>' +
      '<div class="pat-exs">' + (it.ex || []).map(function (e, i) { return patExHtml(e, i, it.id); }).join('') + '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="patterns">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderPatterns() {
    if (!$('#patList')) return;
    renderPatPills();
    renderPatBanner();
    var list = patFiltered();
    var all = patternsData().items;
    var sCount = all.filter(function (x) { return x.tier === 'sample'; }).length;
    var count = $('#patCount');
    if (count) count.textContent = list.length === 1 ? t('patCountOne') : fmt('patCount', { n: list.length });
    var hint = $('#patHint');
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    var inp = $('#patSearch');
    if (inp && inp.value !== state.patQuery) inp.value = state.patQuery;
    var clr = $('#patSearchClear');
    if (clr) clr.hidden = !state.patQuery;
    var show = list.slice(0, state.patPage * PAT_PAGE);
    $('#patList').innerHTML = show.map(patCard).join('');
    var pm = $('#patMore');
    if (pm) {
      var left = list.length - show.length;
      if (left > 0) { pm.hidden = false; pm.textContent = fmt('survMore', { n: left }); }
      else pm.hidden = true;
    }
    var empty = $('#patEmpty');
    if (empty) { empty.hidden = list.length > 0; empty.textContent = t('patEmptySearch'); }
  }

  /* ═══════════════ v2.0 — 💼 Business 140 · 😂 Humor 300 · 🔄 Literal vs Natural 200 · 🔗 Glue Words 100 ═══════════════ */
  function packBadge(it) {
    return it.tier === 'sample' ? '<span class="sample-badge">' + esc(t('sample')) + '</span>' : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>';
  }
  function packMore(list, show, btn, page) {
    if (!btn) return;
    var left = list.length - show.length;
    if (left > 0) { btn.hidden = false; btn.textContent = fmt('survMore', { n: left }); }
    else btn.hidden = true;
  }
  /* ── 💼 Business Italian ── */
  function bizFiltered() {
    var items = businessData().items;
    if (state.bzCat === 'all') return items;
    return items.filter(function (it) { return it.cat === state.bzCat; });
  }
  function renderBizPills() {
    var box = $('#bizPills'); if (!box) return;
    var items = businessData().items;
    var html = '<button class="pill' + (state.bzCat === 'all' ? ' is-active' : '') + '" type="button" data-bz-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    businessData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.bzCat === c.id ? ' is-active' : '') + '" type="button" data-bz-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderBizBanner() {
    var el = $('#bizBanner'); if (!el) return;
    if (state.bzCat === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">💼</span><div class="cat-txt"><b>' + esc(t('bizTitle')) + '</b><small>' + esc(t('bizSub')) + '</small></div>';
      return;
    }
    var c = bizCat(state.bzCat);
    if (!c) { el.hidden = true; return; }
    var n = businessData().items.filter(function (it) { return it.cat === c.id; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'sky') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small>' + esc(c.desc_en || '') + '</small></div><span class="cat-free">' + n + '</span>';
  }
  function bizCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = bizCat(it.cat);
    return '<article class="card bz-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip bz-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : it.cat) + '</span>' +
        '<span class="chip bz-num">#' + esc(it.id.split('-').pop()) + '</span>' +
        packBadge(it) +
      '</div>' +
      '<div class="bz-en notranslate" lang="it" translate="no">' + esc(it.en) + '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('bizTipTag')) + '</span><p class="notranslate" lang="it" translate="no">' + esc(it.tip) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.en) + '" data-lang="it-IT" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.en) + '" data-lang="it-IT" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.en) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('bz:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="business">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderBusiness() {
    if (!$('#bizList')) return;
    renderBizPills(); renderBizBanner();
    var list = bizFiltered(), all = businessData().items;
    var c = $('#bizCount'); if (c) c.textContent = list.length === 1 ? t('survCountOne') : fmt('survCount', { n: list.length });
    var h = $('#bizHint'); if (h) h.textContent = fmt('metaHint', { s: tierCount(all), p: all.length - tierCount(all) });
    var show = list.slice(0, state.bzPage * BZ_PAGE);
    $('#bizList').innerHTML = show.map(bizCard).join('');
    packMore(list, show, $('#bizMore'));
    var e = $('#bizEmpty'); if (e) e.hidden = list.length > 0;
  }
  /* ── 😂 Humor & Hidden Meaning ── */
  function humFiltered() {
    var items = humorData().items;
    if (state.hmCat === 'all') return items;
    return items.filter(function (it) { return it.cat === state.hmCat; });
  }
  function renderHumPills() {
    var box = $('#humPills'); if (!box) return;
    var items = humorData().items;
    var html = '<button class="pill' + (state.hmCat === 'all' ? ' is-active' : '') + '" type="button" data-hm-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    humorData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.hmCat === c.id ? ' is-active' : '') + '" type="button" data-hm-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderHumBanner() {
    var el = $('#humBanner'); if (!el) return;
    if (state.hmCat === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-violet">😂</span><div class="cat-txt"><b>' + esc(t('humTitle')) + '</b><small>' + esc(t('humSub')) + '</small></div>';
      return;
    }
    var c = humCat(state.hmCat);
    if (!c) { el.hidden = true; return; }
    var n = humorData().items.filter(function (it) { return it.cat === c.id; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'violet') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small>' + esc(c.desc_en || '') + '</small></div><span class="cat-free">' + n + '</span>';
  }
  function humCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = humCat(it.cat);
    return '<article class="card hm-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip hm-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : it.cat) + '</span>' +
        '<span class="chip hm-num">#' + esc(it.id.split('-').pop()) + '</span>' +
        packBadge(it) +
      '</div>' +
      '<div class="hm-said-row">' +
        '<div class="hm-said notranslate" lang="it" translate="no">' + esc(it.en) + '</div>' +
        '<button class="cmp-listen" type="button" data-speak="' + esc(it.en) + '" data-lang="it-IT" data-rate="1" data-pulse="1" aria-label="' + esc(t('listen')) + '">🔊</button>' +
      '</div>' +
      '<div class="hm-rows">' +
        '<div class="hm-row hm-literal"><span class="hm-lbl">' + esc(t('humLiteral')) + '</span><p class="notranslate" lang="it" translate="no">' + esc(it.literal) + '</p></div>' +
        '<div class="hm-row hm-real"><span class="hm-lbl">' + esc(t('humReal')) + '</span><p class="notranslate" lang="it" translate="no">' + esc(it.real) + '</p></div>' +
      '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('humNunchi')) + '</span><p class="notranslate" lang="it" translate="no">' + esc(it.nunchi) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.en) + '" data-lang="it-IT" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.en) + '" data-lang="it-IT" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.en) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('hm:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="humor">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderHumor() {
    if (!$('#humList')) return;
    renderHumPills(); renderHumBanner();
    var list = humFiltered(), all = humorData().items;
    var c = $('#humCount'); if (c) c.textContent = list.length === 1 ? t('survCountOne') : fmt('survCount', { n: list.length });
    var h = $('#humHint'); if (h) h.textContent = fmt('metaHint', { s: tierCount(all), p: all.length - tierCount(all) });
    var show = list.slice(0, state.hmPage * HM_PAGE);
    $('#humList').innerHTML = show.map(humCard).join('');
    packMore(list, show, $('#humMore'));
    var e = $('#humEmpty'); if (e) e.hidden = list.length > 0;
  }
  /* ── 🔄 Literal vs Natural ── */
  function litFiltered() {
    var items = literalData().items;
    if (state.ltCat === 'all') return items;
    return items.filter(function (it) { return it.cat === state.ltCat; });
  }
  function renderLitPills() {
    var box = $('#litPills'); if (!box) return;
    var items = literalData().items;
    var html = '<button class="pill' + (state.ltCat === 'all' ? ' is-active' : '') + '" type="button" data-lt-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    literalData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.ltCat === c.id ? ' is-active' : '') + '" type="button" data-lt-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderLitBanner() {
    var el = $('#litBanner'); if (!el) return;
    if (state.ltCat === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-sky">🔄</span><div class="cat-txt"><b>' + esc(t('litTitle')) + '</b><small>' + esc(t('litSub')) + '</small></div>';
      return;
    }
    var c = litCat(state.ltCat);
    if (!c) { el.hidden = true; return; }
    var n = literalData().items.filter(function (it) { return it.cat === c.id; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'sky') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small>' + esc(c.desc_en || '') + '</small></div><span class="cat-free">' + n + '</span>';
  }
  function litCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = litCat(it.cat);
    return '<article class="card lt-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip lt-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : it.cat) + '</span>' +
        '<span class="chip lt-num">#' + esc(it.id.split('-').pop()) + '</span>' +
        packBadge(it) +
      '</div>' +
      '<div class="lt-row lt-wrong"><span class="lt-lbl">❌ ' + esc(t('litWrong')) + '</span><p class="notranslate" lang="it" translate="no">' + esc(it.wrong) + '</p></div>' +
      '<div class="lt-row lt-right"><span class="lt-lbl">✅ ' + esc(t('litRight')) + '</span><p class="notranslate" lang="it" translate="no">' + esc(it.right) + '</p>' +
        '<button class="cmp-listen" type="button" data-speak="' + esc(it.right) + '" data-lang="it-IT" data-rate="1" data-pulse="1" aria-label="' + esc(t('listen')) + '">🔊</button></div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('litWhy')) + '</span><p class="notranslate" lang="it" translate="no">' + esc(it.why) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.right) + '" data-lang="it-IT" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.right) + '" data-lang="it-IT" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.right) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('lt:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="literal">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderLiteral() {
    if (!$('#litList')) return;
    renderLitPills(); renderLitBanner();
    var list = litFiltered(), all = literalData().items;
    var c = $('#litCount'); if (c) c.textContent = list.length === 1 ? t('litCountOne') : fmt('litCount', { n: list.length });
    var h = $('#litHint'); if (h) h.textContent = fmt('metaHint', { s: tierCount(all), p: all.length - tierCount(all) });
    var show = list.slice(0, state.ltPage * LT_PAGE);
    $('#litList').innerHTML = show.map(litCard).join('');
    packMore(list, show, $('#litMore'));
    var e = $('#litEmpty'); if (e) e.hidden = list.length > 0;
  }
  /* ── 🔗 Glue Words 100 ── */
  function connFiltered() {
    var items = connectorsData().items;
    if (state.gwCat === 'all') return items;
    return items.filter(function (it) { return it.cat === state.gwCat; });
  }
  function renderConnPills() {
    var box = $('#connPills'); if (!box) return;
    var items = connectorsData().items;
    var html = '<button class="pill' + (state.gwCat === 'all' ? ' is-active' : '') + '" type="button" data-gw-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    connectorsData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.gwCat === c.id ? ' is-active' : '') + '" type="button" data-gw-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderConnGuide() {
    var el = $('#connGuide'); if (!el) return;
    var cats = connectorsData().categories;
    if (!cats.length) { el.hidden = true; return; }
    el.hidden = false;
    var html = '<div class="conn-guide-head"><b>' + esc(t('connGuideTitle')) + '</b><small>' + esc(t('connGuideBody')) + '</small></div><ul class="conn-guide-list">';
    cats.forEach(function (c) {
      html += '<li><span class="conn-guide-ico">' + esc(c.icon) + '</span><span class="conn-guide-txt"><b>' + esc(pickL(c, 'name')) + '</b><small class="notranslate" lang="it" translate="no">' + esc(c.guide_en || '') + '</small></span></li>';
    });
    el.innerHTML = html + '</ul>';
  }
  function renderConnBanner() {
    var el = $('#connBanner'); if (!el) return;
    if (state.gwCat === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">🔗</span><div class="cat-txt"><b>' + esc(t('connTitle')) + '</b><small>' + esc(t('connSub')) + '</small></div>';
      return;
    }
    var c = connCat(state.gwCat);
    if (!c) { el.hidden = true; return; }
    var n = connectorsData().items.filter(function (it) { return it.cat === c.id; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'coral') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small class="notranslate" lang="it" translate="no">' + esc(c.guide_en || '') + '</small></div><span class="cat-free">' + n + '</span>';
  }
  function connCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = connCat(it.cat);
    var isKo = state.lang === 'ko';
    return '<article class="card gw-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip gw-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : it.cat) + '</span>' +
        '<span class="chip gw-num">#' + esc(it.id.split('-').pop()) + '</span>' +
        packBadge(it) +
      '</div>' +
      '<div class="gw-word-row">' +
        '<div class="gw-word notranslate" lang="it" translate="no">' + esc(it.en) + '</div>' +
        '<button class="cmp-listen" type="button" data-speak="' + esc(it.en) + '" data-lang="it-IT" data-rate="1" data-pulse="1" aria-label="' + esc(t('listen')) + '">🔊</button>' +
      '</div>' +
      '<div class="gw-easy"><span class="gw-lbl">' + esc(t('connEasy')) + '</span><p' + (isKo ? '' : ' class="notranslate" lang="it" translate="no"') + '>' + esc(connEasyText(it)) + '</p></div>' +
      '<div class="gw-ex"><span class="gw-lbl">' + esc(t('connExample')) + '</span><p class="notranslate" lang="it" translate="no">' + esc(it.ex) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.ex) + '" data-lang="it-IT" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.ex) + '" data-lang="it-IT" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.ex) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('gw:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="connectors">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderConnectors() {
    if (!$('#connList')) return;
    renderConnGuide(); renderConnPills(); renderConnBanner();
    var list = connFiltered(), all = connectorsData().items;
    var c = $('#connCount'); if (c) c.textContent = list.length === 1 ? t('gwCountOne') : fmt('gwCount', { n: list.length });
    var h = $('#connHint'); if (h) h.textContent = fmt('metaHint', { s: tierCount(all), p: all.length - tierCount(all) });
    var show = list.slice(0, state.gwPage * GW_PAGE);
    $('#connList').innerHTML = show.map(connCard).join('');
    packMore(list, show, $('#connMore'));
    var e = $('#connEmpty'); if (e) e.hidden = list.length > 0;
  }

  /* ═══════════════ VOCAB (500) ═══════════════ */
  function loadVocSaved() {
    var arr = [];
    try { arr = JSON.parse(store.get(LS.vocSaved) || '[]') || []; } catch (e) {}
    state.vocSaved = {};
    arr.forEach(function (id) { state.vocSaved[id] = true; });
  }
  function saveVocSaved() {
    var arr = [];
    for (var k in state.vocSaved) if (state.vocSaved[k]) arr.push(k);
    store.set(LS.vocSaved, JSON.stringify(arr));
  }
  function vocSavedCount() { var n = 0; for (var k in state.vocSaved) if (state.vocSaved[k]) n++; return n; }
  function loadVbSaved() {
    var arr = [];
    try { arr = JSON.parse(store.get(LS.vibeSaved) || '[]') || []; } catch (e) {}
    state.vbSaved = {};
    arr.forEach(function (id) { state.vbSaved[id] = true; });
  }
  function saveVbSaved() {
    var arr = [];
    for (var k in state.vbSaved) if (state.vbSaved[k]) arr.push(k);
    store.set(LS.vibeSaved, JSON.stringify(arr));
  }
  function vbSavedCount() { var n = 0; for (var k in state.vbSaved) if (state.vbSaved[k]) n++; return n; }

  function vocMeaning(it) { return pickL(it, 'm'); }
  function vocFiltered() {
    var items = vocabData().items, q = norm(state.vocQuery);
    return items.filter(function (it) {
      if (state.vocCat === 'saved') { if (!state.vocSaved[it.id]) return false; }
      else if (state.vocCat !== 'all' && it.cat !== state.vocCat) return false;
      if (!q) return true;
      var c = vocCat(it.cat);
      var hay = [it.w, it.say, it.tip, it.ex, vocMeaning(it), c ? pickL(c, 'name') : ''].join(' ');
      return norm(hay).indexOf(q) !== -1;
    });
  }
  function renderVocPills() {
    var box = $('#vocPills');
    if (!box) return;
    var items = vocabData().items;
    var html = '<button class="pill' + (state.vocCat === 'all' ? ' is-active' : '') + '" type="button" data-voc-cat="all">' + esc(fmt('vocAll', { n: items.length })) + '</button>';
    vocabData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.vocCat === c.id ? ' is-active' : '') + '" type="button" data-voc-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    html += '<button class="pill pill-saved' + (state.vocCat === 'saved' ? ' is-active' : '') + '" type="button" data-voc-cat="saved">' + esc(fmt('vocSaved', { n: vocSavedCount() })) + '</button>';
    box.innerHTML = html;
  }
  function renderVocBanner() {
    var el = $('#vocBanner');
    if (!el) return;
    if (state.vocCat === 'all' || state.vocCat === 'saved') {
      var txt = state.vocCat === 'all' ? t('vocSub') : t('catSavedDesc');
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">' + (state.vocCat === 'all' ? '📚' : '⭐') + '</span><div class="cat-txt"><b>' + esc(state.vocCat === 'all' ? t('vocTitle') : t('vocSaved').replace('{n}', vocSavedCount())) + '</b><small>' + esc(txt) + '</small></div>';
      return;
    }
    var c = vocCat(state.vocCat);
    if (!c) { el.hidden = true; return; }
    var rows = vocabData().items.filter(function (it) { return it.cat === c.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'sand') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small>' + esc(c.desc_en || '') + '</small></div><span class="cat-free">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }
  function vocCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = vocCat(it.cat);
    var on = !!state.vocSaved[it.id];
    return '<article class="card voc-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip cat-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : '') + '</span>' +
        (it.tier === 'sample'
          ? '<span class="sample-badge">' + esc(t('sample')) + '</span>'
          : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
        '<button class="star-btn' + (on ? ' is-on' : '') + '" type="button" data-voc-star="' + esc(it.id) + '" aria-pressed="' + on + '" aria-label="' + esc(on ? t('starAriaOn') : t('starAria')) + '">' + (on ? '★' : '☆') + '</button>' +
      '</div>' +
      '<div class="jp-row">' +
        '<div class="jp-main">' +
          '<div class="jp-big notranslate" lang="it" translate="no">' + esc(it.w) + ' <span class="voc-pos">' + esc(it.pos) + '</span></div>' +
          '<div class="phonetic notranslate" translate="no">' + esc(it.say) + '</div>' +
        '</div>' +
        '<button class="speak-big" type="button" data-speak="' + esc(it.w) + '" data-lang="it-IT" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
      '</div>' +
      '<div class="meaning notranslate" translate="no">' + esc(vocMeaning(it)) + '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('tipTag')) + '</span><p class="notranslate" lang="it" translate="no">' + esc(it.tip) + '</p></div>' +
      '<div class="voc-ex">' +
        '<div class="voc-ex-lbl">' + esc(t('vocExLabel')) + '</div>' +
        '<div class="pat-ex-h notranslate" lang="it" translate="no">' + esc(it.ex) + '</div>' +
        '<div class="actions">' +
          '<button class="act act-primary" type="button" data-speak="' + esc(it.ex) + '" data-lang="it-IT" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
          '<button class="act act-soft" type="button" data-speak="' + esc(it.ex) + '" data-lang="it-IT" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
          '<button class="act act-loop" type="button" data-loop3="' + esc(it.ex) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="actions">' + srsBtnHTML('v:' + it.id) + '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="vocab">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderVocab() {
    if (!$('#vocList')) return;
    if (!vocabReady()) loadVocabChunks(function () { if (state.tab === 'vocab') renderVocab(); });
    renderVocPills();
    renderVocBanner();
    if (!vocabReady()) {
      var lbox = $('#vocList'), lcount = $('#vocCount'), lhint = $('#vocHint'), lmore = $('#vocMore'), lempty = $('#vocEmpty');
      lbox.innerHTML = '<p class="empty voc-loading">' + esc(t('vocLoading')) + '</p>';
      if (lmore) lmore.hidden = true;
      if (lempty) lempty.hidden = true;
      if (lcount) lcount.textContent = t('vocLoading');
      if (lhint) lhint.textContent = '';
      return;
    }
    var list = vocFiltered();
    var box = $('#vocList'), empty = $('#vocEmpty'), more = $('#vocMore'), count = $('#vocCount'), hint = $('#vocHint');
    var all = vocabData().items, sCount = tierCount(all);
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    if (count) count.textContent = list.length === 1 ? t('vocCountOne') : fmt('vocCount', { n: list.length });
    var clr = $('#vocSearchClear');
    if (state.vocQuery.trim()) {
      var inp = $('#vocSearch');
      if (inp && inp.value !== state.vocQuery) inp.value = state.vocQuery;
      if (clr) clr.hidden = false;
    } else if (clr && document.activeElement !== $('#vocSearch')) { clr.hidden = true; }
    var show = list.slice(0, state.vocPage * VOC_PAGE);
    box.innerHTML = show.map(vocCard).join('');
    if (!list.length) {
      empty.hidden = false;
      empty.textContent = state.vocCat === 'saved' && !state.vocQuery.trim() ? t('vocEmptySaved') : state.vocQuery.trim() ? t('vocEmptySearch') : t('vocEmptyCat');
    } else { empty.hidden = true; }
    if (more) {
      var left = list.length - show.length;
      if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); }
      else more.hidden = true;
    }
  }

  /* ═══════════════ VIBE SLIDER (100) + RIZZ (200) ═══════════════ */
  function vbFiltered() {
    var items = vibeData().items;
    if (state.vibeCat === 'all') return items;
    if (state.vibeCat === 'saved') return items.filter(function (it) { return !!state.vbSaved[it.id]; });
    return items.filter(function (it) { return it.cat === state.vibeCat; });
  }
  function renderVibe() {
    if (!$('#panel-vibe')) return;
    var isRizz = state.vibeMode === 'rizz';
    $$('#vibeSeg .seg-btn').forEach(function (b) {
      var on = b.getAttribute('data-vibe-mode') === state.vibeMode;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var titleEl = $('#vibeTitleEl'), subEl = $('#vibeSubEl');
    if (titleEl) titleEl.textContent = isRizz ? t('rizzTitle') : t('vibeTitle');
    if (subEl) subEl.textContent = isRizz ? t('rizzSub') : t('vibeSub');
    var sw = $('#vibeSliderWrap'), rw = $('#rizzWrap');
    if (sw) sw.hidden = isRizz;
    if (rw) rw.hidden = !isRizz;
    if (isRizz) renderRizz(); else renderVibeSlider();
  }
  function renderVibePills() {
    var box = $('#vibePills');
    if (!box) return;
    var items = vibeData().items;
    var html = '<button class="pill' + (state.vibeCat === 'all' ? ' is-active' : '') + '" type="button" data-vb-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    vibeData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.vibeCat === c.id ? ' is-active' : '') + '" type="button" data-vb-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    html += '<button class="pill pill-saved' + (state.vibeCat === 'saved' ? ' is-active' : '') + '" type="button" data-vb-cat="saved">' + esc(fmt('survSaved', { n: vbSavedCount() })) + '</button>';
    box.innerHTML = html;
  }
  function renderVibeBanner() {
    var el = $('#vibeBanner');
    if (!el) return;
    if (state.vibeCat === 'all' || state.vibeCat === 'saved') {
      var txt = state.vibeCat === 'all' ? t('vibeSub') : t('catSavedDesc');
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">' + (state.vibeCat === 'all' ? '🌡️' : '⭐') + '</span><div class="cat-txt"><b>' + esc(state.vibeCat === 'all' ? t('vibeTitle') : t('survSaved').replace('{n}', vbSavedCount())) + '</b><small>' + esc(txt) + '</small></div>';
      return;
    }
    var c = vibeCat(state.vibeCat);
    if (!c) { el.hidden = true; return; }
    var rows = vibeData().items.filter(function (it) { return it.cat === c.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'coral') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small>' + esc(t('vibeSub')) + '</small></div><span class="cat-free">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }
  function vbLvKey(lv) { return lv === 0 ? 'vibeLvCasual' : lv === 1 ? 'vibeLvPolite' : 'vibeLvFormal'; }
  function vbStage(it, lv) {
    var L = it.levels[lv] || it.levels[1];
    return '<div class="vb-lv-tag">' + esc(t(vbLvKey(lv))) + '</div>' +
      '<div class="vb-jp notranslate" lang="it" translate="no">' + esc(L.t) + '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('vibeTag')) + '</span><p class="notranslate" lang="it" translate="no">' + esc(L.note) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(L.t) + '" data-lang="it-IT" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(L.t) + '" data-lang="it-IT" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(L.t) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
      '</div>';
  }
  function vibeCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = vibeCat(it.cat);
    var lv = state.vibeSel[it.id];
    if (lv !== 0 && lv !== 1 && lv !== 2) lv = 1;
    var on = !!state.vbSaved[it.id];
    var num = it.id.split('-').pop();
    var stops = [0, 1, 2].map(function (i) {
      var onLv = i === lv;
      return '<button class="vb-stop vb-s' + i + (onLv ? ' is-active' : '') + '" type="button" data-vb-set="' + esc(it.id) + '" data-vb-lv="' + i + '" aria-pressed="' + onLv + '">' +
        '<span class="vbs-name">' + esc(t(vbLvKey(i))) + '</span>' +
        '<span class="vbs-sub">' + esc(t(i === 0 ? 'vibeLvCasualSub' : i === 1 ? 'vibeLvPoliteSub' : 'vibeLvFormalSub')) + '</span></button>';
    }).join('');
    return '<article class="card vb-card vb-lv' + lv + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip cat-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : '') + '</span>' +
        '<span class="chip pat-num">#' + esc(num) + '</span>' +
        (it.tier === 'sample'
          ? '<span class="sample-badge">' + esc(t('sample')) + '</span>'
          : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
        '<button class="star-btn' + (on ? ' is-on' : '') + '" type="button" data-vb-star="' + esc(it.id) + '" aria-pressed="' + on + '" aria-label="' + esc(on ? t('starAriaOn') : t('starAria')) + '">' + (on ? '★' : '☆') + '</button>' +
      '</div>' +
      '<div class="vb-scene notranslate" lang="it" translate="no">' + esc(it.scene) + '</div>' +
      '<div class="vb-slider-row"><input class="vb-range" type="range" min="0" max="2" step="1" value="' + lv + '" data-vb-range="' + esc(it.id) + '" aria-label="' + esc(t('vibeSliderAria')) + '" aria-valuetext="' + esc(t(vbLvKey(lv))) + '"></div>' +
      '<div class="vb-stops">' + stops + '</div>' +
      '<div class="vb-stage">' + vbStage(it, lv) + '</div>' +
      '<div class="actions">' + srsBtnHTML('vb:' + it.id) + '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="vibe">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function updateVibeCard(id) {
    var card = document.querySelector('.vb-card[data-id="' + id + '"]');
    if (!card) return;
    var it = vbById(id);
    if (!it) return;
    var lv = state.vibeSel[id];
    if (lv !== 0 && lv !== 1 && lv !== 2) lv = 1;
    card.classList.remove('vb-lv0', 'vb-lv1', 'vb-lv2');
    card.classList.add('vb-lv' + lv);
    $$('.vb-stop', card).forEach(function (b) {
      var on = parseInt(b.getAttribute('data-vb-lv'), 10) === lv;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var rng = $('.vb-range', card);
    if (rng) { rng.value = lv; rng.setAttribute('aria-valuetext', t(vbLvKey(lv))); }
    var stage = $('.vb-stage', card);
    if (stage) stage.innerHTML = vbStage(it, lv);
  }
  function renderVibeSlider() {
    if (!$('#vibeList')) return;
    renderVibePills();
    renderVibeBanner();
    var list = vbFiltered();
    var box = $('#vibeList'), empty = $('#vibeEmpty'), more = $('#vibeMore'), count = $('#vibeCount'), hint = $('#vibeHint');
    var all = vibeData().items, sCount = tierCount(all);
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    if (count) count.textContent = list.length === 1 ? t('vibeCountOne') : fmt('vibeCount', { n: list.length });
    var show = list.slice(0, state.vibePage * VB_PAGE);
    box.innerHTML = show.map(vibeCard).join('');
    if (!list.length) { empty.hidden = false; empty.textContent = state.vibeCat === 'saved' ? t('survEmptySaved') : t('vibeEmpty'); }
    else empty.hidden = true;
    if (more) {
      var left = list.length - show.length;
      if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); }
      else more.hidden = true;
    }
  }
  function rizzFiltered() {
    var items = rizzData().items;
    if (state.rizzGroup === 'all') return items;
    if (state.rizzGroup === 'saved') return items.filter(function (it) { return !!state.vbSaved[it.id]; });
    return items.filter(function (it) { return it.group === state.rizzGroup; });
  }
  function renderRizzPills() {
    var box = $('#rizzPills');
    if (!box) return;
    var items = rizzData().items;
    var html = '<button class="pill' + (state.rizzGroup === 'all' ? ' is-active' : '') + '" type="button" data-rizz-group="all">' + esc(fmt('rizzAll', { n: items.length })) + '</button>';
    rizzData().groups.forEach(function (g) {
      var n = items.filter(function (it) { return it.group === g.id; }).length;
      html += '<button class="pill' + (state.rizzGroup === g.id ? ' is-active' : '') + '" type="button" data-rizz-group="' + esc(g.id) + '">' + esc(g.icon + ' ' + pickL(g, 'name')) + ' · ' + n + '</button>';
    });
    html += '<button class="pill pill-saved' + (state.rizzGroup === 'saved' ? ' is-active' : '') + '" type="button" data-rizz-group="saved">' + esc(fmt('rizzSaved', { n: vbSavedCount() })) + '</button>';
    box.innerHTML = html;
  }
  function renderRizzBanner() {
    var el = $('#rizzBanner');
    if (!el) return;
    if (state.rizzGroup === 'all' || state.rizzGroup === 'saved') {
      var txt = state.rizzGroup === 'all' ? t('rizzSub') : t('catSavedDesc');
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-pink">' + (state.rizzGroup === 'all' ? '💘' : '⭐') + '</span><div class="cat-txt"><b>' + esc(state.rizzGroup === 'all' ? t('rizzTitle') : t('rizzSaved').replace('{n}', vbSavedCount())) + '</b><small>' + esc(txt) + '</small></div>';
      return;
    }
    var g = rizzGroup(state.rizzGroup);
    if (!g) { el.hidden = true; return; }
    var rows = rizzData().items.filter(function (it) { return it.group === g.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(g.tint || 'pink') + '">' + esc(g.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(g, 'name')) + '</b><small>' + esc(g.desc_en || '') + '</small></div><span class="cat-free">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }
  function rizzCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var g = rizzGroup(it.group);
    var on = !!state.vbSaved[it.id];
    var num = it.id.split('-').pop();
    return '<article class="card rz-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip rz-group-chip">' + esc(g ? g.icon + ' ' + pickL(g, 'name') : '') + '</span>' +
        '<span class="chip pat-num">#' + esc(num) + '</span>' +
        (it.tier === 'sample'
          ? '<span class="sample-badge">' + esc(t('sample')) + '</span>'
          : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
        '<button class="star-btn' + (on ? ' is-on' : '') + '" type="button" data-vb-star="' + esc(it.id) + '" aria-pressed="' + on + '" aria-label="' + esc(on ? t('starAriaOn') : t('starAria')) + '">' + (on ? '★' : '☆') + '</button>' +
      '</div>' +
      '<div class="jp-row">' +
        '<div class="jp-main">' +
          '<div class="jp-big rz-jp notranslate" lang="it" translate="no">' + esc(it.line) + '</div>' +
        '</div>' +
        '<button class="speak-big" type="button" data-speak="' + esc(it.line) + '" data-lang="it-IT" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
      '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('rizzTip')) + '</span><p class="notranslate" lang="it" translate="no">' + esc(it.use) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.line) + '" data-lang="it-IT" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.line) + '" data-lang="it-IT" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.line) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('rz:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="rizz">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderRizz() {
    if (!$('#rizzList')) return;
    renderRizzPills();
    renderRizzBanner();
    var list = rizzFiltered();
    var box = $('#rizzList'), empty = $('#rizzEmpty'), more = $('#rizzMore'), count = $('#rizzCount'), hint = $('#rizzHint');
    var all = rizzData().items, sCount = tierCount(all);
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    if (count) count.textContent = list.length === 1 ? t('rizzCountOne') : fmt('rizzCount', { n: list.length });
    var show = list.slice(0, state.rizzPage * RZ_PAGE);
    box.innerHTML = show.map(rizzCard).join('');
    if (!list.length) { empty.hidden = false; empty.textContent = state.rizzGroup === 'saved' ? t('survEmptySaved') : t('rizzEmpty'); }
    else empty.hidden = true;
    if (more) {
      var left = list.length - show.length;
      if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); }
      else more.hidden = true;
    }
  }

  /* ═════════════ 🔥 Daily 3-Min Quest + Flame Calendar · 🔁 Review Notebook (SRS 1·3·7·14) · 🌡️ Vibe Lab Quiz — 100% original MalPop UI ═════════════
     · Quest: localStorage malpop_it_quest_v2 {date, listen, save, quiz, done[], streak, best, calendar:{YYYY-MM-DD:1|2}, freezes, freezeWeek}
       Missions: listen 3× · bookmark/review 1 · finish 1 quiz. Missing ONE day is bridged automatically by the weekly
       "flame freeze" (1 per week, refilled every Monday); otherwise the streak simply starts again — no punishment, no energy.
     · Review Notebook: localStorage malpop_it_srs_v1 {items:{id:{box,due,wrong,right,seen,ko,rom,meaning,src}}, day:{date,count}}
       Spacing 1 → 3 → 7 → 14 days. Correct → next stage; wrong → back to 1 day. Free 10 reviews a day, unlimited with Pro.
     · Vibe Lab Quiz: 🌡️ active quiz built from the 100 Vibe sets (data-vibe.js).
       5 questions a day → 3 choices (temperature or sentence) → wrong answer explains why, 1.0x / 0.8x listen,
       3-temperature comparison, ⭐ save this set, and the missed sentence lands in the Review Notebook.
       Pro unlocks unlimited rounds across all 50 situations. */
  var LS_QUEST = LS.quest;
  var LS_SRS = LS.srs;
  var LS_TQ = LS.tq;
  var SRS_DAYS = [1, 3, 7, 14];
  var SRS_FREE_PER_DAY = 10;
  var TQ_DAILY = 5;
  var TONE_LEVELS = ['casual', 'polite', 'formal'];
  var TONE_ICONS = ['😎', '🙂', '🎩'];
  var TONE_KO = ['casual', 'polite', 'formal'];
  var questState = null;
  var srsState = null;
  var srsSession = null;
  var tqState = null;

  /* ── date helpers (local calendar days, YYYY-MM-DD) ── */
  function ymdShift(s, n) {
    var p = String(s).split('-');
    var d = new Date(+p[0], (+p[1]) - 1, +p[2]);
    d.setDate(d.getDate() + n);
    return dayStr(d);
  }
  function weekStartStr(d) {
    var x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); /* Monday = 0 */
    return dayStr(x);
  }

  /* ───────── 🔥 Daily 3-Min Quest + Flame Calendar ───────── */
  function readQuest() {
    var q = null;
    try { q = JSON.parse(store.get(LS_QUEST) || 'null'); } catch (e) { q = null; }
    if (!q || typeof q !== 'object') q = {};
    q.date = typeof q.date === 'string' ? q.date : todayStr();
    q.listen = Math.max(0, Number(q.listen) || 0);
    q.save = Number(q.save) ? 1 : 0;
    q.quiz = Number(q.quiz) ? 1 : 0;
    q.calendar = (q.calendar && typeof q.calendar === 'object') ? q.calendar : {};
    q.freezes = (q.freezes === 0) ? 0 : 1;
    q.freezeWeek = typeof q.freezeWeek === 'string' ? q.freezeWeek : '';
    q.streak = Math.max(0, Number(q.streak) || 0);
    q.best = Math.max(0, Number(q.best) || 0);
    return q;
  }
  function questDoneList(q) {
    var a = [];
    if (q.listen >= 3) a.push('listen');
    if (q.save >= 1) a.push('save');
    if (q.quiz >= 1) a.push('quiz');
    return a;
  }
  function questCalcStreak(cal, today) {
    var count = 0, cur = today, guard = 0;
    if (cal[today] !== 1) cur = ymdShift(today, -1); /* today not finished yet → count the chain ending yesterday */
    while (guard++ < 400) {
      var v = cal[cur];
      if (v === 1) count += 1;
      else if (v === 2) { /* frozen day — bridges the chain without adding a day */ }
      else break;
      cur = ymdShift(cur, -1);
    }
    return count;
  }
  function questSettle(q) {
    var now = new Date(), today = todayStr(), wk = weekStartStr(now);
    if (q.freezeWeek !== wk) { q.freezes = 1; q.freezeWeek = wk; } /* weekly automatic refill (every Monday) */
    if (q.date !== today) { q.date = today; q.listen = 0; q.save = 0; q.quiz = 0; }
    /* one missed day (yesterday) is protected automatically when a freeze is available and a streak is alive */
    var yest = ymdShift(today, -1);
    if (q.calendar[today] !== 1 && q.calendar[yest] !== 1 && q.calendar[yest] !== 2) {
      var before = q.calendar[ymdShift(today, -2)];
      if ((before === 1 || before === 2) && q.freezes > 0) { q.calendar[yest] = 2; q.freezes = 0; }
    }
    q.streak = questCalcStreak(q.calendar, today);
    q.best = Math.max(q.best || 0, q.streak);
    return q;
  }
  function questLoad() { questState = questSettle(readQuest()); return questState; }
  function questPersist() { store.set(LS_QUEST, JSON.stringify(questState)); }
  function questStep(kind) {
    if (kind !== 'listen' && kind !== 'save' && kind !== 'quiz') return;
    var q = questLoad();
    var changed = false;
    if (kind === 'listen') { if (q.listen < 3) { q.listen += 1; changed = true; } }
    else if (kind === 'save') { if (q.save < 1) { q.save = 1; changed = true; } }
    else if (kind === 'quiz') { if (q.quiz < 1) { q.quiz = 1; changed = true; } }
    if (!changed) return;
    var today = todayStr();
    var justDone = false;
    if (questDoneList(q).length >= 3 && q.calendar[today] !== 1) {
      q.calendar[today] = 1;
      q.streak = questCalcStreak(q.calendar, today);
      q.best = Math.max(q.best || 0, q.streak);
      justDone = true;
    } else if (q.calendar[today] !== 1) {
      q.streak = questCalcStreak(q.calendar, today);
    }
    questState = q;
    questPersist();
    renderQuest();
    updateStreakBadge();
    if (justDone) { showToast(t('questDoneMsg')); launchConfetti(); }
  }
  function questStepHTML(ico, label, num, ok, goTab) {
    /* NBSP-bind the trailing "word + number" unit so it never splits mid-unit ("복습 1회" → never "복습 1" / "회") */
    var kept = String(label).replace(/ (\S+)$/, '\u00a0$1');
    return '<button class="quest-step' + (ok ? ' is-done' : '') + '" type="button" data-quest-go="' + esc(goTab) + '" aria-pressed="' + (ok ? 'true' : 'false') + '">' +
      '<span class="qs-ico" aria-hidden="true">' + (ok ? '✅' : ico) + '</span>' +
      '<span class="qs-txt">' + esc(kept) + '</span>' +
      '<span class="qs-num">' + esc(num) + '</span>' +
    '</button>';
  }
  function renderQuest() {
    var box = $('#questBar');
    if (!box) return;
    var q = questLoad();
    questPersist();
    box.setAttribute('aria-label', t('questAria'));
    var done = questDoneList(q).length;
    var complete = done >= 3;
    var pct = Math.round((done / 3) * 100);
    var today = todayStr();
    var streakTxt = q.streak > 0 ? fmt(t('questStreak'), { n: q.streak }) : t('questStreakZero');
    var dueN = srsDueList().length;
    var dueTxt = dueN > 0 ? fmt(t('questSrsDue'), { n: dueN }) : t('questNoDue');
    var week = t('questDays').split(',');
    var mon = weekStartStr(new Date());
    var daysHTML = '';
    for (var i = 0; i < 7; i++) {
      var ds = ymdShift(mon, i);
      var v = q.calendar[ds];
      var isToday = ds === today;
      var future = ds > today;
      var cls = 'quest-day' + (isToday ? ' is-today' : '') + (v === 1 ? ' is-done' : '') + (v === 2 ? ' is-frozen' : '') + (future ? ' is-future' : '');
      var ico = v === 1 ? '🔥' : v === 2 ? '🧊' : isToday ? '✨' : '·';
      daysHTML += '<div class="' + cls + '" data-date="' + ds + '">' +
        '<span class="qd-w">' + esc(week[i] || '') + '</span>' +
        '<span class="qd-n">' + esc(String(Number(ds.slice(8)))) + '</span>' +
        '<span class="qd-ico" aria-hidden="true">' + ico + '</span>' +
      '</div>';
    }
    box.classList.toggle('is-complete', complete);
    box.innerHTML =
      '<div class="quest-top">' +
        '<span class="quest-title">' + esc(t('questTitle')) + '</span>' +
        '<span class="quest-badges">' +
          '<span class="quest-streak" id="questStreak">' + esc(streakTxt) + '</span>' +
          '<span class="quest-freeze" id="questFreeze" title="' + esc(t('questFreezeTitle')) + '" aria-label="' + esc(t('questFreezeTitle')) + '">🧊 ' + q.freezes + '</span>' +
          '<span class="quest-prog' + (complete ? ' is-done' : '') + '" id="questProgress">' + esc(fmt(t('questProgress'), { n: done })) + '</span>' +
        '</span>' +
      '</div>' +
      '<div class="quest-bar" role="progressbar" aria-valuemin="0" aria-valuemax="3" aria-valuenow="' + done + '" aria-label="' + esc(t('questTitle')) + '"><span style="width:' + pct + '%"></span></div>' +
      '<div class="quest-steps">' +
        questStepHTML('🔊', t('questListen'), Math.min(q.listen, 3) + '/3', q.listen >= 3, 'pron') +
        questStepHTML('🔖', t('questSave'), q.save >= 1 ? '1/1' : '0/1', q.save >= 1, 'vocab') +
        questStepHTML('🎮', t('questQuiz'), q.quiz >= 1 ? '1/1' : '0/1', q.quiz >= 1, 'quiz') +
      '</div>' +
      '<div class="quest-actions">' +
        '<button class="quest-act quest-act-tone" type="button" data-open-vibelab="1">' + esc(t('questToneBtn')) + '</button>' +
        '<button class="quest-act quest-act-srs" type="button" data-open-srs="1">' + esc(t('questSrsBtn')) +
          '<span class="quest-srs-badge' + (dueN ? ' is-on' : '') + '" id="questSrsBadge">' + esc(dueTxt) + '</span></button>' +
      '</div>' +
      '<div class="quest-week" id="questWeek" role="group" aria-label="' + esc(t('questWeekAria')) + '">' + daysHTML + '</div>' +
      (complete ? '<p class="quest-done" id="questDoneMsg">🎉 ' + esc(t('questDoneMsg').replace(/^🎉\s*/, '')) + '</p>' : '');
  }

  /* ───────── 🔁 Review Notebook — spaced repetition (1 · 3 · 7 · 14 days) ───────── */
  function readSrs() {
    var raw = null;
    try { raw = JSON.parse(store.get(LS_SRS) || 'null'); } catch (e) { raw = null; }
    var out = { items: {}, day: { date: todayStr(), count: 0 } };
    if (raw && raw.items && typeof raw.items === 'object') out.items = raw.items;
    if (raw && raw.day && raw.day.date === todayStr()) out.day = { date: raw.day.date, count: Math.max(0, Number(raw.day.count) || 0) };
    return out;
  }
  function srsLoad() { srsState = readSrs(); return srsState; }
  function srsPersist() { store.set(LS_SRS, JSON.stringify(srsState)); }
  function srsHas(id) {
    if (!srsState) srsLoad();
    return !!(srsState.items && srsState.items[id]);
  }
  function srsDueList() {
    if (!srsState) srsLoad();
    var today = todayStr();
    var out = [];
    Object.keys(srsState.items).forEach(function (id) {
      var it = srsState.items[id];
      if (it && it.due && it.due <= today) {
        var o = {};
        for (var k in it) o[k] = it[k];
        o.id = id;
        out.push(o);
      }
    });
    out.sort(function (a, b) {
      if (a.due !== b.due) return a.due < b.due ? -1 : 1;
      return (Number(a.added) || 0) - (Number(b.added) || 0);
    });
    return out;
  }
  function srsSrcLabel(src) {
    var map = { pron: 'srcPron', vocab: 'srcVocab', survival: 'srcSurvival', patterns: 'srcPatterns', vibe: 'srcVibe', rizz: 'srcRizz', regional: 'srcRegional', textbook: 'srcTextbook', quiz: 'srcQuiz', business: 'srcBusiness', humor: 'srcHumor', literal: 'srcLiteral', connectors: 'srcConnectors' };
    return t(map[src] || 'srcQuiz');
  }
  /* resolve a card / example / vibe set into a Review Notebook snapshot ({id, ko: front, rom, meaning, src}) */
  function srsSnapshot(key) {
    var p = String(key || '').split(':');
    var kind = p[0];
    if (kind === 's') {
      var sit = null; survival().items.forEach(function (x) { if (x.id === p[1]) sit = x; });
      if (!sit) return null;
      return { id: key, ko: sit.en, rom: '', meaning: sit.tip, src: 'survival' };
    }
    if (kind === 'p') {
      var pit = patById(p[1]);
      var pex = pit && pit.ex ? (pit.ex[Number(p[2]) || 0] || pit.ex[0]) : null;
      if (!pex) return null;
      return { id: key, ko: pex.h, rom: '', meaning: pex.n, src: 'patterns' };
    }
    if (kind === 'v') {
      var vit = vocById(p[1]);
      if (!vit) return null;
      return { id: key, ko: vit.w, rom: vit.say, meaning: vocMeaning(vit), src: 'vocab' };
    }
    if (kind === 'vb') {
      var vbit = vbById(p[1]);
      if (!vbit) return null;
      var lv = vbit.levels[1] || vbit.levels[0];
      return { id: key, ko: lv.t, rom: '', meaning: lv.note, src: 'vibe' };
    }
    if (kind === 'rg') {
      var rit = null; regionalData().items.forEach(function (x) { if (x.id === p[1]) rit = x; });
      if (!rit) return null;
      return { id: key, ko: rit.other, rom: '', meaning: rit.us + ' — ' + rit.note, src: 'regional' };
    }
    if (kind === 'tb') {
      var tit = null; textbookData().items.forEach(function (x) { if (x.id === p[1]) tit = x; });
      if (!tit) return null;
      return { id: key, ko: tit.real, rom: '', meaning: tit.textbook + ' (textbook) — ' + tit.note, src: 'textbook' };
    }
    if (kind === 'rz') {
      var zit = rzById(p[1]);
      if (!zit) return null;
      return { id: key, ko: zit.line, rom: '', meaning: zit.use, src: 'rizz' };
    }
    if (kind === 'pr') {
      var prit = pronById(p[1]);
      if (!prit) return null;
      return { id: key, ko: prit.head, rom: prit.say, meaning: prit.tip + ' (' + prit.ipa + ')', src: 'pron' };
    }
    if (kind === 'bz') {
      var bit = null; businessData().items.forEach(function (x) { if (x.id === p[1]) bit = x; });
      if (!bit) return null;
      return { id: key, ko: bit.en, rom: '', meaning: bit.tip, src: 'business' };
    }
    if (kind === 'hm') {
      var hit = null; humorData().items.forEach(function (x) { if (x.id === p[1]) hit = x; });
      if (!hit) return null;
      return { id: key, ko: hit.en, rom: '', meaning: hit.real + ' (' + hit.literal + ')', src: 'humor' };
    }
    if (kind === 'lt') {
      var lit = null; literalData().items.forEach(function (x) { if (x.id === p[1]) lit = x; });
      if (!lit) return null;
      return { id: key, ko: lit.right, rom: '', meaning: '❌ ' + lit.wrong + ' — ' + lit.why, src: 'literal' };
    }
    if (kind === 'gw') {
      var gwen = null; connectorsData().items.forEach(function (x) { if (x.id === p[1]) gwen = x; });
      if (!gwen) return null;
      return { id: key, ko: gwen.ex, rom: '', meaning: gwen.en + ' — ' + connEasyText(gwen), src: 'connectors' };
    }
    return null;
  }
  function srsDisplay(item) {
    if (!item) return item;
    var fresh = srsSnapshot(item.id);
    if (fresh && fresh.ko) return fresh;
    return item;
  }
  function refreshSrsButtons() {
    $$('[data-srs-add]').forEach(function (b) {
      var on = srsHas(b.getAttribute('data-srs-add'));
      b.classList.toggle('is-added', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.textContent = on ? t('srsAdded') : t('srsAdd');
    });
  }
  function srsAdd(snap, opts) {
    opts = opts || {};
    if (!snap || !snap.id || !snap.ko) return false;
    var s = srsLoad();
    var today = todayStr();
    var cur = s.items[snap.id];
    if (cur) {
      if (opts.wrong) {
        cur.box = 0;
        cur.due = ymdShift(today, SRS_DAYS[0]);
        cur.wrong = (Number(cur.wrong) || 0) + 1;
        cur.ko = snap.ko; cur.rom = snap.rom || ''; cur.meaning = snap.meaning || ''; cur.src = snap.src || cur.src;
        srsPersist();
        refreshSrsButtons();
        renderQuest();
        if (opts.toast !== false) showToast(opts.toast || t('srsToast'));
        questStep('save');
        return true;
      }
      if (opts.toast !== false) showToast(t('srsAlready'));
      return false;
    }
    s.items[snap.id] = {
      ko: snap.ko, rom: snap.rom || '', meaning: snap.meaning || '', src: snap.src || 'quiz',
      box: 0, due: ymdShift(today, SRS_DAYS[0]),
      wrong: opts.wrong ? 1 : 0, right: 0, seen: 0, added: Date.now()
    };
    srsPersist();
    refreshSrsButtons();
    renderQuest();
    if (opts.toast !== false) showToast(opts.toast || t('srsToast'));
    questStep('save');
    return true;
  }
  function srsAddFromKey(key) {
    var snap = srsSnapshot(key);
    if (!snap) return;
    srsAdd(snap, {});
  }
  function openSrs() {
    if (!$('#proModal').hidden) closeModal('proModal');
    if (!$('#vibeLabModal').hidden) closeModal('vibeLabModal');
    stopLoop(true);
    var s = srsLoad();
    var due = srsDueList();
    var pro = isPro();
    var left = pro ? due.length : Math.max(0, SRS_FREE_PER_DAY - (s.day.count || 0));
    srsSession = {
      queue: due.slice(0, left), idx: 0, revealed: false, rated: null, nextDays: 0,
      reviewed: 0, correct: 0, totalDue: due.length, limited: !pro && due.length > left,
      limitHit: due.length > 0 && left === 0, done: false
    };
    $('#srsModal').hidden = false;
    document.body.classList.add('modal-open');
    renderSrs();
    if (!vocabReady()) loadVocabChunks(function () { if (!$('#srsModal').hidden) renderSrs(); });
    var c = $('#srsModal .sheet-close');
    if (c) { try { c.focus({ preventScroll: true }); } catch (e) {} }
  }
  function srsRate(ok) {
    if (!srsSession || srsSession.rated !== null) return;
    var cur = srsSession.queue[srsSession.idx];
    if (!cur) return;
    var s = srsLoad();
    var it = s.items[cur.id];
    if (!it) return;
    var today = todayStr();
    it.seen = (Number(it.seen) || 0) + 1;
    if (ok) {
      it.right = (Number(it.right) || 0) + 1;
      it.box = Math.min((Number(it.box) || 0) + 1, SRS_DAYS.length - 1);
      it.due = ymdShift(today, SRS_DAYS[it.box]);
    } else {
      it.wrong = (Number(it.wrong) || 0) + 1;
      it.box = 0;
      it.due = ymdShift(today, SRS_DAYS[0]);
    }
    s.day = { date: today, count: (s.day.count || 0) + 1 };
    srsPersist();
    srsSession.rated = ok ? 'good' : 'bad';
    srsSession.nextDays = SRS_DAYS[it.box];
    srsSession.reviewed += 1;
    if (ok) srsSession.correct += 1;
    renderSrs();
    refreshSrsButtons();
    renderQuest();
    questStep('save');
  }
  function srsNext() {
    if (!srsSession || srsSession.rated === null) return;
    if (srsSession.idx + 1 < srsSession.queue.length) {
      srsSession.idx += 1; srsSession.revealed = false; srsSession.rated = null;
      renderSrs();
      return;
    }
    srsSession.done = true;
    renderSrs();
  }
  function renderSrs() {
    var host = $('#srsStage');
    if (!host || !srsSession) return;
    var ss = srsSession;
    if (ss.queue.length === 0 && !ss.done) {
      if (ss.limitHit) {
        host.innerHTML = '<div class="srs-empty">' +
          '<div class="srs-empty-ico" aria-hidden="true">🧊</div>' +
          '<h3>' + esc(fmt(t('srsDue'), { n: ss.totalDue })) + '</h3>' +
          '<p>' + esc(fmt(t('srsLimit'), { n: SRS_FREE_PER_DAY })) + '</p>' +
          '<button class="btn-primary" type="button" data-pro-open="srs"><span aria-hidden="true">👑</span> MalPop Pro</button>' +
          '<button class="btn-secondary" type="button" data-close="srsModal">' + esc(t('srsClose')) + '</button>' +
        '</div>';
      } else {
        host.innerHTML = '<div class="srs-empty">' +
          '<div class="srs-empty-ico" aria-hidden="true">🔁</div>' +
          '<h3>' + esc(t('srsEmptyTitle')) + '</h3>' +
          '<p>' + esc(t('srsEmptyBody')) + '</p>' +
          '<button class="btn-secondary" type="button" data-close="srsModal">' + esc(t('srsClose')) + '</button>' +
        '</div>';
      }
      return;
    }
    if (ss.done) {
      var extra = ss.totalDue > ss.queue.length && !isPro()
        ? '<p class="srs-limit-note">' + esc(fmt(t('srsLimit'), { n: ss.reviewed })) + '</p>' +
          '<button class="btn-primary" type="button" data-pro-open="srs"><span aria-hidden="true">👑</span> MalPop Pro</button>'
        : '<button class="btn-secondary" type="button" data-srs-reopen="1">' + esc(t('srsMore')) + '</button>';
      host.innerHTML = '<div class="srs-done">' +
        '<div class="srs-done-emoji" aria-hidden="true">🎉</div>' +
        '<h3>' + esc(t('srsDoneTitle')) + '</h3>' +
        '<p>' + esc(fmt(t('srsDoneBody'), { n: ss.reviewed })) + '</p>' +
        '<div class="srs-done-actions">' + extra + '</div>' +
        '<button class="btn-ink" type="button" data-close="srsModal">' + esc(t('srsClose')) + '</button>' +
      '</div>';
      return;
    }
    var cur = ss.queue[ss.idx];
    var d = srsDisplay(cur);
    var front = esc(d.ko || '');
    var totalNote = fmt(t('srsTotal'), { n: Object.keys(srsState.items).length });
    var top = '<div class="srs-top">' +
        '<span class="srs-prog" id="srsProgress">' + esc(fmt(t('srsProgress'), { i: ss.idx + 1, n: ss.queue.length })) + '</span>' +
        '<span class="srs-total">' + esc(totalNote) + '</span>' +
      '</div>' +
      '<div class="srs-card">' +
        '<div class="srs-card-top">' +
          '<span class="chip srs-src">' + esc(srsSrcLabel(d.src)) + '</span>' +
          '<span class="chip pat-num">' + esc(fmt(t('srsStep'), { b: Math.min((Number(cur.box) || 0) + 1, SRS_DAYS.length), d: SRS_DAYS[Math.min((Number(cur.box) || 0) + 1, SRS_DAYS.length - 1)] })) + '</span>' +
        '</div>' +
        '<h3 class="srs-ko notranslate" lang="it" translate="no">' + front + '</h3>' +
        '<div class="srs-listen">' +
          '<button class="act act-primary" type="button" data-speak="' + front + '" data-rate="1">' + esc(t('listen')) + '</button>' +
          '<button class="act act-soft" type="button" data-speak="' + front + '" data-rate="0.8">' + esc(t('slow')) + '</button>' +
        '</div>';
    if (!ss.revealed) {
      top += '<p class="srs-hint">' + esc(t('srsFront')) + '</p>' +
        '<button class="btn-primary big" type="button" data-srs-show="1">' + esc(t('srsShow')) + '</button>';
    } else {
      top += (d.rom ? '<p class="srs-rom phonetic notranslate" translate="no">' + esc(d.rom) + '</p>' : '') +
        '<p class="srs-mean notranslate" translate="no">' + esc(d.meaning || '') + '</p>';
      if (ss.rated === null) {
        top += '<div class="srs-rate">' +
          '<button class="btn-primary" type="button" data-srs-good="1">' + esc(t('srsGood')) + '</button>' +
          '<button class="btn-secondary" type="button" data-srs-bad="1">' + esc(t('srsForgot')) + '</button>' +
        '</div>';
      } else {
        top += '<p class="srs-fb ' + (ss.rated === 'good' ? 'is-good' : 'is-bad') + '" id="srsFb">' +
          esc(ss.rated === 'good' ? fmt(t('srsNext'), { n: ss.nextDays }) : t('srsWrongNote')) + '</p>' +
          '<button class="btn-primary big" type="button" data-srs-next="1">' + esc(t('tqNext')) + '</button>';
      }
    }
    top += '</div>';
    host.innerHTML = top;
  }

  /* ───────── 🌡️ Vibe Lab Quiz — active quiz on the 100 Vibe sets ───────── */
  function toneSets() { return vibeData().items; }
  function toneById(id) { return vbById(id); }
  function ensureTone(cb) { if (cb) cb(); }
  function toneLvName(lv) { return t(lv === 0 ? 'vibeLvCasual' : lv === 1 ? 'vibeLvPolite' : 'vibeLvFormal'); }
  function toneLvSub(lv) { return t(lv === 0 ? 'vibeLvCasualSub' : lv === 1 ? 'vibeLvPoliteSub' : 'vibeLvFormalSub'); }
  function toneCatLabel(cid) { var c = vibeCat(cid); return (c ? c.icon : '🌡️') + ' ' + (c ? pickL(c, 'name') : cid); }
  function tqHash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function tqRng(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function tqShuffle(arr, rng) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1));
      var x = a[i]; a[i] = a[j]; a[j] = x;
    }
    return a;
  }
  function readTqDay() {
    var d = null;
    try { d = JSON.parse(store.get(LS_TQ) || 'null'); } catch (e) { d = null; }
    if (d && d.date === todayStr()) {
      return { date: d.date, count: Math.max(0, Number(d.count) || 0), correct: Math.max(0, Number(d.correct) || 0), best: Math.max(0, Number(d.best) || 0) };
    }
    return { date: todayStr(), count: 0, correct: 0, best: 0 };
  }
  function writeTqDay(d) { store.set(LS_TQ, JSON.stringify(d)); }
  function tqBuildQueue(practice) {
    var sets = toneSets();
    if (!sets.length) return [];
    var seedStr = todayStr() + (practice ? ':p' + Date.now() + Math.floor(Math.random() * 1e6) : '');
    var rng = tqRng(tqHash(seedStr));
    var idxs = [];
    for (var i = 0; i < sets.length; i++) idxs.push(i);
    idxs = tqShuffle(idxs, rng);
    var out = [];
    for (var k = 0; k < TQ_DAILY; k++) {
      var set = sets[idxs[k % idxs.length]];
      var mode = (k % 2 === 0) ? 'temp' : 'say';
      var target = Math.floor(rng() * 3) % 3;
      var opts = mode === 'say' ? tqShuffle([0, 1, 2], rng) : [0, 1, 2];
      out.push({ set: set, mode: mode, target: target, opts: opts, key: set.id + ':' + target });
    }
    return out;
  }
  function tqOptionLevel(q, i) { return q.mode === 'say' ? q.opts[i] : i; }
  function tqIsCorrect(q, i) { return tqOptionLevel(q, i) === q.target; }
  function tqSnapshot(q) {
    var part = (q.set.levels || [])[q.target] || {};
    return { id: 'vb:' + q.set.id + ':' + TONE_LEVELS[q.target], ko: part.t || '', rom: '', meaning: part.note || '', src: 'vibe' };
  }
  function openVibeLab() {
    ensureTone(function () { tqStart(false); });
  }
  function tqStart(practice) {
    if (!$('#srsModal').hidden) closeModal('srsModal');
    if (!$('#proModal').hidden) closeModal('proModal');
    stopLoop(true);
    var day = readTqDay();
    var pro = isPro();
    if (!pro && !practice && day.count >= TQ_DAILY) {
      tqState = { gated: true, practice: false, day: day };
    } else {
      var isPractice = !!practice || (pro && day.count >= TQ_DAILY);
      var queue = tqBuildQueue(isPractice);
      var startIdx = (!isPractice && day.count < TQ_DAILY) ? Math.min(day.count, Math.max(0, queue.length - 1)) : 0;
      tqState = {
        gated: false, practice: isPractice, queue: queue, idx: startIdx, picked: -1, answered: false,
        correct: (!isPractice ? day.correct : 0), saved: {}, done: false, day: day
      };
    }
    $('#vibeLabModal').hidden = false;
    document.body.classList.add('modal-open');
    renderTq();
    var c = $('#vibeLabModal .sheet-close');
    if (c) { try { c.focus({ preventScroll: true }); } catch (e) {} }
  }
  function tqPick(i) {
    if (!tqState || tqState.gated || tqState.done || tqState.answered) return;
    var q = tqState.queue[tqState.idx];
    if (!q || i < 0 || i > 2) return;
    var ok = tqIsCorrect(q, i);
    tqState.picked = i;
    tqState.answered = true;
    if (ok) tqState.correct += 1;
    if (!tqState.practice) {
      var day = readTqDay();
      day.count += 1;
      if (ok) day.correct += 1;
      writeTqDay(day);
      tqState.day = day;
    }
    if (!ok) srsAdd(tqSnapshot(q), { wrong: true, toast: t('tqWrongAdded') });
    renderTq();
  }
  function tqSaveSet() {
    if (!tqState || tqState.gated || tqState.done) return;
    var q = tqState.queue[tqState.idx];
    if (!q) return;
    srsAdd(tqSnapshot(q), { toast: t('tqSaveToast') });
    tqState.saved[q.key] = true;
    renderTq();
  }
  function tqNext() {
    if (!tqState || tqState.gated || tqState.done || !tqState.answered) return;
    if (tqState.idx + 1 < tqState.queue.length) {
      tqState.idx += 1; tqState.picked = -1; tqState.answered = false;
      renderTq();
      return;
    }
    tqState.done = true;
    if (!tqState.practice) {
      var day = readTqDay();
      day.best = Math.max(day.best, tqState.correct);
      writeTqDay(day);
      tqState.day = day;
    }
    if (tqState.correct >= tqState.queue.length) launchConfetti();
    questStep('quiz');
    renderTq();
  }
  function tqPracticeMore() {
    if (!isPro()) { openPro('tonequiz'); return; }
    tqStart(true);
  }
  function tqLevelBadge(lv) {
    return '<span class="tq-lv lv' + lv + '"><span aria-hidden="true">' + TONE_ICONS[lv] + '</span> ' + esc(toneLvName(lv)) +
      ' · <span class="notranslate" lang="it" translate="no">' + TONE_KO[lv] + '</span></span>';
  }
  function tqCompareRow(q, lv) {
    var cur = (q.set.levels || [])[lv] || {};
    var sent = esc(cur.t || '');
    var on = lv === q.target;
    return '<div class="tq-cmp-row lv' + lv + (on ? ' is-target' : '') + '">' +
      '<div class="tq-cmp-head">' + tqLevelBadge(lv) +
        '<span class="tq-mini-acts">' +
          '<button class="tone-mini-play" type="button" data-speak="' + sent + '" data-rate="1" aria-label="' + esc(t('listen') + ': ' + sent) + '">▶ 1.0x</button>' +
          '<button class="tone-mini-play" type="button" data-speak="' + sent + '" data-rate="0.8" aria-label="' + esc(t('slow') + ': ' + sent) + '">🐢 0.8x</button>' +
        '</span>' +
      '</div>' +
      '<p class="tq-cmp-ko notranslate" lang="it" translate="no">' + sent + '</p>' +
      '<p class="tq-cmp-en notranslate" lang="it" translate="no">' + esc(cur.note || '') + '</p>' +
    '</div>';
  }
  function renderTq() {
    var host = $('#tqStage');
    if (!host || !tqState) return;
    var st = tqState;
    if (st.gated) {
      host.innerHTML = '<div class="tq-gate">' +
        '<div class="tq-done-emoji" aria-hidden="true">🌡️</div>' +
        '<h3>' + esc(t('tqLimitTitle')) + '</h3>' +
        '<p>' + esc(t('tqLimitBody')) + '</p>' +
        '<button class="btn-primary" type="button" data-pro-open="tonequiz"><span aria-hidden="true">👑</span> MalPop Pro</button>' +
        '<button class="btn-secondary" type="button" data-close="vibeLabModal">' + esc(t('tqClose')) + '</button>' +
      '</div>';
      return;
    }
    if (st.done) {
      var total = st.queue.length;
      var pracLabel = t('tqPractice').replace(/\s*[（(]Pro[)）]\s*/, '');
      host.innerHTML = '<div class="tq-done">' +
        '<div class="tq-done-emoji" aria-hidden="true">🎉</div>' +
        '<h3>' + esc(t('tqDoneTitle')) + '</h3>' +
        '<p class="tq-score">' + esc(fmt(t('tqDoneScore'), { s: st.correct, n: total })) + '</p>' +
        '<p class="tq-best">' + esc(fmt(t('tqDoneBest'), { n: st.practice ? st.correct : (st.day.best || st.correct) })) + '</p>' +
        '<div class="tq-done-actions">' +
          '<button class="btn-primary" type="button" data-tq-practice="1">' + esc(pracLabel) + '</button>' +
          '<button class="btn-secondary" type="button" data-close="vibeLabModal">' + esc(t('tqClose')) + '</button>' +
        '</div>' +
      '</div>';
      return;
    }
    var q = st.queue[st.idx];
    if (!q) return;
    var set = q.set;
    var num = '#' + String(parseInt(String(set.id).split('-')[1], 10) || 0).padStart(3, '0');
    var sitEn = esc(set.scene || '');
    var html = '<div class="tq-top">' +
        '<span class="tq-prog" id="tqProgress">' + esc(fmt(t('tqProgress'), { i: st.idx + 1, n: st.queue.length })) + '</span>' +
        '<span class="tq-daily">' + esc(st.practice ? '👑 Pro' : fmt(t('tqDaily'), { n: st.day.count })) + '</span>' +
      '</div>' +
      '<div class="tq-sit">' +
        '<div class="tq-chips"><span class="chip pat-num">' + esc(num) + '</span><span class="chip sit-chip">' + esc(toneCatLabel(set.cat)) + '</span></div>' +
        '<p class="tq-sit-en tq-sit-main notranslate" lang="it" translate="no">' + sitEn + '</p>' +
      '</div>';
    var optsHTML = '';
    if (q.mode === 'temp') {
      var sent = (set.levels || [])[q.target] || {};
      var sentT = esc(sent.t || '');
      html += '<div class="tq-q">' +
        '<p class="tq-q-ask">' + esc(t('tqQTemp')) + '</p>' +
        '<p class="tq-q-ko notranslate" lang="it" translate="no">' + sentT + '</p>' +
        '<div class="tq-q-listen">' +
          '<button class="act act-primary" type="button" data-speak="' + sentT + '" data-rate="1">' + esc(t('listen')) + '</button>' +
          '<button class="act act-soft" type="button" data-speak="' + sentT + '" data-rate="0.8" aria-label="' + esc(t('slow')) + '">🐢 0.8x</button>' +
        '</div>' +
      '</div>';
      for (var i = 0; i < 3; i++) {
        var cls = 'tq-opt lv' + i;
        var mark = '';
        if (st.answered) {
          if (i === q.target) { cls += ' is-correct'; mark = '✓'; }
          else if (i === st.picked) { cls += ' is-wrong'; mark = '✕'; }
          else cls += ' is-dim';
        }
        optsHTML += '<button class="' + cls + '" type="button" data-tq-pick="' + i + '"' + (st.answered ? ' disabled' : '') + '>' +
          '<span class="tq-opt-ico" aria-hidden="true">' + TONE_ICONS[i] + '</span>' +
          '<span class="tq-opt-txt"><b>' + esc(toneLvName(i)) + '</b><small>' + esc(toneLvSub(i)) + '</small></span>' +
          '<span class="tq-opt-mark" aria-hidden="true">' + mark + '</span>' +
        '</button>';
      }
    } else {
      html += '<div class="tq-q">' +
        '<p class="tq-q-ask">' + esc(t('tqQPick')) + '</p>' +
        '<p class="tq-q-target">' + tqLevelBadge(q.target) + '</p>' +
      '</div>';
      for (var j = 0; j < 3; j++) {
        var lv = q.opts[j];
        var part = (set.levels || [])[lv] || {};
        var ocls = 'tq-opt tq-opt-say lv' + lv;
        var omark = '';
        if (st.answered) {
          if (lv === q.target) { ocls += ' is-correct'; omark = '✓'; }
          else if (j === st.picked) { ocls += ' is-wrong'; omark = '✕'; }
          else ocls += ' is-dim';
        }
        optsHTML += '<button class="' + ocls + '" type="button" data-tq-pick="' + j + '"' + (st.answered ? ' disabled' : '') + '>' +
          '<span class="tq-opt-ko notranslate" lang="it" translate="no">' + esc(part.t || '') + '</span>' +
          '<span class="tq-opt-mark" aria-hidden="true">' + omark + '</span>' +
        '</button>';
      }
    }
    html += '<div class="tq-opts" role="group" aria-label="' + esc(t('tqTitle')) + '">' + optsHTML + '</div>';
    if (st.answered) {
      var wasOk = st.picked >= 0 && tqIsCorrect(q, st.picked);
      var targetPart = (set.levels || [])[q.target] || {};
      var savedOn = !!st.saved[q.key] || srsHas(tqSnapshot(q).id);
      html += '<div class="tq-fb ' + (wasOk ? 'is-good' : 'is-bad') + '" id="tqFb" aria-live="polite">' +
        '<p class="tq-fb-head">' + esc(wasOk ? ('✅ ' + t('tqCorrect')) : ('💡 ' + t('tqWrong'))) + '</p>' +
        (wasOk ? '' : '<p class="tq-fb-answer"><b>' + esc(toneLvName(q.target)) + ' · ' + esc(TONE_KO[q.target]) + '</b> — <span class="notranslate" lang="it" translate="no">' + esc(targetPart.t || '') + '</span></p>') +
        '<div class="tq-why">' +
          '<span class="tq-why-tag">' + esc(t('tqWhy')) + '</span>' +
          '<p class="tq-why-line">' + esc(toneLvName(q.target)) + ' (' + esc(TONE_KO[q.target]) + ') — ' + esc(toneLvSub(q.target)) + '</p>' +
          '<p class="tq-why-note notranslate" lang="it" translate="no">' + esc(targetPart.note || '') + '</p>' +
        '</div>' +
      '</div>' +
      '<div class="tq-cmp">' + [0, 1, 2].map(function (lv) { return tqCompareRow(q, lv); }).join('') + '</div>' +
      '<div class="tq-actions">' +
        '<button class="act act-srs tq-save' + (savedOn ? ' is-added' : '') + '" type="button" data-tq-save="1" aria-pressed="' + (savedOn ? 'true' : 'false') + '">' + esc(savedOn ? t('tqSavedSet') : t('tqSaveSet')) + '</button>' +
        '<button class="btn-primary tq-next" type="button" data-tq-next="1">' + esc(st.idx + 1 >= st.queue.length ? t('tqSeeResult') : t('tqNext')) + '</button>' +
      '</div>';
    }
    host.innerHTML = html;
  }

  /* ── "+ Review" button markup reused on cards ── */
  function srsBtnHTML(id, cls) {
    var on = srsHas(id);
    return '<button class="' + (cls || 'act act-srs') + ' srs-add' + (on ? ' is-added' : '') + '" type="button" data-srs-add="' + esc(id) + '" aria-pressed="' + (on ? 'true' : 'false') + '" aria-label="' + esc(t('srsAddAria')) + '">' + esc(on ? t('srsAdded') : t('srsAdd')) + '</button>';
  }

  /* ═══════════════ QUIZ ═══════════════ */
  var LEVELS = [
    { id: 'lv1', n: 1, icon: '📚', tint: 'sky', nameKey: 'quizLv1Name', descKey: 'quizLv1Desc', kind: 'vocab' },
    { id: 'lv2', n: 2, icon: '☕', tint: 'coral', nameKey: 'quizLv2Name', descKey: 'quizLv2Desc', kind: 'cafe' },
    { id: 'lv3', n: 3, icon: '🧳', tint: 'sand', nameKey: 'quizLv3Name', descKey: 'quizLv3Desc', kind: 'travel' },
    { id: 'lv4', n: 4, icon: '🌍', tint: 'pink', nameKey: 'quizLv4Name', descKey: 'quizLv4Desc', kind: 'regional' },
    { id: 'lv5', n: 5, icon: '📖', tint: 'violet', nameKey: 'quizLv5Name', descKey: 'quizLv5Desc', kind: 'textbook' }
  ];
  var QN = 8;

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }
  function sample(arr, n) { return shuffle(arr).slice(0, n); }
  function loadQuizBest() {
    try { return JSON.parse(store.get(LS.quiz) || '{}') || {}; } catch (e) { return {}; }
  }
  function saveQuizBest(id, score, total) {
    var b = loadQuizBest();
    if (!b[id] || score > b[id].s) b[id] = { s: score, n: total };
    store.set(LS.quiz, JSON.stringify(b));
  }

  function phraseQuiz(pool) {
    var qs = [];
    var picks = sample(pool, QN);
    picks.forEach(function (it) {
      var cat = survCat(it.cat);
      var others = sample(pool.filter(function (x) { return x.id !== it.id && x.en !== it.en; }), 3);
      var opts = shuffle([it.en].concat(others.map(function (x) { return x.en; })));
      qs.push({
        big: '', bigSub: '', bigLang: '',
        prompt: t('quizPromptPhrase'),
        promptSub: (cat ? cat.icon + ' ' + pickL(cat, 'name') : '') + ' · ' + it.tip,
        options: opts.map(function (o) { return { main: o, sub: '', lang: 'en' }; }),
        correct: opts.indexOf(it.en),
        explain: it.en + ' — ' + it.tip,
        snap: { id: 's:' + it.id, ko: it.en, rom: '', meaning: it.tip, src: 'survival' }
      });
    });
    return qs;
  }

  function buildQuiz(level) {
    var kind = level.kind;
    var qs = [];
    if (kind === 'vocab') {
      var all = vocabData().items;
      var picks = sample(all, QN);
      picks.forEach(function (it, i) {
        if (i % 2 === 0) {
          var others = sample(all.filter(function (x) { return x.id !== it.id && vocMeaning(x) !== vocMeaning(it); }), 3);
          var mOpts = shuffle([vocMeaning(it)].concat(others.map(vocMeaning)));
          qs.push({
            big: it.w, bigSub: it.say, bigLang: 'en',
            prompt: t('quizPromptMeaning'), promptSub: it.tip,
            options: mOpts.map(function (o) { return { main: o, sub: '' }; }),
            correct: mOpts.indexOf(vocMeaning(it)),
            explain: it.w + ' (' + it.say + ') = ' + vocMeaning(it),
            snap: { id: 'v:' + it.id, ko: it.w, rom: it.say, meaning: vocMeaning(it), src: 'vocab' }
          });
        } else {
          var wOthers = sample(all.filter(function (x) { return x.id !== it.id && x.w !== it.w; }), 3);
          var wOpts = shuffle([it.w].concat(wOthers.map(function (x) { return x.w; })));
          qs.push({
            big: '', bigSub: '', bigLang: '',
            prompt: fmt('quizPromptWord', { m: vocMeaning(it) }), promptSub: '',
            options: wOpts.map(function (o) { return { main: o, sub: '', lang: 'en' }; }),
            correct: wOpts.indexOf(it.w),
            explain: it.w + ' (' + it.say + ') = ' + vocMeaning(it),
            snap: { id: 'v:' + it.id, ko: it.w, rom: it.say, meaning: vocMeaning(it), src: 'vocab' }
          });
        }
      });
      return qs;
    }
    if (kind === 'cafe' || kind === 'travel') {
      var catIds = kind === 'cafe' ? ['cafe', 'restaurant', 'shopping'] : ['airport', 'immigration', 'hotel', 'taxi', 'emergency'];
      var pool = survival().items.filter(function (x) { return catIds.indexOf(x.cat) !== -1; });
      return phraseQuiz(pool);
    }
    if (kind === 'regional') {
      var rItems = regionalData().items;
      var rPicks = sample(rItems, QN);
      rPicks.forEach(function (it) {
        var reg = regionalRegion(it.region);
        var same = rItems.filter(function (x) { return x.region === it.region && x.id !== it.id && x.other !== it.other; });
        var others = sample(same, 3);
        var rOpts = shuffle([it.other].concat(others.map(function (x) { return x.other; })));
        qs.push({
          big: it.us, bigSub: it.scene, bigLang: 'en',
          prompt: fmt('quizPromptRegional', { r: reg ? pickL(reg, 'name') : it.region }), promptSub: '',
          options: rOpts.map(function (o) { return { main: o, sub: '', lang: 'en' }; }),
          correct: rOpts.indexOf(it.other),
          explain: it.other + ' — ' + it.note,
          snap: { id: 'rg:' + it.id, ko: it.other, rom: '', meaning: it.us + ' — ' + it.note, src: 'regional' }
        });
      });
      return qs;
    }
    if (kind === 'textbook') {
      var aItems = textbookData().items;
      var aPicks = sample(aItems, QN);
      aPicks.forEach(function (it) {
        var others = sample(aItems.filter(function (x) { return x.id !== it.id && x.real !== it.real; }), 3);
        var tOpts = shuffle([it.real].concat(others.map(function (x) { return x.real; })));
        qs.push({
          big: it.textbook, bigSub: it.scene, bigLang: 'en',
          prompt: t('quizPromptTextbook'), promptSub: '',
          options: tOpts.map(function (o) { return { main: o, sub: '', lang: 'en' }; }),
          correct: tOpts.indexOf(it.real),
          explain: it.real + ' — ' + it.note,
          snap: { id: 'tb:' + it.id, ko: it.real, rom: '', meaning: it.textbook + ' (textbook) — ' + it.note, src: 'textbook' }
        });
      });
      return qs;
    }
    return qs;
  }

  function renderQuiz() {
    if (!$('#panel-quiz')) return;
    var view = state.quiz.view;
    var lvBox = $('#quizLevels'), playBox = $('#quizPlay'), resBox = $('#quizResult');
    if (lvBox) lvBox.hidden = view !== 'levels';
    if (playBox) playBox.hidden = view !== 'play';
    if (resBox) resBox.hidden = view !== 'result';
    if (view === 'levels') renderQuizLevels();
    else if (view === 'play') renderQuizQuestion();
    else renderQuizResult();
  }
  function renderQuizLevels() {
    var box = $('#quizLevels');
    if (!box) return;
    var best = loadQuizBest();
    var html = '<div class="panel-head"><h2>' + esc(t('quizTitle')) + '</h2><p>' + esc(t('quizSub')) + '</p></div><div class="quiz-levels">';
    LEVELS.forEach(function (lv) {
      var b = best[lv.id];
      html += '<button class="quiz-lv ql-' + lv.tint + '" type="button" data-quiz-start="' + lv.id + '">' +
        '<span class="ql-ico">' + lv.icon + '</span>' +
        '<span class="ql-main">' +
          '<span class="ql-top"><span class="ql-badge">' + esc(fmt('quizLvBadge', { n: lv.n })) + '</span>' +
          '<span class="ql-best' + (b ? ' is-done' : '') + '">' + (b ? esc(fmt('quizBest', { s: b.s, n: b.n })) : esc(t('quizNoBest'))) + '</span></span>' +
          '<b class="ql-name">' + esc(t(lv.nameKey)) + '</b>' +
          '<small class="ql-desc">' + esc(t(lv.descKey)) + '</small>' +
        '</span>' +
        '<span class="ql-go" aria-hidden="true">›</span>' +
      '</button>';
    });
    html += '</div>';
    box.innerHTML = html;
  }

  function startQuiz(levelId) {
    if (!vocabReady()) { loadVocabChunks(function () { startQuiz(levelId); }); return; }
    var lv = null;
    LEVELS.forEach(function (x) { if (x.id === levelId) lv = x; });
    if (!lv) return;
    state.quiz.view = 'play';
    state.quiz.level = lv.id;
    state.quiz.qs = buildQuiz(lv);
    state.quiz.idx = 0;
    state.quiz.score = 0;
    state.quiz.answered = false;
    state.quiz.chosen = -1;
    renderQuiz();
  }

  function renderQuizQuestion() {
    var box = $('#quizPlay');
    if (!box) return;
    var lv = null;
    LEVELS.forEach(function (x) { if (x.id === state.quiz.level) lv = x; });
    var q = state.quiz.qs[state.quiz.idx];
    if (!lv || !q) { state.quiz.view = 'levels'; renderQuiz(); return; }
    var total = state.quiz.qs.length;
    var pct = Math.round((state.quiz.idx / total) * 100);
    var keys = ['A', 'B', 'C', 'D'];
    var html = '<div class="qz-top">' +
      '<button class="qz-back" type="button" data-quiz-back aria-label="Back">←</button>' +
      '<span class="qz-badge ql-' + lv.tint + '">' + lv.icon + ' ' + esc(fmt('quizLvBadge', { n: lv.n })) + ' · ' + esc(t(lv.nameKey)) + '</span>' +
      '<span class="qz-score">' + esc(fmt('quizScore', { s: state.quiz.score })) + '</span>' +
    '</div>' +
    '<div class="qz-progress"><span style="width:' + pct + '%"></span></div>' +
    '<div class="qz-meta"><span>' + esc(fmt('quizQof', { i: state.quiz.idx + 1, n: total })) + '</span></div>' +
    '<section class="qz-card">' +
      (q.big ? '<div class="qz-big notranslate" lang="it" translate="no">' + esc(q.big) + '</div>' : '') +
      (q.bigSub ? (q.bigLang === 'en'
          ? '<div class="qz-bigsub notranslate" lang="it" translate="no">' + esc(q.bigSub) + '</div>'
          : '<div class="qz-bigsub" lang="' + esc(state.lang) + '">' + esc(q.bigSub) + '</div>') : '') +
      '<p class="qz-prompt">' + esc(q.prompt) + '</p>' +
      (q.promptSub ? '<p class="qz-promptsub">' + esc(q.promptSub) + '</p>' : '') +
      '<div class="qz-opts">' +
        q.options.map(function (o, i) {
          var cls = 'qz-opt';
          if (state.quiz.answered) {
            if (i === q.correct) cls += ' is-correct';
            else if (i === state.quiz.chosen) cls += ' is-wrong';
            else cls += ' is-dim';
          }
          return '<button class="' + cls + '" type="button" data-qz-opt="' + i + '"' + (state.quiz.answered ? ' disabled' : '') + '>' +
            '<span class="qz-key">' + keys[i] + '</span>' +
            '<span class="qz-opt-main' + (o.lang ? ' notranslate" lang="it" translate="no' : '') + '">' + esc(o.main) + '</span>' +
            (o.sub ? '<span class="qz-opt-sub">' + esc(o.sub) + '</span>' : '') +
          '</button>';
        }).join('') +
      '</div>' +
    '</section>';
    if (state.quiz.answered) {
      var ok = state.quiz.chosen === q.correct;
      html += '<div class="qz-feedback ' + (ok ? 'is-ok' : 'is-no') + '">' +
        '<b>' + esc(ok ? t('quizCorrect') : t('quizWrong')) + '</b>' +
        '<p class="notranslate" lang="it" translate="no">' + esc(q.explain) + '</p>' +
        '<button class="btn-primary qz-next" type="button" data-quiz-next>' + esc(state.quiz.idx + 1 >= total ? t('quizSeeResult') : t('quizNext')) + '</button>' +
      '</div>';
    } else {
      html += '<div class="qz-feedback qz-feedback-empty" aria-hidden="true"></div>';
    }
    box.innerHTML = html;
  }

  function quizRank(ratio) {
    if (ratio >= 1) return { emoji: '🏆', text: t('quizRankPerfect') };
    if (ratio >= 0.75) return { emoji: '🌟', text: t('quizRankGreat') };
    if (ratio >= 0.5) return { emoji: '🧳', text: t('quizRankGood') };
    return { emoji: '🌱', text: t('quizRankLow') };
  }
  function quizMsg(ratio) {
    if (ratio >= 1) return t('quizResultPerfect');
    if (ratio >= 0.75) return t('quizResultGreat');
    if (ratio >= 0.5) return t('quizResultGood');
    return t('quizResultTry');
  }

  function renderQuizResult() {
    var box = $('#quizResult');
    if (!box) return;
    var lv = null;
    LEVELS.forEach(function (x) { if (x.id === state.quiz.level) lv = x; });
    if (!lv) return;
    var total = state.quiz.qs.length;
    var score = state.quiz.score;
    var ratio = total ? score / total : 0;
    var rank = quizRank(ratio);
    var idx = LEVELS.indexOf(lv);
    var next = idx < LEVELS.length - 1 ? LEVELS[idx + 1] : null;
    var dots = '';
    for (var i = 0; i < total; i++) dots += '<span class="qz-dot' + (i < score ? ' is-on' : '') + '"></span>';
    box.innerHTML = '<div class="panel-head"><h2>' + esc(t('quizResultTitle')) + '</h2></div>' +
      '<section class="qz-rescard ql-' + lv.tint + '">' +
        '<div class="qz-res-emoji">' + rank.emoji + '</div>' +
        '<div class="qz-res-rank">' + esc(rank.text) + '</div>' +
        '<div class="qz-res-level">' + lv.icon + ' ' + esc(fmt('quizLvBadge', { n: lv.n })) + ' · ' + esc(t(lv.nameKey)) + '</div>' +
        '<div class="qz-res-score">' + esc(fmt('quizResultScore', { s: score, n: total })) + '</div>' +
        '<div class="qz-dots">' + dots + '</div>' +
        '<p class="qz-res-msg">' + esc(quizMsg(ratio)) + '</p>' +
      '</section>' +
      '<div class="qz-res-acts">' +
        '<button class="btn-primary big" type="button" data-quiz-share>📤 ' + esc(t('quizShare')) + '</button>' +
        '<button class="btn-ghost big" type="button" data-quiz-start="' + lv.id + '">🔄 ' + esc(t('quizPlayAgain')) + '</button>' +
        (next ? '<button class="btn-ghost big" type="button" data-quiz-start="' + next.id + '">' + esc(t('quizNextLevel')) + '</button>' : '') +
        '<button class="btn-ghost big" type="button" data-quiz-back>' + esc(t('quizAllLevels')) + '</button>' +
      '</div>';
  }

  function shareResult() {
    var lv = null;
    LEVELS.forEach(function (x) { if (x.id === state.quiz.level) lv = x; });
    if (!lv) return;
    var total = state.quiz.qs.length;
    var score = state.quiz.score;
    var ratio = total ? score / total : 0;
    var rank = quizRank(ratio);
    var text = '🇮🇹 ' + t('quizShareTitle') + '\n' +
      fmt('quizShareLine', { lv: fmt('quizLvBadge', { n: lv.n }), name: t(lv.nameKey), s: score, n: total }) + '\n' +
      rank.emoji + ' ' + rank.text;
    function copied() { showToast(t('quizShareCopied')); }
    try {
      if (navigator.share) {
        navigator.share({ title: t('quizShareTitle'), text: text }).catch(function () {});
        return;
      }
    } catch (e) {}
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(copied, function () { fallbackCopy(text); });
        return;
      }
    } catch (e) {}
    fallbackCopy(text);
  }
  function fallbackCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.top = '-1000px';
      document.body.appendChild(ta); ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast(t('quizShareCopied'));
    } catch (e) {}
  }

  /* ═══════════════ 🔍 GLOBAL INSTANT SEARCH (all tabs at once) ═══════════════ */
  var GS_ORDER = ['pron', 'vocab', 'vibe', 'rizz', 'patterns', 'survival', 'regional', 'textbook', 'business', 'humor', 'literal', 'connectors'];
  var GS_BADGE = { pron: 'gsPron', vocab: 'gsVocab', vibe: 'gsVibe', rizz: 'gsRizz', patterns: 'gsPatterns', survival: 'gsSurvival', regional: 'gsRegional', textbook: 'gsTextbook', business: 'gsBusiness', humor: 'gsHumor', literal: 'gsLiteral', connectors: 'gsConnectors' };
  var GS_TAB = { pron: 'pron', vocab: 'vocab', vibe: 'vibe', rizz: 'vibe', patterns: 'patterns', survival: 'survival', regional: 'regional', textbook: 'textbook', business: 'business', humor: 'humor', literal: 'literal', connectors: 'connectors' };
  var gsCache = null, gsFp = '';
  function gsFingerprint() {
    function n(fn) { try { var d = fn(); return d && d.items ? d.items.length : 0; } catch (e) { return 0; } }
    var V = window.MALPOP_IT_VOCAB || {};
    return [n(pronData), n(vocabData), (V.counts && V.counts.total) || 0, n(vibeData), n(rizzData), n(patternsData), n(survival), n(regionalData), n(textbookData), n(businessData), n(humorData), n(literalData), n(connectorsData)].join('|');
  }
  function gsRefresh() { gsCache = null; gsFp = ''; return gsIndex(); }
  function gsL(obj, base) {
    if (!obj) return '';
    var out = [];
    for (var i = 0; i < LANGS.length; i++) { var v = obj[base + '_' + LANGS[i]]; if (v) out.push(v); }
    return out.join(' ');
  }
  function gsIndex() {
    var fp = gsFingerprint();
    if (gsCache && gsFp === fp) return gsCache;
    var idx = [];
    function add(key, id, main, py, meaning, speak, lang, extra) {
      idx.push({ key: key, id: id, main: main || '', pinyin: py || '', meaning: meaning || '', speak: speak || main || '', lang: lang || 'it-IT',
                 hay: norm([main || '', py || '', meaning || '', extra || ''].join(' ')) });
    }
    pronData().items.forEach(function (it) {
      var g = pronGroup(it.g);
      add('pron', it.id, it.head, it.say, it.tip, it.head.split(' · ')[0], 'it-IT', it.ipa + ' ' + it.tip + ' ' + it.ex.join(' ') + ' ' + (g ? gsL(g, 'name') : ''));
    });
    vocabData().items.forEach(function (it) {
      var c = vocCat(it.cat);
      add('vocab', it.id, it.w, it.say, vocMeaning(it), it.w, 'it-IT',
          gsL(it, 'm') + ' ' + it.ex + ' ' + it.tip + ' ' + it.pos + ' ' + (c ? gsL(c, 'name') : ''));
    });
    vibeData().items.forEach(function (it) {
      var c = vibeCat(it.cat), L = it.levels[1] || it.levels[0];
      var extra = it.scene + ' ' + (c ? gsL(c, 'name') : '') + ' ' + it.levels.map(function (x) { return x.t + ' ' + x.note; }).join(' ');
      add('vibe', it.id, L.t, '', L.note, L.t, 'it-IT', extra);
    });
    rizzData().items.forEach(function (it) {
      var g = rizzGroup(it.group);
      add('rizz', it.id, it.line, '', it.use, it.line, 'it-IT', it.use + ' ' + (g ? gsL(g, 'name') : ''));
    });
    patternsData().items.forEach(function (it) {
      var lv = patLevel(it.level), e0 = (it.ex && it.ex[0]) || { h: it.formula, n: it.nuance };
      var extra = it.formula + ' ' + it.slot + ' ' + it.nuance + ' ' + (lv ? gsL(lv, 'name') : '') + ' ' +
        (it.ex || []).map(function (e) { return e.h + ' ' + e.n; }).join(' ');
      add('patterns', it.id, e0.h, '', e0.n, e0.h, 'it-IT', extra);
    });
    survival().items.forEach(function (it) {
      var c = survCat(it.cat);
      add('survival', it.id, it.en, '', it.tip, it.en, 'it-IT', it.tip + ' ' + (c ? gsL(c, 'name') : ''));
    });
    regionalData().items.forEach(function (it) {
      var r = regionalRegion(it.region);
      add('regional', it.id, it.us, '', it.other, it.us, 'it-IT',
          it.other + ' ' + it.scene + ' ' + it.note + ' ' + (r ? gsL(r, 'name') : ''));
    });
    textbookData().items.forEach(function (it) {
      add('textbook', it.id, it.real, '', it.textbook, it.real, 'it-IT', it.textbook + ' ' + it.scene + ' ' + it.note);
    });
    businessData().items.forEach(function (it) {
      var c = bizCat(it.cat);
      add('business', it.id, it.en, '', it.tip, it.en, 'it-IT', it.tip + ' ' + (c ? gsL(c, 'name') : ''));
    });
    humorData().items.forEach(function (it) {
      var c = humCat(it.cat);
      add('humor', it.id, it.en, '', it.real, it.en, 'it-IT', it.literal + ' ' + it.real + ' ' + it.nunchi + ' ' + (c ? gsL(c, 'name') : ''));
    });
    literalData().items.forEach(function (it) {
      var c = litCat(it.cat);
      add('literal', it.id, it.right, '', it.wrong + ' → ' + it.why, it.right, 'it-IT', it.wrong + ' ' + it.meaning + ' ' + it.why + ' ' + (c ? gsL(c, 'name') : ''));
    });
    connectorsData().items.forEach(function (it) {
      var c = connCat(it.cat);
      add('connectors', it.id, it.en, '', connEasyText(it), it.ex, 'it-IT', it.ex + ' ' + it.easy + ' ' + (it.ko || '') + ' ' + (c ? gsL(c, 'name') : ''));
    });
    gsCache = idx; gsFp = fp;
    return idx;
  }
  function gsRender() {
    var box = $('#gsResults'), meta = $('#gsMeta');
    if (!box) return;
    var q = norm(state.gsQuery);
    if (!q) {
      box.innerHTML = '<p class="gs-empty">' + esc(t('gsearchStart')) + '</p>';
      if (meta) meta.textContent = '';
      return;
    }
    var idx = gsIndex(), hits = [];
    for (var i = 0; i < idx.length; i++) if (idx[i].hay.indexOf(q) !== -1) hits.push(idx[i]);
    if (meta) meta.textContent = hits.length ? fmt('gsearchHint', { n: hits.length }) : '';
    if (!hits.length) { box.innerHTML = '<p class="gs-empty">' + esc(t('gsearchEmpty')) + '</p>'; return; }
    box.innerHTML = GS_ORDER.map(function (key) {
      var items = hits.filter(function (h) { return h.key === key; });
      if (!items.length) return '';
      var show = items.slice(0, 10);
      return '<section class="gs-group" data-gs-group="' + esc(key) + '">' +
        '<div class="gs-ghead"><span class="gs-badge gs-' + esc(key) + '">' + esc(t(GS_BADGE[key])) + '</span><span class="gs-gcount">' + items.length + '</span></div>' +
        show.map(function (h) {
          return '<div class="gs-item" data-id="' + esc(h.id) + '" data-gs-key="' + esc(h.key) + '">' +
            '<div class="gs-main">' +
              '<div class="gs-zh notranslate" lang="it" translate="no">' + esc(h.main) + '</div>' +
              (h.pinyin ? '<div class="gs-py notranslate" translate="no">' + esc(h.pinyin) + '</div>' : '') +
              '<div class="gs-mean notranslate" translate="no">' + esc(h.meaning) + '</div>' +
            '</div>' +
            '<div class="gs-acts">' +
              '<button class="gs-act" type="button" data-speak="' + esc(h.speak) + '" data-lang="' + esc(h.lang) + '" data-rate="1" data-pulse="1" aria-label="' + esc(t('listen')) + '">🔊</button>' +
              '<button class="gs-act gs-slow" type="button" data-speak="' + esc(h.speak) + '" data-lang="' + esc(h.lang) + '" data-rate="0.8" data-pulse="1" aria-label="' + esc(t('slow')) + '">🐢</button>' +
              '<button class="gs-go" type="button" data-gsearch-go="' + esc(h.key) + '">' + esc(t('gsearchGo')) + ' ›</button>' +
            '</div>' +
          '</div>';
        }).join('') +
        (items.length > show.length ? '<p class="gs-more">+' + (items.length - show.length) + ' …</p>' : '') +
      '</section>';
    }).join('');
  }
  function openGSearch() {
    var m = $('#gSearchModal');
    if (!m) return;
    m.hidden = false;
    document.body.classList.add('modal-open');
    updateMicUI();
    gsRender();
    loadVocabChunks(function () { gsRender(); });
    ['patx', 'biz', 'hum', 'lit', 'con', 'survx'].forEach(function (k) {
      ensureData(k, function () { if ($('#gSearchModal') && !$('#gSearchModal').hidden) gsRender(); });
    });
    var inp = $('#gSearchInput');
    if (inp) { try { inp.focus(); } catch (e) {} }
  }
  function closeGSearch() {
    var m = $('#gSearchModal');
    if (!m || m.hidden) return;
    m.hidden = true;
    if ($('#proModal').hidden && ($('#srsModal') ? $('#srsModal').hidden : true) && ($('#vibeLabModal') ? $('#vibeLabModal').hidden : true)) document.body.classList.remove('modal-open');
  }
  function gsJump(key) {
    closeGSearch();
    if (key === 'rizz') state.vibeMode = 'rizz';
    if (key === 'vocab') { state.vocCat = 'all'; state.vocQuery = ''; state.vocPage = 1; }
    else if (key === 'survival') { state.survCat = 'all'; state.survQuery = ''; state.survPage = 1; }
    else if (key === 'patterns') { state.patLevel = 'all'; state.patQuery = ''; state.patPage = 1; }
    else if (key === 'regional') { state.dialRegion = 'all'; state.dialOpen = null; }
    else if (key === 'pron') { state.prFilter = 'all'; }
    else if (key === 'vibe' || key === 'rizz') { state.vibeCat = 'all'; state.vibePage = 1; state.rizzGroup = 'all'; state.rizzPage = 1; }
    else if (key === 'business') { state.bzCat = 'all'; state.bzPage = 1; }
    else if (key === 'humor') { state.hmCat = 'all'; state.hmPage = 1; }
    else if (key === 'literal') { state.ltCat = 'all'; state.ltPage = 1; }
    else if (key === 'connectors') { state.gwCat = 'all'; state.gwPage = 1; }
    selectTab(GS_TAB[key] || key);
    window.scrollTo(0, 0);
  }


  /* ═══════════════ v1.1 · 🎙️ Pro mic voice search + 🎧 Hands-free audio loop ═══════════════ */
  var MIC_LOCALES = { en: 'en-US', ko: 'ko-KR', ja: 'ja-JP', zh: 'zh-CN', es: 'es-ES', vi: 'vi-VN', th: 'th-TH', fr: 'fr-FR', de: 'de-DE', pt: 'pt-BR' };
  var micState = { rec: null, active: false };
  function micLocale() { return MIC_LOCALES[state.lang] || 'en-US'; }
  function micSupported() { return !!(window.SpeechRecognition || window.webkitSpeechRecognition); }
  function updateMicUI() {
    var b = $('#micBtn');
    if (!b) return;
    var pro = isPro();
    b.classList.toggle('is-on', micState.active);
    b.classList.toggle('is-pro', pro);
    b.setAttribute('aria-pressed', micState.active ? 'true' : 'false');
    b.setAttribute('aria-label', micState.active ? t('micStopAria') : t('micAria'));
    var lock = $('#micLock');
    if (lock) lock.hidden = pro;
    var st = $('#micStatus');
    if (st) {
      st.textContent = micState.active ? t('micListening') : t('micHint');
      st.classList.toggle('is-live', micState.active);
    }
  }
  function stopMic() {
    try { if (micState.rec) micState.rec.stop(); } catch (e) {}
    micState.active = false; micState.rec = null; updateMicUI();
  }
  function toggleMic() {
    if (!isPro()) { openPro('mic'); return; }
    if (micState.active) { stopMic(); return; }
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { showToast(t('micUnsupported')); return; }
    var rec;
    try { rec = new SR(); } catch (e) { showToast(t('micUnsupported')); return; }
    rec.lang = micLocale();
    rec.interimResults = false;
    rec.continuous = false;
    rec.maxAlternatives = 1;
    rec.onresult = function (ev) {
      var txt = '';
      try { txt = String(ev.results[0][0].transcript || '').trim(); } catch (e) {}
      if (!txt) { showToast(t('micNoSpeech')); return; }
      var inp = $('#gSearchInput');
      if (inp) inp.value = txt;
      state.gsQuery = txt;
      gsRender();
      showToast(fmt('micResultToast', { q: txt }));
    };
    rec.onerror = function (ev) {
      var err = ev && ev.error;
      if (err === 'not-allowed' || err === 'service-not-allowed') showToast(t('micDenied'));
      else if (err === 'no-speech') showToast(t('micNoSpeech'));
      else if (err === 'aborted') {}
      else showToast(t('micError'));
      micState.active = false; micState.rec = null; updateMicUI();
    };
    rec.onend = function () { micState.active = false; micState.rec = null; updateMicUI(); };
    micState.rec = rec; micState.active = true; updateMicUI();
    try { rec.start(); } catch (e) { showToast(t('micError')); micState.active = false; micState.rec = null; updateMicUI(); }
  }

  /* 🎧 Hands-free audio loop — EN 1.0x → 0.8s → meaning → 0.8s → EN 0.8x → next …
     Free: 3-item taste, then the Pro sheet opens. Pro: unlimited. Bottom mini player bar. */
  var HF_GAP = 800;
  var HF_TRIAL = 3;
  var hf = { active: false, token: 0, timer: 0, list: [], idx: 0, kind: '', trial: false };
  function hfList(kind) {
    if (kind === 'vocab') {
      return vocFiltered().map(function (it) { return { main: it.w, en: it.ex, mean: vocMeaning(it), meaningLang: micLocale() }; });
    }
    if (kind === 'survival') {
      return survFiltered().map(function (it) { return { main: it.en, en: it.en, mean: it.tip, meaningLang: 'en-US' }; });
    }
    if (kind === 'patterns') {
      return patFiltered().map(function (it) {
        var e = (it.ex && it.ex[0]) ? it.ex[0].h : it.formula;
        return { main: e, en: e, mean: it.nuance, meaningLang: 'it-IT' };
      });
    }
    if (kind === 'business') {
      return bizFiltered().map(function (it) { return { main: it.en, en: it.en, mean: it.tip, meaningLang: 'it-IT' }; });
    }
    if (kind === 'humor') {
      return humFiltered().map(function (it) { return { main: it.en, en: it.en, mean: it.literal + ' → ' + it.real, meaningLang: 'it-IT' }; });
    }
    if (kind === 'literal') {
      return litFiltered().map(function (it) { return { main: it.right, en: it.right, mean: it.why, meaningLang: 'it-IT' }; });
    }
    if (kind === 'connectors') {
      return connFiltered().map(function (it) { return { main: it.ex, en: it.ex, mean: it.en + '. ' + it.easy, meaningLang: 'it-IT' }; });
    }
    return [];
  }
  function hfUpdateBar() {
    var bar = $('#hfBar');
    if (!bar) return;
    if (!hf.active) { bar.hidden = true; return; }
    bar.hidden = false;
    var cur = hf.list[hf.idx];
    var now = $('#hfNow'), meta = $('#hfMeta');
    if (now) now.textContent = cur ? cur.en : '';
    if (meta) meta.textContent = fmt('handsfreeNow', { i: Math.min(hf.idx + 1, hf.list.length), n: hf.list.length }) + (hf.trial ? ' · ' + HF_TRIAL + ' ' + t('sample') : '');
    var nb = $('#hfNextBtn'), sb2 = $('#hfStopBtn');
    if (nb) nb.setAttribute('aria-label', t('handsfreeNextAria'));
    if (sb2) sb2.setAttribute('aria-label', t('handsfreeCloseAria'));
  }
  function stopHandsfree(silent) {
    hf.token++;
    hf.active = false;
    if (hf.timer) { window.clearTimeout(hf.timer); hf.timer = 0; }
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
    hfUpdateBar();
    $$('[data-handsfree]').forEach(function (b) { b.classList.remove('is-on'); b.setAttribute('aria-pressed', 'false'); });
  }
  function hfSpeak(text, rate, lang, token) {
    if (hf.token !== token || !text) return;
    if (!loopSupported()) return;
    try {
      var u = new window.SpeechSynthesisUtterance(String(text));
      u.lang = lang || 'it-IT'; u.rate = rate; u.pitch = 1;
      applyVoice(u, u.lang);
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }
  function hfStep(token) {
    if (hf.token !== token || !hf.active) return;
    var cur = hf.list[hf.idx];
    if (!cur) { hfFinish(); return; }
    hfUpdateBar();
    var wait = function (ms, fn) { hf.timer = window.setTimeout(function () { if (hf.token === token && hf.active) fn(); }, ms); };
    var dur = function (text, rate) { return Math.max(900, Math.min(9000, String(text).length * 55 / rate)); };
    hfSpeak(cur.en, 1, 'it-IT', token);
    wait(dur(cur.en, 1) + HF_GAP, function () {
      hfSpeak(cur.mean, 1, cur.meaningLang || 'en-US', token);
      wait(dur(cur.mean, 1) + HF_GAP, function () {
        hfSpeak(cur.en, 0.8, 'it-IT', token);
        wait(dur(cur.en, 0.8) + 250, function () {
          hf.idx++;
          hfNext(token);
        });
      });
    });
  }
  function hfNext(token) {
    if (hf.token !== token || !hf.active) return;
    if (hf.idx >= hf.list.length) { hfFinish(); return; }
    if (hf.trial && hf.idx >= HF_TRIAL) { hfTrialEnd(); return; }
    hfStep(token);
  }
  function hfFinish() {
    stopHandsfree(true);
    showToast(t('handsfreeDone'));
  }
  function hfTrialEnd() {
    stopHandsfree(true);
    showToast(t('handsfreeTrialToast'));
    openPro('handsfree');
  }
  function startHandsfree(kind) {
    if (hf.active && hf.kind === kind) { stopHandsfree(); return; }
    if (kind === 'vocab' && !vocabReady()) {
      loadVocabChunks(function () { startHandsfree(kind); });
      return;
    }
    var hfNeed = { patterns: 'patx', business: 'biz', humor: 'hum', literal: 'lit', connectors: 'con', survival: 'survx' }[kind];
    if (hfNeed && !lazyReady(hfNeed)) { ensureData(hfNeed, function () { startHandsfree(kind); }); return; }
    stopLoop(true);
    stopHandsfree(true);
    var list = hfList(kind);
    if (!list.length) { showToast(t('handsfreeEmpty')); return; }
    if (!loopSupported()) { showToast(t('ttsUnsupported')); return; }
    var token = ++hf.token;
    hf.active = true; hf.kind = kind; hf.list = list; hf.idx = 0; hf.trial = !isPro();
    $$('[data-handsfree]').forEach(function (b) { b.classList.remove('is-on'); b.setAttribute('aria-pressed', 'false'); });
    var btn = $('[data-handsfree="' + kind + '"]');
    if (btn) { btn.classList.add('is-on'); btn.setAttribute('aria-pressed', 'true'); }
    questStep('listen');
    hfStep(token);
  }
  function hfSkip() {
    if (!hf.active) return;
    var token = hf.token;
    if (hf.timer) { window.clearTimeout(hf.timer); hf.timer = 0; }
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
    hf.idx++;
    hfNext(token);
  }
  function handsfreeState() { return { active: hf.active, kind: hf.kind, idx: hf.idx, total: hf.list.length, trial: hf.trial }; }

  /* ═══════════════ Modals, Pro & toast ═══════════════ */
  var proReason = null;
  var REASON_KEY = { survival: 'proNoteSurvival', regional: 'proNoteRegional', textbook: 'proNoteTextbook', patterns: 'proNotePatterns', vocab: 'proNoteVocab', vibe: 'proNoteVibe', rizz: 'proNoteRizz', generic: 'proNoteGeneric', srs: 'proNoteSrs', tonequiz: 'proNoteToneQuiz', mic: 'proNoteMic', handsfree: 'proNoteHandsfree', business: 'proNoteBusiness', humor: 'proNoteHumor', literal: 'proNoteLiteral', connectors: 'proNoteConnectors' };
  function syncModalOpen() {
    var any = false;
    ['#proModal', '#gSearchModal', '#srsModal', '#vibeLabModal'].forEach(function (sel) {
      var m = $(sel);
      if (m && !m.hidden) any = true;
    });
    document.body.classList.toggle('modal-open', any);
  }
  function closeModal(id) {
    var m = document.getElementById(id);
    if (!m || m.hidden) return;
    m.hidden = true;
    syncModalOpen();
  }
  function updateProView() {
    var note = $('#proNote');
    if (note) note.textContent = t(REASON_KEY[proReason] || 'proNoteGeneric');
    updateProPill();
  }
  function openPro(reason) {
    proReason = reason || null;
    $('#proModal').hidden = false;
    document.body.classList.add('modal-open');
    updateProView();
    var c = $('#proModal .sheet-close');
    if (c) { try { c.focus({ preventScroll: true }); } catch (e) {} }
  }
  function closePro() { closeModal('proModal'); }

  var toastTimer = null;
  function showToast(msg) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { el.classList.remove('show'); }, 2400);
  }
  function launchConfetti() {
    try {
      var layer = document.createElement('div');
      layer.className = 'confetti-layer';
      layer.setAttribute('aria-hidden', 'true');
      var em = ['🎉', '✨', '🔥', '⭐', '🎊'];
      var h = '';
      for (var i = 0; i < 18; i++) {
        h += '<span style="left:' + (Math.random() * 100).toFixed(1) + '%;animation-delay:' + (Math.random() * 0.35).toFixed(2) + 's">' + em[i % em.length] + '</span>';
      }
      layer.innerHTML = h;
      document.body.appendChild(layer);
      window.setTimeout(function () { if (layer.parentNode) layer.parentNode.removeChild(layer); }, 1700);
    } catch (e) {}
  }

  /* ═══════════════ 🖼️ 9:16 TRAVEL EMERGENCY WALLPAPER (client-side canvas 1080×1920) ═══════════════ */
  var EW_PHRASES = {
    peanut: 'Ho una grave allergia alle arachidi.',
    pork: 'Non mangio carne di maiale.',
    shellfish: "Ho un'allergia ai crostacei.",
    mild: 'Non troppo piccante, per favore.',
    veg: 'Sono vegetariano.'
  };
  var EW_FONT = '"Pretendard", "Noto Sans CJK KR", "Noto Sans", "Helvetica Neue", Arial, sans-serif';
  var ewCanvasEl = null, ewLogoImg = null;
  function ewLoadLogo(cb) {
    if (ewLogoImg && ewLogoImg.complete && ewLogoImg.naturalWidth) { cb(); return; }
    var img = new Image();
    img.onload = function () { ewLogoImg = img; cb(); };
    img.onerror = function () { ewLogoImg = null; cb(); };
    img.src = 'assets/malpop-3d-handflag-italian-256.webp';
  }
  function ewRR(g, x, y, w, h, r) {
    g.beginPath();
    g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
  }
  function ewFit(g, text, weight, size, maxW) {
    var s = size;
    while (s > 22) { g.font = weight + ' ' + s + 'px ' + EW_FONT; if (g.measureText(text).width <= maxW) break; s -= 2; }
    return s;
  }
  function ewDraw() {
    var c = ewCanvasEl || (ewCanvasEl = document.createElement('canvas'));
    c.width = 1080; c.height = 1920; c.style.display = 'none';
    if (!c.parentNode) document.body.appendChild(c);
    var g = c.getContext('2d');
    var W = 1080, H = 1920, PAD = 64, TOP = Math.round(H * 0.28); /* top 28% left empty for the lock-screen clock */
    g.fillStyle = '#FBF5EA'; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(255,94,26,0.10)';
    g.beginPath(); g.arc(W - 20, 0, 230, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(10, H, 260, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#FF5E1A'; g.fillRect(0, TOP, 14, H - TOP);
    g.textBaseline = 'top'; g.textAlign = 'left';
    var y = TOP + 22;
    g.fillStyle = '#A6380B'; g.font = '800 32px ' + EW_FONT; g.fillText('EMERGENZA VIAGGIO', PAD, y); y += 44;
    g.fillStyle = '#15243F'; g.font = '800 68px ' + EW_FONT; g.fillText('Numeri di emergenza', PAD, y); y += 86;
    var nums = [['112', 'Emergenze · Europa (tutti i servizi)'], ['113', 'Polizia'], ['118', 'Ambulanza · Emergenza medica']];
    nums.forEach(function (n) {
      ewRR(g, PAD, y, W - 2 * PAD, 104, 26); g.fillStyle = '#FFFFFF'; g.fill();
      g.lineWidth = 3; g.strokeStyle = '#EFE5D3'; g.stroke();
      g.fillStyle = '#FF5E1A'; g.font = '800 78px ' + EW_FONT; g.fillText(n[0], PAD + 26, y + 9);
      var lx = PAD + 272, maxW = W - PAD - 24 - lx;
      g.fillStyle = '#15243F'; g.font = '800 34px ' + EW_FONT;
      var words = n[1].split(' '), line1 = '', line2 = '';
      words.forEach(function (w) {
        var cand = line1 ? line1 + ' ' + w : w;
        if (g.measureText(cand).width <= maxW || !line1) line1 = cand; else line2 = line2 ? line2 + ' ' + w : w;
      });
      if (line2) { g.fillText(line1, lx, y + 12); g.fillText(line2, lx, y + 54); }
      else g.fillText(line1, lx, y + 32);
      y += 116;
    });
    /* selected food / allergy phrases — big Italian text the learner can simply show */
    var picks = [];
    $$('[data-ew]').forEach(function (b) { if (b.checked && EW_PHRASES[b.getAttribute('data-ew')]) picks.push(EW_PHRASES[b.getAttribute('data-ew')]); });
    if (picks.length) {
      y += 12;
      g.fillStyle = '#A6380B'; g.font = '800 32px ' + EW_FONT; g.fillText('NON POSSO MANGIARE QUESTO', PAD, y); y += 46;
      picks.forEach(function (ph) {
        ewRR(g, PAD, y, W - 2 * PAD, 84, 22); g.fillStyle = '#FFFFFF'; g.fill();
        g.lineWidth = 3; g.strokeStyle = '#FFCBB4'; g.stroke();
        g.fillStyle = '#FF5E1A'; g.beginPath(); g.arc(PAD + 40, y + 42, 10, 0, Math.PI * 2); g.fill();
        var fs = ewFit(g, ph, '800', 44, W - 2 * PAD - 96);
        g.fillStyle = '#15243F'; g.font = '800 ' + fs + 'px ' + EW_FONT; g.fillText(ph, PAD + 70, y + (84 - fs) / 2 - 1);
        y += 96;
      });
    }
    var placeEl = document.getElementById('ewPlace');
    var place = placeEl ? String(placeEl.value || '').trim().slice(0, 60) : '';
    if (place) {
      y += 8;
      ewRR(g, PAD, y, W - 2 * PAD, 112, 24); g.fillStyle = '#FFE9DE'; g.fill();
      g.lineWidth = 3; g.strokeStyle = '#FFCBB4'; g.stroke();
      g.fillStyle = '#A6380B'; g.font = '800 30px ' + EW_FONT; g.fillText('Portatemi qui, per favore:', PAD + 28, y + 14);
      var ps = ewFit(g, place, '800', 46, W - 2 * PAD - 56);
      g.fillStyle = '#15243F'; g.font = '800 ' + ps + 'px ' + EW_FONT; g.fillText(place, PAD + 28, y + 54);
      y += 122;
    }
    /* bottom watermark: 3D Italian-flag Malpopi + MalPop Italian + it.malpop.com + share line */
    var by = H - 206;
    if (ewLogoImg) {
      try {
        g.save(); ewRR(g, PAD, by, 136, 136, 30); g.clip();
        g.drawImage(ewLogoImg, PAD, by, 136, 136); g.restore();
      } catch (e) {}
    }
    var tx = PAD + 156;
    g.font = '800 44px ' + EW_FONT;
    var ww = g.measureText('Mal').width;
    g.fillStyle = '#15243F'; g.fillText('Mal', tx, by + 8);
    g.fillStyle = '#FF5E1A'; g.fillText('Pop', tx + ww, by + 8);
    g.fillStyle = '#15243F'; g.font = '800 34px ' + EW_FONT; g.fillText('it.malpop.com', tx, by + 64);
    g.fillStyle = '#5C6577'; g.font = '600 26px ' + EW_FONT; g.fillText('Condividi con il tuo compagno di viaggio · it.malpop.com', PAD, by + 152);
  }
  function ewShowPreview() {
    var c = ewCanvasEl;
    if (!c) return '';
    var url = c.toDataURL('image/png');
    var img = $('#ewImg'); if (img) img.src = url;
    var pv = $('#ewPreview'); if (pv) pv.hidden = false;
    var dl = $('#ewDownload'); if (dl) dl.href = url;
    return url;
  }
  function ewDownload(url) {
    try {
      var a = document.createElement('a');
      a.href = url; a.download = 'malpop-italian-emergency-wallpaper.png';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
    } catch (e) {}
  }
  function ewGenerate(autoDownload) {
    ewLoadLogo(function () {
      ewDraw();
      var url = ewShowPreview();
      if (autoDownload) { ewDownload(url); showToast(t('ewSavedToast')); }
    });
  }
  function ewShare() {
    ewLoadLogo(function () {
      ewDraw();
      var c = ewCanvasEl;
      function fallback() { var url = ewShowPreview(); ewDownload(url); showToast(t('ewSavedToast')); }
      try {
        if (c.toBlob) {
          c.toBlob(function (blob) {
            if (!blob) { fallback(); return; }
            try {
              var file = new File([blob], 'malpop-italian-emergency-wallpaper.png', { type: 'image/png' });
              if (navigator.canShare && navigator.canShare({ files: [file] }) && navigator.share) {
                navigator.share({ files: [file], title: t('ewShareTitle'), text: 'MalPop Italian · ' + t('ewShareTitle') + ' · it.malpop.com' }).catch(function () {});
              } else fallback();
            } catch (e) { fallback(); }
          }, 'image/png');
        } else fallback();
      } catch (e) { fallback(); }
    });
  }

  /* ═══════════════ Events ═══════════════ */
  function prSelect(id) {
    state.prSel = id;
    renderPron();
    var it = pronById(id);
    if (it) speak(it.head.split(' · ')[0], 1, 'it-IT');
  }

  function onDocClick(e) {
    var tgt = e.target;
    if (!tgt || !tgt.closest) return;

    // language switch
    var lb = tgt.closest('#langSwitch .lang-btn');
    if (lb) { setLang(lb.getAttribute('data-lang')); return; }

    // tabs
    var tb = tgt.closest('.mode-tab');
    if (tb) { selectTab(tb.getAttribute('data-tab')); return; }

    // 💘 Rizz quick-jump chip (home → Vibe tab · Rizz mode)
    if (tgt.closest('#rizzChip')) { gsJump('rizz'); return; }

    // global search button + sheet
    if (tgt.closest('#gSearchBtn')) { openGSearch(); return; }
    if (tgt.closest('#micBtn')) { toggleMic(); return; }
    var hfb = tgt.closest('[data-handsfree]');
    if (hfb) { startHandsfree(hfb.getAttribute('data-handsfree')); return; }
    if (tgt.closest('[data-hf-stop]')) { stopHandsfree(); return; }
    if (tgt.closest('[data-hf-next]')) { hfSkip(); return; }
    if (tgt.closest('#gSearchClose') || tgt.closest('#gSearchBackdrop')) { closeGSearch(); return; }
    var ggo = tgt.closest('[data-gsearch-go]');
    if (ggo) { gsJump(ggo.getAttribute('data-gsearch-go')); return; }

    // modal generic close ([data-close="id"])
    var dc = tgt.closest('[data-close]');
    if (dc) { closeModal(dc.getAttribute('data-close')); return; }

    // pro modal
    if (tgt.closest('#proTopBtn')) { openPro('generic'); return; }
    if (tgt.closest('#proCloseBtn') || tgt.closest('#proBackdrop')) { closePro(); return; }
    if (tgt.closest('#proCtaBtn')) { showToast(t('soonToast')); return; }
    if (tgt.closest('#qaToggleBtn')) {
      var on = !isPro();
      setPro(on);
      showToast(on ? t('proUnlockedToast') : t('proLockedToast'));
      return;
    }
    var po = tgt.closest('[data-pro-open]');
    if (po) { openPro(po.getAttribute('data-pro-open')); return; }

    // 🖼️ 9:16 emergency wallpaper
    if (tgt.closest('#ewGenerate')) { ewGenerate(true); return; }
    if (tgt.closest('#ewShare')) { ewShare(); return; }
    if (tgt.closest('#ewDownload')) { if (!ewCanvasEl || $('#ewDownload').getAttribute('href') === '#') { ewGenerate(false); return false; } return; }

    // 🔥 quest actions
    var qg = tgt.closest('[data-quest-go]');
    if (qg) { selectTab(qg.getAttribute('data-quest-go')); window.scrollTo(0, 0); return; }
    if (tgt.closest('[data-open-srs]')) { openSrs(); return; }
    if (tgt.closest('[data-open-vibelab]')) { openVibeLab(); return; }

    // 🔁 SRS controls
    if (tgt.closest('[data-srs-show]')) { if (srsSession) { srsSession.revealed = true; renderSrs(); } return; }
    if (tgt.closest('[data-srs-good]')) { srsRate(true); return; }
    if (tgt.closest('[data-srs-bad]')) { srsRate(false); return; }
    if (tgt.closest('[data-srs-next]')) { srsNext(); return; }
    if (tgt.closest('[data-srs-reopen]')) { openSrs(); return; }
    var srsb = tgt.closest('[data-srs-add]');
    if (srsb) { srsAddFromKey(srsb.getAttribute('data-srs-add')); return; }

    // 🌡️ Vibe Lab controls
    var tqp = tgt.closest('[data-tq-pick]');
    if (tqp) { tqPick(parseInt(tqp.getAttribute('data-tq-pick'), 10)); return; }
    if (tgt.closest('[data-tq-next]')) { tqNext(); return; }
    if (tgt.closest('[data-tq-save]')) { tqSaveSet(); return; }
    if (tgt.closest('[data-tq-practice]')) { tqPracticeMore(); return; }

    // 🔁 3x loop buttons
    var lb3 = tgt.closest('[data-loop3]');
    if (lb3) { speakLoop3(lb3.getAttribute('data-loop3'), lb3); return; }

    // static speak buttons (data-speak)
    var sb = tgt.closest('[data-speak]');
    if (sb) {
      var text = sb.getAttribute('data-speak');
      var rate = parseFloat(sb.getAttribute('data-rate') || '1');
      var slang = sb.getAttribute('data-lang') || 'it-IT';
      speak(text, rate, slang);
      if (sb.getAttribute('data-pulse')) pulse(sb);
      return;
    }

    // Pron filter pills & tiles
    var pp = tgt.closest('[data-pr-filter]');
    if (pp) { state.prFilter = pp.getAttribute('data-pr-filter'); renderPron(); return; }
    var pt = tgt.closest('[data-pr]');
    if (pt) { prSelect(pt.getAttribute('data-pr')); pulse($('.pr-tile.is-sel')); return; }

    // Survival category pills
    var sp = tgt.closest('[data-surv-cat]');
    if (sp) { state.survCat = sp.getAttribute('data-surv-cat'); state.survPage = 1; renderSurv(); return; }
    if (tgt.closest('#survMore')) { state.survPage++; renderSurv(); return; }
    if (tgt.closest('#survSearchClear')) {
      state.survQuery = ''; state.survPage = 1;
      var inp = $('#survSearch'); if (inp) { inp.value = ''; inp.focus(); }
      renderSurv();
      return;
    }
    var star = tgt.closest('[data-star]');
    if (star) {
      var sid = star.getAttribute('data-star');
      if (state.saved[sid]) { delete state.saved[sid]; showToast(t('survSavedOff')); }
      else { state.saved[sid] = true; questStep('save'); showToast(t('survSavedOn')); }
      saveSaved();
      renderSurv();
      return;
    }
    var lcard = tgt.closest('.surv-card.is-locked');
    if (lcard && !tgt.closest('button')) { openPro('survival'); return; }

    // Vocab pills / search clear / show more / bookmark / locked card
    var vcp = tgt.closest('[data-voc-cat]');
    if (vcp) { state.vocCat = vcp.getAttribute('data-voc-cat'); state.vocPage = 1; renderVocab(); return; }
    if (tgt.closest('#vocMore')) { state.vocPage++; renderVocab(); return; }
    if (tgt.closest('#vocSearchClear')) {
      state.vocQuery = ''; state.vocPage = 1;
      var vinp = $('#vocSearch'); if (vinp) { vinp.value = ''; vinp.focus(); }
      renderVocab();
      var vclr = $('#vocSearchClear'); if (vclr) vclr.hidden = true;
      return;
    }
    var vsb = tgt.closest('[data-voc-star]');
    if (vsb) {
      var vsid = vsb.getAttribute('data-voc-star');
      if (state.vocSaved[vsid]) { delete state.vocSaved[vsid]; showToast(t('survSavedOff')); }
      else { state.vocSaved[vsid] = true; questStep('save'); showToast(t('survSavedOn')); }
      saveVocSaved();
      renderVocab();
      return;
    }
    var vlock = tgt.closest('.voc-card.is-locked');
    if (vlock && !tgt.closest('button')) { openPro('vocab'); return; }

    // Vibe / Rizz mode switch and filters
    var vmode = tgt.closest('[data-vibe-mode]');
    if (vmode) { state.vibeMode = vmode.getAttribute('data-vibe-mode'); renderVibe(); return; }
    var vbc = tgt.closest('[data-vb-cat]');
    if (vbc) { state.vibeCat = vbc.getAttribute('data-vb-cat'); state.vibePage = 1; renderVibeSlider(); return; }
    if (tgt.closest('#vibeMore')) { state.vibePage++; renderVibeSlider(); return; }
    var rgr = tgt.closest('[data-rizz-group]');
    if (rgr) { state.rizzGroup = rgr.getAttribute('data-rizz-group'); state.rizzPage = 1; renderRizz(); return; }
    if (tgt.closest('#rizzMore')) { state.rizzPage++; renderRizz(); return; }
    var vset = tgt.closest('[data-vb-set]');
    if (vset) {
      var vsetId = vset.getAttribute('data-vb-set');
      var vsetLv = parseInt(vset.getAttribute('data-vb-lv'), 10);
      if (vsetLv === 0 || vsetLv === 1 || vsetLv === 2) { state.vibeSel[vsetId] = vsetLv; updateVibeCard(vsetId); }
      return;
    }
    var vbs = tgt.closest('[data-vb-star]');
    if (vbs) {
      var vbid = vbs.getAttribute('data-vb-star');
      if (state.vbSaved[vbid]) { delete state.vbSaved[vbid]; showToast(t('survSavedOff')); }
      else { state.vbSaved[vbid] = true; questStep('save'); showToast(t('survSavedOn')); }
      saveVbSaved();
      renderVibe();
      return;
    }
    var vbl = tgt.closest('.vb-card.is-locked');
    if (vbl && !tgt.closest('button') && !tgt.closest('input')) { openPro('vibe'); return; }
    var rzl = tgt.closest('.rz-card.is-locked');
    if (rzl && !tgt.closest('button')) { openPro('rizz'); return; }

    // Patterns level pills
    var pl = tgt.closest('[data-pat-level]');
    if (pl) { state.patLevel = pl.getAttribute('data-pat-level'); state.patPage = 1; renderPatterns(); return; }
    if (tgt.closest('#patMore')) { state.patPage++; renderPatterns(); return; }
    if (tgt.closest('#patSearchClear')) {
      state.patQuery = '';
      var pinp = $('#patSearch'); if (pinp) { pinp.value = ''; pinp.focus(); }
      renderPatterns();
      return;
    }
    var lpcard = tgt.closest('.pat-card.is-locked');
    if (lpcard && !tgt.closest('button')) { openPro('patterns'); return; }

    // v2.0 packs — category pills, show more, locked cards
    var bzp = tgt.closest('[data-bz-cat]');
    if (bzp) { state.bzCat = bzp.getAttribute('data-bz-cat'); state.bzPage = 1; renderBusiness(); return; }
    if (tgt.closest('#bizMore')) { state.bzPage++; renderBusiness(); return; }
    var bzl = tgt.closest('.bz-card.is-locked');
    if (bzl && !tgt.closest('button')) { openPro('business'); return; }
    var hmp = tgt.closest('[data-hm-cat]');
    if (hmp) { state.hmCat = hmp.getAttribute('data-hm-cat'); state.hmPage = 1; renderHumor(); return; }
    if (tgt.closest('#humMore')) { state.hmPage++; renderHumor(); return; }
    var hml = tgt.closest('.hm-card.is-locked');
    if (hml && !tgt.closest('button')) { openPro('humor'); return; }
    var ltp = tgt.closest('[data-lt-cat]');
    if (ltp) { state.ltCat = ltp.getAttribute('data-lt-cat'); state.ltPage = 1; renderLiteral(); return; }
    if (tgt.closest('#litMore')) { state.ltPage++; renderLiteral(); return; }
    var ltl = tgt.closest('.lt-card.is-locked');
    if (ltl && !tgt.closest('button')) { openPro('literal'); return; }
    var gwp = tgt.closest('[data-gw-cat]');
    if (gwp) { state.gwCat = gwp.getAttribute('data-gw-cat'); state.gwPage = 1; renderConnectors(); return; }
    if (tgt.closest('#connMore')) { state.gwPage++; renderConnectors(); return; }
    var gwl = tgt.closest('.gw-card.is-locked');
    if (gwl && !tgt.closest('button')) { openPro('connectors'); return; }

    // Pro lock rows
    var lr = tgt.closest('[data-pro]');
    if (lr) { openPro(lr.getAttribute('data-pro')); return; }

    // Regional pills & accordion
    var dp = tgt.closest('[data-dial-region]');
    if (dp) { state.dialRegion = dp.getAttribute('data-dial-region'); state.dialOpen = null; renderRegional(); return; }
    var dt = tgt.closest('[data-dial-toggle]');
    if (dt) {
      var did = dt.getAttribute('data-dial-toggle');
      state.dialOpen = (state.dialOpen === did) ? null : did;
      renderRegional();
      return;
    }

    // Quiz
    if (tgt.closest('[data-quiz-back]')) { state.quiz.view = 'levels'; state.quiz.level = null; renderQuiz(); return; }
    var qs = tgt.closest('[data-quiz-start]');
    if (qs) { startQuiz(qs.getAttribute('data-quiz-start')); return; }
    var qo = tgt.closest('[data-qz-opt]');
    if (qo) {
      if (state.quiz.answered) return;
      var i = parseInt(qo.getAttribute('data-qz-opt'), 10);
      state.quiz.chosen = i;
      state.quiz.answered = true;
      var curq = state.quiz.qs[state.quiz.idx];
      if (i === curq.correct) state.quiz.score++;
      else if (curq.snap) srsAdd(curq.snap, { wrong: true, toast: t('tqWrongAdded') });
      renderQuizQuestion();
      return;
    }
    if (tgt.closest('[data-quiz-next]')) {
      state.quiz.idx++;
      state.quiz.answered = false;
      state.quiz.chosen = -1;
      if (state.quiz.idx >= state.quiz.qs.length) {
        var lv = null;
        LEVELS.forEach(function (x) { if (x.id === state.quiz.level) lv = x; });
        if (lv) saveQuizBest(lv.id, state.quiz.score, state.quiz.qs.length);
        state.quiz.view = 'result';
        questStep('quiz');
      }
      renderQuiz();
      return;
    }
    if (tgt.closest('[data-quiz-share]')) { shareResult(); return; }
  }

  function onDocInput(e) {
    var tgt = e.target;
    if (!tgt) return;
    if (tgt.id === 'survSearch') { state.survQuery = tgt.value || ''; state.survPage = 1; renderSurv(); }
    else if (tgt.id === 'patSearch') { state.patQuery = tgt.value || ''; state.patPage = 1; renderPatterns(); }
    else if (tgt.id === 'vocSearch') { state.vocQuery = tgt.value || ''; state.vocPage = 1; renderVocab(); }
    else if (tgt.id === 'gSearchInput') { state.gsQuery = tgt.value || ''; gsRender(); }
    if (tgt.getAttribute && tgt.getAttribute('data-vb-range')) {
      var rid = tgt.getAttribute('data-vb-range');
      var lv = parseInt(tgt.value, 10);
      if (lv === 0 || lv === 1 || lv === 2) { state.vibeSel[rid] = lv; updateVibeCard(rid); }
    }
  }
  function onDocKey(e) {
    if (e.key === 'Escape') {
      if (loop.active) stopLoop();
      if (hf.active) stopHandsfree();
      if (micState.active) stopMic();
      closeGSearch(); closePro();
      if ($('#srsModal') && !$('#srsModal').hidden) closeModal('srsModal');
      if ($('#vibeLabModal') && !$('#vibeLabModal').hidden) closeModal('vibeLabModal');
    }
  }
  function onPhon() {
    var cb = $('#phonToggle');
    state.phon = cb ? !!cb.checked : true;
    store.set(LS.phon, state.phon ? '1' : '0');
    document.body.classList.toggle('phon-off', !state.phon);
  }

  /* ═══════════════ Init ═══════════════ */
  function detectLang() {
    var saved = store.get(LS.lang);
    if (saved && LANGS.indexOf(saved) !== -1) return saved;
    try {
      var nav = String(navigator.language || navigator.userLanguage || '').toLowerCase();
      var code = nav.split('-')[0];
      if (code === 'zh') return 'zh';
      if (LANGS.indexOf(code) !== -1) return code;
    } catch (e) {}
    return 'en';
  }
  function init() {
    state.lang = detectLang();
    var ph = store.get(LS.phon);
    state.phon = ph !== '0';
    var cb = $('#phonToggle');
    if (cb) { cb.checked = state.phon; }
    document.body.classList.toggle('phon-off', !state.phon);
    loadSaved();
    loadVocSaved();
    loadVbSaved();
    srsLoad();

    document.documentElement.lang = state.lang;
    $$('#langSwitch .lang-btn').forEach(function (b) {
      var on = b.getAttribute('data-lang') === state.lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    applyStaticI18n();
    questLoad();
    renderQuest();
    updateStreakBadge();
    updateProPill();
    updateMicUI();
    window.addEventListener('load', function () { if (!vocabReady()) loadVocabChunks(); });

    document.addEventListener('click', onDocClick);
    document.addEventListener('input', onDocInput);
    document.addEventListener('keydown', onDocKey);
    if (cb) cb.addEventListener('change', onPhon);

    selectTab(state.tab);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  /* QA hook (used by the verification script) */
  window.MalPopIT = {
    state: state,
    setLang: setLang,
    selectTab: selectTab,
    isPro: isPro,
    _setPro: setPro,
    speak: speak,
    speakLoop3: speakLoop3,
    sampleAudioMap: SAMPLE_AUDIO_MAP,
    sampleAudioFile: sampleAudioFile,
    sampleAudioPlay: sampleAudioPlay,
    stopSampleAudio: stopSampleAudio,
    sampleAudioState: function () { return { last: sampleAudio.last, playing: sampleAudio.playing }; },
    b2AudioFor: b2AudioFor,
    b2AudioMap: B2_AUDIO_MAP,
    b2AudioBase: B2_AUDIO_BASE,
    b2AudioDir: B2_AUDIO_DIR,
    stopLoop: stopLoop,
    openPro: openPro,
    startQuiz: startQuiz,
    vocabData: vocabData,
    vibeData: vibeData,
    rizzData: rizzData,
    pronData: pronData,
    survival: survival,
    regionalData: regionalData,
    textbookData: textbookData,
    patternsData: patternsData,
    businessData: businessData,
    humorData: humorData,
    literalData: literalData,
    connectorsData: connectorsData,
    ensureData: ensureData,
    lazyReady: lazyReady,
    renderBusiness: renderBusiness,
    renderHumor: renderHumor,
    renderLiteral: renderLiteral,
    renderConnectors: renderConnectors,
    afterDataLoaded: afterDataLoaded,
    questStep: questStep,
    renderQuest: renderQuest,
    openGSearch: openGSearch,
    closeGSearch: closeGSearch,
    gsIndex: gsIndex,
    gsRefresh: gsRefresh,
    vocabReady: vocabReady,
    loadVocabChunks: loadVocabChunks,
    micLocales: MIC_LOCALES,
    micSupported: micSupported,
    toggleMic: toggleMic,
    stopMic: stopMic,
    micState: function () { return { active: micState.active }; },
    startHandsfree: startHandsfree,
    stopHandsfree: stopHandsfree,
    handsfreeSkip: hfSkip,
    handsfreeState: handsfreeState,
    openSrs: openSrs,
    openVibeLab: openVibeLab,
    srsDueList: srsDueList,
    srsAdd: srsAdd,
    srsLoad: srsLoad,
    tqState: function () { return tqState; },
    srsSession: function () { return srsSession; },
    questState: function () { return questState; },
    ewGenerate: ewGenerate,
    ewDraw: ewDraw,
    ewCanvas: function () { return ewCanvasEl; }
  };
})();
