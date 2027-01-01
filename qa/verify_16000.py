#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop Italian v2.1 — 16,060-item unified club QA (Playwright local/live).

Checks: 16,060 global search (Vocab 6,600 · Patterns 5,200 · Survival 2,500) · 10-language data integrity ·
lazy packs (vocab chunks 13–14 + data-survival-3.js) · new categories/situations present ·
Pro lock · Business Italian label (no "Business English"/"Natural English" anywhere) ·
10 UI languages · desktop 1280×900 + mobile 390×844 (zero console errors · zero broken images ·
zero horizontal overflow) · 369 sample MP3 files intact · smart voice regression.

Usage:
  python3 qa/verify_16000.py --target local
  python3 qa/verify_16000.py --target live
"""
import argparse, functools, http.server, json, os, re, socketserver, sys, threading, time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUTDIR = os.path.join(ROOT, 'qa', 'out')
os.makedirs(OUTDIR, exist_ok=True)
SHOTS = '/workspace/work-it-16k/qa-shots'
os.makedirs(SHOTS, exist_ok=True)
os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/workspace/.cache/ms-playwright')
for _libdir in ('/workspace/tmp/sysroot/usr/lib/x86_64-linux-gnu', '/workspace/tmp/ek-capture/libs/usr/lib/x86_64-linux-gnu'):
    if os.path.isdir(_libdir):
        _cur = os.environ.get('LD_LIBRARY_PATH', '')
        if _libdir not in _cur.split(':'):
            os.environ['LD_LIBRARY_PATH'] = _libdir + (':' + _cur if _cur else '')
        break
from playwright.sync_api import sync_playwright

L10 = ['en', 'ko', 'ja', 'zh', 'es', 'vi', 'th', 'fr', 'de', 'pt']
EXPECT_BY_KEY = {'pron': 45, 'vocab': 6600, 'vibe': 100, 'rizz': 200, 'patterns': 5200, 'survival': 2500,
                 'regional': 400, 'textbook': 300, 'business': 200, 'humor': 100, 'literal': 100, 'connectors': 315}
NEW_VOC_CATS = ['world', 'deal', 'rent', 'beach', 'delivery', 'sns']
NEW_SURV_CATS = ['beach', 'delivery']
TABS = ['pron', 'vocab', 'vibe', 'patterns', 'survival', 'regional', 'textbook', 'business', 'humor', 'literal', 'connectors', 'quiz']
results = []


def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail is not None else ''), flush=True)
    return ok


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def start_server():
    handler = functools.partial(Quiet, directory=ROOT)
    class TS(socketserver.ThreadingTCPServer):
        allow_reuse_address = True
        daemon_threads = True
    srv = TS(('127.0.0.1', 0), handler)
    port = srv.server_address[1]
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, port


DATA_JS = r'''() => {
  const L = ['en','ko','ja','zh','es','vi','th','fr','de','pt'];
  const M = window.MalPopIT;
  const PR = M.pronData(), V = M.vocabData(), VB = M.vibeData(), RZ = M.rizzData(), P = M.patternsData(),
        S = M.survival(), R = M.regionalData(), T = M.textbookData(), BZ = M.businessData(), HM = M.humorData(),
        LT = M.literalData(), GW = M.connectorsData();
  const S3 = window.MALPOP_IT_SURVIVAL_3 || null;
  const uniq = a => new Set(a).size;
  const has10 = (o, base) => !!o && L.every(l => o[base + '_' + l] && String(o[base + '_' + l]).trim());
  const other9 = ['ko','ja','zh','es','vi','th','fr','de','pt'];
  const acronymOk = s => /^[A-Za-z0-9\s.\-]{1,6}$/.test(String(s || '').trim());
  const sameSusp = (arr, base) => other9.map(l => arr.filter(x => { const a = String(x[base + '_' + l] || '').trim().toLowerCase(), b = String(x[base + '_en'] || '').trim().toLowerCase(); return a === b && !acronymOk(x[base + '_en']); }).length);
  const cjk = /[\u3040-\u30ff\u3400-\u9fff]/; const hangul = /[\uac00-\ud7af]/; const thai = /[\u0e00-\u0e7f]/;
  const per = (arr, f) => arr.reduce((m, x) => { const k = f(x); m[k] = (m[k] || 0) + 1; return m; }, {});
  const idx = M.gsIndex(); const byk = per(idx, x => x.key);
  const vocCats = V.categories.map(c => ({id: c.id, n: V.items.filter(x => x.cat === c.id).length, s: V.items.filter(x => x.cat === c.id && x.tier === 'sample').length}));
  const vocBadOther = V.items.filter(x => !has10(x, 'm') || !x.w || !x.pos || !x.say || !x.tip || !x.ex).length;
  const jaNotKana = V.items.filter(x => !cjk.test(x.m_ja) && !/[A-Za-z]/.test(x.w)).length;
  const koNotHangul = V.items.filter(x => !hangul.test(x.m_ko) && !/[A-Za-z]/.test(x.w)).length;
  const zhNotHan = V.items.filter(x => !cjk.test(x.m_zh) && !/[A-Za-z]/.test(x.w)).length;
  const thNotThai = V.items.filter(x => !thai.test(x.m_th) && !/[A-Za-z]/.test(x.w)).length;
  const newVoc = NEWCATS_VOC.map(id => { const rows = V.items.filter(x => x.cat === id); return {id, n: rows.length, s: rows.filter(x => x.tier === 'sample').length}; });
  const newSurv = NEWCATS_SURV.map(id => { const rows = S.items.filter(x => x.cat === id); return {id, n: rows.length, s: rows.filter(x => x.tier === 'sample').length}; });
  return {
    totals: {pron: PR.items.length, vocab: V.items.length, vibe: VB.items.length, rizz: RZ.items.length, patterns: P.items.length,
             survival: S.items.length, regional: R.items.length, textbook: T.items.length, business: BZ.items.length,
             humor: HM.items.length, literal: LT.items.length, connectors: GW.items.length},
    gs: {total: idx.length, byk},
    pron: {groups: PR.groups.length, per: per(PR.items, x => x.g), uniqId: uniq(PR.items.map(x => x.id)),
           g10: PR.groups.every(g => has10(g, 'name')), ex2: PR.items.every(x => Array.isArray(x.ex) && x.ex.length === 2)},
    voc: {cats: V.categories.length, vocCats, sample: V.items.filter(x => x.tier === 'sample').length,
          pro: V.items.filter(x => x.tier === 'pro').length, uniqId: uniq(V.items.map(x => x.id)), uniqW: uniq(V.items.map(x => x.w.toLowerCase())),
          uniqEx: uniq(V.items.map(x => x.ex.toLowerCase())), m10: V.items.every(x => has10(x, 'm')), badOther: vocBadOther,
          cat10: V.categories.every(c => has10(c, 'name') && c.desc_en), sameSusp: sameSusp(V.items, 'm'),
          jaNotKana, koNotHangul, zhNotHan, thNotThai, chunks: V._chunks, ready: M.vocabReady(), counts: V.counts, newVoc},
    vibe: {total: VB.items.length, cats: VB.categories.length, per: per(VB.items, x => x.cat),
           uniqLevel: uniq(VB.items.flatMap(x => x.levels.map(l => l.t))), orderOk: VB.items.every(x => x.levels.map(l => l.lv).join(',') === 'casual,polite,formal' && x.levels.every(l => l.t && l.note)),
           sample: VB.items.filter(x => x.tier === 'sample').length},
    rizz: {total: RZ.items.length, groups: RZ.groups.length, per: per(RZ.items, x => x.group), uniqLine: uniq(RZ.items.map(x => x.line)),
           uniqId: uniq(RZ.items.map(x => x.id)), g10: RZ.groups.every(g => has10(g, 'name')), fieldsOk: RZ.items.every(x => x.line && x.use)},
    pat: {total: P.items.length, perLevel: P.levels.map(l => ({id: l.id, n: P.items.filter(x => x.level === l.id).length})),
          uniqId: uniq(P.items.map(x => x.id)), uniqFormula: uniq(P.items.map(x => x.formula)),
          ex2: P.items.every(x => Array.isArray(x.ex) && x.ex.length === 2 && x.ex.every(e => e.h && e.n)),
          exCount: P.items.reduce((n, x) => n + x.ex.length, 0), uniqEx: uniq(P.items.flatMap(x => x.ex.map(e => e.h))),
          fieldsOk: P.items.every(x => x.formula && x.slot && x.nuance), sample: P.items.filter(x => x.tier === 'sample').length},
    surv: {total: S.items.length, cats: S.categories.length, per: per(S.items, x => x.cat), uniqId: uniq(S.items.map(x => x.id)),
           uniqEn: uniq(S.items.map(x => x.en)), fieldsOk: S.items.every(x => x.en && x.tip), c10: S.categories.every(c => has10(c, 'name') && c.desc_en),
           sample: S.items.filter(x => x.tier === 'sample').length, ext3: !!S3, ext3Items: S3 ? S3.items.length : 0,
           ext3Id: S3 ? uniq(S3.items.map(x => x.id)) : 0, newSurv},
    reg: {total: R.items.length, regions: R.regions.length, per: per(R.items, x => x.region), uniqId: uniq(R.items.map(x => x.id)),
          uniqOther: uniq(R.items.map(x => x.other)), fieldsOk: R.items.every(x => x.scene && x.us && x.other && x.note),
          r10: R.regions.every(r => has10(r, 'name') && r.flag)},
    tb: {total: T.items.length, uniqId: uniq(T.items.map(x => x.id)), uniqReal: uniq(T.items.map(x => x.real)), uniqScene: uniq(T.items.map(x => x.scene)),
         fieldsOk: T.items.every(x => x.scene && x.textbook && x.real && x.note), sample: T.items.filter(x => x.tier === 'sample').length},
    bz: {total: BZ.items.length, cats: BZ.categories.length, per: per(BZ.items, x => x.cat), uniqId: uniq(BZ.items.map(x => x.id)),
         uniqEn: uniq(BZ.items.map(x => x.en)), fieldsOk: BZ.items.every(x => x.en && x.tip), c10: BZ.categories.every(c => has10(c, 'name')),
         sample: BZ.items.filter(x => x.tier === 'sample').length},
    hm: {total: HM.items.length, cats: HM.categories.length, per: per(HM.items, x => x.cat), uniqId: uniq(HM.items.map(x => x.id)),
         uniqEn: uniq(HM.items.map(x => x.en)), fieldsOk: HM.items.every(x => x.en && x.literal && x.real && x.nunchi),
         c10: HM.categories.every(c => has10(c, 'name')), sample: HM.items.filter(x => x.tier === 'sample').length},
    lt: {total: LT.items.length, cats: LT.categories.length, per: per(LT.items, x => x.cat), uniqId: uniq(LT.items.map(x => x.id)),
         uniqRight: uniq(LT.items.map(x => x.right)), fieldsOk: LT.items.every(x => x.wrong && x.right && x.meaning && x.why),
         c10: LT.categories.every(c => has10(c, 'name')), sample: LT.items.filter(x => x.tier === 'sample').length},
    gw: {total: GW.items.length, cats: GW.categories.length, per: per(GW.items, x => x.cat), uniqId: uniq(GW.items.map(x => x.id)),
         uniqEn: uniq(GW.items.map(x => x.en)), easy10: GW.items.every(x => L.every(l => l === 'en' ? String(x.easy_en || x.easy || '').trim() : String(x['easy_' + l] || '').trim())), fieldsOk: GW.items.every(x => x.en && x.ex && x.ko),
         c10: GW.categories.every(c => has10(c, 'name')), sample: GW.items.filter(x => x.tier === 'sample').length}
  };
}'''


def data_checks(d, tag):
    t = d['totals']
    check('[%s] Totals: pron 45 · vocab 6,600 · vibe 100 · rizz 200 · patterns 3,000 · survival 2,500 · regional 400 · textbook 300 · business 200 · humor 100 · literal 100 · glue 315' % tag,
          t == EXPECT_BY_KEY and sum(t.values()) == 16060, (sum(t.values()), t))
    check('[%s] Global search index = 16,000 with exact per-tab counts' % tag,
          d['gs']['total'] == 16060 and d['gs']['byk'] == EXPECT_BY_KEY, (d['gs']['total'], d['gs']['byk']))
    p = d['pron']
    check('[%s] Pronunciation 45 · 5 groups × 9 · 10-language group names' % tag, p['groups'] == 5 and all(v == 9 for v in p['per'].values()) and p['uniqId'] == 45 and p['g10'] and p['ex2'], p['per'])
    v = d['voc']
    dist = sorted(c['n'] for c in v['vocCats'])
    cats_ok = v['cats'] == 36 and dist == [50] * 10 + [100] * 16 + [450] * 10
    check('[%s] Vocab 6,600 · 36 categories (10 × 50 + 16 × 100 + 10 × 450) · 130 SAMPLE / 6,470 PRO' % tag,
          cats_ok and v['sample'] == 130 and v['pro'] == 6470, (v['cats'], dist[:12], v['sample'], v['pro']))
    check('[%s] Vocab unique ids / words / examples = 6,600 each · 10-language meanings all filled · fields ok' % tag,
          v['uniqId'] == 6600 and v['uniqW'] == 6600 and v['uniqEx'] == 6600 and v['m10'] and v['badOther'] == 0 and v['cat10'], (v['uniqId'], v['uniqW'], v['uniqEx'], v['badOther']))
    check('[%s] Vocab meanings: ja/ko/zh contain their own script (no English leftover) · non-acronym same-as-English %s' % (tag, v['sameSusp']),
          v['jaNotKana'] == 0 and v['koNotHangul'] == 0 and v['zhNotHan'] == 0 and v['sameSusp'][0] == 0 and v['sameSusp'][1] == 0 and v['sameSusp'][2] == 0, (v['jaNotKana'], v['koNotHangul'], v['zhNotHan'], v['sameSusp']))
    check('[%s] Vocab lazy chunks: %s chunks · all loaded (ready=%s) · counts.total=%s' % (tag, v['chunks'], v['ready'], v['counts'].get('total')),
          v['chunks'] == 13 and v['ready'] and v['counts'].get('total') == 6600 and v['counts'].get('sample') == 130, v['counts'])
    nv = v['newVoc']
    check('[%s] New 16k vocab categories (6 × 100 · 5 SAMPLE each): %s' % (tag, [c['id'] for c in nv]),
          len(nv) == 6 and all(c['n'] == 100 and c['s'] == 5 for c in nv), nv)
    vb = d['vibe']
    check('[%s] Vibe 100 trios (10 categories × 10) · 300 unique levels · casual→polite→formal order' % tag,
          vb['total'] == 100 and vb['cats'] == 10 and all(n == 10 for n in vb['per'].values()) and vb['uniqLevel'] == 300 and vb['orderOk'] and vb['sample'] == 10, vb['per'])
    rz = d['rizz']
    check('[%s] Love & Rizz 200 · 5 groups × 40 · unique lines · 10-language group names' % tag,
          rz['total'] == 200 and rz['groups'] == 5 and all(n == 40 for n in rz['per'].values()) and rz['uniqLine'] == 200 and rz['uniqId'] == 200 and rz['g10'] and rz['fieldsOk'], rz['per'])
    pa = d['pat']
    check('[%s] Patterns 5,200 · 3 base levels × 1,000 + 11 new × 200 · 140 SAMPLE · unique ids & formulas' % tag,
          pa['total'] == 5200 and [x['n'] for x in pa['perLevel'][:3]] == [1000, 1000, 1000] and all(x['n'] == 200 for x in pa['perLevel'][3:]) and len(pa['perLevel']) == 14 and pa['uniqId'] == 5200 and pa['uniqFormula'] == 5200 and pa['sample'] == 140 and pa['fieldsOk'], pa['perLevel'])
    check('[%s] Patterns: 2 examples each = 10,400 · unique examples 10,400' % tag,
          pa['ex2'] and pa['exCount'] == 10400 and pa['uniqEx'] == 10400, (pa['exCount'], pa['uniqEx']))
    sv = d['surv']
    check('[%s] Survival 2,500 · 23 situations · unique ids & phrases · fields ok · 10-language category names' % tag,
          sv['total'] == 2500 and sv['cats'] == 23 and sv['uniqId'] == 2500 and sv['uniqEn'] == 2500 and sv['fieldsOk'] and sv['c10'], (sv['total'], sv['cats'], sv['uniqId'], sv['uniqEn']))
    check('[%s] Survival SAMPLE = 114 (54 + 50 + 10) · ext3 data-survival-3.js 2 cats × 100' % tag,
          sv['sample'] == 114 and sv['ext3'] and sv['ext3Items'] == 200 and sv['ext3Id'] == 200
          and len(sv['newSurv']) == 2 and all(c['n'] == 100 and c['s'] == 5 for c in sv['newSurv']),
          (sv['sample'], sv['ext3'], sv['ext3Items'], sv['newSurv']))
    rg = d['reg']
    check('[%s] Standard vs Regional 400 · 4 regions × 100 · unique ids & regional lines · fields ok' % tag,
          rg['total'] == 400 and rg['regions'] == 4 and all(n == 100 for n in rg['per'].values()) and rg['uniqId'] == 400 and rg['uniqOther'] == 400 and rg['fieldsOk'] and rg['r10'], rg['per'])
    tb = d['tb']
    check('[%s] Textbook vs Real 300 · unique ids / real lines / scenes · fields ok' % tag,
          tb['total'] == 300 and tb['uniqId'] == 300 and tb['uniqReal'] == 300 and tb['uniqScene'] == 300 and tb['fieldsOk'], (tb['uniqReal'], tb['uniqScene']))
    bz = d['bz']
    check('[%s] Business Italian 200 · 5 categories × 40 · 20 SAMPLE · unique lines · 10-language category names' % tag,
          bz['total'] == 200 and bz['cats'] == 5 and all(n == 40 for n in bz['per'].values()) and bz['uniqId'] == 200 and bz['uniqEn'] == 200 and bz['fieldsOk'] and bz['sample'] == 20 and bz['c10'], bz['per'])
    hm = d['hm']
    check('[%s] Humor & Hidden Meaning 100 · 5 categories × 20 · 20 SAMPLE · unique lines · fields ok' % tag,
          hm['total'] == 100 and hm['cats'] == 5 and all(n == 20 for n in hm['per'].values()) and hm['uniqId'] == 100 and hm['uniqEn'] == 100 and hm['fieldsOk'] and hm['sample'] == 20 and hm['c10'], hm['per'])
    lt = d['lt']
    check('[%s] Literal vs Natural 100 · 5 categories × 20 · 20 SAMPLE · unique right lines · fields ok' % tag,
          lt['total'] == 100 and lt['cats'] == 5 and all(n == 20 for n in lt['per'].values()) and lt['uniqId'] == 100 and lt['uniqRight'] == 100 and lt['fieldsOk'] and lt['sample'] == 20 and lt['c10'], lt['per'])
    gw = d['gw']
    check('[%s] Glue Words 315 · 5 categories × 63 · 15 SAMPLE · unique words · easy meaning in 10 languages filled' % tag,
          gw['total'] == 315 and gw['cats'] == 5 and all(n == 63 for n in gw['per'].values()) and gw['uniqId'] == 315 and gw['uniqEn'] == 315 and gw['easy10'] and gw['fieldsOk'] and gw['sample'] == 15 and gw['c10'], gw['per'])


def run(target):
    if target == 'local':
        srv, port = start_server()
        base = 'http://127.0.0.1:%d/index.html' % port
    else:
        base = 'https://it.malpop.com/'
    console_errors, page_errors, failed_requests = [], [], []
    with sync_playwright() as p:
        browser = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage'])
        ctx = browser.new_context(viewport={'width': 1280, 'height': 900}, locale='en-US')
        pg = ctx.new_page()
        pg.on('console', lambda m: console_errors.append(m.text) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: page_errors.append(str(e)))
        pg.on('requestfailed', lambda r: failed_requests.append(r.url + ' :: ' + str(r.failure)))

        pg.add_init_script("window.NEWCATS_VOC = %s; window.NEWCATS_SURV = %s;" % (json.dumps(NEW_VOC_CATS), json.dumps(NEW_SURV_CATS)))
        pg.goto(base, wait_until='load', timeout=60000)
        pg.wait_for_timeout(1200)

        # ── header / meta checks ──
        title = pg.title()
        check('[%s] Title carries 16,060 Items · 6,600 Words' % target, '16,060 Items' in title and '6,600 Words' in title, title)
        meta = pg.evaluate("() => ({desc: document.querySelector('meta[name=description]')?.content || '', og: document.querySelector('meta[property=\\\"og:image\\\"]')?.content || '', tw: document.querySelector('meta[name=\\\"twitter:image\\\"]')?.content || ''})")
        check('[%s] og:image + twitter:image = og-card.png?v=16060' % target, meta['og'].endswith('og-card.png?v=16060') and meta['tw'].endswith('og-card.png?v=16060'), (meta['og'], meta['tw']))
        check('[%s] Meta description mentions 16,060 · 6,600 words (36 categories) · 2,500 survival · v2.1' % target,
              all(x in meta['desc'] for x in ('16,060', '6,600 essential words (36 categories)', '2,500 Travel Survival', 'v2.1')), meta['desc'][:120])
        check('[%s] notranslate + cream light + ← MalPop hub link present' % target, pg.evaluate("() => document.documentElement.getAttribute('translate') === 'no' && !!document.querySelector('a.wp-back[href=\\\"https://malpop.com/\\\"]')"))
        tabs = pg.eval_on_selector_all('.mode-tab', 'els => els.map(e => e.textContent.trim())')
        check('[%s] 12 tabs with live counts (Vocab 6,600 · Survival 2,500 · Patterns 5,200 · Business 200 · Glue 315)' % target,
              len(tabs) == 12 and any('6,600' in x for x in tabs) and any('5,200' in x for x in tabs) and any('2,500' in x for x in tabs) and any('Business(200)' in x for x in tabs) and any('Glue Words(315)' in x for x in tabs), tabs[1:11])
        hero = pg.text_content('#heroSub')
        check('[%s] Hero subtitle shows live counts incl. 6,600 vocab · 2,500 survival · 200 business · 315 glue words' % target,
              '6,600 vocab' in hero and '5,200 patterns' in hero and '2,500 survival' in hero and '200 business' in hero and '315 glue words' in hero, hero[:120])
        check('[%s] 13,000 leftovers = 0 (document text)' % target,
              pg.evaluate("() => (document.body.innerText.match(/13,000|13\\.000/g) || []).length") == 0)

        # ── global search: open (auto loads vocab chunks + lazy packs) ──
        pg.click('#gSearchBtn')
        pg.wait_for_timeout(600)
        start_txt = pg.text_content('#gsResults')
        check('[%s] Global search start text shows 16,060 items' % target, '16,060' in (start_txt or ''), (start_txt or '')[:90])
        ok = False
        got = {}
        for _ in range(50):
            pg.wait_for_timeout(500)
            got = pg.evaluate("() => { const M = window.MalPopIT; return {v: M.vocabReady(), p: M.lazyReady('patx'), b: M.lazyReady('biz'), h: M.lazyReady('hum'), l: M.lazyReady('lit'), c: M.lazyReady('con'), s: M.lazyReady('survx')}; }")
            if all(got.values()):
                ok = True
                break
        check('[%s] Lazy packs loaded (vocab chunks 2–14 · patterns-ext · business · humor · literal · glue · survival ext)' % target, ok, got if not ok else None)

        # ── data integrity ──
        d = pg.evaluate(DATA_JS)
        data_checks(d, target)
        open(os.path.join(OUTDIR, 'data_16000_%s.json' % target), 'w', encoding='utf-8').write(json.dumps(d, ensure_ascii=False, indent=1))

        pg.fill('#gSearchInput', 'casa')
        pg.wait_for_timeout(500)
        gm = pg.text_content('#gsMeta')
        check('[%s] Global search query returns grouped hits + hint' % target, bool(gm and 'match' in gm.lower()), gm)
        pg.fill('#gSearchInput', '')
        pg.wait_for_timeout(200)
        pg.click('#gSearchClose')
        pg.wait_for_timeout(300)

        # ── Pro lock check (default = not Pro) ──
        pg.evaluate("() => { const el = document.getElementById('tab-vocab'); if (el) el.click(); }")
        pg.wait_for_timeout(900)
        lock_v = pg.evaluate("() => ({pro: window.MalPopIT.isPro(), total: document.querySelectorAll('#vocList .voc-card').length, locked: document.querySelectorAll('#vocList .voc-card.is-locked').length, lockRow: document.querySelectorAll('#vocList .voc-card .lock-row').length, sampleOpen: document.querySelectorAll('#vocList .voc-card:not(.is-locked) .sample-badge').length})")
        check('[%s] Pro lock on Vocab: PRO cards locked (is-locked + lock-row) · SAMPLE cards open · not Pro by default' % target,
              (not lock_v['pro']) and lock_v['locked'] > 0 and lock_v['lockRow'] >= lock_v['locked'] and lock_v['sampleOpen'] > 0 and lock_v['locked'] < lock_v['total'], lock_v)
        pg.evaluate("() => { const el = document.getElementById('tab-survival'); if (el) el.click(); }")
        pg.wait_for_timeout(900)
        lock_s = pg.evaluate("() => ({total: document.querySelectorAll('#survList .surv-card').length, locked: document.querySelectorAll('#survList .surv-card.is-locked').length, lockRow: document.querySelectorAll('#survList .surv-card .lock-row').length, sampleOpen: document.querySelectorAll('#survList .surv-card:not(.is-locked) .sample-badge').length})")
        check('[%s] Pro lock on Survival: PRO cards locked · SAMPLE cards open (incl. new situations)' % target,
              lock_s['locked'] > 0 and lock_s['lockRow'] >= lock_s['locked'] and lock_s['sampleOpen'] > 0 and lock_s['locked'] < lock_s['total'], lock_s)

        # ── new beach/delivery situations visible in pills ──
        pills = pg.text_content('#survPills')
        check('[%s] Survival pills include the two new situations (Beach · Delivery)' % target,
              ('Beach' in pills or 'Spiaggia' in pills) and ('Delivery' in pills or 'Consegna' in pills), pills[:120])

        # ── mislabel check on every UI language ──
        lang_bad = []
        for lg in L10:
            pg.click('#langSwitch [data-lang="%s"]' % lg)
            pg.wait_for_timeout(250)
            body = pg.evaluate("() => document.body.innerText")
            if re.search(r'Business English|Natural English|textbook English', body, re.I):
                lang_bad.append(lg)
        check('[%s] Zero "Business English"/"Natural English" labels across all 10 UI languages' % target, not lang_bad, lang_bad)

        # ── desktop: all tabs render, no overflow / broken images ──
        def overflow(pgx):
            return pgx.evaluate("() => ({sw: document.documentElement.scrollWidth, iw: window.innerWidth})")
        def broken(pgx):
            return pgx.evaluate("() => Array.from(document.images).filter(i => i.getAttribute('src') && (!i.complete || i.naturalWidth === 0)).map(i => i.getAttribute('src'))")
        bad_tabs = []
        for tid in TABS:
            pg.evaluate("(t) => { const el = document.getElementById('tab-' + t); if (el) el.click(); }", tid)
            pg.wait_for_timeout(450)
            o = overflow(pg)
            if o['sw'] > o['iw'] + 1:
                bad_tabs.append((tid, o))
        check('[%s] Desktop 1280×900 — all 12 tabs render with zero horizontal overflow' % target, not bad_tabs, bad_tabs)
        check('[%s] Desktop — zero broken images' % target, not broken(pg), broken(pg))
        counts_seen = {}
        for tid in ['vocab', 'patterns', 'survival', 'regional', 'textbook', 'business', 'humor', 'literal', 'connectors']:
            pg.evaluate("(t) => { const el = document.getElementById('tab-' + t); if (el) el.click(); }", tid)
            pg.wait_for_timeout(450)
            counts_seen[tid] = pg.text_content('#panel-%s .count' % tid)
        check('[%s] Tab list counts render (6,600 words · 5,200 patterns · 2,500 phrases · 315 words)' % target,
              '6,600' in (counts_seen['vocab'] or '') and '5,200' in (counts_seen['patterns'] or '') and '2,500' in (counts_seen['survival'] or '') and '315' in (counts_seen['connectors'] or ''), counts_seen)

        # ── language switch: 10 UI languages ──
        pg.evaluate("() => { const el = document.getElementById('tab-vocab'); if (el) el.click(); }")
        pg.wait_for_timeout(400)
        undef_bad = []
        for lg in L10:
            pg.click('#langSwitch [data-lang="%s"]' % lg)
            pg.wait_for_timeout(250)
            undef = pg.evaluate("() => (document.body.innerText.match(/undefined|\\{voc\\}|\\{surv\\}|\\{all\\}/g) || []).length")
            if undef:
                undef_bad.append((lg, undef))
        check('[%s] 10 UI languages switch with zero undefined / raw placeholders' % target, not undef_bad, undef_bad)
        pg.click('#langSwitch [data-lang="ja"]')
        pg.wait_for_timeout(400)
        ja_meaning = pg.text_content('#vocList .meaning')
        check('[%s] Japanese UI: vocab meaning is Japanese & tab labels Japanese' % target, bool(re.search(r'[\u3040-\u30ff\u4e00-\u9fff]', ja_meaning or '')) and pg.text_content('#tab-vocab').startswith('📚'), (ja_meaning, pg.text_content('#tab-vocab')))
        pg.click('#langSwitch [data-lang="en"]')
        pg.wait_for_timeout(300)

        # survival sub/title reflect 23 situations in all 10 languages
        surv_bad = []
        for lg in L10:
            pg.click('#langSwitch [data-lang="%s"]' % lg)
            pg.wait_for_timeout(180)
            sub = pg.text_content('#panel-survival .panel-head p[data-i18n="survSub"]') if pg.query_selector('#panel-survival .panel-head p[data-i18n="survSub"]') else ''
            if '23' not in (sub or '') and '23' not in sub.replace('…', ''):
                surv_bad.append((lg, (sub or '')[:60]))
        pg.click('#langSwitch [data-lang="en"]')
        pg.wait_for_timeout(250)
        check('[%s] Survival subtitle shows 23 situations in all 10 UI languages' % target, not surv_bad, surv_bad[:3])

        # ── desktop screenshot ──
        pg.evaluate("() => { const el = document.getElementById('tab-pron'); if (el) el.click(); }")
        pg.evaluate("() => window.scrollTo(0, 0)")
        pg.wait_for_timeout(300)
        pg.screenshot(path=os.path.join(SHOTS, 'shot_desktop_%s.png' % target))

        check('[%s] Desktop — zero console errors · zero page errors · zero failed requests' % target,
              not console_errors and not page_errors and not failed_requests, (console_errors[:5], page_errors[:5], failed_requests[:5]))

        # ── mobile 390×844 ──
        mctx = browser.new_context(viewport={'width': 390, 'height': 844}, locale='en-US', is_mobile=True, has_touch=True)
        mp = mctx.new_page()
        m_errs = []
        mp.on('console', lambda m: m_errs.append(m.text) if m.type == 'error' else None)
        mp.on('pageerror', lambda e: m_errs.append(str(e)))
        mp.add_init_script("window.NEWCATS_VOC = %s; window.NEWCATS_SURV = %s;" % (json.dumps(NEW_VOC_CATS), json.dumps(NEW_SURV_CATS)))
        mp.goto(base, wait_until='load', timeout=60000)
        mp.wait_for_timeout(1000)
        mp.click('#tab-vocab')
        mp.wait_for_timeout(1200)
        mop = mp.evaluate("() => ({sw: document.documentElement.scrollWidth, iw: window.innerWidth})")
        check('[%s] Mobile 390×844 — Vocab tab loads chunks (6,600 words) without overflow' % target, mp.text_content('#vocCount') == '6,600 words' and mop['sw'] <= mop['iw'] + 1, (mp.text_content('#vocCount'), mop))
        mlock = mp.evaluate("() => ({locked: document.querySelectorAll('#vocList .voc-card.is-locked').length, sample: document.querySelectorAll('#vocList .voc-card:not(.is-locked) .sample-badge').length})")
        check('[%s] Mobile — Vocab Pro lock active (locked PRO cards · open SAMPLE cards)' % target, mlock['locked'] > 0 and mlock['sample'] > 0, mlock)
        m_bad = []
        for tid in TABS:
            mp.evaluate("(t) => { const el = document.getElementById('tab-' + t); if (el) el.click(); }", tid)
            mp.wait_for_timeout(450)
            o = mp.evaluate("() => ({sw: document.documentElement.scrollWidth, iw: window.innerWidth})")
            if o['sw'] > o['iw'] + 1:
                m_bad.append((tid, o))
        check('[%s] Mobile — all 12 tabs zero horizontal overflow' % target, not m_bad, m_bad)
        check('[%s] Mobile — zero broken images' % target, not mp.evaluate("() => Array.from(document.images).filter(i => i.getAttribute('src') && (!i.complete || i.naturalWidth === 0)).length"), None)
        mp.click('#tab-survival')
        mp.wait_for_timeout(900)
        msv = mp.text_content('#survCount')
        check('[%s] Mobile — Survival tab shows 2,500 phrases' % target, msv == '2,500 phrases', msv)
        mp.click('#tab-pron')
        mp.click('#gSearchBtn')
        mp.wait_for_timeout(800)
        ms = mp.text_content('#gsResults')
        check('[%s] Mobile — global search shows 16,060' % target, '16,060' in (ms or ''), (ms or '')[:80])
        mp.screenshot(path=os.path.join(SHOTS, 'shot_mobile_search_%s.png' % target))
        check('[%s] Mobile — zero console / page errors' % target, not m_errs, m_errs[:5])
        mctx.close()

        # ── sample MP3 regression: 369 files HTTP 200 + map intact ──
        man = json.load(open(os.path.join(ROOT, 'qa', 'sample_mp3_manifest.json'), encoding='utf-8'))
        files = sorted({r['file'] for r in man['rows']})
        mp3_bad = []
        for f in files:
            url = ('https://it.malpop.com/' + f) if target == 'live' else ('http://127.0.0.1:%d/%s' % (port, f))
            try:
                import urllib.request
                r = urllib.request.urlopen(urllib.request.Request(url, method='HEAD'), timeout=20)
                if r.status != 200:
                    mp3_bad.append((f, r.status))
            except Exception as exc:
                mp3_bad.append((f, str(exc)[:60]))
        check('[%s] SAMPLE MP3 regression: %d files HTTP 200' % (target, len(files)), len(files) == 369 and not mp3_bad, mp3_bad[:6])
        mapinfo = pg.evaluate("() => ({map: Object.keys(window.MalPopIT.sampleAudioMap).length, fn: typeof window.MalPopIT.sampleAudioFile})")
        check('[%s] SAMPLE_AUDIO_MAP intact (369 keys · resolver present)' % target, mapinfo['map'] == 369 and mapinfo['fn'] == 'function', mapinfo)
        voice = pg.evaluate("() => typeof window.MalPopIT.speak === 'function'")
        check('[%s] Smart voice speak() regression hook present' % target, voice)

        # ── evidence screenshot ──
        if target == 'live':
            ev = '/workspace/downloads/malpop-it-16k-live-2026-12-30.png'
        else:
            ev = '/workspace/downloads/malpop-it-16k-local-2026-12-30.png'
        pg.evaluate("() => { const el = document.getElementById('tab-vocab'); if (el) el.click(); }")
        pg.wait_for_timeout(800)
        pg.evaluate("() => window.scrollTo(0, 0)")
        pg.wait_for_timeout(400)
        pg.screenshot(path=ev)
        check('[%s] Evidence screenshot saved → %s' % (target, ev), os.path.exists(ev) and os.path.getsize(ev) > 20000, os.path.getsize(ev) if os.path.exists(ev) else 0)
        ctx.close()
        browser.close()

    passed = sum(1 for _, ok, _ in results if ok)
    total = len(results)
    lines = ['MalPop Italian v2.1 16,060 (%s) QA — %d/%d PASS · %s' % (target, passed, total, time.strftime('%Y-%m-%d %H:%M:%S')), '']
    for name, ok, detail in results:
        lines.append(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail not in ('', None) else ''))
    out = os.path.join(OUTDIR, 'report_16000_%s.txt' % target)
    open(out, 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
    print('\n'.join(lines[:2]))
    print('report →', out)
    return passed == total


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--target', choices=['local', 'live'], default='local')
    a = ap.parse_args()
    ok = run(a.target)
    sys.exit(0 if ok else 1)
