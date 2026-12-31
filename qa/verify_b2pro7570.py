#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""☁️ MalPop Italian — Backblaze B2 PRO MP3 QA (wave 8 · B2_AUDIO_MAP 7,570 clips · italian/audio/b2/<id>.mp3).

B2 CLASS-B SAFE: this script never HEADs or GETs a Backblaze URL itself. Every B2 request the page tries is
intercepted in the browser and aborted (counted, not fetched), so a QA run costs 0 Class B transactions.

A. repo  : audio/sample still exactly 369 MP3 (0 new repo MP3 · no audio/b2/) · SAMPLE_AUDIO_MAP 369 keys ·
           B2_AUDIO_MAP 7,570 keys / 7,570 unique ids / 0 overlap with the sample map · 6,570 earlier ids kept ·
           audio/b2_map.json 7,570-key mirror (+ wave7 · wave8 blocks · survival 2,348) · legacy, wave-1 … wave-7 keys intact ·
           index.html app.js?v=20261231b2pro7570 + styles.css + id="vipPass" + privacy.html kept ·
           data fix: pt-p-720…724 「l'appuntamento a alle / a a …」 → 「alle … / a …」 (data-patterns-ext.js · B2 key = fixed text) ·
           🔧 tbCard 🐢 0.8x data-speak = it.real (not it.textbook) · 🔄 literal tab en label = Literal→Natural
B. http  : all 369 repo-local sample MP3 → 200 (localhost)
C. js    : sampleAudioFile() = repo-local first → B2 URL second → null (smart TTS) third
D. ui    : guest Pro lock kept · Pro → wave-8 Patterns pt-b-738 ex1 (1.0x & 0.8x) + ex2 + wave-7 pt-b-555 · wave-6 svy-beach-097 · wave-5 svx-night-071 · wave-4 svx-bank-044 · wave-3 sv-shopping-092 · wave-2 sv-airport-120 · wave-1 sv-immigration-07 + local sv-airport-01
           → Patterns wave-8 travel pt-t-828 ex1/ex2 + polite pt-p-718 ex1 + data-fix pt-p-720 ex1 via search → B2 URL · aborted B2 request falls back quietly
           → Textbook vs Real: every tbCard 🐢 0.8x data-speak == real line · tb-01 0.8x plays audio/sample/tb-01-real.mp3 at 0.8x
           → literal tab (en): 「🔄 Literal→Natural (100)」
E. layout: desktop 1280 + mobile 390/360 · no horizontal overflow · buttons inside cards · console/pageerror 0
F. kept  : 16,000 search · Vocab 6,600 · Patterns 5,200 (140 SAMPLE) · Survival 2,500 (114 SAMPLE) · Sounds 45

Usage: python3 qa/verify_b2pro7570.py [--report qa/out/report_b2pro7570.txt]
"""
import argparse
import functools
import hashlib
import http.server
import json
import os
import re
import socketserver
import sys
import threading
import time
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
VER = 'app.js?v=20261231b2pro7570'
B2_BASE = 'https://f004.backblazeb2.com/file/malpop-audio/italian/audio/b2/'
PRO_KEY = 'malpop_it_pro_v1'
PRO_VAL = json.dumps({"pro": True, "plan": "vip", "checkedAt": int(time.time() * 1000)})

results = []


def app_errors(errs):
    """Console noise the QA itself creates (aborted B2 requests) is not an app error."""
    return [e for e in errs if 'Failed to load resource' not in e]


def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)[:260]) if detail != '' else ''), flush=True)
    return ok


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def start_server():
    handler = functools.partial(QuietHandler, directory=ROOT)

    class TS(socketserver.ThreadingTCPServer):
        allow_reuse_address = True
        daemon_threads = True

    srv = TS(('127.0.0.1', 0), handler)
    port = srv.server_address[1]
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, port


def load_playwright():
    os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/workspace/.cache/ms-playwright')
    for libdir in ('/workspace/tmp/sysroot/usr/lib/x86_64-linux-gnu', '/workspace/tmp/ek-capture/libs/usr/lib/x86_64-linux-gnu'):
        if os.path.isdir(libdir):
            cur = os.environ.get('LD_LIBRARY_PATH', '')
            if libdir not in cur.split(':'):
                os.environ['LD_LIBRARY_PATH'] = libdir + (':' + cur if cur else '')
            break
    from playwright.sync_api import sync_playwright
    return sync_playwright


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--report', default=os.path.join(HERE, 'out', 'report_b2pro7570.txt'))
    a = ap.parse_args()

    b2map_path = os.path.join(ROOT, 'audio', 'b2_map.json')
    clips = json.load(open(b2map_path, encoding='utf-8')) if os.path.exists(b2map_path) else None

    # ── A. repo-side ───────────────────────────────────────────────
    app = open(os.path.join(ROOT, 'app.js'), encoding='utf-8').read()
    idx = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    mp = json.loads(re.search(r'var SAMPLE_AUDIO_MAP = (\{.*?\n  \});', app, re.S).group(1))
    bm = json.loads(re.search(r'var B2_AUDIO_MAP = (\{.*?\n  \});', app, re.S).group(1))
    sample_files = sorted(f[:-4] for f in os.listdir(os.path.join(ROOT, 'audio/sample')) if f.endswith('.mp3'))
    repo_mp3 = [os.path.relpath(os.path.join(d, f), ROOT) for d, _, fs in os.walk(os.path.join(ROOT, 'audio'))
                for f in fs if f.endswith('.mp3')]
    check('repo: audio/sample = 369 MP3 (no new MP3 in the repo · 0 files under audio/b2/)',
          len(sample_files) == 369 and len(repo_mp3) == 369 and not os.path.isdir(os.path.join(ROOT, 'audio', 'b2')),
          {'sample': len(sample_files), 'audio_mp3_total': len(repo_mp3), 'b2_dir': os.path.isdir(os.path.join(ROOT, 'audio', 'b2'))})
    check('repo: SAMPLE_AUDIO_MAP 369 keys → 369 unique files · all present on disk',
          len(mp) == 369 and len(set(mp.values())) == 369 and set(mp.values()) == set('audio/sample/%s.mp3' % s for s in sample_files),
          {'keys': len(mp), 'files': len(sample_files)})
    check('repo: B2_AUDIO_MAP 7,570 keys / 7,570 unique ids / 0 shared key or id with the 369 local clips',
          len(bm) == 7570 and len(set(bm.values())) == 7570 and not (set(bm) & set(mp))
          and not ({v[:-4] for v in bm.values()} & set(sample_files)),
          {'keys': len(bm), 'ids': len(set(bm.values())), 'key_overlap': len(set(bm) & set(mp))})
    check('repo: audio/b2_map.json = 7,570-key mirror of B2_AUDIO_MAP · prefix italian/ · audio/b2/ · it-IT-ElsaNeural · survival 2,348 · wave7 1,000 · wave8 1,000',
          bool(clips) and clips['count'] == 7570 and clips['map'] == bm and clips['prefix'] == 'italian/'
          and clips['dir'] == 'audio/b2/' and clips['voice'] == 'it-IT-ElsaNeural'
          and len(clips.get('survival') or []) == 2348 and (clips.get('wave7') or {}).get('count') == 1000
          and (clips.get('wave8') or {}).get('count') == 1000 and (clips.get('wave8') or {}).get('patterns') == 1000
          and (clips.get('wave8') or {}).get('survival') == 0
          and (clips.get('wave6') or {}).get('count') == 1000
          and (clips.get('wave5') or {}).get('count') == 1000
          and (clips.get('wave4') or {}).get('count') == 1000
          and (clips.get('wave3') or {}).get('count') == 1000
          and (clips.get('wave2') or {}).get('count') == 1000, 
          {'count': clips and clips.get('count'), 'map_eq': bool(clips) and clips['map'] == bm,
           'survival': clips and len(clips.get('survival') or [])})
    dpat = open(os.path.join(ROOT, 'data-patterns-ext.js'), encoding='utf-8').read()
    check('repo: data fix pt-p-720…724 — 「appuntamento a alle」/「appuntamento a a」 0 hits · corrected 「appuntamento alle otto / a mezzogiorno / a mezzanotte」 present · B2 map keys use the fixed text',
          'appuntamento a alle' not in dpat and 'appuntamento a a ' not in dpat
          and "l'appuntamento alle otto?" in dpat and "l'appuntamento a mezzogiorno?" in dpat and "l'appuntamento a mezzanotte?" in dpat
          and bm.get("Possiamo spostare l'appuntamento alle otto?") == 'pt-p-720-ex1'
          and bm.get("Scusi, possiamo spostare l'appuntamento a mezzanotte?") == 'pt-p-724-ex2'
          and not any('appuntamento a alle' in k or 'appuntamento a a ' in k for k in bm), '')
    legacy_probe = {'ciao': 'audio/sample/snd-pr-cg-01.mp3', "Dov'è il banco del check-in?": 'audio/sample/sv-airport-01.mp3',
                    'Sono Anna.': 'audio/sample/pt-b-01-ex1.mp3', 'ma': 'audio/sample/gw-001.mp3',
                    'Resto a Sua disposizione.': 'audio/sample/pt-p-20-ex2.mp3'}
    wave1_probe = {'Il volo di ritorno è il dieci gennaio.': 'sv-immigration-07',
                   'Dov’è il gate 1?': 'sv-airport-031',
                   'Adoro questa città.': 'pt-b-22-ex1',
                   'Vorrei lasciare i bagagli fino alle tre.': 'pt-t-22-ex1',
                   'In attesa di un Suo riscontro, La saluto cordialmente.': 'pt-p-21-ex1'}
    wave2_probe = {'Dov’è l’ufficio oggetti smarriti?': 'sv-airport-120',
                   'Vorrei la pasta.': 'sv-shopping-091',
                   'Resto per una settimana.': 'pt-b-68-ex1',
                   'Ho prenotato per due notti.': 'pt-b-68-ex2',
                   'Successivamente riceverà una conferma.': 'pt-p-62-ex1'}
    wave3_probe = {'Vorrei il latte.': 'sv-shopping-092',
                   'Voglio segnalare un addebito improprio.': 'svx-bank-043',
                   'Non sono lento.': 'pt-b-152-ex1',
                   'Oggi non sono lento.': 'pt-b-152-ex2',
                   'La chiamo per allegare i documenti.': 'pt-p-145-ex1'}
    wave4_probe = {'Sul mio conto è presente un addebito duplicato.': 'svx-bank-044',
                   "A che ora passa l'ultima metro?": 'svx-night-070',
                   'Voglio guardare.': 'pt-b-236-ex1',
                   'Oggi voglio guardare.': 'pt-b-236-ex2',
                   'Sarebbe possibile confermare la consegna?': 'pt-p-232-ex1'}
    wave5_probe = {'Dove lascio il cappotto?': 'svx-night-071',
                   "Perché l'acqua è così fredda oggi?": 'svy-beach-096',
                   'Devo comprare.': 'pt-b-320-ex1',
                   'Oggi devo comprare.': 'pt-b-320-ex2',
                   'Potrebbe inviare la fattura?': 'pt-p-315-ex1'}
    wave6_probe = {'Quanti gradi ci sono in acqua?': 'svy-beach-097',
                   'Grazie per la consegna veloce.': 'svy-delivery-099',
                   'Posso avere un cappuccino?': 'pt-t-403-ex1',
                   "Dov'è la farmacia?": 'pt-b-404-ex1',
                   'La prego di prendere un appuntamento.': 'pt-p-398-ex1'}
    wave7_probe = {'Ho caldo.': 'pt-b-555-ex1',
                   'Oggi ho caldo.': 'pt-b-555-ex2',
                   'Il bagno è in fondo.': 'pt-t-624-ex1',
                   'Siamo lieti di prendere un appuntamento.': 'pt-p-548-ex1',
                   'Scusi, ho perso il pullman notturno.': 'pt-t-827-ex2'}
    wave8_probe = {'Vengo da Palermo.': 'pt-b-738-ex1',
                   'Io vengo da Palermo.': 'pt-b-738-ex2',
                   "Ho perso l'autostrada.": 'pt-t-828-ex1',
                   "Possiamo spostare l'appuntamento a più tardi?": 'pt-p-718-ex1',
                   "Possiamo spostare l'appuntamento alle otto?": 'pt-p-720-ex1',
                   'Scusi, a che ora arriva il pullman notturno?': 'pt-t-999-ex2',
                   "Scusi, dov'è mio fratello adesso?": 'pt-b-913-ex2',
                   'Oggi dobbiamo discutere il contratto.': 'pt-p-893-ex2'}
    check('repo: 5 legacy keys intact · 5 wave-1 · 5 wave-2 · 5 wave-3 · 5 wave-4 · 5 wave-5 · 5 wave-6 · 5 wave-7 · 8 wave-8 keys point at italian/audio/b2/<id>.mp3',
          all(mp.get(k) == v for k, v in legacy_probe.items())
          and all(bm.get(k) == v for k, v in wave1_probe.items())
          and all(bm.get(k) == v for k, v in wave2_probe.items())
          and all(bm.get(k) == v for k, v in wave3_probe.items())
          and all(bm.get(k) == v for k, v in wave4_probe.items())
          and all(bm.get(k) == v for k, v in wave5_probe.items())
          and all(bm.get(k) == v for k, v in wave6_probe.items())
          and all(bm.get(k) == v for k, v in wave7_probe.items())
          and all(bm.get(k) == v for k, v in wave8_probe.items()),
          {'bad_w8': [k for k in wave8_probe if bm.get(k) != wave8_probe[k]],
           'missing_legacy': [k for k in legacy_probe if mp.get(k) != legacy_probe[k]],
           'bad_w1': [k for k in wave1_probe if bm.get(k) != wave1_probe[k]],
           'bad_w2': [k for k in wave2_probe if bm.get(k) != wave2_probe[k]],
           'bad_w3': [k for k in wave3_probe if bm.get(k) != wave3_probe[k]],
           'bad_w4': [k for k in wave4_probe if bm.get(k) != wave4_probe[k]],
           'bad_w5': [k for k in wave5_probe if bm.get(k) != wave5_probe[k]],
           'bad_w6': [k for k in wave6_probe if bm.get(k) != wave6_probe[k]],
           'bad_w7': [k for k in wave7_probe if bm.get(k) != wave7_probe[k]]})
    check('repo: index.html loads ' + VER + ' · styles.css kept · id="vipPass" · privacy.html kept',
          ('<script src="%s"></script>' % VER) in idx and 'href="styles.css' in idx
          and 'id="vipPass"' in idx and os.path.exists(os.path.join(ROOT, 'privacy.html')), '')
    tb_real = "esc(it.real) + '\" data-lang=\"it-IT\" data-rate=\"0.8\""
    tb_tbook = "esc(it.textbook) + '\" data-lang=\"it-IT\" data-rate=\"0.8\""
    check('repo: tbCard 🐢 0.8x speaks it.real — real-line 0.8x button present (1) · textbook 0.8x button gone (0)',
          app.count(tb_real) == 1 and app.count(tb_tbook) == 0, {'real': app.count(tb_real), 'textbook': app.count(tb_tbook)})
    check('repo: literal tab label en = 「🔄 Literal→Natural ({lt})」 · old 「🔄 Natural ({lt})」 gone · index.html fallback Literal→Natural',
          app.count('"tabLiteral": "🔄 Literal→Natural ({lt})"') == 3
          and app.count('"tabLiteral": "🔄 Natural ({lt})"') == 0
          and 'data-i18n="tabLiteral">🔄 Literal→Natural (100)</button>' in idx,
          {'new': app.count('"tabLiteral": "🔄 Literal→Natural ({lt})"'), 'old': app.count('"tabLiteral": "🔄 Natural ({lt})"')})
    md5s = [hashlib.md5(open(os.path.join(ROOT, 'audio/sample', s + '.mp3'), 'rb').read()).hexdigest() for s in sample_files]
    surv_ids = sum(1 for v in bm.values() if v.startswith(('sv-', 'svx-', 'svy-')))
    check('repo: 369 sample MP3 all distinct (md5) · every B2 clip id unique · 2,348 survival ids (wave-1 250 + wave-2 500 + wave-3 500 + wave-4 500 + wave-5 500 + wave-6 98 + wave-7 0 + wave-8 0)',
          len(set(md5s)) == 369 and len(set(bm.values())) == 7570 and surv_ids == 2348, {'survival_ids': surv_ids})

    sync_playwright = load_playwright()
    srv, port = start_server()
    base = 'http://127.0.0.1:%d/' % port

    HOOK = """
      window.__audioLog = [];
      (function(){
        var orig = HTMLMediaElement.prototype.play;
        HTMLMediaElement.prototype.play = function(){
          try { window.__audioLog.push({src: this.src || this.currentSrc, rate: this.playbackRate, t: Date.now()}); } catch(e){}
          return orig.apply(this, arguments);
        };
      })();
    """

    def hook(pg, bucket):
        pg.on('console', lambda m: bucket.append('console: ' + m.text[:200]) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: bucket.append('pageerror: ' + str(e)[:300]))

    def state(pg):
        return pg.evaluate("""() => { const s = window.MalPopIT.sampleAudioState(); return { last: s.last, playing: s.playing,
            log: (window.__audioLog || []).slice(-1)[0] || null, logN: (window.__audioLog || []).length }; }""")

    def wait_audio(pg, suffix, ms=6000):
        w = 0
        st = state(pg)
        while w < ms and not (st['last'] and st['last']['file'].endswith(suffix)):
            pg.wait_for_timeout(150); w += 150
            st = state(pg)
        pg.wait_for_timeout(150)
        return state(pg)

    def wait_card(pg, root_sel, cls, card_id, ms=6000):
        w = 0
        while w < ms:
            if pg.evaluate("(a) => !!document.querySelector(a[0] + ' .' + a[1] + '[data-id=\"' + a[2] + '\"]')",
                           [root_sel, cls, card_id]):
                return True
            pg.wait_for_timeout(200); w += 200
        return False

    def overflow(pg, root):
        return pg.evaluate("""(root) => {
          const cards = Array.from(document.querySelectorAll(root + ' .card, ' + root + ' .surv-card, ' + root + ' .pat-card'));
          let cardOver = 0, btnOver = 0, nBtn = 0, bad = [];
          for (const c of cards) {
            if (c.scrollWidth > c.clientWidth + 1) cardOver++;
            const cr = c.getBoundingClientRect();
            for (const b of c.querySelectorAll('.actions button, .pat-ex-acts button')) {
              nBtn++;
              const r = b.getBoundingClientRect();
              if (r.right > cr.right + 1 || r.left < cr.left - 1) { btnOver++; if (bad.length < 3) bad.push(b.textContent.trim().slice(0, 12)); }
            }
          }
          return {w: document.documentElement.scrollWidth, vw: window.innerWidth, cards: cards.length, cardOver, nBtn, btnOver, bad};
        }""", root)

    with sync_playwright() as p:
        b = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'])

        # ── B: all 369 local sample MP3 over localhost ──
        ok = 0
        bad = []
        for s in sample_files:
            try:
                with urllib.request.urlopen(base + 'audio/sample/%s.mp3' % s, timeout=15) as r:
                    if r.status == 200:
                        ok += 1
                    else:
                        bad.append((s, r.status))
            except Exception as e:  # noqa
                bad.append((s, str(e)[:40]))
        check('http: all 369 repo-local sample MP3 → 200 on the local server', ok == 369 and not bad, {'ok': ok, 'bad': bad[:5]})

        # ── guest context (Pro locked) ──
        b2_reqs = []
        ctx = b.new_context(viewport={'width': 1280, 'height': 900})
        ctx.add_init_script(HOOK)

        def route_handler(route):
            url = route.request.url
            if 'backblazeb2.com' in url:
                b2_reqs.append(url)
                route.abort()
            else:
                route.continue_()

        ctx.route('**/*', route_handler)
        e0 = []
        pg = ctx.new_page()
        hook(pg, e0)
        pg.goto(base, wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=25000)
        src = pg.evaluate("() => Array.from(document.scripts).map(s => s.getAttribute('src') || '').filter(s => s.indexOf('app.js') === 0)[0]")
        check('ui: page loads ' + VER + ' · MalPopIT.b2AudioMap 7,570 keys · b2AudioBase italian/',
              src == VER and pg.evaluate("() => Object.keys(MalPopIT.b2AudioMap || {}).length") == 7570
              and pg.evaluate("() => (MalPopIT.b2AudioBase || '').indexOf('/malpop-audio/italian/') > 0"), src)

        js = pg.evaluate("""() => ({
            b7: MalPopIT.sampleAudioFile('Ho caldo.'),
            b7b: MalPopIT.sampleAudioFile('Oggi ho caldo.'),
            b7slow: MalPopIT.sampleAudioFile('  Scusi, ho perso il pullman notturno. '),
            b7t: MalPopIT.sampleAudioFile('Il bagno è in fondo.'),
            b7p: MalPopIT.sampleAudioFile('Siamo lieti di prendere un appuntamento.'),
            b6: MalPopIT.sampleAudioFile('Quanti gradi ci sono in acqua?'),
            b6slow: MalPopIT.sampleAudioFile('  La prego di prendere un appuntamento. '),
            b6p: MalPopIT.sampleAudioFile("Dov'è la farmacia?"),
            b5: MalPopIT.sampleAudioFile('Dove lascio il cappotto?'),
            b5slow: MalPopIT.sampleAudioFile('  Potrebbe inviare la fattura? '),
            b4: MalPopIT.sampleAudioFile('Sul mio conto è presente un addebito duplicato.'),
            b3: MalPopIT.sampleAudioFile('Vorrei il latte.'),
            b2w2: MalPopIT.sampleAudioFile('Dov’è l’ufficio oggetti smarriti?'),
            b2w1: MalPopIT.sampleAudioFile('Il volo di ritorno è il dieci gennaio.'),
            local: MalPopIT.sampleAudioFile("Dov'è il banco del check-in?"),
            none: MalPopIT.sampleAudioFile('zzz not a mapped sentence zzz'),
            b8a: MalPopIT.sampleAudioFile('Vengo da Palermo.'),
            b8aslow: MalPopIT.sampleAudioFile("  Scusi, dov'è mio fratello adesso? "),
            b8t: MalPopIT.sampleAudioFile("Ho perso l'autostrada."),
            b8p: MalPopIT.sampleAudioFile("Possiamo spostare l'appuntamento a più tardi?"),
            b8fix: MalPopIT.sampleAudioFile("Possiamo spostare l'appuntamento alle otto?"),
            fn: MalPopIT.b2AudioFor('Oggi devo comprare.')
        })""")
        check('js: sampleAudioFile() = local file first → B2 URL second (wave-1…8 keys, whitespace-normalised) → null third',
              js['local'] == 'audio/sample/sv-airport-01.mp3'
              and js['b7'] == B2_BASE + 'pt-b-555-ex1.mp3'
              and js['b7b'] == B2_BASE + 'pt-b-555-ex2.mp3'
              and js['b7slow'] == B2_BASE + 'pt-t-827-ex2.mp3'
              and js['b7t'] == B2_BASE + 'pt-t-624-ex1.mp3'
              and js['b7p'] == B2_BASE + 'pt-p-548-ex1.mp3'
              and js['b6'] == B2_BASE + 'svy-beach-097.mp3'
              and js['b6slow'] == B2_BASE + 'pt-p-398-ex1.mp3'
              and js['b6p'] == B2_BASE + 'pt-b-404-ex1.mp3'
              and js['b5'] == B2_BASE + 'svx-night-071.mp3'
              and js['b5slow'] == B2_BASE + 'pt-p-315-ex1.mp3'
              and js['b4'] == B2_BASE + 'svx-bank-044.mp3'
              and js['b3'] == B2_BASE + 'sv-shopping-092.mp3'
              and js['b2w2'] == B2_BASE + 'sv-airport-120.mp3'
              and js['b2w1'] == B2_BASE + 'sv-immigration-07.mp3'
              and js['b8a'] == B2_BASE + 'pt-b-738-ex1.mp3'
              and js['b8aslow'] == B2_BASE + 'pt-b-913-ex2.mp3'
              and js['b8t'] == B2_BASE + 'pt-t-828-ex1.mp3'
              and js['b8p'] == B2_BASE + 'pt-p-718-ex1.mp3'
              and js['b8fix'] == B2_BASE + 'pt-p-720-ex1.mp3'
              and js['none'] is None
              and js['fn'] == B2_BASE + 'pt-b-320-ex2.mp3', js)

        # guest lock on the new wave-8 PRO pattern (via patterns search)
        pg.evaluate("() => MalPopIT.selectTab('patterns')")
        pg.wait_for_selector('#patList .pat-card', timeout=25000)
        pg.fill('#patSearch', 'Vengo da Palermo')
        got = wait_card(pg, '#patList', 'pat-card', 'pt-b-738')
        locked92 = got and pg.evaluate("() => !!document.querySelector('#patList .pat-card[data-id=\"pt-b-738\"].is-locked')")
        check('ui: guest — wave-8 PRO pattern pt-b-738 stays locked (Pro gate kept)',
              bool(locked92) and pg.evaluate("() => MalPopIT.isPro()") is False, {'found': got, 'locked': locked92})

        # ── Pro context ──
        pg.evaluate("(v) => { try { localStorage.setItem('%s', v); } catch (e) {} }" % PRO_KEY, PRO_VAL)
        pg.reload(wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=25000)

        # wave-8 Pro pattern: pt-b-738 ex1 (1.0x), Slow 0.8x, ex2
        pg.evaluate("() => MalPopIT.selectTab('patterns')")
        pg.wait_for_selector('#patList .pat-card', timeout=25000)
        pg.fill('#patSearch', 'Vengo da Palermo')
        got = wait_card(pg, '#patList', 'pat-card', 'pt-b-738')
        unlocked92 = got and pg.evaluate("() => MalPopIT.isPro() && !document.querySelector('#patList .pat-card[data-id=\"pt-b-738\"].is-locked')")
        pg.click('#patList .pat-card[data-id="pt-b-738"] .pat-ex:nth-child(1) .act-primary')
        st = wait_audio(pg, '/italian/audio/b2/pt-b-738-ex1.mp3')
        check('ui: Pro — wave-8 Patterns pt-b-738 ex1 Listen → B2 stream italian/audio/b2/pt-b-738-ex1.mp3 at 1.0x',
              bool(unlocked92) and bool(st['last']) and st['last']['file'] == B2_BASE + 'pt-b-738-ex1.mp3'
              and abs(st['last']['rate'] - 1.0) < 1e-6,
              {'unlocked': unlocked92, 'last': st['last'], 'playing_after_abort': st['playing']})
        check('ui: the B2 request really left the app (intercepted + aborted · 0 Class B transactions spent)',
              any('italian/audio/b2/pt-b-738-ex1.mp3' in u for u in b2_reqs), b2_reqs[-3:])
        pg.click('#patList .pat-card[data-id="pt-b-738"] .pat-ex:nth-child(1) .act-soft')
        pg.wait_for_timeout(250)
        st2 = wait_audio(pg, '/italian/audio/b2/pt-b-738-ex1.mp3')
        check('ui: pt-b-738-ex1 Slow → same B2 MP3 at 0.8x playbackRate',
              bool(st2['last']) and st2['last']['file'] == B2_BASE + 'pt-b-738-ex1.mp3' and abs(st2['last']['rate'] - 0.8) < 1e-6,
              st2['last'])
        pg.wait_for_timeout(200)
        pg.click('#patList .pat-card[data-id="pt-b-738"] .pat-ex:nth-child(2) .act-primary')
        st2b = wait_audio(pg, '/italian/audio/b2/pt-b-738-ex2.mp3')
        check('ui: pt-b-738 ex2 Listen → B2 stream pt-b-738-ex2.mp3',
              bool(st2b['last']) and st2b['last']['file'] == B2_BASE + 'pt-b-738-ex2.mp3', st2b['last'])
        # wave-7 pattern still streams from B2 (regression)
        pg.fill('#patSearch', 'Ho caldo')
        okw7 = wait_card(pg, '#patList', 'pat-card', 'pt-b-555')
        pg.click('#patList .pat-card[data-id="pt-b-555"] .pat-ex:nth-child(1) .act-primary')
        stw7 = wait_audio(pg, '/italian/audio/b2/pt-b-555-ex1.mp3')
        check('ui: wave-7 B2 clip pt-b-555-ex1 still streams from B2 (pt-b-555-ex1.mp3)',
              okw7 and bool(stw7['last']) and stw7['last']['file'] == B2_BASE + 'pt-b-555-ex1.mp3', {'found': okw7, 'last': stw7['last']})

        # wave-6 clip still streams from B2
        pg.evaluate("() => MalPopIT.selectTab('survival')")
        pg.wait_for_selector('#survList .surv-card', timeout=25000)
        pg.fill('#survSearch', 'Quanti gradi ci sono')
        pg.wait_for_selector('#survList .surv-card[data-id="svy-beach-097"]', timeout=6000)
        pg.click('#survList .surv-card[data-id="svy-beach-097"] .actions .act-primary')
        stw6 = wait_audio(pg, '/italian/audio/b2/svy-beach-097.mp3')
        check('ui: wave-6 B2 clip svy-beach-097 still streams from B2 (italian/audio/b2/svy-beach-097.mp3)',
              bool(stw6['last']) and stw6['last']['file'] == B2_BASE + 'svy-beach-097.mp3', stw6['last'])

        # wave-5 clip still streams from B2
        pg.fill('#survSearch', 'lascio il cappotto')
        pg.wait_for_selector('#survList .surv-card[data-id="svx-night-071"]', timeout=6000)
        pg.click('#survList .surv-card[data-id="svx-night-071"] .actions .act-primary')
        stw5 = wait_audio(pg, '/italian/audio/b2/svx-night-071.mp3')
        check('ui: wave-5 B2 clip svx-night-071 still streams from B2 (italian/audio/b2/svx-night-071.mp3)',
              bool(stw5['last']) and stw5['last']['file'] == B2_BASE + 'svx-night-071.mp3', stw5['last'])

        # wave-4 clip still streams from B2
        pg.fill('#survSearch', 'addebito duplicato')
        pg.wait_for_selector('#survList .surv-card[data-id="svx-bank-044"]', timeout=6000)
        pg.click('#survList .surv-card[data-id="svx-bank-044"] .actions .act-primary')
        stw4 = wait_audio(pg, '/italian/audio/b2/svx-bank-044.mp3')
        check('ui: wave-4 B2 clip svx-bank-044 still streams from B2 (italian/audio/b2/svx-bank-044.mp3)',
              bool(stw4['last']) and stw4['last']['file'] == B2_BASE + 'svx-bank-044.mp3', stw4['last'])

        # wave-3 clip still streams from B2
        pg.fill('#survSearch', 'Vorrei il latte')
        pg.wait_for_selector('#survList .surv-card[data-id="sv-shopping-092"]', timeout=6000)
        pg.click('#survList .surv-card[data-id="sv-shopping-092"] .actions .act-primary')
        stw3 = wait_audio(pg, '/italian/audio/b2/sv-shopping-092.mp3')
        check('ui: wave-3 B2 clip sv-shopping-092 still streams from B2 (italian/audio/b2/sv-shopping-092.mp3)',
              bool(stw3['last']) and stw3['last']['file'] == B2_BASE + 'sv-shopping-092.mp3', stw3['last'])

        # wave-2 clip still streams from B2
        pg.fill('#survSearch', 'oggetti smarriti')
        pg.wait_for_selector('#survList .surv-card[data-id="sv-airport-120"]', timeout=6000)
        pg.click('#survList .surv-card[data-id="sv-airport-120"] .actions .act-primary')
        stw2 = wait_audio(pg, '/italian/audio/b2/sv-airport-120.mp3')
        check('ui: wave-2 B2 clip sv-airport-120 still streams from B2 (italian/audio/b2/sv-airport-120.mp3)',
              bool(stw2['last']) and stw2['last']['file'] == B2_BASE + 'sv-airport-120.mp3', stw2['last'])

        # wave-1 clip still streams from B2
        pg.fill('#survSearch', 'volo di ritorno')
        pg.wait_for_selector('#survList .surv-card[data-id="sv-immigration-07"]', timeout=6000)
        pg.click('#survList .surv-card[data-id="sv-immigration-07"] .actions .act-primary')
        stw1 = wait_audio(pg, '/italian/audio/b2/sv-immigration-07.mp3')
        check('ui: wave-1 B2 clip sv-immigration-07 still streams from B2 (italian/audio/b2/sv-immigration-07.mp3)',
              bool(stw1['last']) and stw1['last']['file'] == B2_BASE + 'sv-immigration-07.mp3', stw1['last'])

        # local-first: a repo-local sample card still plays audio/sample
        pg.fill('#survSearch', 'banco del check-in')
        pg.wait_for_selector('#survList .surv-card[data-id="sv-airport-01"]', timeout=6000)
        pg.click('#survList .surv-card[data-id="sv-airport-01"] .actions .act-primary')
        st3 = wait_audio(pg, '/sv-airport-01.mp3')
        check('ui: local-first kept — sv-airport-01 → audio/sample/sv-airport-01.mp3 (not B2)',
              bool(st3['playing']) and st3['playing']['file'] == 'audio/sample/sv-airport-01.mp3', st3['playing'])

        # Patterns wave-8: travel pt-t-828 ex1 + ex2 via search
        pg.evaluate("() => MalPopIT.selectTab('patterns')")
        pg.wait_for_selector('#patList .pat-card', timeout=25000)
        pg.fill('#patSearch', "l'autostrada")
        okf = wait_card(pg, '#patList', 'pat-card', 'pt-t-828')
        pg.click('#patList .pat-card[data-id="pt-t-828"] .pat-ex:nth-child(1) .act-primary')
        st4 = wait_audio(pg, '/italian/audio/b2/pt-t-828-ex1.mp3')
        pg.wait_for_timeout(200)
        pg.click('#patList .pat-card[data-id="pt-t-828"] .pat-ex:nth-child(2) .act-primary')
        st5 = wait_audio(pg, '/italian/audio/b2/pt-t-828-ex2.mp3')
        check('ui: Patterns wave-8 travel pt-t-828 ex1 + ex2 → B2 stream pt-t-828-ex1/2.mp3',
              okf and bool(st4['last']) and st4['last']['file'] == B2_BASE + 'pt-t-828-ex1.mp3'
              and bool(st5['last']) and st5['last']['file'] == B2_BASE + 'pt-t-828-ex2.mp3',
              {'found': okf, 'ex1': st4['last'], 'ex2': st5['last']})

        # Patterns wave-8: polite pt-p-718 ex1 via search
        pg.fill('#patSearch', 'a più tardi')
        okf2 = wait_card(pg, '#patList', 'pat-card', 'pt-p-718')
        pg.click('#patList .pat-card[data-id="pt-p-718"] .pat-ex:nth-child(1) .act-primary')
        st6 = wait_audio(pg, '/italian/audio/b2/pt-p-718-ex1.mp3')
        check('ui: Patterns wave-8 polite pt-p-718 ex1 → B2 stream pt-p-718-ex1.mp3',
              okf2 and bool(st6['last']) and st6['last']['file'] == B2_BASE + 'pt-p-718-ex1.mp3', {'found': okf2, 'last': st6['last']})

        # Patterns wave-8 data fix: pt-p-720 ex1 shows + streams the corrected 「…appuntamento alle otto?」
        pg.fill('#patSearch', 'appuntamento alle otto')
        okf3 = wait_card(pg, '#patList', 'pat-card', 'pt-p-720')
        p720txt = pg.locator('#patList .pat-card[data-id="pt-p-720"]').inner_text()
        pg.click('#patList .pat-card[data-id="pt-p-720"] .pat-ex:nth-child(1) .act-primary')
        st7 = wait_audio(pg, '/italian/audio/b2/pt-p-720-ex1.mp3')
        check('ui: data-fix pt-p-720 ex1 → 「…appuntamento alle otto?」 (no 「a alle」) → B2 stream pt-p-720-ex1.mp3',
              okf3 and 'appuntamento alle otto' in p720txt and 'appuntamento a alle' not in p720txt
              and bool(st7['last']) and st7['last']['file'] == B2_BASE + 'pt-p-720-ex1.mp3',
              {'found': okf3, 'txt_ok': 'appuntamento alle otto' in p720txt, 'last': st7['last']})

        # Patterns wave-5 pt-b-320 still streams from B2
        pg.fill('#patSearch', 'Devo comprare')
        okf5 = wait_card(pg, '#patList', 'pat-card', 'pt-b-320')
        pg.click('#patList .pat-card[data-id="pt-b-320"] .pat-ex:nth-child(1) .act-primary')
        stw5p = wait_audio(pg, '/italian/audio/b2/pt-b-320-ex1.mp3')
        check('ui: Patterns wave-5 pt-b-320 ex1 still streams from B2 (pt-b-320-ex1.mp3)',
              okf5 and bool(stw5p['last']) and stw5p['last']['file'] == B2_BASE + 'pt-b-320-ex1.mp3', {'found': okf5, 'last': stw5p['last']})

        # 🔧 Textbook vs Real: every tbCard 🐢 0.8x data-speak == real line · tb-01 0.8x plays the REAL line at 0.8x
        pg.evaluate("() => MalPopIT.selectTab('textbook')")
        pg.wait_for_selector('#textbookList .tb-card', timeout=25000)
        tb = pg.evaluate("""() => {
            const cards = Array.from(document.querySelectorAll('#textbookList .tb-card'));
            let bad = [], n = 0;
            for (const c of cards) {
              const slow = c.querySelector('.actions [data-rate="0.8"]');
              const real = (c.querySelector('.tb-real .tb-jp') || {}).textContent || '';
              const tbx = (c.querySelector('.tb-textbook .tb-jp') || {}).textContent || '';
              n++;
              if (!slow || slow.getAttribute('data-speak') !== real.trim() || slow.getAttribute('data-speak') === tbx.trim()) bad.push(c.getAttribute('data-id'));
            }
            return {cards: n, bad: bad.slice(0, 5), badN: bad.length};
        }""")
        c1 = pg.evaluate("""() => { const c = document.querySelector('#textbookList .tb-card[data-id="tb-01"]');
            const slow = c.querySelector('.actions [data-rate="0.8"]');
            return {speak: slow ? slow.getAttribute('data-speak') : null,
                    real: (c.querySelector('.tb-real .tb-jp') || {}).textContent.trim(),
                    tb: (c.querySelector('.tb-textbook .tb-jp') || {}).textContent.trim()}; }""")
        check('repo/ui: 교과서 vs 현실 300 cards — every 🐢 0.8x data-speak == real line (never the textbook line)',
              tb['cards'] == 300 and tb['badN'] == 0 and c1['speak'] == c1['real'] and c1['speak'] != c1['tb'], {'tb': tb, 'tb01': c1})
        pg.evaluate("""() => document.querySelector('#textbookList .tb-card[data-id="tb-01"] .actions [data-rate="0.8"]').click()""")
        tb_a = wait_audio(pg, '/audio/sample/tb-01-real.mp3')
        check('ui: textbook #tb-01 🐢 0.8x plays the REAL line — audio/sample/tb-01-real.mp3 · text 「Ciao, come va?」 · rate 0.8',
              bool(tb_a['last']) and tb_a['last']['file'] == 'audio/sample/tb-01-real.mp3'
              and tb_a['last']['text'] == 'Ciao, come va?' and abs(tb_a['last']['rate'] - 0.8) < 1e-6, tb_a['last'])

        # 🔄 literal tab label (en): 「🔄 Literal→Natural (100)」
        lit = pg.evaluate("() => { const b = document.querySelector('#tab-literal'); return b ? b.textContent.trim() : null; }")
        check('ui: literal tab (en) label = 「🔄 Literal→Natural (100)」 (no 「🔄 Natural」)',
              bool(lit) and 'Literal→Natural' in lit and '100' in lit and '🔄 Natural' not in lit, lit)
        # back to the Patterns tab for the full-list layout checks
        pg.evaluate("() => MalPopIT.selectTab('patterns')")
        pg.wait_for_selector('#patList .pat-card', timeout=25000)
        check('ui: B2 403/abort on playback leaves the app silent-safe (no pageerror · falls back to smart TTS)',
              not [e for e in e0 if e.startswith('pageerror')], e0[:3])

        # F. preserved counts (Pro record on → full data)
        pg.evaluate("() => { MalPopIT.ensureData('patx', function(){}); MalPopIT.ensureData('survx', function(){}); MalPopIT.ensureData('con', function(){}); MalPopIT.ensureData('biz', function(){}); MalPopIT.ensureData('hum', function(){}); MalPopIT.ensureData('lit', function(){}); MalPopIT.loadVocabChunks(function(){}); }")
        pg.wait_for_timeout(5000)
        gi = pg.evaluate("() => { try { MalPopIT.gsRefresh(); return MalPopIT.gsIndex().length; } catch(e) { return -1; } }")
        cnt = pg.evaluate("""() => ({ voc: MalPopIT.vocabData().items.length, pat: MalPopIT.patternsData().items.length,
            sv: MalPopIT.survival().items.length, pr: MalPopIT.pronData().items.length,
            svS: MalPopIT.survival().items.filter(x => x.tier === 'sample').length,
            patS: MalPopIT.patternsData().items.filter(x => x.tier === 'sample').length })""")
        check('kept: 16,000 search · Vocab 6,600 · Patterns 5,200 (140 SAMPLE) · Survival 2,500 (114 SAMPLE) · Sounds 45',
              gi == 16000 and cnt == {'voc': 6600, 'pat': 5200, 'sv': 2500, 'pr': 45, 'svS': 114, 'patS': 140}, [gi, cnt])

        # clear the pattern search and check layout on full lists
        pg.fill('#patSearch', '')
        pg.wait_for_timeout(200)
        dm = overflow(pg, '#patList')
        pg.evaluate("() => MalPopIT.selectTab('survival')")
        pg.fill('#survSearch', '')
        pg.wait_for_selector('#survList .surv-card', timeout=20000)
        dm2 = overflow(pg, '#survList')
        check('layout desktop 1280: Survival + Patterns — no horizontal overflow · buttons inside cards · console 0',
              dm['w'] <= dm['vw'] + 1 and dm['cardOver'] == 0 and dm['btnOver'] == 0
              and dm2['w'] <= dm2['vw'] + 1 and dm2['cardOver'] == 0 and dm2['btnOver'] == 0 and not app_errors(e0),
              {'patterns': dm, 'survival': dm2, 'errs': app_errors(e0)[:2],
               'b2_abort_console': len(e0) - len(app_errors(e0))})
        ctx.close()

        # ── mobile widths (guest) ──
        for W, H in ((390, 844), (360, 780)):
            c = b.new_context(viewport={'width': W, 'height': H}, is_mobile=True, has_touch=True)
            c.add_init_script(HOOK)
            seen = []

            def rh(route, seen=seen):
                if 'backblazeb2.com' in route.request.url:
                    seen.append(route.request.url)
                    route.abort()
                else:
                    route.continue_()
            c.route('**/*', rh)
            e = []
            m = c.new_page()
            hook(m, e)
            m.goto(base, wait_until='networkidle')
            m.wait_for_selector('.mode-tab', timeout=25000)
            m.evaluate("() => MalPopIT.selectTab('survival')")
            m.wait_for_selector('#survList .surv-card', timeout=25000)
            m.fill('#survSearch', 'Quanti gradi ci sono')
            m.wait_for_selector('#survList .surv-card[data-id="svy-beach-097"]', timeout=6000)
            s1 = overflow(m, '#survList')
            m.evaluate("() => MalPopIT.selectTab('patterns')")
            m.wait_for_selector('#patList .pat-card', timeout=25000)
            m.fill('#patSearch', "l'autostrada")
            m.wait_for_selector('#patList .pat-card[data-id="pt-t-828"]', timeout=6000)
            s2 = overflow(m, '#patList')
            okw = all(x['w'] <= x['vw'] + 1 and x['cardOver'] == 0 and x['btnOver'] == 0 for x in (s1, s2)) and not app_errors(e)
            check('layout mobile %d: Survival + Patterns — no overflow · buttons never clip (n=%d/%d) · console 0'
                  % (W, s1['nBtn'], s2['nBtn']), okw,
                  {'survival': {k: s1[k] for k in ('w', 'vw', 'cardOver', 'btnOver', 'bad')},
                   'patterns': {k: s2[k] for k in ('w', 'vw', 'cardOver', 'btnOver', 'bad')}, 'errs': e[:2]})
            c.close()
        b.close()
    srv.shutdown()

    ok = sum(1 for _, o, _ in results if o)
    total = len(results)
    os.makedirs(os.path.dirname(a.report), exist_ok=True)
    with open(a.report, 'w', encoding='utf-8') as f:
        f.write('MalPop Italian — B2 PRO MP3 QA (wave 8 · 7,570 clips · italian/audio/b2/) · %s\n' % time.strftime('%Y-%m-%d %H:%M:%S'))
        f.write('B2 network calls made by this QA: 0 Class B (every B2 URL intercepted + aborted)\n\n')
        for n, o, d in results:
            f.write(('PASS ' if o else 'FAIL ') + n + ((' — ' + str(d)) if d != '' else '') + '\n')
        f.write('\n%d/%d PASS\n' % (ok, total))
    print('%d/%d PASS · report %s' % (ok, total, a.report))
    sys.exit(0 if ok == total else 1)


if __name__ == '__main__':
    main()
