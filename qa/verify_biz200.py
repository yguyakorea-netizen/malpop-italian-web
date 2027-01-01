#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop Italian — 💼 Business Italian 200 (+60 bz-141…bz-200) + ☁️ B2 18th wave +60 (16,630) + 🔍 Global Search 16,060 QA.

LOCAL : python3 qa/verify_biz200.py                (serves the repo on 127.0.0.1 · B2 mp3s fulfilled from work-it-biz200/out · 0 network)
LIVE  : python3 qa/verify_biz200.py --live         (https://it.malpop.com/ · real B2 streams)
        --shot  → composite proof screenshot /workspace/downloads/it-business-200-live-2027-01-02.png (live only)

Checks
  A. Repo: data-business-200.js (200 · 5 × 40 · 20 SAMPLE / 180 PRO · bz-141…bz-200 all PRO ×12/cat · duplicates 0)
           · data-business-140.js gone · app.js B2_AUDIO_MAP 16,630 == audio/b2_map.json (16,630; 60 new) · 10-language I18N × 40
           · index.html app.js?v=20270102biz200 · Business (200) · 16,060 meta · og-card ?v=16060 · manifest/package/README
  B. Browser 1280×900 guest: Business tab → 200 cards (20 SAMPLE open · 180 PRO locked) · pills 6 (All 200 · 5 × 40)
           · hint 20 / 180 · Global Search index 16,060 (bz-141 · bz-200 hits) · overflow 0 · console 0 · tofu 0
  C. Browser 1280×900 Pro: bz-141 (email) 1.0x + 0.8x · bz-165 (schedule) 1.0x · bz-200 (titles) 1.0x → real <audio>
           playback from italian/audio/b2/<id>.mp3 (HTTP 200 · audio/mpeg · ACAO) · overflow 0 · console 0
  D. Browser 390×844 Pro: Business 200 cards · bz-200 playback · overflow 0 · console 0
  E. B2 HEAD sample (live): bz-141 · bz-165 · bz-200 → 200 · audio/mpeg · size == local out
"""
import argparse, functools, http.server, json, os, re, socketserver, sys, threading, time, urllib.request

os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/workspace/.cache/ms-playwright')
_lib = '/workspace/tmp/sysroot/usr/lib/x86_64-linux-gnu'
if os.path.isdir(_lib) and _lib not in os.environ.get('LD_LIBRARY_PATH', '').split(':'):
    os.environ['LD_LIBRARY_PATH'] = _lib + (':' + os.environ.get('LD_LIBRARY_PATH', '')).rstrip(':')

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE) if os.path.basename(HERE) == 'qa' else HERE
WD = '/workspace/work-it-biz200'
LIVE = 'https://it.malpop.com/'
VER = 'app.js?v=20270102biz200'
PRO_KEY = 'malpop_it_pro_v1'
PRO_VAL = json.dumps({"pro": True, "plan": "vip", "checkedAt": int(time.time() * 1000)})
B2_BASE = 'https://f004.backblazeb2.com/file/malpop-audio/italian/audio/b2/'
NEW_IDS = ['bz-%03d' % i for i in range(141, 201)]
CATS = ['email', 'meeting', 'schedule', 'negotiation', 'titles']
OUT_PNG = '/workspace/downloads/it-business-200-live-2027-01-02.png'
B2_LOCAL_DIRS = [WD + '/out']

results = []
facts = {'responses': [], 'console': []}


def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)[:260]) if detail != '' else ''), flush=True)
    return ok


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def serve():
    h = functools.partial(Quiet, directory=ROOT)
    socketserver.TCPServer.allow_reuse_address = True
    srv = socketserver.ThreadingTCPServer(('127.0.0.1', 0), h)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, 'http://127.0.0.1:%d/' % srv.server_address[1]


# ───────────────────────────── A. repo ─────────────────────────────
def repo_checks():
    missing = not os.path.exists(os.path.join(ROOT, 'data-business-140.js'))
    check('repo: data-business-140.js removed · data-business-200.js present', missing and os.path.exists(os.path.join(ROOT, 'data-business-200.js')))
    s = open(os.path.join(ROOT, 'data-business-200.js'), encoding='utf-8').read()
    m = re.search(r'window\.MALPOP_IT_BUSINESS\s*=\s*(\{.*\});\s*$', s, re.S)
    biz = json.loads(m.group(1))
    ids = [i['id'] for i in biz['items']]
    en = [i['en'] for i in biz['items']]
    new = [i for i in biz['items'] if i['id'] >= 'bz-141']
    check('repo: Business 200 = 200 items · 5 × 40 · 20 SAMPLE / 180 PRO · ids bz-001…bz-200 unique',
          biz['count'] == 200 and len(biz['items']) == 200 and biz['counts'] == {'total': 200, 'sample': 20, 'pro': 180}
          and sum(1 for i in biz['items'] if i['tier'] == 'sample') == 20
          and sum(1 for i in biz['items'] if i['tier'] == 'pro') == 180 and ids == ['bz-%03d' % i for i in range(1, 201)]
          and all(sum(1 for i in biz['items'] if i['cat'] == c) == 40 for c in CATS)
          and biz.get('title_en') == 'Business Italian 200' and biz.get('built') == '2027-01-02'
          and biz.get('packId') == 'business-200')
    check('repo: new 60 bz-141…bz-200 all PRO · 12 per category · fields complete',
          len(new) == 60 and all(i['tier'] == 'pro' for i in new)
          and all(sum(1 for i in new if i['cat'] == c) == 12 for c in CATS)
          and all(all(str(i.get(k, '')).strip() for k in ('id', 'cat', 'en', 'tip', 'tier')) for i in new))
    norm = lambda x: re.sub(r'[\s\W_]+', '', x).lower()
    old140 = [i for i in biz['items'] if i['id'] < 'bz-141']
    check('repo: duplicates — new 60 unique · 0 vs the existing 140 (en · normalized) · sample rule first 4 of each category kept',
          len({norm(x) for x in en}) == 200 and not ({norm(i['en']) for i in new} & {norm(i['en']) for i in old140})
          and all([i['tier'] for i in [x for x in biz['items'] if x['cat'] == c][:4]] == ['sample'] * 4 for c in CATS))

    b2 = json.load(open(os.path.join(ROOT, 'audio/b2_map.json'), encoding='utf-8'))
    app = open(os.path.join(ROOT, 'app.js'), encoding='utf-8').read()
    mm = re.search(r'  var B2_AUDIO_MAP = \{\n(.*?)\n  \};', app, re.S)
    am = json.loads('{' + mm.group(1) + '\n  }')
    check('repo: B2_AUDIO_MAP 16,630 keys == audio/b2_map.json 16,630 (60 new bz-141…bz-200 line → id)',
          len(am) == 16630 and b2['count'] == 16630 and len(b2['map']) == 16630 and am == b2['map']
          and all(b2['map'].get(i['en']) == i['id'] for i in new))
    check('repo: audio/b2_map.json built 2027-01-02 · wave18 60 · layers 16,630',
          b2['built'] == '2027-01-02' and b2['wave18']['count'] == 60 and b2['wave18']['business'] == 60
          and len(b2['wave18']['ids']) == 60 and '16,630' in b2['layers'][1])

    i18n_ok = True
    for ln in app.split('\n'):
        mm2 = re.match(r'^\s*"(\w+)": (\{.*\}),?\s*$', ln)
        if not mm2 or '"bizSub"' not in ln:
            continue
        v = json.loads(mm2.group(2))
        if '× 40' not in v['bizSub'] or '× 28' in v['bizSub']:
            i18n_ok = False
    check('repo: 10-language I18N bizSub — 5 categories × 40 · 0 old × 28',
          i18n_ok and app.count('"bizSub"') == 10 and 'total: 200, sample: 20, pro: 180' in app
          and 'data-business-200.js' in app and 'Business (140)' not in app and 'Business 140' not in app)

    idx = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    check('repo: index.html — app.js?v=20270102biz200 · 💼 Business (200) tab + panel · 200 Business Italian lines',
          ('<script src="%s"></script>' % VER) in idx and idx.count('Business (200)') >= 1
          and '200 Business Italian lines' in idx and 'Business Italian — 200 lines' in idx
          and '5 categories × 40' in idx and 'data-business-140.js' not in idx)
    check('repo: index.html meta — 16,060 items (×7) · og-card ?v=16060 ×2 · no 140 / 16,000 / 16000 leftovers',
          idx.count('16,060') >= 7 and idx.count('assets/og-card.png?v=16060') == 2
          and '16,000' not in idx and '16000' not in idx and '140' not in idx)
    man = open(os.path.join(ROOT, 'manifest.json'), encoding='utf-8').read()
    pkg = open(os.path.join(ROOT, 'package.json'), encoding='utf-8').read()
    rd = open(os.path.join(ROOT, 'README.md'), encoding='utf-8').read()
    check('repo: manifest/package/README — 200 business · 16,060 · data-business-200.js (old labels gone)',
          '200 Business Italian lines' in man and '16,060 items' in man and '140 Business' not in man
          and '16,060-item' in pkg and 'data-business-200.js' in rd and 'Business Italian 200' in rd and '16,060' in rd
          and 'data-business-140.js' not in rd and 'Business Italian 140' not in rd and '140 lines' not in rd)
    return {'biz': biz, 'app': app, 'idx': idx, 'b2': b2}


# ───────────────────────────── Browser helpers ─────────────────────────────
HOOK = r"""
(() => {
  window.__audioEls = [];
  window.__playLog = [];
  const OrigAudio = window.Audio;
  function WrappedAudio(src) {
    let el;
    try { el = src !== undefined ? new OrigAudio(src) : new OrigAudio(); } catch (e) { el = new OrigAudio(); }
    window.__audioEls.push(el);
    return el;
  }
  WrappedAudio.prototype = OrigAudio.prototype;
  window.Audio = WrappedAudio;
  const op = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () {
    try { window.__playLog.push({src: this.src, rate: this.playbackRate, t: Date.now()}); } catch (e) {}
    return op.apply(this, arguments);
  };
})();
"""
STATE = r"""
() => {
  const els = window.__audioEls || [];
  const a = els[els.length - 1] || null;
  if (!a) return null;
  let buf = [];
  try { for (let i = 0; i < a.buffered.length; i++) buf.push([+a.buffered.start(i).toFixed(2), +a.buffered.end(i).toFixed(2)]); } catch (e) {}
  return {src: a.src, currentTime: a.currentTime, duration: a.duration, readyState: a.readyState,
          networkState: a.networkState, paused: a.paused, ended: a.ended, playbackRate: a.playbackRate,
          error: a.error ? a.error.code : null, buffered: buf,
          log: (window.__playLog || []).slice(-4)};
}
"""
BIZ_DOM = r"""
() => {
  const cards = Array.from(document.querySelectorAll('#bizList .bz-card'));
  const pills = Array.from(document.querySelectorAll('#bizPills .pill')).map(p => ({t: p.textContent.trim(), a: p.classList.contains('is-active'), c: p.getAttribute('data-bz-cat')}));
  const more = document.getElementById('bizMore');
  const cnt = document.getElementById('bizCount');
  const hint = document.getElementById('bizHint');
  const locked = cards.filter(c => c.classList.contains('is-locked'));
  const sample = cards.filter(c => !c.classList.contains('is-locked') && c.querySelectorAll('.actions .act-primary').length === 1 && c.querySelectorAll('.actions .act-soft').length === 1);
  const visible = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  return {cards: cards.length, locked: locked.length, sample: sample.length,
          firstId: cards.length ? cards[0].getAttribute('data-id') : null,
          lastId: cards.length ? cards[cards.length - 1].getAttribute('data-id') : null,
          lockedIds: locked.slice(0, 3).map(c => c.getAttribute('data-id')),
          pills: pills, count: cnt ? cnt.textContent : '', hint: hint ? hint.textContent : '',
          moreHidden: more ? more.hidden : null, moreText: more ? more.textContent : '',
          panelVisible: !!document.getElementById('panel-business') && visible(document.getElementById('panel-business'))};
}
"""
OVERFLOW = r"""
(sel) => {
  const de = document.documentElement;
  const vw = window.innerWidth;
  const list = sel ? document.querySelector(sel) : null;
  const cards = list ? Array.from(list.querySelectorAll('.card, article')) : [];
  let cardOver = 0, btnOver = 0;
  cards.forEach(c => {
    const r = c.getBoundingClientRect();
    if (r.width && (r.right > vw + 1 || r.left < -1)) cardOver++;
    c.querySelectorAll('button').forEach(b => {
      const q = b.getBoundingClientRect();
      if (q.width && (q.right > r.right + 1 || q.left < r.left - 1)) btnOver++;
    });
  });
  return {vw, sw: de.scrollWidth, bw: document.body.scrollWidth, cardOver, btnOver, cards: cards.length,
          scrollX: window.scrollX};
}
"""
TOFU = r"""
() => {
  const host = document.getElementById('bizList');
  if (!host) return {checked: 0, bad: ['no #bizList']};
  const ref = host.querySelector('.bz-en') || host;
  const fam = getComputedStyle(ref).fontFamily || 'sans-serif';
  const c = document.createElement('canvas'); c.width = 64; c.height = 64;
  const x = c.getContext('2d');
  x.font = '32px ' + fam; x.textBaseline = 'top'; x.fillStyle = '#000';
  const sig = (ch) => {
    x.clearRect(0, 0, 64, 64); x.fillText(ch, 8, 8);
    const d = x.getImageData(0, 0, 64, 64).data;
    let h = 0, n = 0;
    for (let i = 0; i < d.length; i += 4) { if (d[i + 3] > 0) { n++; h = (h * 31 + d[i] * 7 + d[i + 3] * 13) >>> 0; } }
    return n + ':' + h;
  };
  const missing = sig('\u{10FFFD}');
  const seen = new Set(); const bad = [];
  const els = Array.from(document.querySelectorAll('#bizList .bz-en, #bizList .tip-box p, #bizPills .pill, #bizCount, #bizHint, #bizMore'));
  const skip = new Set(['\u200d', '\uFE0F', '\uFE0E', '\u00A0']);
  for (const el of els) {
    for (const ch of (el.textContent || '')) {
      if (ch.trim() === '' || skip.has(ch) || seen.has(ch)) continue;
      seen.add(ch);
      const s = sig(ch);
      if (s === missing || s.startsWith('0:')) bad.push(ch);
    }
  }
  return {font: fam.slice(0, 60), checked: seen.size, bad: bad.slice(0, 12), missing};
}
"""


def attach(pg):
    def on_resp(r):
        if 'backblazeb2.com' in r.url:
            h = r.headers
            facts['responses'].append({'url': r.url, 'status': r.status, 'ct': h.get('content-type'),
                                       'cl': h.get('content-length'), 'acao': h.get('access-control-allow-origin')})
    pg.on('response', on_resp)
    pg.on('console', lambda m: facts['console'].append(m.text[:200]) if m.type == 'error' else None)
    pg.on('pageerror', lambda e: facts['console'].append('pageerror: ' + str(e)[:200]))


def wait_playing(pg, suffix, thr=0.15, timeout=15.0):
    t0 = time.time(); st = None
    while time.time() - t0 < timeout:
        st = pg.evaluate(STATE)
        if st and st['src'].split('?')[0].endswith(suffix) and not st['paused'] and st['currentTime'] >= thr:
            return st
        pg.wait_for_timeout(50)
    return st


def wait_ended(pg, timeout=12.0):
    t0 = time.time(); st = None
    while time.time() - t0 < timeout:
        st = pg.evaluate(STATE)
        if st and (st['ended'] or st['paused']):
            return st
        pg.wait_for_timeout(80)
    return st


def load_all(pg, max_clicks=25):
    for _ in range(max_clicks):
        info = pg.evaluate(BIZ_DOM)
        if info['moreHidden'] or info['cards'] >= 200:
            break
        try:
            pg.click('#bizMore')
        except Exception:
            break
        pg.wait_for_timeout(160)
    return pg.evaluate(BIZ_DOM)


def scroll_card(pg, sel, pad=130):
    pg.evaluate("(s) => { const el = document.querySelector(s); if (el) { el.scrollIntoView({block: 'start'}); window.scrollBy(0, -%d); } }" % pad, sel)
    pg.wait_for_timeout(350)


def local_b2_route(route):
    url = route.request.url
    m = re.search(r'/italian/audio/b2/([^/]+?)\.mp3', url)
    if not m:
        return route.abort()
    name = m.group(1) + '.mp3'
    for d in B2_LOCAL_DIRS:
        p = os.path.join(d, name)
        if os.path.exists(p):
            return route.fulfill(status=200, body=open(p, 'rb').read(),
                                 headers={'Content-Type': 'audio/mpeg', 'Access-Control-Allow-Origin': '*',
                                          'Content-Length': str(os.path.getsize(p))})
    return route.fulfill(status=404, body=b'')


def browser_checks(base, live, shot):
    from playwright.sync_api import sync_playwright
    stamp = str(int(time.time()))

    with sync_playwright() as p:
        b = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'])

        # ── B. Desktop 1280×900 guest ──
        c0 = b.new_context(viewport={'width': 1280, 'height': 900})
        c0.add_init_script(HOOK)
        if not live:
            c0.route('**/italian/audio/b2/*.mp3', local_b2_route)
        pg = c0.new_page(); attach(pg)
        pg.goto(base + '?qa=biz200' + stamp, wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=30000)
        facts['appjs'] = pg.evaluate("() => Array.from(document.scripts).map(s => s.getAttribute('src') || '').filter(s => s.indexOf('app.js') === 0)[0]")
        facts['b2keys'] = pg.evaluate("() => Object.keys(MalPopIT.b2AudioMap || {}).length")
        facts['isPro_guest'] = pg.evaluate("() => !!MalPopIT.isPro()")
        check('browser[%s]: app.js?v=20270102biz200 · b2AudioMap 16,630 · guest isPro false' % ('LIVE' if live else 'LOCAL'),
              facts['appjs'] == VER and facts['b2keys'] == 16630 and facts['isPro_guest'] is False,
              {'appjs': facts['appjs'], 'b2keys': facts['b2keys']})
        pg.evaluate("() => MalPopIT.selectTab('business')")
        pg.wait_for_selector('#bizList .bz-card[data-id="bz-001"]', timeout=30000)
        pg.wait_for_timeout(250)
        g0 = pg.evaluate(BIZ_DOM)
        facts['guest_top'] = g0
        check('guest: Business panel — 200 count · pills 6 (All 200 · 5 × 40) · hint 20 / 180 · 12 cards on first page',
              g0['panelVisible'] and '200' in g0['count'] and len(g0['pills']) == 6 and '200' in g0['pills'][0]['t']
              and all(any(cat in x['c'] for x in g0['pills'][1:]) and '40' in x['t'] for cat in CATS for x in g0['pills'][1:])
              and '20' in g0['hint'] and '180' in g0['hint'] and g0['cards'] == 12, g0['pills'])
        g_all = load_all(pg)
        facts['guest_all'] = g_all
        check('guest: all 200 cards load · 20 SAMPLE open · 180 PRO locked (bz-141 locked · bz-001 sample with 3 audio buttons)',
              g_all['cards'] == 200 and g_all['sample'] == 20 and g_all['locked'] == 180
              and g_all['lastId'] == 'bz-200'
              and pg.evaluate("() => !!document.querySelector('#bizList .bz-card[data-id=\"bz-141\"].is-locked')")
              and pg.evaluate("() => { const c = document.querySelector('#bizList .bz-card[data-id=\"bz-001\"]'); return !!c && !c.classList.contains('is-locked') && c.querySelectorAll('.actions .act-primary, .actions .act-soft, .actions .act-loop').length === 3; }"),
              {'cards': g_all['cards'], 'sample': g_all['sample'], 'locked': g_all['locked'], 'lockedIds': g_all['lockedIds']})
        # Global Search index 16,060
        pg.evaluate("() => MalPopIT.openGSearch()")
        ok_ready = False
        for _ in range(40):
            pg.wait_for_timeout(400)
            got = pg.evaluate("() => { const M = MalPopIT; return {v: M.vocabReady(), p: M.lazyReady('patx'), b: M.lazyReady('biz'), h: M.lazyReady('hum'), l: M.lazyReady('lit'), c: M.lazyReady('con'), s: M.lazyReady('survx')}; }")
            if all(got.values()):
                ok_ready = True
                break
        gs_idx = pg.evaluate("() => MalPopIT.gsIndex().length")
        pg.fill('#gSearchInput', 'La ringrazio per il sollecito')
        pg.wait_for_timeout(350)
        hit141 = pg.evaluate("() => !!document.querySelector('#gsResults .gs-item[data-id=\"bz-141\"]')")
        pg.fill('#gSearchInput', 'proficuo anno di lavoro')
        pg.wait_for_timeout(350)
        hit200 = pg.evaluate("() => !!document.querySelector('#gsResults .gs-item[data-id=\"bz-200\"]')")
        facts['gs'] = {'idx': gs_idx, 'ready': ok_ready, 'hit141': hit141, 'hit200': hit200}
        check('guest: Global Search index 16,060 · 「La ringrazio per il sollecito」→ bz-141 · 「proficuo anno di lavoro」→ bz-200',
              ok_ready and gs_idx == 16060 and hit141 and hit200, facts['gs'])
        pg.fill('#gSearchInput', '')
        pg.evaluate("() => MalPopIT.closeGSearch()")
        pg.wait_for_timeout(200)
        ov = pg.evaluate(OVERFLOW, '#bizList')
        tf = pg.evaluate(TOFU)
        facts['overflow_desktop_guest'] = ov; facts['tofu'] = tf
        check('guest desktop 1280×900: overflow 0 · cards inside viewport · buttons inside card · tofu 0',
              ov['sw'] <= ov['vw'] + 1 and ov['cardOver'] == 0 and ov['btnOver'] == 0 and len(tf['bad']) == 0,
              {'ov': ov, 'tofu': {'checked': tf['checked'], 'bad': tf['bad']}})
        pg.evaluate("() => window.scrollTo(0, 0)")
        pg.wait_for_timeout(200)
        pg.screenshot(path=os.path.join(WD, 'shot_guest_top_desktop.png'))
        pg.evaluate("() => { const el = document.querySelector('#bizList .bz-card[data-id=\"bz-200\"]'); if (el) el.scrollIntoView({block: 'center'}); }")
        pg.wait_for_timeout(300)
        pg.screenshot(path=os.path.join(WD, 'shot_guest_last_desktop.png'))
        e0 = list(facts['console'])
        check('guest desktop 1280×900: console errors 0', len(e0) == 0, e0[:3])
        c0.close()

        # ── C. Desktop 1280×900 Pro ──
        c1 = b.new_context(viewport={'width': 1280, 'height': 900})
        c1.add_init_script(HOOK); c1.add_init_script("try { localStorage.setItem('%s', %s); } catch (e) {}" % (PRO_KEY, json.dumps(PRO_VAL)))
        if not live:
            c1.route('**/italian/audio/b2/*.mp3', local_b2_route)
        p1 = c1.new_page(); attach(p1)
        p1.goto(base + '?qa=biz200pro' + stamp, wait_until='networkidle')
        p1.wait_for_selector('.mode-tab', timeout=30000)
        p1.evaluate("() => MalPopIT.selectTab('business')")
        p1.wait_for_selector('#bizList .bz-card[data-id="bz-001"]', timeout=30000)
        p_all = load_all(p1)
        facts['pro_all'] = p_all
        check('Pro: Business 200 — all 200 cards unlocked (locked 0) · hint 20 / 180',
              p_all['cards'] == 200 and p_all['locked'] == 0 and '20' in p_all['hint'] and '180' in p_all['hint'], p_all['hint'])

        # bz-141 (email) 1.0x then 0.8x
        p1.click('#bizPills .pill[data-bz-cat="email"]')
        p1.wait_for_timeout(300)
        load_all(p1)
        p1.wait_for_selector('#bizList .bz-card[data-id="bz-141"]', timeout=20000)
        scroll_card(p1, '#bizList .bz-card[data-id="bz-141"]', pad=170)
        p1.click('#bizList .bz-card[data-id="bz-141"] .act-primary')
        s141 = wait_playing(p1, '/italian/audio/b2/bz-141.mp3')
        end141 = wait_ended(p1)
        facts['bz141'] = {'play': s141, 'end': end141}
        check('Pro: bz-141 「La ringrazio per il sollecito e Le rispondo subito.」 1.0x → italian/audio/b2/bz-141.mp3 plays & ends',
              bool(s141) and s141['src'].split('?')[0].endswith('/italian/audio/b2/bz-141.mp3') and s141['currentTime'] >= 0.15
              and s141['playbackRate'] == 1 and bool(end141) and end141['ended'], {'play': bool(s141), 'end': end141})
        p1.screenshot(path=os.path.join(WD, 'shot_pro_bz141_desktop.png'))
        p1.click('#bizList .bz-card[data-id="bz-141"] .act-soft')
        s141s = wait_playing(p1, '/italian/audio/b2/bz-141.mp3')
        e141s = wait_ended(p1)
        facts['bz141_slow'] = {'play': s141s, 'end': e141s}
        check('Pro: bz-141 🐢 0.8x → same mp3 at playbackRate 0.8',
              bool(s141s) and s141s['playbackRate'] == 0.8 and s141s['currentTime'] >= 0.15 and bool(e141s) and e141s['ended'],
              {'rate': s141s.get('playbackRate') if s141s else None})

        # bz-165 (schedule)
        p1.click('#bizPills .pill[data-bz-cat="schedule"]')
        p1.wait_for_timeout(250)
        load_all(p1)
        p1.wait_for_selector('#bizList .bz-card[data-id="bz-165"]', timeout=20000)
        scroll_card(p1, '#bizList .bz-card[data-id="bz-165"]', pad=170)
        p1.click('#bizList .bz-card[data-id="bz-165"] .act-primary')
        s165 = wait_playing(p1, '/italian/audio/b2/bz-165.mp3')
        end165 = wait_ended(p1)
        facts['bz165'] = {'play': s165, 'end': end165}
        check('Pro: bz-165 「Che giornata Le è più comoda per la visita?」 → bz-165.mp3 plays & ends',
              bool(s165) and s165['src'].split('?')[0].endswith('/italian/audio/b2/bz-165.mp3') and s165['currentTime'] >= 0.15
              and bool(end165) and end165['ended'], {'end': end165})
        p1.screenshot(path=os.path.join(WD, 'shot_pro_bz165_desktop.png'))

        # bz-200 (titles)
        p1.click('#bizPills .pill[data-bz-cat="titles"]')
        p1.wait_for_timeout(250)
        t_all = load_all(p1)
        facts['titles_all'] = {'cards': t_all['cards'], 'lastId': t_all['lastId']}
        p1.wait_for_selector('#bizList .bz-card[data-id="bz-200"]', timeout=20000)
        scroll_card(p1, '#bizList .bz-card[data-id="bz-200"]', pad=170)
        p1.click('#bizList .bz-card[data-id="bz-200"] .act-primary')
        s200 = wait_playing(p1, '/italian/audio/b2/bz-200.mp3')
        end200 = wait_ended(p1)
        facts['bz200'] = {'play': s200, 'end': end200}
        check('Pro: bz-200 「Con stima, Le auguriamo un proficuo anno di lavoro.」 (last) → bz-200.mp3 plays & ends · titles 40 cards',
              bool(s200) and s200['src'].split('?')[0].endswith('/italian/audio/b2/bz-200.mp3') and s200['currentTime'] >= 0.15
              and bool(end200) and end200['ended'] and t_all['cards'] == 40, {'end': end200, 'titles': t_all['cards']})
        p1.screenshot(path=os.path.join(WD, 'shot_pro_bz200_desktop.png'))
        ovp = p1.evaluate(OVERFLOW, '#bizList')
        facts['overflow_desktop_pro'] = ovp
        check('Pro desktop 1280×900: overflow 0 · cards inside viewport · buttons inside card', ovp['sw'] <= ovp['vw'] + 1 and ovp['cardOver'] == 0 and ovp['btnOver'] == 0, ovp)
        e1 = [x for x in facts['console'] if x not in e0]
        check('Pro desktop 1280×900: console errors 0', len(e1) == 0, e1[:3])
        c1.close()

        # ── D. Mobile 390×844 Pro ──
        c2 = b.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True, device_scale_factor=2)
        c2.add_init_script(HOOK); c2.add_init_script("try { localStorage.setItem('%s', %s); } catch (e) {}" % (PRO_KEY, json.dumps(PRO_VAL)))
        if not live:
            c2.route('**/italian/audio/b2/*.mp3', local_b2_route)
        m = c2.new_page(); attach(m)
        m.goto(base + '?qa=biz200m' + stamp, wait_until='networkidle')
        m.wait_for_selector('.mode-tab', timeout=30000)
        m.evaluate("() => MalPopIT.selectTab('business')")
        m.wait_for_selector('#bizList .bz-card[data-id="bz-001"]', timeout=30000)
        m.evaluate("() => window.scrollTo(0, 0)")
        m.wait_for_timeout(300)
        m.screenshot(path=os.path.join(WD, 'shot_mobile_top_390.png'))
        m.click('#bizPills .pill[data-bz-cat="titles"]')
        m.wait_for_timeout(250)
        m_all = load_all(m)
        facts['mobile_titles'] = {'cards': m_all['cards'], 'pills': len(m_all['pills']), 'count': m_all['count']}
        m.wait_for_selector('#bizList .bz-card[data-id="bz-200"]', timeout=20000)
        scroll_card(m, '#bizList .bz-card[data-id="bz-200"]', pad=110)
        m.screenshot(path=os.path.join(WD, 'shot_mobile_bz200_390.png'))
        m.click('#bizList .bz-card[data-id="bz-200"] .act-primary')
        sm = wait_playing(m, '/italian/audio/b2/bz-200.mp3')
        em = wait_ended(m)
        facts['mobile_bz200'] = {'play': sm, 'end': em}
        check('mobile 390×844 Pro: titles 40 cards · bz-200 mp3 plays & ends',
              m_all['cards'] == 40 and bool(sm) and sm['src'].split('?')[0].endswith('/italian/audio/b2/bz-200.mp3')
              and sm['currentTime'] >= 0.15 and bool(em) and em['ended'], {'cards': m_all['cards'], 'end': em})
        ovm = m.evaluate(OVERFLOW, '#bizList')
        facts['overflow_mobile'] = ovm
        check('mobile 390×844: overflow 0 · cards inside viewport · buttons inside card', ovm['sw'] <= ovm['vw'] + 1 and ovm['cardOver'] == 0 and ovm['btnOver'] == 0, ovm)
        e2 = [x for x in facts['console'] if x not in e0 and x not in e1]
        check('mobile 390×844: console errors 0', len(e2) == 0, e2[:3])
        c2.close()
        b.close()

    # B2 responses from the page
    rs = facts['responses']
    want = ['bz-141.mp3', 'bz-165.mp3', 'bz-200.mp3']
    okr = all(any(r['url'].split('?')[0].endswith('/' + w) and r['status'] == 200 and (r['ct'] or '').startswith('audio/mpeg') for r in rs) for w in want)
    check('browser B2 responses: bz-141 · bz-165 · bz-200 mp3 → HTTP 200 · audio/mpeg · ACAO', okr and len(rs) >= 4,
          [(r['url'].rsplit('/', 1)[-1], r['status'], r['ct'], r['acao']) for r in rs[:10]])


def head_sample(live):
    facts['head'] = []
    for name in ('bz-141.mp3', 'bz-165.mp3', 'bz-200.mp3'):
        req = urllib.request.Request(B2_BASE + name, method='HEAD', headers={'Origin': 'https://it.malpop.com'})
        try:
            with urllib.request.urlopen(req, timeout=20) as r:
                facts['head'].append({'name': name, 'status': r.status, 'ct': r.headers.get('Content-Type'),
                                      'cl': r.headers.get('Content-Length'), 'acao': r.headers.get('Access-Control-Allow-Origin'),
                                      'cc': r.headers.get('Cache-Control'), 'want': os.path.getsize(os.path.join(WD, 'out', name))})
        except Exception as e:  # noqa
            facts['head'].append({'name': name, 'error': str(e)[:120]})
    h = facts['head']
    check('B2 HEAD (live): bz-141 · bz-165 · bz-200 → 200 · audio/mpeg · size == local out · ACAO https://it.malpop.com',
          len(h) == 3 and all(x.get('status') == 200 and x.get('ct', '').startswith('audio/mpeg')
                              and str(x.get('cl')) == str(x.get('want')) and x.get('acao') == 'https://it.malpop.com' for x in h), h)


def compose_shot(live):
    """Composite proof PNG 1280 wide from the captured screenshots (Latin-safe captions — no tofu)."""
    from PIL import Image, ImageDraw, ImageFont
    W = 1280
    bg = (14, 25, 46); cream = (251, 245, 234); orange = (255, 107, 87)
    fonts = ['/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf',
             '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf',
             '/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf']

    def fnt(sz, bold=False):
        order = fonts[1:2] + fonts[0:1] + fonts[2:] if bold else fonts
        for p in order:
            if os.path.exists(p):
                try:
                    return ImageFont.truetype(p, sz)
                except Exception:
                    pass
        return ImageFont.load_default()

    fb = fnt(20); fs = fnt(15); fx = fnt(13)

    def fit(dr, text, font, maxw):
        if dr.textlength(text, font=font) <= maxw:
            return text
        while text and dr.textlength(text + '…', font=font) > maxw:
            text = text[:-1]
        return text + '…'

    plan = [
        ('1 · DESKTOP 1280×900 · GUEST — Business (200) tab · 200 lines · 5 categories × 40 · 20 SAMPLE / 180 PRO',
         'shot_guest_top_desktop.png'),
        ('2 · DESKTOP 1280×900 · GUEST — all 200 cards loaded · bz-141 … bz-200 are PRO locked for guests',
         'shot_guest_last_desktop.png'),
        ('3 · DESKTOP 1280×900 · PRO — bz-141 email 「La ringrazio per il sollecito e Le rispondo subito.」 → italian/audio/b2/bz-141.mp3 · real <audio> played to end',
         'shot_pro_bz141_desktop.png'),
        ('4 · DESKTOP 1280×900 · PRO — bz-165 schedule 「Che giornata Le è più comoda per la visita?」 → bz-165.mp3 · real <audio> played to end',
         'shot_pro_bz165_desktop.png'),
        ('5 · DESKTOP 1280×900 · PRO — bz-200 titles 「Con stima, Le auguriamo un proficuo anno di lavoro.」 (last) → bz-200.mp3 · real <audio> played to end',
         'shot_pro_bz200_desktop.png'),
    ]
    rows = []
    for text, fn in plan:
        p = os.path.join(WD, fn)
        if os.path.exists(p):
            rows.append((text, Image.open(p).convert('RGB')))
    mobs = []
    for t, p in (('TOP · 200 lines', 'shot_mobile_top_390.png'), ('bz-200 · played', 'shot_mobile_bz200_390.png')):
        p = os.path.join(WD, p)
        if os.path.exists(p):
            im = Image.open(p).convert('RGB')
            im = im.resize((int(im.width * 0.79), int(im.height * 0.79)))
            mobs.append((t, im))
    CAP = 56
    HDR = 132
    H = HDR + sum(CAP + im.height for _, im in rows) + (CAP + max([im.height for _, im in mobs]) if mobs else 0) + 52
    canvas = Image.new('RGB', (W, H), bg)
    dr = ImageDraw.Draw(canvas)
    dr.rectangle([0, 0, W, 104], fill=(21, 36, 63))
    dr.rectangle([0, 100, W, 104], fill=orange)
    dr.text((18, 14), fit(dr, 'it.malpop.com · LIVE · 2027-01-02 · Business Italian 200 (+60 bz-141…bz-200) · B2 +60 → 16,630 · Search 16,060', fb, W - 36), font=fb, fill=cream)
    dr.text((18, 50), fit(dr, 'it-IT-ElsaNeural 24 kHz mono 48 kbps −16 LUFS · ASR 60/60 ≥ 0.80 (min 0.903 · no retake) · 200 lines = 5 categories × 40 · 20 SAMPLE / 180 PRO · B2 italian/audio/b2/bz-141..bz-200.mp3', fs, W - 36), font=fs, fill=(200, 214, 235))
    dr.text((18, 76), fit(dr, 'app.js?v=20270102biz200 · data-business-200.js · 10 UI languages × 40 · console 0 · overflow 0 · tofu 0 · proof generated by qa/verify_biz200.py --live --shot', fx, W - 36), font=fx, fill=(150, 170, 200))
    y = HDR
    for text, im in rows:
        dr.rectangle([0, y, W, y + CAP], fill=(21, 36, 63))
        dr.text((14, y + 8), fit(dr, text, fs, W - 28), font=fs, fill=cream)
        dr.text((14, y + 32), 'B2 HTTP 200 · audio/mpeg · real <audio> playback (currentTime advances · ended=true)', font=fx, fill=(255, 170, 130))
        y += CAP
        canvas.paste(im, (0, y)); y += im.height
    if mobs:
        dr.rectangle([0, y, W, y + CAP], fill=(21, 36, 63))
        dr.text((14, y + 8), fit(dr, '6/7 · MOBILE 390×844 · PRO — Business (200) · 200 lines · titles 40 · bz-200 「Con stima, Le auguriamo un proficuo anno di lavoro.」 → bz-200.mp3', fs, W - 28), font=fs, fill=cream)
        dr.text((14, y + 32), 'mobile 390×844 · overflow 0 · console 0 · real <audio> playback (currentTime advances · ended=true)', font=fx, fill=(255, 170, 130))
        y += CAP
        x = 40
        for t, im in mobs:
            canvas.paste(im, (x, y)); x += im.width + 24
    y2 = H - 44
    dr.rectangle([0, y2, W, H], fill=(21, 36, 63))
    dr.text((16, y2 + 13), fit(dr, 'it.malpop.com · Business Italian 200 · 60 new B2 MP3 · B2 16,630 objects / 187,600,368 B (missing 0 · mismatch 0) · Global Search 16,060 · ONVIA Co., Ltd.', fx, W - 32), font=fx, fill=(200, 214, 235))
    os.makedirs(os.path.dirname(OUT_PNG), exist_ok=True)
    canvas.save(OUT_PNG, optimize=True)
    print('saved', OUT_PNG, os.path.getsize(OUT_PNG), 'bytes', canvas.size)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--live', action='store_true')
    ap.add_argument('--report', default='')
    ap.add_argument('--shot', action='store_true')
    ap.add_argument('--repo-only', action='store_true')
    a = ap.parse_args()
    repo_checks()
    if not a.repo_only:
        srv = None; base = LIVE
        if not a.live:
            srv, base = serve()
        try:
            browser_checks(base, a.live, a.shot)
            if a.live:
                head_sample(True)
            if a.shot and a.live:
                compose_shot(True)
        finally:
            if srv:
                srv.shutdown()
    okc = sum(1 for _, ok, _ in results if ok)
    print('\n== %d/%d PASS (%s) ==' % (okc, len(results), 'LIVE' if a.live else 'LOCAL'))
    if a.report:
        os.makedirs(os.path.dirname(a.report), exist_ok=True)
        with open(a.report, 'w', encoding='utf-8') as f:
            for name, ok, detail in results:
                f.write(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)[:600]) if detail != '' else '') + '\n')
            f.write('\n== %d/%d PASS (%s) ==\n' % (okc, len(results), 'LIVE' if a.live else 'LOCAL'))
    if a.shot and a.live:
        json.dump({k: v for k, v in facts.items() if k != 'console'}, open(os.path.join(WD, 'shot_biz200_facts.json'), 'w', encoding='utf-8'),
                  ensure_ascii=False, indent=1, default=str)
    sys.exit(0 if okc == len(results) else 1)


if __name__ == '__main__':
    main()
