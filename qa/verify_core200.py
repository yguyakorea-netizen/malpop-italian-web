#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""🎙️ MalPop Italian — +200 core MP3 QA (Survival +100 · Patterns +100 → 369 sample clips).

Checks (local server by default · --live runs the same checks against https://it.malpop.com/):
  A. Repo: audio/sample 369 files (sv-*/svx-*/svy-* 138 · pt-*-ex* 124 · other 107) · SAMPLE_AUDIO_MAP 369 keys → 369 unique files
           · legacy 169 entries intact (spot-checked) · manifest 373 rows → 369 files · index.html app.js?v=20261230core200 · id="vipPass"
  B. HTTP: all 369 sample MP3 return 200
  C. UI: Survival sv-airport-03 (new) Listen → sv-airport-03.mp3 · Slow 0.8x · 🔁 3x loop 1.0→0.8→1.0 · new situation beach svy-beach-001
         Patterns pt-b-05 ex1/ex2 → pt-b-05-ex1/2.mp3 · travel pt-t-05 ex1 → pt-t-05-ex1.mp3 · polite pt-p-20 ex2 → pt-p-20-ex2.mp3
         PRO pt-b-11 locked for guest → unlocked with Pro record → pt-b-11-ex1.mp3
  D. Preserved: search index 16,000 · Vocab 6,600 · Patterns 5,200 · Survival 2,500 (114 SAMPLE) · Sounds 45 · guest Pro lock
  E. Desktop 1280 + mobile 390/360/320: no horizontal overflow · card buttons never clip · console/page errors 0

Usage: python3 qa/verify_core200.py [--live] [--report qa/out/report_core200.txt]
"""
import argparse, functools, http.server, json, os, re, socketserver, sys, threading, time, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
LIVE = 'https://it.malpop.com/'
VER = 'app.js?v=20270101b2pro12570'
PRO_KEY = 'malpop_it_pro_v1'
PRO_VAL = json.dumps({"pro": True, "plan": "vip", "checkedAt": int(time.time() * 1000)})

results = []


def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)[:300]) if detail != '' else ''), flush=True)
    return bool(ok)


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
    ap.add_argument('--live', action='store_true')
    ap.add_argument('--report', default=os.path.join(HERE, 'out', 'report_core200.txt'))
    a = ap.parse_args()
    live = a.live
    tag = 'LIVE' if live else 'LOCAL'

    # ── A. repo-side ─────────────────────────────────────────────
    app = open(os.path.join(ROOT, 'app.js'), encoding='utf-8').read()
    idx = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    mp = json.loads(re.search(r'var SAMPLE_AUDIO_MAP = (\{.*?\});', app, re.S).group(1))
    sample_files = sorted(f[:-4] for f in os.listdir(os.path.join(ROOT, 'audio/sample')) if f.endswith('.mp3'))
    check('repo: audio/sample = 369 MP3 files', len(sample_files) == 369, len(sample_files))
    check('repo: SAMPLE_AUDIO_MAP 369 keys → 369 unique files · all present on disk',
          len(mp) == 369 and len(set(mp.values())) == 369 and set(mp.values()) == set('audio/sample/%s.mp3' % s for s in sample_files),
          {'keys': len(mp), 'files': len(sample_files),
           'missing': sorted(set('audio/sample/%s.mp3' % s for s in sample_files) - set(mp.values()))[:5]})
    vals = list(mp.values())
    sv_n = sum(1 for v in vals if v.startswith('audio/sample/sv'))
    pt_n = sum(1 for v in vals if re.search(r'/pt-[btp]-\d+-ex\d\.mp3$', v))
    check('repo: Survival 138 files (38 legacy + 100 new) · Patterns 124 files (24 legacy + 100 new) · other 107 legacy → 369',
          sv_n == 138 and pt_n == 124 and len(vals) - sv_n - pt_n == 107, {'sv': sv_n, 'pt': pt_n, 'other': len(vals) - sv_n - pt_n})
    legacy_probe = ['ciao', 'casa', "Dov'è il banco del check-in?", 'Sono Anna.', 'ma', "Un caffè, per favore.",
                    'Daje!', 'Ho mal di testa.', 'Ciao, come stai?']
    legacy_ok = all(k in mp for k in legacy_probe) and mp.get('ciao') == 'audio/sample/snd-pr-cg-01.mp3' \
        and mp.get("Dov'è il banco del check-in?") == 'audio/sample/sv-airport-01.mp3' \
        and mp.get('Sono Anna.') == 'audio/sample/pt-b-01-ex1.mp3' and mp.get('ma') == 'audio/sample/gw-001.mp3'
    check('repo: legacy 169 entries intact (spot-check 9 legacy keys · 4 exact paths)', legacy_ok, [k for k in legacy_probe if k not in mp])
    new_probe = {'Ecco il mio passaporto e il biglietto.': 'audio/sample/sv-airport-03.mp3', 'Devo imbarcare due bagagli.': 'audio/sample/sv-airport-07.mp3',
                 'Scusi, dove si trova la spiaggia comunale?': 'audio/sample/svy-beach-001.mp3', 'La sdraio è libera?': 'audio/sample/svy-beach-004.mp3',
                 'Questo è il mio biglietto.': 'audio/sample/pt-b-05-ex1.mp3', 'Come si va allo stadio?': 'audio/sample/pt-t-05-ex1.mp3',
                 'Sarei grato se potesse confermare.': 'audio/sample/pt-p-05-ex1.mp3', 'Resto a Sua disposizione.': 'audio/sample/pt-p-20-ex2.mp3'}
    check('repo: new keys mapped (sv-airport-03 · sv-airport-07 · svy-beach-001 · svy-beach-004 · pt-b-05-ex1 · pt-t-05-ex1 · pt-p-05-ex1 · pt-p-20-ex2)',
          all(mp.get(k) == v for k, v in new_probe.items()), {k: mp.get(k) for k in new_probe})
    check('repo: index.html loads ' + VER + ' · id="vipPass" · privacy.html kept',
          ('<script src="%s"></script>' % VER) in idx and 'id="vipPass"' in idx
          and os.path.exists(os.path.join(ROOT, 'privacy.html')), '')
    new_files = ['sv-airport-03', 'sv-airport-07', 'svy-beach-001', 'pt-b-05-ex1', 'pt-t-05-ex1', 'pt-p-20-ex2']
    check('repo: new MP3 sizes ≥ 800 B (24 kHz mono 48 kbps)', all(os.path.getsize(os.path.join(ROOT, 'audio/sample', s + '.mp3')) >= 800 for s in new_files), new_files)
    import hashlib
    md5s = [hashlib.md5(open(os.path.join(ROOT, 'audio/sample', s + '.mp3'), 'rb').read()).hexdigest() for s in sample_files]
    check('repo: 369 sample MP3 all distinct (md5 unique → 0 duplicate audio)', len(set(md5s)) == 369, {'files': len(md5s), 'unique': len(set(md5s))})
    man = json.load(open(os.path.join(ROOT, 'qa', 'sample_mp3_manifest.json'), encoding='utf-8'))
    mfiles = sorted({r['file'] for r in man['rows']})
    mkeys = {r['key'] for r in man['rows']}
    check('repo: manifest 373 rows → 369 files · 369 keys = SAMPLE_AUDIO_MAP keys',
          len(man['rows']) == 373 and man['clips'] == 373 and man['files'] == 369 and len(mfiles) == 369 and mkeys == set(mp.keys()),
          {'rows': len(man['rows']), 'files': len(mfiles), 'keys': len(mkeys)})

    sync_playwright = load_playwright()
    srv = None
    if live:
        base = LIVE
    else:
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

    def wait_audio(pg, suffix, ms=5000):
        w = 0
        st = state(pg)
        while w < ms and not (st['last'] and st['last']['file'].endswith(suffix)):
            pg.wait_for_timeout(150); w += 150
            st = state(pg)
        pg.wait_for_timeout(150)
        return state(pg)

    def overflow_metrics(pg, root):
        return pg.evaluate("""(root) => {
          const cards = Array.from(document.querySelectorAll(root + ' .card'));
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
        # ── B + C + D: desktop 1280 ─────────────────────────────
        c0 = b.new_context(viewport={'width': 1280, 'height': 900})
        c0.add_init_script(HOOK)
        e0 = []
        pg = c0.new_page(); hook(pg, e0)
        pg.goto(base + ('?qa=' + tag.lower() if live else ''), wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=25000)
        script_src = pg.evaluate("() => Array.from(document.scripts).map(s => s.getAttribute('src') || '').filter(s => s.indexOf('app.js') === 0)[0]")
        check(tag + ': page loads ' + VER, script_src == VER, script_src)
        assets = pg.evaluate("""async () => {
          const M = MalPopIT.sampleAudioMap || {};
          const vals = Array.from(new Set(Object.values(M)));
          const bad = []; let ok = 0;
          for (let i = 0; i < vals.length; i += 40) {
            const res = await Promise.all(vals.slice(i, i + 40).map(f => fetch(f, {cache: 'no-store'}).then(r => [f, r.status]).catch(e => [f, 0])));
            res.forEach(([f, s]) => { if (s === 200) ok++; else bad.push(f + ':' + s); });
          }
          return {n: vals.length, ok, bad: bad.slice(0, 5), keys: Object.keys(M).length};
        }""")
        check(tag + ': all 369 sample MP3 HTTP 200 (incl. +200 new)', assets['n'] == 369 and assets['ok'] == 369 and not assets['bad'] and assets['keys'] == 369,
              {'ok': assets['ok'], 'n': assets['n'], 'keys': assets['keys'], 'bad': assets['bad']})

        # Survival: airport pill → new sample cards sv-airport-03..06 on first page
        pg.evaluate("() => MalPopIT.selectTab('survival')")
        pg.wait_for_selector('#survList .surv-card[data-id="sv-airport-03"]', timeout=25000)
        pg.click('#survList .surv-card[data-id="sv-airport-03"] .actions .act-primary')
        st = wait_audio(pg, '/sv-airport-03.mp3')
        ok = bool(st['playing']) and st['playing']['file'].endswith('/sv-airport-03.mp3') and abs(st['playing']['rate'] - 1.0) < 1e-6
        check(tag + ': Survival sv-airport-03 Listen → <audio> audio/sample/sv-airport-03.mp3 1.0x playing', ok, st)
        pg.click('#survList .surv-card[data-id="sv-airport-03"] .actions .act-soft')
        pg.wait_for_timeout(200)
        st2 = wait_audio(pg, '/sv-airport-03.mp3')
        check(tag + ': Survival sv-airport-03 Slow → same MP3 at 0.8x playbackRate',
              bool(st2['playing']) and st2['playing']['file'].endswith('/sv-airport-03.mp3') and abs(st2['playing']['rate'] - 0.8) < 1e-6, st2['playing'])
        # loop 3x 1.0 → 0.8 → 1.0 on sv-airport-03
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#survList .surv-card[data-id="sv-airport-03"] .actions .act-loop')
        pg.wait_for_function("() => window.__audioLog.length >= 3", timeout=15000)
        rates = [round(x['rate'], 2) for x in pg.evaluate("() => window.__audioLog.slice(0, 3)")]
        srcs = [x['src'].split('/')[-1] for x in pg.evaluate("() => window.__audioLog.slice(0, 3)")]
        check(tag + ': Survival sv-airport-03 🔁 3회 루프 → same MP3 1.0 → 0.8 → 1.0', rates == [1.0, 0.8, 1.0] and srcs == ['sv-airport-03.mp3'] * 3, {'rates': rates, 'srcs': srcs})
        pg.click('#survList .surv-card[data-id="sv-airport-03"] .actions .act-loop'); pg.wait_for_timeout(250)
        # new situation: beach (lazy data-survival-3.js)
        pg.wait_for_function("() => MalPopIT.lazyReady('survx')", timeout=25000)
        pg.click('#survPills [data-surv-cat="beach"]')
        pg.wait_for_selector('#survList .surv-card[data-id="svy-beach-001"]', timeout=20000)
        pg.click('#survList .surv-card[data-id="svy-beach-001"] .actions .act-primary')
        st3 = wait_audio(pg, '/svy-beach-001.mp3')
        check(tag + ': Survival beach svy-beach-001 Listen → audio/sample/svy-beach-001.mp3 playing',
              bool(st3['playing']) and st3['playing']['file'].endswith('/svy-beach-001.mp3') and abs(st3['playing']['rate'] - 1.0) < 1e-6, st3['playing'])
        # PRO new clip sv-airport-07: guest locked (Pro lock kept)
        pg.click('#survPills [data-surv-cat="airport"]'); pg.wait_for_timeout(300)
        pg.wait_for_selector('#survList .surv-card[data-id="sv-airport-07"]', timeout=20000)
        locked07 = pg.evaluate("() => !!document.querySelector('#survList .surv-card[data-id=\"sv-airport-07\"].is-locked')")
        check(tag + ': new PRO clip sv-airport-07 is locked for guests (guest Pro lock kept, isPro false)',
              locked07 and pg.evaluate("() => MalPopIT.isPro()") is False, {'locked07': locked07})

        # Patterns: new SAMPLE pt-b-05 ex1/ex2
        pg.evaluate("() => MalPopIT.selectTab('patterns')")
        pg.wait_for_selector('#patList .pat-card[data-id="pt-b-05"]', timeout=25000)
        pg.click('#patList .pat-card[data-id="pt-b-05"] .pat-ex:nth-child(1) .act-primary')
        st4 = wait_audio(pg, '/pt-b-05-ex1.mp3')
        check(tag + ': Patterns pt-b-05 ex1 Listen → <audio> audio/sample/pt-b-05-ex1.mp3 playing',
              bool(st4['playing']) and st4['playing']['file'].endswith('/pt-b-05-ex1.mp3') and st4['playing']['text'] == 'Questo è il mio biglietto.', st4['playing'])
        pg.wait_for_timeout(200)
        pg.click('#patList .pat-card[data-id="pt-b-05"] .pat-ex:nth-child(2) .act-primary')
        st5 = wait_audio(pg, '/pt-b-05-ex2.mp3')
        check(tag + ': Patterns pt-b-05 ex2 Listen → audio/sample/pt-b-05-ex2.mp3',
              bool(st5['playing']) and st5['playing']['file'].endswith('/pt-b-05-ex2.mp3') and st5['playing']['text'] == 'Questo è il tuo posto?', st5['playing'])
        # travel level: pt-t-05 ex1
        pg.click('#patPills [data-pat-level="travel"]')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-t-05"]', timeout=20000)
        pg.click('#patList .pat-card[data-id="pt-t-05"] .pat-ex:nth-child(1) .act-primary')
        st6 = wait_audio(pg, '/pt-t-05-ex1.mp3')
        check(tag + ': Patterns travel pt-t-05 ex1 Listen → audio/sample/pt-t-05-ex1.mp3',
              bool(st6['playing']) and st6['playing']['file'].endswith('/pt-t-05-ex1.mp3'), st6['playing'])
        # polite level: last new polite clip pt-p-20 ex2
        pg.click('#patPills [data-pat-level="polite"]')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-p-20"]', timeout=20000)
        pg.click('#patList .pat-card[data-id="pt-p-20"] .pat-ex:nth-child(2) .act-primary')
        st6b = wait_audio(pg, '/pt-p-20-ex2.mp3')
        check(tag + ': Patterns polite pt-p-20 ex2 Listen → audio/sample/pt-p-20-ex2.mp3',
              bool(st6b['playing']) and st6b['playing']['file'].endswith('/pt-p-20-ex2.mp3'), st6b['playing'])

        # PRO pattern pt-b-11: locked for guest → unlock via Pro record → plays
        pg.click('#patPills [data-pat-level="beginner"]')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-b-11"]', timeout=20000)
        locked11 = pg.evaluate("() => !!document.querySelector('#patList .pat-card[data-id=\"pt-b-11\"].is-locked')")
        pg.evaluate("([k, v]) => { try { localStorage.setItem(k, v); } catch (e) {} }", [PRO_KEY, PRO_VAL])
        pg.reload(wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=25000)
        pg.evaluate("() => MalPopIT.selectTab('patterns')")
        pg.wait_for_selector('#patList .pat-card[data-id="pt-b-11"]', timeout=25000)
        unlocked11 = pg.evaluate("() => MalPopIT.isPro() && !document.querySelector('#patList .pat-card[data-id=\"pt-b-11\"].is-locked')")
        check(tag + ': pt-b-11 PRO card locked for guest · unlocked with Pro record', locked11 and unlocked11, {'guestLocked': locked11, 'proUnlocked': unlocked11})
        pg.click('#patList .pat-card[data-id="pt-b-11"] .pat-ex:nth-child(1) .act-primary')
        st7 = wait_audio(pg, '/pt-b-11-ex1.mp3')
        check(tag + ': Patterns PRO pt-b-11 ex1 Listen → audio/sample/pt-b-11-ex1.mp3 playing',
              bool(st7['playing']) and st7['playing']['file'].endswith('/pt-b-11-ex1.mp3'), st7['playing'])

        # Preserved counts (Pro record on → full data)
        pg.evaluate("() => { MalPopIT.ensureData('patx', function(){}); MalPopIT.ensureData('survx', function(){}); MalPopIT.ensureData('con', function(){}); MalPopIT.ensureData('biz', function(){}); MalPopIT.ensureData('hum', function(){}); MalPopIT.ensureData('lit', function(){}); MalPopIT.loadVocabChunks(function(){}); }")
        pg.wait_for_timeout(5000)
        gi = pg.evaluate("() => { try { MalPopIT.gsRefresh(); return MalPopIT.gsIndex().length; } catch(e) { return -1; } }")
        cnt = pg.evaluate("""() => ({ voc: MalPopIT.vocabData().items.length, pat: MalPopIT.patternsData().items.length,
            sv: MalPopIT.survival().items.length, pr: MalPopIT.pronData().items.length,
            svS: MalPopIT.survival().items.filter(x => x.tier === 'sample').length,
            patS: MalPopIT.patternsData().items.filter(x => x.tier === 'sample').length })""")
        check(tag + ' 보존: 16,000 items — Vocab 6,600 · Patterns 5,200 · Survival 2,500 (114 SAMPLE) · Sounds 45 · Search index 16,000',
              gi == 16000 and cnt == {'voc': 6600, 'pat': 5200, 'sv': 2500, 'pr': 45, 'svS': 114, 'patS': 140}, [gi, cnt])

        # Desktop layout
        dm = overflow_metrics(pg, '#patList')
        check(tag + ' desktop 1280: Patterns — no horizontal overflow · buttons inside card · 0 console errors',
              dm['w'] <= dm['vw'] + 1 and dm['cardOver'] == 0 and dm['btnOver'] == 0 and not e0, {'m': dm, 'errs': e0[:2]})
        pg.evaluate("() => MalPopIT.selectTab('survival')")
        pg.click('#survPills [data-surv-cat="airport"]')
        pg.wait_for_selector('#survList .surv-card[data-id="sv-airport-03"]', timeout=20000)
        dm2 = overflow_metrics(pg, '#survList')
        check(tag + ' desktop 1280: Survival — no horizontal overflow · buttons inside card',
              dm2['w'] <= dm2['vw'] + 1 and dm2['cardOver'] == 0 and dm2['btnOver'] == 0, dm2)
        pg.click('#survPills [data-surv-cat="beach"]')
        pg.wait_for_selector('#survList .surv-card[data-id="svy-beach-001"]', timeout=20000)
        dm3 = overflow_metrics(pg, '#survList')
        check(tag + ' desktop 1280: Survival beach — no horizontal overflow · buttons inside card',
              dm3['w'] <= dm3['vw'] + 1 and dm3['cardOver'] == 0 and dm3['btnOver'] == 0, dm3)
        c0.close()

        # ── E. mobile widths (fresh guest context: Pro locked) ──
        for W, H in ((390, 844), (360, 780), (320, 640)):
            ctx = b.new_context(viewport={'width': W, 'height': H}, is_mobile=True, has_touch=True)
            ctx.add_init_script(HOOK)
            e = []
            m = ctx.new_page(); hook(m, e)
            m.goto(base + ('?qa=' + tag.lower() + str(W) if live else ''), wait_until='networkidle')
            m.wait_for_selector('.mode-tab', timeout=25000)
            m.evaluate("() => MalPopIT.selectTab('survival')")
            m.wait_for_selector('#survList .surv-card[data-id="sv-airport-03"]', timeout=25000)
            s1 = overflow_metrics(m, '#survList')
            m.wait_for_function("() => MalPopIT.lazyReady('survx')", timeout=25000)
            m.click('#survPills [data-surv-cat="beach"]')
            m.wait_for_selector('#survList .surv-card[data-id="svy-beach-001"]', timeout=20000)
            s2 = overflow_metrics(m, '#survList')
            m.evaluate("() => MalPopIT.selectTab('patterns')")
            m.wait_for_selector('#patList .pat-card[data-id="pt-b-05"]', timeout=25000)
            p1 = overflow_metrics(m, '#patList')
            okw = all(x['w'] <= x['vw'] + 1 and x['cardOver'] == 0 and x['btnOver'] == 0 for x in (s1, s2, p1)) and not e
            check(tag + ' mobile %d: new Survival + Patterns cards — no overflow · buttons never clip (n=%d/%d/%d) · console 0' % (W, s1['nBtn'], s2['nBtn'], p1['nBtn']),
                  okw, {'airport': {k: s1[k] for k in ('w', 'vw', 'cardOver', 'nBtn', 'btnOver', 'bad')},
                        'beach': {k: s2[k] for k in ('w', 'vw', 'cardOver', 'nBtn', 'btnOver', 'bad')},
                        'patterns': {k: p1[k] for k in ('w', 'vw', 'cardOver', 'nBtn', 'btnOver', 'bad')}, 'errs': e[:2]})
            if W == 390:
                m.evaluate("() => MalPopIT.selectTab('survival')")
                m.click('#survPills [data-surv-cat="airport"]')
                m.wait_for_selector('#survList .surv-card[data-id="sv-airport-03"]', timeout=25000)
                m.click('#survList .surv-card[data-id="sv-airport-03"] .actions .act-primary')
                stm = wait_audio(m, '/sv-airport-03.mp3')
                check(tag + ' mobile 390: sv-airport-03 Listen → audio/sample/sv-airport-03.mp3 playing',
                      bool(stm['playing']) and stm['playing']['file'].endswith('/sv-airport-03.mp3'), stm['playing'])
                m.evaluate("() => MalPopIT.selectTab('patterns')")
                m.wait_for_selector('#patList .pat-card[data-id="pt-b-05"]', timeout=25000)
                m.click('#patList .pat-card[data-id="pt-b-05"] .pat-ex:nth-child(1) .act-primary')
                stm2 = wait_audio(m, '/pt-b-05-ex1.mp3')
                check(tag + ' mobile 390: pt-b-05 ex1 Listen → audio/sample/pt-b-05-ex1.mp3 playing',
                      bool(stm2['playing']) and stm2['playing']['file'].endswith('/pt-b-05-ex1.mp3'), stm2['playing'])
            ctx.close()
        b.close()
    if srv:
        srv.shutdown()

    ok = sum(1 for _, o, _ in results if o)
    total = len(results)
    head = 'MalPop Italian · +200 core MP3 (369 clips) · %s QA — %d/%d PASS · %s' % (tag, ok, total, time.strftime('%Y-%m-%d %H:%M:%S'))
    lines = [head, ''] + [('PASS ' if o else 'FAIL ') + n + ((' — ' + str(d)) if d != '' else '') for n, o, d in results]
    os.makedirs(os.path.dirname(a.report), exist_ok=True)
    open(a.report, 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
    print('\n' + head)
    return ok == total


if __name__ == '__main__':
    sys.exit(0 if main() else 1)
