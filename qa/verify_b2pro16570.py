#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""☁️ MalPop Italian — Backblaze B2 PRO MP3 QA (wave 17 · B2_AUDIO_MAP 16,570 clips · 16,939 spoken clips = 16K goal · italian/audio/b2/<id>.mp3).

B2 CLASS-B SAFE: this script never HEADs or GETs a Backblaze URL itself. Every B2 request the page tries is
intercepted in the browser and aborted (counted, not fetched), so a QA run costs 0 Class B transactions.

A. repo  : audio/sample still exactly 369 MP3 (0 new repo MP3 · no audio/b2/) · SAMPLE_AUDIO_MAP 369 keys ·
           B2_AUDIO_MAP 16,570 keys / 16,570 unique ids / 0 overlap with the sample map · 15,570 earlier ids kept ·
           audio/b2_map.json 16,570-key mirror (+ wave17 · wave16 · wave15 · wave14 · wave13 … wave10 blocks · survival 2,349) · legacy, wave-1 … wave-13 keys intact ·
           index.html app.js?v=20270101b2pro16570 + hermes.css/js + scroll-tabs.js + styles.css + stamp v1.2.0 + tab-polish.js + id="vipPass" + privacy.html + ONVIA TRADING footer kept ·
           data fix data-patterns-ext2.js: 0 lowercase sentence starts (100 fixed) · 0 「{E}」 placeholders (220 → slot text) · PT2 keys in B2 map ·
           🔧 tbCard 🐢 0.8x data-speak = it.real (not it.textbook) · 🔄 literal tab en label = Literal→Natural
B. http  : all 369 repo-local sample MP3 → 200 (localhost)
C. js    : sampleAudioFile() = repo-local first → B2 URL second → null (smart TTS) third
D. ui    : guest Pro lock kept · Hermes MORE tab regression (More ▾ · 7 extra tabs open/collapse · a MORE tab still opens its list) ·
           Pro → wave-17 Vocab voc-verb2-133-ex 「Voglio un parere oggi.」 / voc-verb2-134 word+ex 「usare」 / voc-verb2-137-ex «guillemets» / voc-adj2-183 word 「terribile」 (last) · wave-16 regression voc-time-34 word+ex / voc-verb2-133 word / voc-tech-22-ex · wave-15 regression rg-rome-45-other / tb-13-textbook / voc-greet-06 word+ex · wave-14 regression pt2-bn-195 · lt-038 · gw-004 · rg-rome-07-other ·
           wave-13 regression pt2-bn-149 · wave-11 pt2-bn-057 · wave-10 pt2-bn-011 · data-fix pt2-bn-037 「Il bancomat non funziona più.」 (no {E}) · wave-9 pt-b-914 · wave-8 pt-b-738 · wave-7 pt-b-555 ·
           wave-9 Survival svy-delivery-100 · data fix sv-phone-048 · Rizz rz-cute-03 · Vibe vb-greeting-02 casual · Business bz-005 · Humor hm-005 · Literal lt-005 ·
           wave-6 svy-beach-097 · wave-5 svx-night-071 · wave-4 svx-bank-044 · wave-3 sv-shopping-092 · wave-2 sv-airport-120 · wave-1 sv-immigration-07 + local sv-airport-01
           → Textbook vs Real: every tbCard 🐢 0.8x data-speak == real line · tb-01 0.8x plays audio/sample/tb-01-real.mp3 at 0.8x
           → literal tab (en): 「🔄 Literal→Natural (100)」
E. layout: desktop 1280 + mobile 390/360 · no horizontal overflow · buttons inside cards · console/pageerror 0
F. kept  : 16,000 search · Vocab 6,600 · Patterns 5,200 (140 SAMPLE) · Survival 2,500 (114 SAMPLE) · Sounds 45

Usage: python3 qa/verify_b2pro16570.py [--report qa/out/report_b2pro16570.txt]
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
VER = 'app.js?v=20270101b2pro16570'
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
    ap.add_argument('--report', default=os.path.join(HERE, 'out', 'report_b2pro16570.txt'))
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
    check('repo: B2_AUDIO_MAP 16,570 keys / 16,570 unique ids / 0 shared key or id with the 369 local clips',
          len(bm) == 16570 and len(set(bm.values())) == 16570 and not (set(bm) & set(mp))
          and not ({v[:-4] for v in bm.values()} & set(sample_files)),
          {'keys': len(bm), 'ids': len(set(bm.values())), 'key_overlap': len(set(bm) & set(mp))})
    w10 = (clips or {}).get('wave10') or {}
    w11 = (clips or {}).get('wave11') or {}
    w12 = (clips or {}).get('wave12') or {}
    w13 = (clips or {}).get('wave13') or {}
    w14 = (clips or {}).get('wave14') or {}
    lv_want = {'bn': 92, 'ho': 92, 'cl': 92, 'be': 92, 'dl': 92, 'pa': 90, 'sm': 90, 'sp': 90, 'na': 90, 'ed': 90, 'lg': 90}
    check('repo: audio/b2_map.json = 16,570-key mirror of B2_AUDIO_MAP · prefix italian/ · audio/b2/ · it-IT-ElsaNeural · survival 2,349 · wave9 1,000 · wave10 1,000 · wave11 1,000 · wave12 1,000 · wave13 1,000 · wave14 1,000 · wave15 1,000 · wave16 1,000 · wave17 1,000 (wave11–13 theme patterns 1,000 each · patterns_count 500 · 11 theme levels 92×5 + 90×6 · wave13 1 skipped pt2-be-184)',
          bool(clips) and clips['count'] == 16570 and clips['map'] == bm and clips['prefix'] == 'italian/'
          and clips['dir'] == 'audio/b2/' and clips['voice'] == 'it-IT-ElsaNeural'
          and len(clips.get('survival') or []) == 2349 and (clips.get('survival') or [])[-1] == 'svy-delivery-100'
          and w11.get('count') == 1000 and w11.get('patterns') == 1000 and w11.get('patterns_count') == 500
          and w11.get('survival') == 0 and w11.get('levels') == lv_want
          and w11.get('ranges') == {'bn': 'pt2-bn-057 … pt2-bn-102', 'ho': 'pt2-ho-057 … pt2-ho-102', 'cl': 'pt2-cl-057 … pt2-cl-103',
                                    'be': 'pt2-be-057 … pt2-be-103', 'dl': 'pt2-dl-057 … pt2-dl-102', 'pa': 'pt2-pa-056 … pt2-pa-100',
                                    'sm': 'pt2-sm-056 … pt2-sm-100', 'sp': 'pt2-sp-056 … pt2-sp-100', 'na': 'pt2-na-056 … pt2-na-100',
                                    'ed': 'pt2-ed-056 … pt2-ed-101', 'lg': 'pt2-lg-056 … pt2-lg-101'}
          and w12.get('count') == 1000 and w12.get('patterns') == 1000 and w12.get('patterns_count') == 500
          and w12.get('survival') == 0 and w12.get('levels') == lv_want
          and w12.get('ranges') == {'bn': 'pt2-bn-103 … pt2-bn-148', 'ho': 'pt2-ho-103 … pt2-ho-148', 'cl': 'pt2-cl-104 … pt2-cl-149',
                                    'be': 'pt2-be-104 … pt2-be-149', 'dl': 'pt2-dl-103 … pt2-dl-148', 'pa': 'pt2-pa-101 … pt2-pa-145',
                                    'sm': 'pt2-sm-101 … pt2-sm-145', 'sp': 'pt2-sp-101 … pt2-sp-145', 'na': 'pt2-na-101 … pt2-na-145',
                                    'ed': 'pt2-ed-102 … pt2-ed-146', 'lg': 'pt2-lg-102 … pt2-lg-146'}
          and w12.get('skipped_duplicate_examples') == []
          and w13.get('count') == 1000 and w13.get('patterns') == 1000 and w13.get('patterns_count') == 500
          and w13.get('survival') == 0 and w13.get('levels') == lv_want
          and w13.get('ranges') == {'bn': 'pt2-bn-149 … pt2-bn-194', 'ho': 'pt2-ho-149 … pt2-ho-194', 'cl': 'pt2-cl-150 … pt2-cl-195',
                                    'be': 'pt2-be-150 … pt2-be-196', 'dl': 'pt2-dl-149 … pt2-dl-194', 'pa': 'pt2-pa-146 … pt2-pa-190',
                                    'sm': 'pt2-sm-146 … pt2-sm-190', 'sp': 'pt2-sp-146 … pt2-sp-190', 'na': 'pt2-na-146 … pt2-na-190',
                                    'ed': 'pt2-ed-147 … pt2-ed-191', 'lg': 'pt2-lg-147 … pt2-lg-191'}
          and w13.get('skipped_duplicate_examples') == ['pt2-be-184']
          and w10.get('count') == 1000 and w10.get('patterns') == 1000 and w10.get('patterns_count') == 500
          and w10.get('survival') == 0 and w10.get('levels') == lv_want
          and (clips.get('wave9') or {}).get('count') == 1000 and (clips.get('wave9') or {}).get('patterns') == 388
          and (clips.get('wave8') or {}).get('count') == 1000 and (clips.get('wave8') or {}).get('patterns') == 1000
          and (clips.get('wave7') or {}).get('count') == 1000 and (clips.get('wave6') or {}).get('count') == 1000
          and (clips.get('wave5') or {}).get('count') == 1000 and (clips.get('wave4') or {}).get('count') == 1000
          and (clips.get('wave3') or {}).get('count') == 1000 and (clips.get('wave2') or {}).get('count') == 1000,
          {'count': clips and clips.get('count'), 'map_eq': bool(clips) and clips['map'] == bm,
           'survival': clips and len(clips.get('survival') or []), 'wave11': w11.get('levels'), 'wave12': w12.get('levels'), 'wave13': w13.get('levels')})
    check('repo: audio/b2_map.json wave14 block — count 1,000 · pools theme_patterns 175 / literal 49 / connectors 593 / regional 183 · '
          'patterns 175 (90 items = 85 pairs + 5 singles) · levels 12×4+11+10+20×4+19×2 · ranges pt2-*-195…200 & singles (cl-102 · be-086 · be-184 · ed-075 · lg-072) · '
          'literal lt-038…lt-100 · connectors 300 words gw-004…gw-315 + 293 examples gw-004-ex…gw-315-ex · regional 183 rg-rome-07-other…rg-rome-45-us (rome 72 · milan 37 · naples 37 · sicily 37 · next rg-rome-45-other · 357 unique left) · tts_normalized 151 · no data fix',
          w14.get('count') == 1000
          and w14.get('pools') == {'theme_patterns': 175, 'literal': 49, 'connectors': 593, 'regional': 183}
          and w14.get('patterns') == 175 and w14.get('patterns_count') == 90
          and w14.get('levels') == {'bn': 12, 'ho': 12, 'cl': 11, 'be': 10, 'dl': 12, 'pa': 20, 'sm': 20, 'sp': 20, 'na': 20, 'ed': 19, 'lg': 19}
          and w14.get('ranges') == {'bn': 'pt2-bn-195 … pt2-bn-200', 'ho': 'pt2-ho-195 … pt2-ho-200', 'cl': 'pt2-cl-102 … pt2-cl-200',
                                    'be': 'pt2-be-086 … pt2-be-200', 'dl': 'pt2-dl-195 … pt2-dl-200', 'pa': 'pt2-pa-191 … pt2-pa-200',
                                    'sm': 'pt2-sm-191 … pt2-sm-200', 'sp': 'pt2-sp-191 … pt2-sp-200', 'na': 'pt2-na-191 … pt2-na-200',
                                    'ed': 'pt2-ed-075 … pt2-ed-200', 'lg': 'pt2-lg-072 … pt2-lg-200'}
          and w14.get('pattern_singles') == ['pt2-cl-102-ex2', 'pt2-be-086-ex2', 'pt2-be-184-ex2', 'pt2-ed-075-ex2', 'pt2-lg-072-ex2']
          and w14.get('literal') == {'count': 49, 'first': 'lt-038', 'last': 'lt-100',
                                     'cats': {'wordorder': 3, 'vocab': 15, 'idiom': 15, 'politeness': 16}, 'remaining': 0}
          and w14.get('connectors') == {'count': 593, 'words': 300, 'examples': 293, 'first_word': 'gw-004', 'last_word': 'gw-315',
                                        'first_example': 'gw-004-ex', 'last_example': 'gw-315-ex', 'remaining': 0}
          and w14.get('regional') == {'count': 183, 'first': 'rg-rome-07-other', 'last': 'rg-rome-45-us',
                                      'regions': {'rome': 72, 'milan': 37, 'naples': 37, 'sicily': 37},
                                      'next': 'rg-rome-45-other', 'next_text': 'Voglio magnà qualcosa.', 'remaining_unique': 357}
          and w14.get('tts_normalized') == 151
          and w14.get('tts_override') == {'gw-122': {'key': 'se no', 'tts': 'sennò'}, 'gw-136': {'key': 'per cui', 'tts': 'per cui,'}}
          and w14.get('data_fix') is None and w14.get('survival') == 0,
          {'w14': {k: w14.get(k) for k in ('count', 'pools', 'patterns', 'patterns_count', 'levels', 'ranges', 'tts_normalized')}})
    w15 = (clips or {}).get('wave15') or {}
    check('repo: audio/b2_map.json wave15 block — count 1,000 · pools regional 357 / textbook 509 / vocab 134 · '
          'regional rg-rome-45-other…rg-sicily-100-other (rome 106 · milan 95 · naples 80 · sicily 76 · remaining 0 → Regional PRO 100%) · '
          'textbook tb-13-textbook…tb-300-real (67 skipped · remaining 0 → Textbook PRO 100%) · '
          'vocab 134 = 72 items (word 70 + example 64) voc-greet-06…voc-time-33-ex (greet 79 · time 55 · next voc-time-34 · words left 6,392 · examples left 6,285) · '
          'tts_normalized 221 · no data fix',
          w15.get('count') == 1000
          and w15.get('pools') == {'regional': 357, 'textbook': 509, 'vocab': 134}
          and w15.get('regional') == {'count': 357, 'first': 'rg-rome-45-other', 'last': 'rg-sicily-100-other',
                                      'regions': {'rome': 106, 'milan': 95, 'naples': 80, 'sicily': 76}, 'remaining_unique': 0}
          and w15.get('textbook') == {'count': 509, 'first': 'tb-13-textbook', 'last': 'tb-300-real',
                                      'skipped_already_spoken': 67, 'remaining': 0}
          and w15.get('vocab') == {'count': 134, 'items': 72, 'words': 70, 'examples': 64, 'first': 'voc-greet-06',
                                   'last': 'voc-time-33-ex', 'cats': {'greet': 79, 'time': 55}, 'remaining_words': 6392,
                                   'remaining_examples': 6285, 'next': 'voc-time-34', 'next_text': 'mille'}
          and w15.get('tts_normalized') == 221 and w15.get('data_fix') is None and w15.get('survival') == 0
          and w15.get('patterns') == 0,
          {'w15': {k: w15.get(k) for k in ('count', 'pools', 'regional', 'textbook', 'vocab', 'tts_normalized')}})
    w16 = (clips or {}).get('wave16') or {}
    check('repo: audio/b2_map.json wave16 block — count 1,000 · pools vocab 1,000 · '
          'vocab 1,000 = 508 items (word 506 + example 494) voc-time-34…voc-verb2-133 · 19 skipped already spoken (voc-time-49 · voc-travel-38 full) · span 510 · '
          'cats verb2 265 · tech 90 · food 89 · work 89 · feel 89 · home 89 · body 87 · travel 85 · verb 85 · time 32 · '
          'next voc-verb2-133-ex 「Voglio un parere oggi.」 · remaining words 5,886 · examples 5,791 · items done 582 / left 5,888 · '
          'tts_normalized 0 · no data fix',
          w16.get('count') == 1000
          and w16.get('pools') == {'vocab': 1000}
          and w16.get('vocab') == {'count': 1000, 'items': 508, 'words': 506, 'examples': 494, 'first': 'voc-time-34',
                                   'last': 'voc-verb2-133',
                                   'cats': {'verb2': 265, 'tech': 90, 'food': 89, 'work': 89, 'feel': 89, 'home': 89,
                                            'body': 87, 'travel': 85, 'verb': 85, 'time': 32},
                                   'skipped_already_spoken': 19, 'skipped_full_items': ['voc-time-49', 'voc-travel-38'],
                                   'span_items': 510, 'remaining_words': 5886, 'remaining_examples': 5791,
                                   'items_done': 582, 'items_left': 5888, 'next': 'voc-verb2-133-ex',
                                   'next_text': 'Voglio un parere oggi.'}
          and w16.get('tts_normalized') == 0 and w16.get('data_fix') is None and w16.get('survival') == 0
          and w16.get('patterns') == 0 and w16.get('voice') == 'it-IT-ElsaNeural' and w16.get('engine') == 'edge-tts',
          {'w16': {k: w16.get(k) for k in ('count', 'pools', 'vocab', 'tts_normalized')}})
    w17 = (clips or {}).get('wave17') or {}
    check('repo: audio/b2_map.json wave17 block — count 1,000 · pools vocab 1,000 · '
          'vocab 1,000 = 501 items (word 500 + example 500) voc-verb2-133-ex…voc-adj2-183 · 1 skipped already spoken (voc-verb2-133 word · wave 16) · span 501 · '
          'cats verb2 635 · adj2 365 · next voc-adj2-183-ex 「La zuppa è davvero terribile.」 · remaining words 5,386 · examples 5,291 · items done 1,082 / left 5,388 · '
          'tts_normalized 0 · no data fix',
          w17.get('count') == 1000
          and w17.get('pools') == {'vocab': 1000}
          and w17.get('vocab') == {'count': 1000, 'items': 501, 'words': 500, 'examples': 500, 'first': 'voc-verb2-133-ex',
                                   'last': 'voc-adj2-183',
                                   'cats': {'verb2': 635, 'adj2': 365},
                                   'skipped_already_spoken': 1, 'skipped_full_items': [], 'span_items': 501,
                                   'remaining_words': 5386, 'remaining_examples': 5291,
                                   'items_done': 1082, 'items_left': 5388, 'next': 'voc-adj2-183-ex',
                                   'next_text': 'La zuppa è davvero terribile.'}
          and w17.get('tts_normalized') == 0 and w17.get('data_fix') is None and w17.get('survival') == 0
          and w17.get('patterns') == 0 and w17.get('voice') == 'it-IT-ElsaNeural' and w17.get('engine') == 'edge-tts',
          {'w17': {k: w17.get(k) for k in ('count', 'pools', 'vocab', 'tts_normalized')}})
    dp2 = open(os.path.join(ROOT, 'data-patterns-ext2.js'), encoding='utf-8').read()
    ext2 = json.loads(dp2[dp2.index('{', dp2.index('window.MALPOP_IT_PATTERNS_EXT2')):dp2.rindex('};') + 1])
    bad_low = [it['id'] for it in ext2['items'] for e in it['ex'] if e['h'][:1].islower()]
    bad_brace = [it['id'] for it in ext2['items'] for e in it['ex'] if '{' in e['n']]
    it37 = next(it for it in ext2['items'] if it['id'] == 'pt2-bn-037')
    check('repo: data fix data-patterns-ext2.js — 0 lowercase sentence starts (100 fixed) · 0 「{E}」 placeholders (220 filled from slot) · '
          'pt2-bn-037 「Non funziona il bancomat.」/「Il bancomat non funziona più.」 · English 「The ATM doesn\'t work.」/「The ATM no longer works.」 · B2 map has the fixed keys, old lowercase key gone',
          not bad_low and not bad_brace and '{E}' not in dp2
          and it37['ex'][0]['h'] == 'Non funziona il bancomat.' and it37['ex'][1]['h'] == 'Il bancomat non funziona più.'
          and it37['ex'][0]['n'] == "The ATM doesn't work." and it37['ex'][1]['n'] == 'The ATM no longer works.'
          and bm.get('Il bancomat non funziona più.') == 'pt2-bn-037-ex2'
          and bm.get('Non funziona il bancomat.') == 'pt2-bn-037-ex1'
          and 'il bancomat non funziona più.' not in bm
          and bm.get('Vorrei aprire il conto risparmio.') == 'pt2-bn-011-ex1',
          {'lower': bad_low[:5], 'brace': bad_brace[:5], 'ex37': it37['ex']})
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
    wave9_probe = {"Dov'è mia sorella adesso?": 'pt-b-914-ex1',
                   "Scusi, dov'è mia sorella adesso?": 'pt-b-914-ex2',
                   'Dobbiamo confermare la consegna.': 'pt-p-894-ex1',
                   'Scusi, cerco la carta.': 'pt-b-1000-ex2',
                   'Certamente, siamo disponibili a prendere un appuntamento.': 'pt-p-1000-ex2',
                   'Posso cambiare la fascia oraria?': 'svy-delivery-100',
                   'Mi piace tanto come ridi.': 'rz-cute-03',
                   'Sei il mio per sempre.': 'rz-couple-40',
                   'Ciao, io sono Giulia.': 'vb-greeting-02-casual',
                   'Le chiedo formalmente il rimborso della somma versata.': 'vb-conflict-10-formal',
                   'Gentile cliente, Le scrivo per modificare la prenotazione.': 'bz-005',
                   'Cordiali saluti a lei e a tutto lo staff.': 'bz-140',
                   'Ti faccio sapere.': 'hm-005',
                   'Essere un pezzo di pane.': 'hm-100',
                   'Penso che sia vero.': 'lt-005',
                   'Per favore, mi dai il pane?': 'lt-037',
                   'Per due persone, per favore.': 'sv-phone-048',
                   'Per tre giorni, per favore.': 'sv-phone-052'}
    wave10_probe = {'Vorrei aprire il conto risparmio.': 'pt2-bn-011-ex1',
                    'Vorrei aprire il conto risparmio, è possibile?': 'pt2-bn-011-ex2',
                    'Il problema è la tapparella.': 'pt2-ho-011-ex1',
                    'Sono qui per il medico.': 'pt2-cl-011-ex1',
                    'Dove noleggiano la sdraio?': 'pt2-be-011-ex1',
                    'Devo ritirare il corriere.': 'pt2-dl-011-ex1',
                    'Il veterinario controlla il gattino.': 'pt2-pa-011-ex1',
                    'Ho pubblicato il reel.': 'pt2-sm-011-ex1',
                    'Devo prenotare la palestra.': 'pt2-sp-011-ex1',
                    'Domani arriva la pioggia.': 'pt2-na-011-ex1',
                    "Devo finire l'interrogazione.": 'pt2-ed-011-ex1',
                    'Devo firmare il documento.': 'pt2-lg-011-ex1',
                    'Quanto costa il bonifico, in tutto?': 'pt2-bn-056-ex2',
                    'Si può cambiare il pavimento?': 'pt2-ho-056-ex2',
                    "È lunga l'attesa per la flebo?": 'pt2-cl-056-ex2',
                    'Quanto costa il bagnino per la giornata?': 'pt2-be-056-ex2',
                    'Vorrei anche il codice.': 'pt2-dl-056-ex2',
                    'Vorrei anche il pesciolino.': 'pt2-pa-055-ex2',
                    'Il commento non funziona più.': 'pt2-sm-055-ex2',
                    'Quanto costa la maglietta a mese?': 'pt2-sp-055-ex2',
                    'Non mi piace per niente la neve.': 'pt2-na-055-ex2',
                    "Scusi, dov'è il quaderno rilegato?": 'pt2-ed-055-ex2',
                    "Scusi, dov'è il notaio?": 'pt2-lg-055-ex2',
                    'Il bancomat non funziona più.': 'pt2-bn-037-ex2',
                    'La carta di credito non funziona più.': 'pt2-bn-027-ex2'}
    wave11_probe = {'Non funziona il bonifico.': 'pt2-bn-057-ex1',
                    'Il bonifico non funziona più.': 'pt2-bn-057-ex2',
                    'Devo chiudere il mutuo entro fine mese.': 'pt2-bn-102-ex2',
                    'Bisogna sistemare il pavimento.': 'pt2-ho-057-ex1',
                    'Mi può aiutare con la presa?': 'pt2-ho-102-ex2',
                    'Può aiutarmi con la flebo?': 'pt2-cl-057-ex1',
                    "Mi servirebbe la sala d'attesa.": 'pt2-cl-103-ex2',
                    'Ho perso il bagnino in spiaggia.': 'pt2-be-057-ex1',
                    'Mi serve anche il pedalò per il mare.': 'pt2-be-103-ex2',
                    'Ho perso il codice.': 'pt2-dl-057-ex1',
                    "Manca solo l'ordine.": 'pt2-dl-102-ex2',
                    'Quanto costa il pesciolino?': 'pt2-pa-056-ex1',
                    'È urgente sistemare il cibo.': 'pt2-pa-100-ex2',
                    'Non trovo più il commento.': 'pt2-sm-056-ex1',
                    'Hai visto per caso il like?': 'pt2-sm-100-ex2',
                    "L'allenamento inizia con la maglietta.": 'pt2-sp-056-ex1',
                    'Non mi piace il campo.': 'pt2-sp-100-ex2',
                    'Mi piace la neve.': 'pt2-na-056-ex1',
                    'Hai visto per caso il clima?': 'pt2-na-100-ex2',
                    'Mi serve il quaderno rilegato per studiare.': 'pt2-ed-056-ex1',
                    'Devo finire la materia entro domani.': 'pt2-ed-101-ex2',
                    'Quanto costa il notaio?': 'pt2-lg-056-ex1',
                    "Devo firmare l'ufficiale entro venerdì.": 'pt2-lg-101-ex2',
                    'Ho perso la grandine.': 'pt2-na-078-ex1',
                    'Non trovo più la grandine.': 'pt2-na-078-ex2'}
    wave12_probe = {'Ho dimenticato il mutuo a casa.': 'pt2-bn-103-ex1',
                    'Ho dimenticato il mutuo, mi scusi.': 'pt2-bn-103-ex2',
                    'Non trovo più il cambio.': 'pt2-bn-148-ex2',
                    'Devo chiamare qualcuno per la presa.': 'pt2-ho-103-ex1',
                    'Si può riparare lo sciacquone?': 'pt2-ho-148-ex2',
                    "Quanto costa la sala d'attesa?": 'pt2-cl-104-ex1',
                    'Devo mostrare anche la medicazione?': 'pt2-cl-149-ex2',
                    "Dov'è il pedalò?": 'pt2-be-104-ex1',
                    'Vorrei anche il molo.': 'pt2-be-149-ex2',
                    "Devo tracciare l'ordine.": 'pt2-dl-103-ex1',
                    "Scusi, dov'è il portone?": 'pt2-dl-148-ex2',
                    'Il veterinario controlla il gioco.': 'pt2-pa-101-ex1',
                    'Vorrei anche il trasportino.': 'pt2-pa-145-ex2',
                    "Ho pubblicato l'hashtag.": 'pt2-sm-101-ex1',
                    'Il sondaggio non funziona più.': 'pt2-sm-145-ex2',
                    'Devo prenotare la partita.': 'pt2-sp-101-ex1',
                    'Quanto costa la racchetta a mese?': 'pt2-sp-145-ex2',
                    'Domani arriva la stagione.': 'pt2-na-101-ex1',
                    "Non mi piace per niente l'autunno.": 'pt2-na-145-ex2',
                    "Domani c'è la materia.": 'pt2-ed-102-ex1',
                    'Mi serve anche la biblioteca civica per studiare.': 'pt2-ed-146-ex2',
                    "Mi serve l'ufficiale.": 'pt2-lg-102-ex1',
                    'Quanto costa il permesso, in tutto?': 'pt2-lg-146-ex2',
                    'Si può usare il mutuo qui?': 'pt2-bn-109-ex2'}
    wave13_probe = {'Posso usare il cambio qui?': 'pt2-bn-149-ex1',
                    'Si può usare il cambio qui?': 'pt2-bn-149-ex2',
                    'Mi scusi, può controllare il libretto, per favore?': 'pt2-bn-194-ex2',
                    'Non funziona lo sciacquone.': 'pt2-ho-149-ex1',
                    'Lo sciacquone non funziona più.': 'pt2-ho-149-ex2',
                    'Prima di tutto, controlla il water.': 'pt2-ho-194-ex2',
                    'Ho già fatto la medicazione.': 'pt2-cl-150-ex1',
                    'Ho appena fatto la medicazione.': 'pt2-cl-150-ex2',
                    "Devo portare anche l'esame?": 'pt2-cl-195-ex2',
                    'Non funziona il molo.': 'pt2-be-150-ex1',
                    'Il molo non funziona più.': 'pt2-be-150-ex2',
                    "Quanto costa l'ombrellino per la giornata?": 'pt2-be-196-ex2',
                    'Può aiutarmi con il portone?': 'pt2-dl-149-ex1',
                    'Mi può aiutare con il portone?': 'pt2-dl-149-ex2',
                    'Devo firmare la penna adesso?': 'pt2-dl-194-ex2',
                    'Quanto costa il trasportino?': 'pt2-pa-146-ex1',
                    'Quanto costa il trasportino, in tutto?': 'pt2-pa-146-ex2',
                    'È urgente sistemare il medaglione.': 'pt2-pa-190-ex2',
                    'Non trovo più il sondaggio.': 'pt2-sm-146-ex1',
                    "Dov'è finito il sondaggio?": 'pt2-sm-146-ex2',
                    "Hai visto per caso l'account?": 'pt2-sm-190-ex2',
                    "L'allenamento inizia con la racchetta.": 'pt2-sp-146-ex1',
                    'Ogni seduta inizia con la racchetta.': 'pt2-sp-146-ex2',
                    'Non mi piace il podio.': 'pt2-sp-190-ex2',
                    "Mi piace l'autunno.": 'pt2-na-146-ex1',
                    "Adoro l'autunno.": 'pt2-na-146-ex2',
                    'Hai visto per caso la brezza?': 'pt2-na-190-ex2',
                    'Ho perso la biblioteca civica.': 'pt2-ed-147-ex1',
                    'Non trovo più la biblioteca civica.': 'pt2-ed-147-ex2',
                    'Devo finire la maturità entro domani.': 'pt2-ed-191-ex2',
                    'Devo mostrare il permesso?': 'pt2-lg-147-ex1',
                    'Devo mostrare anche il permesso?': 'pt2-lg-147-ex2',
                    'Devo firmare la coda entro venerdì.': 'pt2-lg-191-ex2'}

    wave14_probe = {"Dov'è il libretto?": 'pt2-bn-195-ex1',
                    "Scusi, dov'è il libretto?": 'pt2-bn-195-ex2',
                    'Ogni giorno uso il water.': 'pt2-ho-195-ex1',
                    'Mi serve il libretto per il pagamento.': 'pt2-bn-200-ex1',
                    "Quanto devo aspettare per l'esame?": 'pt2-cl-196-ex1',
                    "Scusi, dov'è la sala d'attesa?": 'pt2-cl-102-ex2',
                    "Ho perso l'ombrellino in spiaggia.": 'pt2-be-197-ex1',
                    'Quanto costa la maschera per la giornata?': 'pt2-be-086-ex2',
                    "Scusi, dov'è la doccia?": 'pt2-be-184-ex2',
                    'Quando arriva la penna?': 'pt2-dl-195-ex1',
                    'Il veterinario controlla il premio.': 'pt2-pa-191-ex1',
                    'Ho pubblicato il video.': 'pt2-sm-191-ex1',
                    'Devo prenotare la pista.': 'pt2-sp-191-ex1',
                    'Domani arriva la gelata.': 'pt2-na-191-ex1',
                    "Domani c'è la maturità.": 'pt2-ed-192-ex1',
                    "Scusi, dov'è la matita?": 'pt2-ed-075-ex2',
                    'Mi serve la coda.': 'pt2-lg-192-ex1',
                    'Quando è pronto la coda, esattamente?': 'pt2-lg-200-ex2',
                    'Mi servirebbe anche la ricevuta.': 'pt2-lg-072-ex2',
                    'Penso di no.': 'lt-038',
                    'Ho l’impressione che…': 'lt-045',
                    'Ci sono 30 gradi oggi.': 'lt-050',
                    'finché': 'gw-004',
                    'Aspetto finché arrivi.': 'gw-004-ex',
                    'tu puoi / Lei può': 'gw-064',
                    'Tu puoi aiutarmi? · Lei può aiutarmi?': 'gw-064-ex',
                    'se no': 'gw-122',
                    'per cui': 'gw-136',
                    'indipendentemente da': 'gw-315',
                    'Vengo, indipendentemente da la pioggia.': 'gw-315-ex',
                    'Quanno arrivi?': 'rg-rome-07-other',
                    'È un ragazzino.': 'rg-rome-08-us',
                    'Che caciara!': 'rg-rome-10-other',
                    'Andiamo a casa adesso.': 'rg-rome-44-us',
                    'Voglio mangiare qualcosa.': 'rg-rome-45-us'}
    wave15_probe = {'Voglio magnà qualcosa.': 'rg-rome-45-other',
                    'Voglio vedé quel film.': 'rg-rome-46-other',
                    'U pane è bonu.': 'rg-sicily-100-other',
                    'Desidero un caffè, per favore.': 'tb-13-textbook',
                    'Vorrei ordinare il piatto del giorno.': 'tb-14-textbook',
                    'Vorrei cortesemente sapere se la carta rientri tra gli elementi inclusi.': 'tb-300-textbook',
                    'C’è anche la carta?': 'tb-300-real',
                    'a presto': 'voc-greet-06',
                    'A presto, mi raccomando!': 'voc-greet-06-ex',
                    'Figurati, nessun problema.': 'voc-greet-15-ex',
                    'cento': 'voc-time-33',
                    'Il museo è a cento metri.': 'voc-time-33-ex'}
    wave16_probe = {'mille': 'voc-time-34',
                    'Grazie mille ancora!': 'voc-time-34-ex',
                    'parere': 'voc-verb2-133',
                    'Voglio un parere oggi.': 'voc-verb2-133-ex',
                    'La tastiera non scrive la lettera « a ».': 'voc-tech-22-ex',
                    'Fuori la lingua, dica « ah ».': 'voc-body-07-ex',
                    'Voglio diventare oggi.': 'voc-verb2-132-ex'}
    wave17_probe = {'usare': 'voc-verb2-134',
                    'Voglio usare oggi.': 'voc-verb2-134-ex',
                    '«rendere» è un verbo italiano molto usato.': 'voc-verb2-137-ex',
                    '«scattare» è un verbo italiano molto usato.': 'voc-verb2-145-ex',
                    'concedere': 'voc-verb2-383',
                    'Voglio concederlo oggi.': 'voc-verb2-383-ex',
                    'prossimo': 'voc-adj2-001',
                    'Sembra molto prossima oggi.': 'voc-adj2-001-ex',
                    'pieno': 'voc-adj2-182',
                    'La zuppa è molto piena.': 'voc-adj2-182-ex',
                    'terribile': 'voc-adj2-183',
                    'La zuppa è davvero terribile.': None}
    check('repo: 5 legacy keys intact · 5 wave-1 · 5 wave-2 · 5 wave-3 · 5 wave-4 · 5 wave-5 · 5 wave-6 · 5 wave-7 · 8 wave-8 · 18 wave-9 · 25 wave-10 · 25 wave-11 · 24 wave-12 · 33 wave-13 · 38 wave-14 · 12 wave-15 · 12 wave-17 keys point at italian/audio/b2/<id>.mp3 · pt2-be-184 ex1 reused (「Dov\'è la doccia?」 → svy-beach-010 · 「Scusi, dov\'è la doccia?」 untouched)',
          all(mp.get(k) == v for k, v in legacy_probe.items())
          and all(bm.get(k) == v for k, v in wave1_probe.items())
          and all(bm.get(k) == v for k, v in wave2_probe.items())
          and all(bm.get(k) == v for k, v in wave3_probe.items())
          and all(bm.get(k) == v for k, v in wave4_probe.items())
          and all(bm.get(k) == v for k, v in wave5_probe.items())
          and all(bm.get(k) == v for k, v in wave6_probe.items())
          and all(bm.get(k) == v for k, v in wave7_probe.items())
          and all(bm.get(k) == v for k, v in wave8_probe.items())
          and all(bm.get(k) == v for k, v in wave9_probe.items())
          and all(bm.get(k) == v for k, v in wave10_probe.items())
          and all(bm.get(k) == v for k, v in wave11_probe.items())
          and all(bm.get(k) == v for k, v in wave12_probe.items())
          and all(bm.get(k) == v for k, v in wave13_probe.items())
          and all(bm.get(k) == v for k, v in wave14_probe.items())
          and all(bm.get(k) == v for k, v in wave15_probe.items())
          and all(bm.get(k) == v for k, v in wave16_probe.items() if v is not None)
          and all(bm.get(k) == v for k, v in wave17_probe.items() if v is not None)
          and all(k not in bm for k, v in wave17_probe.items() if v is None)
          and bm.get("Dov'è la doccia?") == 'svy-beach-010'
          and bm.get("Scusi, dov'è la doccia?") == 'pt2-be-184-ex2'
          and 'pt2-be-184-ex1' not in set(bm.values()),
          {'bad_w17': [k for k in wave17_probe if wave17_probe[k] is not None and bm.get(k) != wave17_probe[k]],
           'bad_w16': [k for k in wave16_probe if wave16_probe[k] is not None and bm.get(k) != wave16_probe[k]],
           'bad_w15': [k for k in wave15_probe if bm.get(k) != wave15_probe[k]],
           'bad_w14': [k for k in wave14_probe if bm.get(k) != wave14_probe[k]],
           'bad_w13': [k for k in wave13_probe if bm.get(k) != wave13_probe[k]],
           'bad_w12': [k for k in wave12_probe if bm.get(k) != wave12_probe[k]],
           'bad_w11': [k for k in wave11_probe if bm.get(k) != wave11_probe[k]],
           'bad_w10': [k for k in wave10_probe if bm.get(k) != wave10_probe[k]],
           'bad_w9': [k for k in wave9_probe if bm.get(k) != wave9_probe[k]],
           'bad_w8': [k for k in wave8_probe if bm.get(k) != wave8_probe[k]],
           'missing_legacy': [k for k in legacy_probe if mp.get(k) != legacy_probe[k]],
           'bad_w1': [k for k in wave1_probe if bm.get(k) != wave1_probe[k]],
           'bad_w2': [k for k in wave2_probe if bm.get(k) != wave2_probe[k]],
           'bad_w3': [k for k in wave3_probe if bm.get(k) != wave3_probe[k]],
           'bad_w4': [k for k in wave4_probe if bm.get(k) != wave4_probe[k]],
           'bad_w5': [k for k in wave5_probe if bm.get(k) != wave5_probe[k]],
           'bad_w6': [k for k in wave6_probe if bm.get(k) != wave6_probe[k]],
           'bad_w7': [k for k in wave7_probe if bm.get(k) != wave7_probe[k]]})
    check('repo: index.html loads ' + VER + ' · styles.css kept · id="vipPass" · privacy.html kept · hermes.css/js + scroll-tabs.js kept',
          ('<script src="%s"></script>' % VER) in idx and 'href="styles.css' in idx
          and 'id="vipPass"' in idx and os.path.exists(os.path.join(ROOT, 'privacy.html'))
          and 'hermes.css' in idx and 'hermes.js?v=' in idx and 'scroll-tabs.js?v=' in idx
          and os.path.exists(os.path.join(ROOT, 'hermes.css')) and os.path.exists(os.path.join(ROOT, 'hermes.js'))
          and os.path.exists(os.path.join(ROOT, 'scroll-tabs.js')), '')
    stamp = open(os.path.join(ROOT, 'stamp.js'), encoding='utf-8').read()
    ads = open(os.path.join(ROOT, 'app-ads.txt'), encoding='utf-8').read()
    priv = open(os.path.join(ROOT, 'privacy.html'), encoding='utf-8').read()
    check('repo: protected kept — stamp.js v1.2.0 + stamp.css?v=20261231c + tab-polish.js · app-ads.txt · privacy.html ONVIA TRADING · footer 「© 2026 ONVIA TRADING Co., Ltd.」',
          'stamp.js v1.2.0' in stamp and 'stamp.js?v=20261231c' in idx and 'stamp.css?v=20261231c' in idx
          and 'tab-polish.js?v=20261231ux' in idx and 'google.com, pub-3216660362012473, DIRECT' in ads
          and 'ONVIA TRADING Co., Ltd.' in priv and '© 2026 ONVIA TRADING Co., Ltd.' in idx
          and os.path.exists(os.path.join(ROOT, 'stamp.css')), '')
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
    check('repo: 369 sample MP3 all distinct (md5) · every B2 clip id unique · 2,349 survival ids (wave-17 adds 0) · 4,175 pt2- ids · 76 lt- ids → Literal PRO 100% · 593 gw- ids → Connectors PRO 100% · '
          '540 rg- ids (183 + 357 → Regional PRO 100%) · 509 tb- ids (+509 → Textbook PRO 100%) · 2,134 voc- ids (+1,000 → Vocab PRO items 1,082 / 6,470 · 16,939 spoken clips = 16K goal)',
          len(set(md5s)) == 369 and len(set(bm.values())) == 16570 and surv_ids == 2349
          and sum(1 for v in bm.values() if v.startswith('pt2-')) == 4175
          and sum(1 for v in bm.values() if v.startswith('lt-')) == 76
          and sum(1 for v in bm.values() if v.startswith('gw-')) == 593
          and sum(1 for v in bm.values() if v.startswith('rg-')) == 540
          and sum(1 for v in bm.values() if v.startswith('tb-')) == 509
          and sum(1 for v in bm.values() if v.startswith('voc-')) == 2134,
          {'survival_ids': surv_ids, 'pt2_ids': sum(1 for v in bm.values() if v.startswith('pt2-')),
           'lt_ids': sum(1 for v in bm.values() if v.startswith('lt-')),
           'gw_ids': sum(1 for v in bm.values() if v.startswith('gw-')),
           'rg_ids': sum(1 for v in bm.values() if v.startswith('rg-')),
           'tb_ids': sum(1 for v in bm.values() if v.startswith('tb-')),
           'voc_ids': sum(1 for v in bm.values() if v.startswith('voc-'))})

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
          const cards = Array.from(document.querySelectorAll(root + ' .card, ' + root + ' .surv-card, ' + root + ' .pat-card, ' + root + ' .cmp-card'));
          let cardOver = 0, btnOver = 0, nBtn = 0, bad = [];
          for (const c of cards) {
            if (c.scrollWidth > c.clientWidth + 1) cardOver++;
            const cr = c.getBoundingClientRect();
            for (const b of c.querySelectorAll('.actions button, .pat-ex-acts button, .cmp-listen')) {
              const r = b.getBoundingClientRect();
              if (r.width === 0 && r.height === 0) continue;   /* hidden body (collapsed regional card) — not rendered */
              nBtn++;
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
        check('ui: page loads ' + VER + ' · MalPopIT.b2AudioMap 16,570 keys · b2AudioBase italian',
              src == VER and pg.evaluate("() => Object.keys(MalPopIT.b2AudioMap || {}).length") == 16570
              and pg.evaluate("() => (MalPopIT.b2AudioBase || '').indexOf('/malpop-audio/italian/') > 0"), src)

        js = pg.evaluate("""() => ({
            b8a: MalPopIT.sampleAudioFile('Vengo da Palermo.'),
            b8aslow: MalPopIT.sampleAudioFile("  Scusi, dov'è mio fratello adesso? "),
            b7: MalPopIT.sampleAudioFile('Ho caldo.'),
            b6: MalPopIT.sampleAudioFile('Quanti gradi ci sono in acqua?'),
            b5: MalPopIT.sampleAudioFile('Dove lascio il cappotto?'),
            b4: MalPopIT.sampleAudioFile('Sul mio conto è presente un addebito duplicato.'),
            b3: MalPopIT.sampleAudioFile('Vorrei il latte.'),
            b2w2: MalPopIT.sampleAudioFile('Dov’è l’ufficio oggetti smarriti?'),
            b2w1: MalPopIT.sampleAudioFile('Il volo di ritorno è il dieci gennaio.'),
            local: MalPopIT.sampleAudioFile("Dov'è il banco del check-in?"),
            none: MalPopIT.sampleAudioFile('zzz not a mapped sentence zzz'),
            b9pat: MalPopIT.sampleAudioFile("Dov'è mia sorella adesso?"),
            b9pat2: MalPopIT.sampleAudioFile('  Scusi, cerco la carta. '),
            b9surv: MalPopIT.sampleAudioFile('Posso cambiare la fascia oraria?'),
            b9rizz: MalPopIT.sampleAudioFile('Mi piace tanto come ridi.'),
            b9vibe: MalPopIT.sampleAudioFile('Ciao, io sono Giulia.'),
            b9biz: MalPopIT.sampleAudioFile('Gentile cliente, Le scrivo per modificare la prenotazione.'),
            b9hum: MalPopIT.sampleAudioFile('Ti faccio sapere.'),
            b9lit: MalPopIT.sampleAudioFile('Penso che sia vero.'),
            b9fix: MalPopIT.sampleAudioFile('Per due persone, per favore.'),
            b9fixOld: MalPopIT.sampleAudioFile('Per per due persone, per favore.'),
            b10bn: MalPopIT.sampleAudioFile('Vorrei aprire il conto risparmio.'),
            b10dl: MalPopIT.sampleAudioFile('  Vorrei anche il codice. '),
            b10fix: MalPopIT.sampleAudioFile('Il bancomat non funziona più.'),
            b10fixOld: MalPopIT.sampleAudioFile('il bancomat non funziona più.'),
            b11bn: MalPopIT.sampleAudioFile('Non funziona il bonifico.'),
            b11bn2: MalPopIT.sampleAudioFile('  Il bonifico non funziona più. '),
            b11lg: MalPopIT.sampleAudioFile('Quanto costa il notaio?'),
            b11dlLast: MalPopIT.sampleAudioFile("Manca solo l'ordine."),
            b12bn: MalPopIT.sampleAudioFile('Ho dimenticato il mutuo a casa.'),
            b12bn2: MalPopIT.sampleAudioFile('  Non trovo più il cambio. '),
            b12lg: MalPopIT.sampleAudioFile('Quanto costa il permesso, in tutto?'),
            b12dlLast: MalPopIT.sampleAudioFile("Scusi, dov'è il portone?"),
            b13bn: MalPopIT.sampleAudioFile('Posso usare il cambio qui?'),
            b13ho2: MalPopIT.sampleAudioFile('  Lo sciacquone non funziona più. '),
            b13lg: MalPopIT.sampleAudioFile('Devo firmare la coda entro venerdì.'),
            b13dlLast: MalPopIT.sampleAudioFile('Devo firmare la penna adesso?'),
            b13beSkip: MalPopIT.sampleAudioFile("Scusi, dov'è la doccia?"),
            b14bn: MalPopIT.sampleAudioFile("Dov'è il libretto?"),
            b14bn2: MalPopIT.sampleAudioFile("  Scusi, dov'è il libretto? "),
            b14sing: MalPopIT.sampleAudioFile("Scusi, dov'è la sala d'attesa?"),
            b14lit: MalPopIT.sampleAudioFile('Penso di no.'),
            b14litCurly: MalPopIT.sampleAudioFile('Ho l’impressione che…'),
            b14gw: MalPopIT.sampleAudioFile('finché'),
            b14gwEx: MalPopIT.sampleAudioFile('Aspetto finché arrivi.'),
            b14gwSlash: MalPopIT.sampleAudioFile('tu puoi / Lei può'),
            b14gwDot: MalPopIT.sampleAudioFile('Tu puoi aiutarmi? · Lei può aiutarmi?'),
            b14gwLast: MalPopIT.sampleAudioFile('indipendentemente da'),
            b14rg: MalPopIT.sampleAudioFile('Quanno arrivi?'),
            b14rg2: MalPopIT.sampleAudioFile('Voglio mangiare qualcosa.'),
            b15rg: MalPopIT.sampleAudioFile('Voglio magnà qualcosa.'),
            b15rg2: MalPopIT.sampleAudioFile('  U pane è bonu. '),
            b15tb: MalPopIT.sampleAudioFile('Desidero un caffè, per favore.'),
            b15tbCurly: MalPopIT.sampleAudioFile('C’è anche la carta?'),
            b15voc: MalPopIT.sampleAudioFile('a presto'),
            b15vocEx: MalPopIT.sampleAudioFile('A presto, mi raccomando!'),
            b15vocLast: MalPopIT.sampleAudioFile('Il museo è a cento metri.'),
            b16voc: MalPopIT.sampleAudioFile('mille'),
            b16vocEx: MalPopIT.sampleAudioFile('  Grazie mille ancora! '),
            b16vocLast: MalPopIT.sampleAudioFile('parere'),
            b16vocGui: MalPopIT.sampleAudioFile('La tastiera non scrive la lettera « a ».'),
            b16vocGui2: MalPopIT.sampleAudioFile('«accadere» è un verbo italiano molto usato.'),
            b17first: MalPopIT.sampleAudioFile('Voglio un parere oggi.'),
            b17word: MalPopIT.sampleAudioFile('usare'),
            b17ex: MalPopIT.sampleAudioFile('  Voglio usare oggi. '),
            b17gui: MalPopIT.sampleAudioFile('«rendere» è un verbo italiano molto usato.'),
            b17mid: MalPopIT.sampleAudioFile('concedere'),
            b17adj: MalPopIT.sampleAudioFile('Sembra molto prossima oggi.'),
            b17last: MalPopIT.sampleAudioFile('terribile'),
            b17lastEx: MalPopIT.sampleAudioFile('La zuppa è davvero terribile.'),
            fn: MalPopIT.b2AudioFor('Oggi devo comprare.')
        })""")
        check('js: sampleAudioFile() = local file first → B2 URL second (wave-1…17 keys, whitespace-normalised) → null third · old 「Per per」 / lowercase 「il bancomat」 keys no longer map',
              js['local'] == 'audio/sample/sv-airport-01.mp3'
              and js['b8a'] == B2_BASE + 'pt-b-738-ex1.mp3'
              and js['b8aslow'] == B2_BASE + 'pt-b-913-ex2.mp3'
              and js['b7'] == B2_BASE + 'pt-b-555-ex1.mp3'
              and js['b6'] == B2_BASE + 'svy-beach-097.mp3'
              and js['b5'] == B2_BASE + 'svx-night-071.mp3'
              and js['b4'] == B2_BASE + 'svx-bank-044.mp3'
              and js['b3'] == B2_BASE + 'sv-shopping-092.mp3'
              and js['b2w2'] == B2_BASE + 'sv-airport-120.mp3'
              and js['b2w1'] == B2_BASE + 'sv-immigration-07.mp3'
              and js['none'] is None
              and js['b9pat'] == B2_BASE + 'pt-b-914-ex1.mp3'
              and js['b9pat2'] == B2_BASE + 'pt-b-1000-ex2.mp3'
              and js['b9surv'] == B2_BASE + 'svy-delivery-100.mp3'
              and js['b9rizz'] == B2_BASE + 'rz-cute-03.mp3'
              and js['b9vibe'] == B2_BASE + 'vb-greeting-02-casual.mp3'
              and js['b9biz'] == B2_BASE + 'bz-005.mp3'
              and js['b9hum'] == B2_BASE + 'hm-005.mp3'
              and js['b9lit'] == B2_BASE + 'lt-005.mp3'
              and js['b9fix'] == B2_BASE + 'sv-phone-048.mp3'
              and js['b9fixOld'] is None
              and js['b10bn'] == B2_BASE + 'pt2-bn-011-ex1.mp3'
              and js['b10dl'] == B2_BASE + 'pt2-dl-056-ex2.mp3'
              and js['b10fix'] == B2_BASE + 'pt2-bn-037-ex2.mp3'
              and js['b10fixOld'] is None
              and js['b11bn'] == B2_BASE + 'pt2-bn-057-ex1.mp3'
              and js['b11bn2'] == B2_BASE + 'pt2-bn-057-ex2.mp3'
              and js['b11lg'] == B2_BASE + 'pt2-lg-056-ex1.mp3'
              and js['b11dlLast'] == B2_BASE + 'pt2-dl-102-ex2.mp3'
              and js['b12bn'] == B2_BASE + 'pt2-bn-103-ex1.mp3'
              and js['b12bn2'] == B2_BASE + 'pt2-bn-148-ex2.mp3'
              and js['b12lg'] == B2_BASE + 'pt2-lg-146-ex2.mp3'
              and js['b12dlLast'] == B2_BASE + 'pt2-dl-148-ex2.mp3'
              and js['b13bn'] == B2_BASE + 'pt2-bn-149-ex1.mp3'
              and js['b13ho2'] == B2_BASE + 'pt2-ho-149-ex2.mp3'
              and js['b13lg'] == B2_BASE + 'pt2-lg-191-ex2.mp3'
              and js['b13dlLast'] == B2_BASE + 'pt2-dl-194-ex2.mp3'
              and js['b13beSkip'] == B2_BASE + 'pt2-be-184-ex2.mp3'
              and js['b14bn'] == B2_BASE + 'pt2-bn-195-ex1.mp3'
              and js['b14bn2'] == B2_BASE + 'pt2-bn-195-ex2.mp3'
              and js['b14sing'] == B2_BASE + 'pt2-cl-102-ex2.mp3'
              and js['b14lit'] == B2_BASE + 'lt-038.mp3'
              and js['b14litCurly'] == B2_BASE + 'lt-045.mp3'
              and js['b14gw'] == B2_BASE + 'gw-004.mp3'
              and js['b14gwEx'] == B2_BASE + 'gw-004-ex.mp3'
              and js['b14gwSlash'] == B2_BASE + 'gw-064.mp3'
              and js['b14gwDot'] == B2_BASE + 'gw-064-ex.mp3'
              and js['b14gwLast'] == B2_BASE + 'gw-315.mp3'
              and js['b14rg'] == B2_BASE + 'rg-rome-07-other.mp3'
              and js['b14rg2'] == B2_BASE + 'rg-rome-45-us.mp3'
              and js['b15rg'] == B2_BASE + 'rg-rome-45-other.mp3'
              and js['b15rg2'] == B2_BASE + 'rg-sicily-100-other.mp3'
              and js['b15tb'] == B2_BASE + 'tb-13-textbook.mp3'
              and js['b15tbCurly'] == B2_BASE + 'tb-300-real.mp3'
              and js['b15voc'] == B2_BASE + 'voc-greet-06.mp3'
              and js['b15vocEx'] == B2_BASE + 'voc-greet-06-ex.mp3'
              and js['b15vocLast'] == B2_BASE + 'voc-time-33-ex.mp3'
              and js['b16voc'] == B2_BASE + 'voc-time-34.mp3'
              and js['b16vocEx'] == B2_BASE + 'voc-time-34-ex.mp3'
              and js['b16vocLast'] == B2_BASE + 'voc-verb2-133.mp3'
              and js['b16vocGui'] == B2_BASE + 'voc-tech-22-ex.mp3'
              and js['b16vocGui2'] == B2_BASE + 'voc-verb2-031-ex.mp3'
              and js['b17first'] == B2_BASE + 'voc-verb2-133-ex.mp3'
              and js['b17word'] == B2_BASE + 'voc-verb2-134.mp3'
              and js['b17ex'] == B2_BASE + 'voc-verb2-134-ex.mp3'
              and js['b17gui'] == B2_BASE + 'voc-verb2-137-ex.mp3'
              and js['b17mid'] == B2_BASE + 'voc-verb2-383.mp3'
              and js['b17adj'] == B2_BASE + 'voc-adj2-001-ex.mp3'
              and js['b17last'] == B2_BASE + 'voc-adj2-183.mp3'
              and js['b17lastEx'] is None
              and js['fn'] == B2_BASE + 'pt-b-320-ex2.mp3', js)

        # all 11 theme levels: first clip of each level resolves to its B2 URL + the 11 level pills show 200 patterns each
        lv_first = [('bn', 'Vorrei aprire il conto risparmio.'), ('ho', 'Il problema è la tapparella.'),
                    ('cl', 'Sono qui per il medico.'), ('be', 'Dove noleggiano la sdraio?'),
                    ('dl', 'Devo ritirare il corriere.'), ('pa', 'Il veterinario controlla il gattino.'),
                    ('sm', 'Ho pubblicato il reel.'), ('sp', 'Devo prenotare la palestra.'),
                    ('na', 'Domani arriva la pioggia.'), ('ed', "Devo finire l'interrogazione."),
                    ('lg', 'Devo firmare il documento.')]
        jt = pg.evaluate("(ks) => ks.map(k => MalPopIT.b2AudioFor(k))", [k for _, k in lv_first])
        pg.evaluate("() => MalPopIT.selectTab('patterns')")
        pg.wait_for_function("() => document.querySelectorAll('#patPills .pill[data-pat-level]').length >= 15", timeout=30000)
        pills = pg.evaluate("() => Array.from(document.querySelectorAll('#patPills .pill[data-pat-level]')).map(b => [b.getAttribute('data-pat-level'), b.textContent.trim()])")
        pillmap = {i: t for i, t in pills}
        theme_ids = ['bn', 'ho', 'cl', 'be', 'dl', 'pa', 'sm', 'sp', 'na', 'ed', 'lg']
        w11_first = [('bn', 'Non funziona il bonifico.'), ('ho', 'Bisogna sistemare il pavimento.'),
                     ('cl', 'Può aiutarmi con la flebo?'), ('be', 'Ho perso il bagnino in spiaggia.'),
                     ('dl', 'Ho perso il codice.'), ('pa', 'Quanto costa il pesciolino?'),
                     ('sm', 'Non trovo più il commento.'), ('sp', "L'allenamento inizia con la maglietta."),
                     ('na', 'Mi piace la neve.'), ('ed', 'Mi serve il quaderno rilegato per studiare.'),
                     ('lg', 'Quanto costa il notaio?')]
        jt11 = pg.evaluate("(ks) => ks.map(k => MalPopIT.b2AudioFor(k))", [k for _, k in w11_first])
        check('js: wave-11 first clip of all 11 theme levels resolves to italian/audio/b2/<id>.mp3 (pt2-bn-057-ex1 … pt2-lg-056-ex1)',
              jt11 == [B2_BASE + c + '.mp3' for c in ('pt2-bn-057-ex1', 'pt2-ho-057-ex1', 'pt2-cl-057-ex1', 'pt2-be-057-ex1',
                                                     'pt2-dl-057-ex1', 'pt2-pa-056-ex1', 'pt2-sm-056-ex1', 'pt2-sp-056-ex1',
                                                     'pt2-na-056-ex1', 'pt2-ed-056-ex1', 'pt2-lg-056-ex1')], jt11[:3])
        w12_first = [('bn', 'Ho dimenticato il mutuo a casa.'), ('ho', 'Devo chiamare qualcuno per la presa.'),
                     ('cl', "Quanto costa la sala d'attesa?"), ('be', "Dov'è il pedalò?"),
                     ('dl', "Devo tracciare l'ordine."), ('pa', 'Il veterinario controlla il gioco.'),
                     ('sm', "Ho pubblicato l'hashtag."), ('sp', 'Devo prenotare la partita.'),
                     ('na', 'Domani arriva la stagione.'), ('ed', "Domani c'è la materia."),
                     ('lg', "Mi serve l'ufficiale.")]
        jt12 = pg.evaluate("(ks) => ks.map(k => MalPopIT.b2AudioFor(k))", [k for _, k in w12_first])
        check('js: wave-12 first clip of all 11 theme levels resolves to italian/audio/b2/<id>.mp3 (pt2-bn-103-ex1 … pt2-lg-102-ex1)',
              jt12 == [B2_BASE + c + '.mp3' for c in ('pt2-bn-103-ex1', 'pt2-ho-103-ex1', 'pt2-cl-104-ex1', 'pt2-be-104-ex1',
                                                     'pt2-dl-103-ex1', 'pt2-pa-101-ex1', 'pt2-sm-101-ex1', 'pt2-sp-101-ex1',
                                                     'pt2-na-101-ex1', 'pt2-ed-102-ex1', 'pt2-lg-102-ex1')], jt12[:3])
        w13_first = [('bn', 'Posso usare il cambio qui?'), ('ho', 'Non funziona lo sciacquone.'),
                     ('cl', 'Ho già fatto la medicazione.'), ('be', 'Non funziona il molo.'),
                     ('dl', 'Può aiutarmi con il portone?'), ('pa', 'Quanto costa il trasportino?'),
                     ('sm', 'Non trovo più il sondaggio.'), ('sp', "L'allenamento inizia con la racchetta."),
                     ('na', "Mi piace l'autunno."), ('ed', 'Ho perso la biblioteca civica.'),
                     ('lg', 'Devo mostrare il permesso?')]
        jt13 = pg.evaluate("(ks) => ks.map(k => MalPopIT.b2AudioFor(k))", [k for _, k in w13_first])
        check('js: wave-13 first clip of all 11 theme levels resolves to italian/audio/b2/<id>.mp3 (pt2-bn-149-ex1 … pt2-lg-147-ex1) · pt2-be-184 ex1 「Dov\'è la doccia?」 → svy-beach-010 · ex2 「Scusi, dov\'è la doccia?」 → pt2-be-184-ex2 (wave-14 single)',
              jt13 == [B2_BASE + c + '.mp3' for c in ('pt2-bn-149-ex1', 'pt2-ho-149-ex1', 'pt2-cl-150-ex1', 'pt2-be-150-ex1',
                                                     'pt2-dl-149-ex1', 'pt2-pa-146-ex1', 'pt2-sm-146-ex1', 'pt2-sp-146-ex1',
                                                     'pt2-na-146-ex1', 'pt2-ed-147-ex1', 'pt2-lg-147-ex1')]
              and pg.evaluate("() => MalPopIT.b2AudioFor(\"Scusi, dov'è la doccia?\")") == B2_BASE + 'pt2-be-184-ex2.mp3'
              and pg.evaluate("() => MalPopIT.b2AudioFor('Dov\\'è la doccia?')") == B2_BASE + 'svy-beach-010.mp3', jt13[:3])
        w14_res = {"Dov'è il libretto?": 'pt2-bn-195-ex1', 'Ogni giorno uso il water.': 'pt2-ho-195-ex1',
                   "Quanto devo aspettare per l'esame?": 'pt2-cl-196-ex1', "Ho perso l'ombrellino in spiaggia.": 'pt2-be-197-ex1',
                   'Quando arriva la penna?': 'pt2-dl-195-ex1', 'Il veterinario controlla il premio.': 'pt2-pa-191-ex1',
                   'Ho pubblicato il video.': 'pt2-sm-191-ex1', 'Devo prenotare la pista.': 'pt2-sp-191-ex1',
                   'Domani arriva la gelata.': 'pt2-na-191-ex1', "Domani c'è la maturità.": 'pt2-ed-192-ex1',
                   'Mi serve la coda.': 'pt2-lg-192-ex1', 'Mi serve il libretto per il pagamento.': 'pt2-bn-200-ex1',
                   'Hai visto per caso il water?': 'pt2-ho-200-ex2',
                   'È urgente sistemare il premio.': 'pt2-pa-200-ex2', 'Quando è pronto la coda, esattamente?': 'pt2-lg-200-ex2',
                   "Scusi, dov'è la sala d'attesa?": 'pt2-cl-102-ex2', 'Quanto costa la maschera per la giornata?': 'pt2-be-086-ex2',
                   "Scusi, dov'è la matita?": 'pt2-ed-075-ex2', 'Mi servirebbe anche la ricevuta.': 'pt2-lg-072-ex2',
                   'Penso di no.': 'lt-038', 'Ho l’impressione che…': 'lt-045', 'Ci sono 30 gradi oggi.': 'lt-050',
                   'Come si chiama, per favore?': 'lt-100', 'finché': 'gw-004', 'Aspetto finché arrivi.': 'gw-004-ex',
                   'tu puoi / Lei può': 'gw-064', 'Tu puoi aiutarmi? · Lei può aiutarmi?': 'gw-064-ex', 'se no': 'gw-122',
                   'per cui': 'gw-136', 'indipendentemente da': 'gw-315', 'Vengo, indipendentemente da la pioggia.': 'gw-315-ex',
                   'Quanno arrivi?': 'rg-rome-07-other', 'È un ragazzino.': 'rg-rome-08-us',
                   'Che caciara!': 'rg-rome-10-other', 'Voglio mangiare qualcosa.': 'rg-rome-45-us'}
        w14_keys = list(w14_res.keys())
        jt14 = pg.evaluate("(ks) => ks.map(k => MalPopIT.b2AudioFor(k))", w14_keys)
        check('js: wave-14 all pools resolve via b2AudioFor — Patterns theme finale 11 levels + 5 singles · Literal lt-038 / lt-045 (curly) / lt-050 (digit) / lt-100 · Connectors gw-004 / gw-064 (slash) / gw-122 / gw-136 / gw-315 · Regional rg-rome-07-other / rg-rome-08-us / rg-rome-10-other / rg-rome-45-us',
              jt14 == [B2_BASE + w14_res[k] + '.mp3' for k in w14_keys],
              {'n': len(w14_keys), 'bad': [k for k, v in zip(w14_keys, jt14) if v != B2_BASE + w14_res[k] + '.mp3'][:5]})
        check('js/ui: all 11 theme levels — first clip resolves to italian/audio/b2/<id>.mp3 · 15 level pills (all + 3 core + 11 theme) · each theme pill 「· 200」',
              jt == [B2_BASE + c + '.mp3' for c in ('pt2-bn-011-ex1', 'pt2-ho-011-ex1', 'pt2-cl-011-ex1', 'pt2-be-011-ex1',
                                                     'pt2-dl-011-ex1', 'pt2-pa-011-ex1', 'pt2-sm-011-ex1', 'pt2-sp-011-ex1',
                                                     'pt2-na-011-ex1', 'pt2-ed-011-ex1', 'pt2-lg-011-ex1')]
              and len(pills) == 15 and all(lv in pillmap and '200' in pillmap[lv] for lv in theme_ids),
              {'jt': jt[:3], 'pills': pills})

        # guest lock on the new wave-10 PRO theme pattern (via patterns search)
        pg.evaluate("() => MalPopIT.selectTab('patterns')")
        pg.wait_for_selector('#patList .pat-card', timeout=25000)
        pg.fill('#patSearch', 'conto risparmio')
        got = wait_card(pg, '#patList', 'pat-card', 'pt2-bn-011')
        locked10 = got and pg.evaluate("() => !!document.querySelector('#patList .pat-card[data-id=\"pt2-bn-011\"].is-locked')")
        check('ui: guest — wave-10 theme PRO pattern pt2-bn-011 stays locked (Pro gate kept)',
              bool(locked10) and pg.evaluate("() => MalPopIT.isPro()") is False, {'found': got, 'locked': locked10})
        # wave-11 guest lock (new wave-11 PRO pattern pt2-bn-057) — attribute selector without escaped quotes
        pg.fill('#patSearch', 'bonifico')
        got11 = wait_card(pg, '#patList', 'pat-card', 'pt2-bn-057')
        locked11 = got11 and pg.evaluate("() => !!document.querySelector('#patList .pat-card.is-locked[data-id=pt2-bn-057]')")
        check('ui: guest — wave-11 theme PRO pattern pt2-bn-057 「Non funziona il bonifico.」 stays locked (Pro gate kept)',
              bool(locked11) and pg.evaluate("() => MalPopIT.isPro()") is False, {'found': got11, 'locked': locked11})
        # wave-12 guest lock (new wave-12 PRO pattern pt2-bn-103)
        pg.fill('#patSearch', 'Ho dimenticato il mutuo')
        got12 = wait_card(pg, '#patList', 'pat-card', 'pt2-bn-103')
        locked12 = got12 and pg.evaluate("() => !!document.querySelector('#patList .pat-card.is-locked[data-id=pt2-bn-103]')")
        check('ui: guest — wave-12 theme PRO pattern pt2-bn-103 「Ho dimenticato il mutuo a casa.」 stays locked (Pro gate kept)',
              bool(locked12) and pg.evaluate("() => MalPopIT.isPro()") is False, {'found': got12, 'locked': locked12})
        # wave-13 guest lock (new wave-13 PRO pattern pt2-bn-149)
        pg.fill('#patSearch', 'Posso usare il cambio')
        got13 = wait_card(pg, '#patList', 'pat-card', 'pt2-bn-149')
        locked13 = got13 and pg.evaluate("() => !!document.querySelector('#patList .pat-card.is-locked[data-id=pt2-bn-149]')")
        check('ui: guest — wave-13 theme PRO pattern pt2-bn-149 「Posso usare il cambio qui?」 stays locked (Pro gate kept)',
              bool(locked13) and pg.evaluate("() => MalPopIT.isPro()") is False, {'found': got13, 'locked': locked13})

        # wave-14 guest locks — Patterns finale pt2-bn-195 · Literal lt-038 · Connectors gw-004 · Regional rg-rome-07
        pg.fill('#patSearch', 'libretto')
        got14 = wait_card(pg, '#patList', 'pat-card', 'pt2-bn-195')
        locked14 = got14 and pg.evaluate("() => !!document.querySelector('#patList .pat-card.is-locked[data-id=pt2-bn-195]')")
        check("ui: guest — wave-14 Patterns finale pt2-bn-195 「Dov'è il libretto?」 stays locked (Pro gate kept)",
              bool(locked14) and pg.evaluate("() => MalPopIT.isPro()") is False, {'found': got14, 'locked': locked14})
        pg.evaluate("() => MalPopIT.selectTab('literal')")
        pg.wait_for_selector('#litList .lt-card', timeout=25000)
        pg.evaluate("() => { MalPopIT.state.ltPage = 20; MalPopIT.renderLiteral(); }")
        pg.wait_for_selector('#litList .lt-card[data-id="lt-038"]', timeout=8000)
        locked_lt = pg.evaluate("() => !!document.querySelector('#litList .lt-card.is-locked[data-id=lt-038]')")
        check('ui: guest — wave-14 Literal PRO lt-038 「Penso di no.」 stays locked (Pro gate kept)',
              bool(locked_lt) and pg.evaluate("() => MalPopIT.isPro()") is False, locked_lt)
        pg.evaluate("() => MalPopIT.selectTab('connectors')")
        pg.wait_for_selector('#connList .gw-card', timeout=25000)
        locked_gw = pg.evaluate("() => !!document.querySelector('#connList .gw-card.is-locked[data-id=gw-004]')")
        check('ui: guest — wave-14 Connectors PRO gw-004 「finché」 stays locked (Pro gate kept)',
              bool(locked_gw) and pg.evaluate("() => MalPopIT.isPro()") is False, locked_gw)
        pg.evaluate("() => MalPopIT.selectTab('regional')")
        pg.wait_for_selector('#dialList .cmp-card', timeout=25000)
        locked_rg = pg.evaluate("() => !!document.querySelector('#dialList .cmp-card.is-locked[data-dial=rg-rome-07]')")
        check('ui: guest — wave-14 Regional PRO rg-rome-07 stays locked (Pro gate kept)',
              bool(locked_rg) and pg.evaluate("() => MalPopIT.isPro()") is False, locked_rg)
        locked_rg15 = pg.evaluate("() => !!document.querySelector('#dialList .cmp-card.is-locked[data-dial=rg-sicily-100]')")
        check('ui: guest — wave-15 Regional PRO rg-sicily-100 stays locked (Pro gate kept)',
              bool(locked_rg15) and pg.evaluate("() => MalPopIT.isPro()") is False, locked_rg15)
        pg.evaluate("() => MalPopIT.selectTab('textbook')")
        pg.wait_for_selector('#textbookList .tb-card', timeout=25000)
        locked_tb15 = pg.evaluate("() => !!document.querySelector('#textbookList .tb-card.is-locked[data-id=tb-13]') && !!document.querySelector('#textbookList .tb-card.is-locked[data-id=tb-300]')")
        check('ui: guest — wave-15 Textbook PRO tb-13 / tb-300 stay locked (Pro gate kept)',
              bool(locked_tb15) and pg.evaluate("() => MalPopIT.isPro()") is False, locked_tb15)
        pg.evaluate("() => MalPopIT.selectTab('vocab')")
        pg.wait_for_selector('#vocList .voc-card', timeout=25000)
        pg.fill('#vocSearch', 'a presto')
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-greet-06"]', timeout=8000)
        locked_voc15 = pg.evaluate("() => !!document.querySelector('#vocList .voc-card.is-locked[data-id=voc-greet-06]')")
        check('ui: guest — wave-15 Vocab PRO voc-greet-06 「a presto」 stays locked (Pro gate kept)',
              bool(locked_voc15) and pg.evaluate("() => MalPopIT.isPro()") is False, locked_voc15)
        pg.fill('#vocSearch', 'mille')
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-time-34"]', timeout=8000)
        locked_voc16 = pg.evaluate("() => !!document.querySelector('#vocList .voc-card.is-locked[data-id=voc-time-34]')")
        pg.fill('#vocSearch', 'parere')
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-verb2-133"]', timeout=8000)
        locked_voc16b = pg.evaluate("() => !!document.querySelector('#vocList .voc-card.is-locked[data-id=voc-verb2-133]')")
        check('ui: guest — wave-16 Vocab PRO voc-time-34 「mille」 / voc-verb2-133 「parere」 stay locked (Pro gate kept)',
              bool(locked_voc16) and bool(locked_voc16b) and pg.evaluate("() => MalPopIT.isPro()") is False,
              {'mille': locked_voc16, 'parere': locked_voc16b})
        pg.fill('#vocSearch', 'usare')
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-verb2-134"]', timeout=8000)
        locked_voc17a = pg.evaluate("() => !!document.querySelector('#vocList .voc-card.is-locked[data-id=voc-verb2-134]')")
        pg.fill('#vocSearch', 'terribile')
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-adj2-183"]', timeout=8000)
        locked_voc17b = pg.evaluate("() => !!document.querySelector('#vocList .voc-card.is-locked[data-id=voc-adj2-183]')")
        pg.fill('#vocSearch', 'parere oggi')
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-verb2-133"]', timeout=8000)
        locked_voc17c = pg.evaluate("() => !!document.querySelector('#vocList .voc-card.is-locked[data-id=voc-verb2-133]')")
        check('ui: guest — wave-17 Vocab PRO voc-verb2-134 「usare」 / voc-adj2-183 「terribile」 / voc-verb2-133-ex 「Voglio un parere oggi.」 stay locked (Pro gate kept)',
              bool(locked_voc17a) and bool(locked_voc17b) and bool(locked_voc17c) and pg.evaluate("() => MalPopIT.isPro()") is False,
              {'usare': locked_voc17a, 'terribile': locked_voc17b, 'parere_oggi': locked_voc17c})
        pg.fill('#vocSearch', '')
        pg.evaluate("() => MalPopIT.selectTab('patterns')")
        pg.wait_for_selector('#patList .pat-card', timeout=25000)

        # ── Hermes MORE tab regression (guest · 12 mode tabs → 5 core + More ▾ 7) ──
        hx = pg.evaluate("""() => {
            const nav = document.querySelector('.tabs-wrap .mode-tabs');
            const btn = document.getElementById('hxMoreBtn');
            const tabs = Array.from(document.querySelectorAll('.tabs-wrap .mode-tabs .mode-tab'));
            const vis = tabs.filter(t => t.offsetParent !== null).map(t => t.getAttribute('data-tab'));
            return { bar: !!document.getElementById('hxBar'), seal: !!document.getElementById('hxSeal'),
                     btn: !!btn, expanded: btn ? btn.getAttribute('aria-expanded') : null,
                     collapsed: nav ? nav.classList.contains('is-collapsed') : null,
                     tabs: tabs.length, hidden: tabs.filter(t => t.classList.contains('hx-x')).length, vis: vis };
        }""")
        check('hermes: #hxBar + seal kept · More ▾ button (#hxMoreBtn aria-expanded=false) · 12 tabs = 5 visible core + 7 collapsed (.hx-x)',
              hx['bar'] and hx['seal'] and hx['btn'] and hx['expanded'] == 'false' and hx['collapsed'] is True
              and hx['tabs'] == 12 and hx['hidden'] == 7
              and hx['vis'] == ['pron', 'vocab', 'patterns', 'survival', 'textbook'], hx)
        pg.click('#hxMoreBtn')
        pg.wait_for_timeout(500)
        hx2 = pg.evaluate("""() => {
            const nav = document.querySelector('.tabs-wrap .mode-tabs');
            const btn = document.getElementById('hxMoreBtn');
            const tabs = Array.from(document.querySelectorAll('.tabs-wrap .mode-tabs .mode-tab'));
            const rect = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
            return { open: nav.classList.contains('is-open'), expanded: btn.getAttribute('aria-expanded'),
                     label: btn.innerText.trim(), visible: tabs.filter(rect).map(t => t.getAttribute('data-tab')) };
        }""")
        check('hermes: More ▾ click opens the tab grid — aria-expanded=true · all 12 tabs visible · label More → Less',
              hx2['open'] and hx2['expanded'] == 'true' and len(hx2['visible']) == 12
              and all(t in hx2['visible'] for t in ('vibe', 'regional', 'business', 'humor', 'literal', 'connectors', 'quiz'))
              and 'less' in hx2['label'].lower(), hx2)
        pg.click('#tab-literal')
        pg.wait_for_selector('#litList .lt-card', timeout=25000)
        lit_hx = pg.evaluate("() => { const b = document.getElementById('tab-literal'); return { active: b.classList.contains('is-active'), aria: b.getAttribute('aria-selected') }; }")
        check('hermes: picking a MORE tab (#tab-literal) with a real click opens the literal list (tab active · aria-selected=true)',
              lit_hx['active'] and lit_hx['aria'] == 'true', lit_hx)
        pg.click('#hxMoreBtn')          # collapse again → Hermes returns to a core tab
        pg.wait_for_timeout(600)
        hx3 = pg.evaluate("""() => {
            const nav = document.querySelector('.tabs-wrap .mode-tabs');
            const btn = document.getElementById('hxMoreBtn');
            const act = nav.querySelector('.mode-tab.is-active');
            return { collapsed: nav.classList.contains('is-collapsed'), expanded: btn.getAttribute('aria-expanded'),
                     active: act ? act.getAttribute('data-tab') : null,
                     coreActive: !!act && !act.classList.contains('hx-x') };
        }""")
        check('hermes: More ▾ collapse hides the 7 extra tabs again and returns to a core tab (aria-expanded=false)',
              hx3['collapsed'] and hx3['expanded'] == 'false' and hx3['coreActive'], hx3)
        pg.evaluate("() => MalPopIT.selectTab('patterns')")
        pg.wait_for_selector('#patList .pat-card', timeout=25000)

        # ── Pro context ──
        pg.evaluate("(v) => { try { localStorage.setItem('%s', v); } catch (e) {} }" % PRO_KEY, PRO_VAL)
        pg.reload(wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=25000)

        # wave-10 Pro theme pattern: pt2-bn-011 ex1 (1.0x), Slow 0.8x, ex2
        pg.evaluate("() => MalPopIT.selectTab('patterns')")
        pg.wait_for_selector('#patList .pat-card', timeout=25000)
        pg.fill('#patSearch', 'conto risparmio')
        got = wait_card(pg, '#patList', 'pat-card', 'pt2-bn-011')
        unlocked10 = got and pg.evaluate("() => MalPopIT.isPro() && !document.querySelector('#patList .pat-card[data-id=\"pt2-bn-011\"].is-locked')")
        pg.click('#patList .pat-card[data-id="pt2-bn-011"] .pat-ex:nth-child(1) .act-primary')
        st = wait_audio(pg, '/italian/audio/b2/pt2-bn-011-ex1.mp3')
        check('ui: Pro — wave-10 theme Patterns pt2-bn-011 ex1 Listen → B2 stream italian/audio/b2/pt2-bn-011-ex1.mp3 at 1.0x',
              bool(unlocked10) and bool(st['last']) and st['last']['file'] == B2_BASE + 'pt2-bn-011-ex1.mp3'
              and abs(st['last']['rate'] - 1.0) < 1e-6,
              {'unlocked': unlocked10, 'last': st['last'], 'playing_after_abort': st['playing']})
        check('ui: the B2 request really left the app (intercepted + aborted · 0 Class B transactions spent)',
              any('italian/audio/b2/pt2-bn-011-ex1.mp3' in u for u in b2_reqs), b2_reqs[-3:])
        pg.click('#patList .pat-card[data-id="pt2-bn-011"] .pat-ex:nth-child(1) .act-soft')
        pg.wait_for_timeout(250)
        st2 = wait_audio(pg, '/italian/audio/b2/pt2-bn-011-ex1.mp3')
        check('ui: pt2-bn-011-ex1 Slow → same B2 MP3 at 0.8x playbackRate',
              bool(st2['last']) and st2['last']['file'] == B2_BASE + 'pt2-bn-011-ex1.mp3' and abs(st2['last']['rate'] - 0.8) < 1e-6,
              st2['last'])
        pg.wait_for_timeout(200)
        pg.click('#patList .pat-card[data-id="pt2-bn-011"] .pat-ex:nth-child(2) .act-primary')
        st2b = wait_audio(pg, '/italian/audio/b2/pt2-bn-011-ex2.mp3')
        check('ui: pt2-bn-011 ex2 Listen → B2 stream pt2-bn-011-ex2.mp3',
              bool(st2b['last']) and st2b['last']['file'] == B2_BASE + 'pt2-bn-011-ex2.mp3', st2b['last'])
        # wave-11 Pro theme pattern: pt2-bn-057 ex1 (1.0x), Slow 0.8x, ex2
        pg.fill('#patSearch', 'bonifico')
        got11p = wait_card(pg, '#patList', 'pat-card', 'pt2-bn-057')
        unlocked11 = got11p and pg.evaluate("() => MalPopIT.isPro() && !document.querySelector('#patList .pat-card.is-locked[data-id=pt2-bn-057]')")
        pg.click('#patList .pat-card[data-id="pt2-bn-057"] .pat-ex:nth-child(1) .act-primary')
        st11 = wait_audio(pg, '/italian/audio/b2/pt2-bn-057-ex1.mp3')
        check('ui: Pro — wave-11 theme Patterns pt2-bn-057 ex1 「Non funziona il bonifico.」 Listen → B2 stream italian/audio/b2/pt2-bn-057-ex1.mp3 at 1.0x',
              bool(unlocked11) and bool(st11['last']) and st11['last']['file'] == B2_BASE + 'pt2-bn-057-ex1.mp3'
              and st11['last']['text'] == 'Non funziona il bonifico.' and abs(st11['last']['rate'] - 1.0) < 1e-6,
              {'unlocked': unlocked11, 'last': st11['last'], 'playing_after_abort': st11['playing']})
        check('ui: the wave-11 B2 request really left the app (intercepted + aborted · 0 Class B transactions spent)',
              any('italian/audio/b2/pt2-bn-057-ex1.mp3' in u for u in b2_reqs), b2_reqs[-3:])
        pg.click('#patList .pat-card[data-id="pt2-bn-057"] .pat-ex:nth-child(1) .act-soft')
        pg.wait_for_timeout(250)
        st11s = wait_audio(pg, '/italian/audio/b2/pt2-bn-057-ex1.mp3')
        check('ui: pt2-bn-057-ex1 Slow → same B2 MP3 at 0.8x playbackRate',
              bool(st11s['last']) and st11s['last']['file'] == B2_BASE + 'pt2-bn-057-ex1.mp3' and abs(st11s['last']['rate'] - 0.8) < 1e-6,
              st11s['last'])
        pg.wait_for_timeout(200)
        pg.click('#patList .pat-card[data-id="pt2-bn-057"] .pat-ex:nth-child(2) .act-primary')
        st11b = wait_audio(pg, '/italian/audio/b2/pt2-bn-057-ex2.mp3')
        check('ui: pt2-bn-057 ex2 「Il bonifico non funziona più.」 Listen → B2 stream pt2-bn-057-ex2.mp3',
              bool(st11b['last']) and st11b['last']['file'] == B2_BASE + 'pt2-bn-057-ex2.mp3'
              and st11b['last']['text'] == 'Il bonifico non funziona più.', st11b['last'])

        # wave-12 Pro theme pattern: pt2-bn-103 ex1 (1.0x), Slow 0.8x, ex2
        pg.fill('#patSearch', 'Ho dimenticato il mutuo')
        got12p = wait_card(pg, '#patList', 'pat-card', 'pt2-bn-103')
        unlocked12 = got12p and pg.evaluate("() => MalPopIT.isPro() && !document.querySelector('#patList .pat-card.is-locked[data-id=pt2-bn-103]')")
        pg.click('#patList .pat-card[data-id="pt2-bn-103"] .pat-ex:nth-child(1) .act-primary')
        st12 = wait_audio(pg, '/italian/audio/b2/pt2-bn-103-ex1.mp3')
        check('ui: Pro — wave-12 theme Patterns pt2-bn-103 ex1 「Ho dimenticato il mutuo a casa.」 Listen → B2 stream italian/audio/b2/pt2-bn-103-ex1.mp3 at 1.0x',
              bool(unlocked12) and bool(st12['last']) and st12['last']['file'] == B2_BASE + 'pt2-bn-103-ex1.mp3'
              and st12['last']['text'] == 'Ho dimenticato il mutuo a casa.' and abs(st12['last']['rate'] - 1.0) < 1e-6,
              {'unlocked': unlocked12, 'last': st12['last'], 'playing_after_abort': st12['playing']})
        check('ui: the wave-12 B2 request really left the app (intercepted + aborted · 0 Class B transactions spent)',
              any('italian/audio/b2/pt2-bn-103-ex1.mp3' in u for u in b2_reqs), b2_reqs[-3:])
        pg.click('#patList .pat-card[data-id="pt2-bn-103"] .pat-ex:nth-child(1) .act-soft')
        pg.wait_for_timeout(250)
        st12s = wait_audio(pg, '/italian/audio/b2/pt2-bn-103-ex1.mp3')
        check('ui: pt2-bn-103-ex1 Slow → same B2 MP3 at 0.8x playbackRate',
              bool(st12s['last']) and st12s['last']['file'] == B2_BASE + 'pt2-bn-103-ex1.mp3' and abs(st12s['last']['rate'] - 0.8) < 1e-6,
              st12s['last'])
        pg.wait_for_timeout(200)
        pg.click('#patList .pat-card[data-id="pt2-bn-103"] .pat-ex:nth-child(2) .act-primary')
        st12b = wait_audio(pg, '/italian/audio/b2/pt2-bn-103-ex2.mp3')
        check('ui: pt2-bn-103 ex2 「Ho dimenticato il mutuo, mi scusi.」 Listen → B2 stream pt2-bn-103-ex2.mp3',
              bool(st12b['last']) and st12b['last']['file'] == B2_BASE + 'pt2-bn-103-ex2.mp3'
              and st12b['last']['text'] == 'Ho dimenticato il mutuo, mi scusi.', st12b['last'])

        # wave-13 Pro theme pattern: pt2-bn-149 ex1 (1.0x), Slow 0.8x, ex2
        pg.fill('#patSearch', 'Posso usare il cambio')
        got13p = wait_card(pg, '#patList', 'pat-card', 'pt2-bn-149')
        unlocked13 = got13p and pg.evaluate("() => MalPopIT.isPro() && !document.querySelector('#patList .pat-card.is-locked[data-id=pt2-bn-149]')")
        pg.click('#patList .pat-card[data-id="pt2-bn-149"] .pat-ex:nth-child(1) .act-primary')
        st13 = wait_audio(pg, '/italian/audio/b2/pt2-bn-149-ex1.mp3')
        check('ui: Pro — wave-13 theme Patterns pt2-bn-149 ex1 「Posso usare il cambio qui?」 Listen → B2 stream italian/audio/b2/pt2-bn-149-ex1.mp3 at 1.0x',
              bool(unlocked13) and bool(st13['last']) and st13['last']['file'] == B2_BASE + 'pt2-bn-149-ex1.mp3'
              and st13['last']['text'] == 'Posso usare il cambio qui?' and abs(st13['last']['rate'] - 1.0) < 1e-6,
              {'unlocked': unlocked13, 'last': st13['last'], 'playing_after_abort': st13['playing']})
        check('ui: the wave-13 B2 request really left the app (intercepted + aborted · 0 Class B transactions spent)',
              any('italian/audio/b2/pt2-bn-149-ex1.mp3' in u for u in b2_reqs), b2_reqs[-3:])
        pg.click('#patList .pat-card[data-id="pt2-bn-149"] .pat-ex:nth-child(1) .act-soft')
        pg.wait_for_timeout(250)
        st13s = wait_audio(pg, '/italian/audio/b2/pt2-bn-149-ex1.mp3')
        check('ui: pt2-bn-149-ex1 Slow → same B2 MP3 at 0.8x playbackRate',
              bool(st13s['last']) and st13s['last']['file'] == B2_BASE + 'pt2-bn-149-ex1.mp3' and abs(st13s['last']['rate'] - 0.8) < 1e-6,
              st13s['last'])
        pg.wait_for_timeout(200)
        pg.click('#patList .pat-card[data-id="pt2-bn-149"] .pat-ex:nth-child(2) .act-primary')
        st13b = wait_audio(pg, '/italian/audio/b2/pt2-bn-149-ex2.mp3')
        check('ui: pt2-bn-149 ex2 「Si può usare il cambio qui?」 Listen → B2 stream pt2-bn-149-ex2.mp3',
              bool(st13b['last']) and st13b['last']['file'] == B2_BASE + 'pt2-bn-149-ex2.mp3'
              and st13b['last']['text'] == 'Si può usare il cambio qui?', st13b['last'])


        # wave-14 Pro playback — Patterns theme finale pt2-bn-195 (bn) · pt2-lg-200 (lg last) · single pt2-lg-072-ex2
        pg.fill('#patSearch', 'libretto')
        got14p = wait_card(pg, '#patList', 'pat-card', 'pt2-bn-195')
        unlocked14 = got14p and pg.evaluate("() => MalPopIT.isPro() && !document.querySelector('#patList .pat-card.is-locked[data-id=pt2-bn-195]')")
        pg.click('#patList .pat-card[data-id="pt2-bn-195"] .pat-ex:nth-child(1) .act-primary')
        st14 = wait_audio(pg, '/italian/audio/b2/pt2-bn-195-ex1.mp3')
        check("ui: Pro — wave-14 Patterns theme finale pt2-bn-195 ex1 「Dov'è il libretto?」 Listen → B2 stream italian/audio/b2/pt2-bn-195-ex1.mp3 at 1.0x",
              bool(unlocked14) and bool(st14['last']) and st14['last']['file'] == B2_BASE + 'pt2-bn-195-ex1.mp3'
              and st14['last']['text'] == "Dov'è il libretto?" and abs(st14['last']['rate'] - 1.0) < 1e-6,
              {'unlocked': unlocked14, 'last': st14['last'], 'playing_after_abort': st14['playing']})
        pg.click('#patList .pat-card[data-id="pt2-bn-195"] .pat-ex:nth-child(1) .act-soft')
        pg.wait_for_timeout(250)
        st14s = wait_audio(pg, '/italian/audio/b2/pt2-bn-195-ex1.mp3')
        check('ui: pt2-bn-195-ex1 Slow → same B2 MP3 at 0.8x playbackRate',
              bool(st14s['last']) and st14s['last']['file'] == B2_BASE + 'pt2-bn-195-ex1.mp3' and abs(st14s['last']['rate'] - 0.8) < 1e-6,
              st14s['last'])
        pg.wait_for_timeout(200)
        pg.click('#patList .pat-card[data-id="pt2-bn-195"] .pat-ex:nth-child(2) .act-primary')
        st14b = wait_audio(pg, '/italian/audio/b2/pt2-bn-195-ex2.mp3')
        check("ui: pt2-bn-195 ex2 「Scusi, dov'è il libretto?」 Listen → B2 stream pt2-bn-195-ex2.mp3",
              bool(st14b['last']) and st14b['last']['file'] == B2_BASE + 'pt2-bn-195-ex2.mp3'
              and st14b['last']['text'] == "Scusi, dov'è il libretto?", st14b['last'])
        check('ui: the wave-14 B2 request really left the app (intercepted + aborted · 0 Class B transactions spent)',
              any('italian/audio/b2/pt2-bn-195-ex1.mp3' in u for u in b2_reqs), b2_reqs[-3:])

        pg.fill('#patSearch', 'coda esattamente')
        ok200 = wait_card(pg, '#patList', 'pat-card', 'pt2-lg-200')
        pg.click('#patList .pat-card[data-id="pt2-lg-200"] .pat-ex:nth-child(2) .act-primary')
        st200 = wait_audio(pg, '/italian/audio/b2/pt2-lg-200-ex2.mp3')
        check('ui: wave-14 Patterns theme 리그 마지막 pt2-lg-200 ex2 「Quando è pronto la coda, esattamente?」 → B2 stream pt2-lg-200-ex2.mp3 (theme 200/200 완주)',
              ok200 and bool(st200['last']) and st200['last']['file'] == B2_BASE + 'pt2-lg-200-ex2.mp3'
              and st200['last']['text'] == 'Quando è pronto la coda, esattamente?', {'found': ok200, 'last': st200['last']})

        pg.fill('#patSearch', 'ricevuta')
        ok072 = wait_card(pg, '#patList', 'pat-card', 'pt2-lg-072')
        pg.click('#patList .pat-card[data-id="pt2-lg-072"] .pat-ex:nth-child(2) .act-primary')
        st072 = wait_audio(pg, '/italian/audio/b2/pt2-lg-072-ex2.mp3')
        check('ui: wave-14 single pt2-lg-072 ex2 「Mi servirebbe anche la ricevuta.」 → B2 stream pt2-lg-072-ex2.mp3 (85 pairs + 5 singles = Patterns PRO 100%)',
              ok072 and bool(st072['last']) and st072['last']['file'] == B2_BASE + 'pt2-lg-072-ex2.mp3'
              and st072['last']['text'] == 'Mi servirebbe anche la ricevuta.', {'found': ok072, 'last': st072['last']})

        # wave-14 Pro playback — Literal lt-038 · lt-045 (curly key, TTS-straight) → Literal PRO 100%
        pg.evaluate("() => MalPopIT.selectTab('literal')")
        pg.wait_for_selector('#litList .lt-card', timeout=25000)
        pg.evaluate("() => { MalPopIT.state.ltPage = 20; MalPopIT.renderLiteral(); }")
        pg.wait_for_selector('#litList .lt-card[data-id="lt-038"]', timeout=8000)
        oklt38 = pg.evaluate("() => MalPopIT.isPro() && !document.querySelector('#litList .lt-card.is-locked[data-id=lt-038]')")
        pg.click('#litList .lt-card[data-id="lt-038"] .actions .act-primary')
        stlt38 = wait_audio(pg, '/italian/audio/b2/lt-038.mp3')
        check('ui: Pro — wave-14 Literal lt-038 「Penso di no.」 Listen → B2 stream italian/audio/b2/lt-038.mp3 · card not locked',
              bool(oklt38) and bool(stlt38['last']) and stlt38['last']['file'] == B2_BASE + 'lt-038.mp3'
              and stlt38['last']['text'] == 'Penso di no.', {'unlocked': oklt38, 'last': stlt38['last']})
        pg.wait_for_selector('#litList .lt-card[data-id="lt-045"]', timeout=8000)
        pg.click('#litList .lt-card[data-id="lt-045"] .actions .act-primary')
        stlt45 = wait_audio(pg, '/italian/audio/b2/lt-045.mp3')
        check('ui: Pro — wave-14 Literal lt-045 「Ho l’impressione che…」 (curly key) → B2 stream lt-045.mp3',
              bool(stlt45['last']) and stlt45['last']['file'] == B2_BASE + 'lt-045.mp3'
              and stlt45['last']['text'] == 'Ho l’impressione che…', stlt45['last'])

        # wave-14 Pro playback — Connectors gw-004 (word + example) · gw-064 (slash pair) · gw-315 (last) → Connectors PRO 100%
        pg.evaluate("() => MalPopIT.selectTab('connectors')")
        pg.wait_for_selector('#connList .gw-card', timeout=25000)
        okgw4 = pg.evaluate("() => MalPopIT.isPro() && !document.querySelector('#connList .gw-card.is-locked[data-id=gw-004]')")
        pg.click('#connList .gw-card[data-id="gw-004"] .gw-word-row .cmp-listen')
        stgw4w = wait_audio(pg, '/italian/audio/b2/gw-004.mp3')
        check('ui: Pro — wave-14 Connectors gw-004 word 「finché」 → B2 stream gw-004.mp3 · card not locked',
              bool(okgw4) and bool(stgw4w['last']) and stgw4w['last']['file'] == B2_BASE + 'gw-004.mp3'
              and stgw4w['last']['text'] == 'finché', {'unlocked': okgw4, 'last': stgw4w['last']})
        pg.wait_for_timeout(200)
        pg.click('#connList .gw-card[data-id="gw-004"] .actions .act-primary')
        stgw4e = wait_audio(pg, '/italian/audio/b2/gw-004-ex.mp3')
        check('ui: Connectors gw-004 example 「Aspetto finché arrivi.」 → B2 stream gw-004-ex.mp3',
              bool(stgw4e['last']) and stgw4e['last']['file'] == B2_BASE + 'gw-004-ex.mp3'
              and stgw4e['last']['text'] == 'Aspetto finché arrivi.', stgw4e['last'])
        pg.evaluate("() => { MalPopIT.state.gwPage = 30; MalPopIT.renderConnectors(); }")
        pg.wait_for_selector('#connList .gw-card[data-id="gw-064"]', timeout=8000)
        pg.click('#connList .gw-card[data-id="gw-064"] .gw-word-row .cmp-listen')
        stgw64 = wait_audio(pg, '/italian/audio/b2/gw-064.mp3')
        check('ui: Connectors gw-064 slash pair word 「tu puoi / Lei può」 → B2 stream gw-064.mp3',
              bool(stgw64['last']) and stgw64['last']['file'] == B2_BASE + 'gw-064.mp3'
              and stgw64['last']['text'] == 'tu puoi / Lei può', stgw64['last'])
        pg.wait_for_timeout(200)
        pg.click('#connList .gw-card[data-id="gw-064"] .actions .act-primary')
        stgw64e = wait_audio(pg, '/italian/audio/b2/gw-064-ex.mp3')
        check('ui: Connectors gw-064 example 「Tu puoi aiutarmi? · Lei può aiutarmi?」 → B2 stream gw-064-ex.mp3',
              bool(stgw64e['last']) and stgw64e['last']['file'] == B2_BASE + 'gw-064-ex.mp3'
              and stgw64e['last']['text'] == 'Tu puoi aiutarmi? · Lei può aiutarmi?', stgw64e['last'])
        pg.wait_for_selector('#connList .gw-card[data-id="gw-315"]', timeout=8000)
        pg.click('#connList .gw-card[data-id="gw-315"] .actions .act-primary')
        stgw315 = wait_audio(pg, '/italian/audio/b2/gw-315-ex.mp3')
        check('ui: Connectors 마지막 gw-315 example 「Vengo, indipendentemente da la pioggia.」 → B2 stream gw-315-ex.mp3 (Connectors PRO 100%)',
              bool(stgw315['last']) and stgw315['last']['file'] == B2_BASE + 'gw-315-ex.mp3'
              and stgw315['last']['text'] == 'Vengo, indipendentemente da la pioggia.', stgw315['last'])
        check('ui: the wave-14 Connectors B2 request really left the app (intercepted + aborted · 0 Class B transactions spent)',
              any('italian/audio/b2/gw-004.mp3' in u for u in b2_reqs), b2_reqs[-3:])

        # wave-14 Pro playback — Regional rg-rome-07-other (first) · rg-45-us (last) → +183
        pg.evaluate("() => MalPopIT.selectTab('regional')")
        pg.wait_for_selector('#dialList .cmp-card', timeout=25000)
        pg.click('#dialList [data-dial-toggle="rg-rome-07"]')
        pg.wait_for_timeout(300)
        okrg7 = pg.evaluate("() => MalPopIT.isPro() && !document.querySelector('#dialList .cmp-card.is-locked[data-dial=rg-rome-07]')")
        pg.click('#dialList .cmp-card[data-dial="rg-rome-07"] .cmpr-dial .cmp-listen')
        strg7 = wait_audio(pg, '/italian/audio/b2/rg-rome-07-other.mp3')
        check('ui: Pro — wave-14 Regional rg-rome-07 other 「Quanno arrivi?」 → B2 stream rg-rome-07-other.mp3 · card not locked',
              bool(okrg7) and bool(strg7['last']) and strg7['last']['file'] == B2_BASE + 'rg-rome-07-other.mp3'
              and strg7['last']['text'] == 'Quanno arrivi?', {'unlocked': okrg7, 'last': strg7['last']})
        pg.click('#dialList [data-dial-toggle="rg-rome-45"]')
        pg.wait_for_timeout(300)
        pg.click('#dialList .cmp-card[data-dial="rg-rome-45"] .cmpr-a .cmp-listen')
        strg45 = wait_audio(pg, '/italian/audio/b2/rg-rome-45-us.mp3')
        check('ui: Regional wave-14 rg-rome-45 us 「Voglio mangiare qualcosa.」 → B2 stream rg-rome-45-us.mp3',
              bool(strg45['last']) and strg45['last']['file'] == B2_BASE + 'rg-rome-45-us.mp3'
              and strg45['last']['text'] == 'Voglio mangiare qualcosa.', strg45['last'])

        # wave-15 Pro playback — Regional rg-rome-45-other (first) · rg-sicily-100-other (last) → Regional PRO 100%
        okrg15 = pg.evaluate("() => MalPopIT.isPro() && !document.querySelector('#dialList .cmp-card.is-locked[data-dial=rg-rome-45]')")
        pg.evaluate("""() => { const c = document.querySelector('#dialList .cmp-card[data-dial="rg-rome-45"]'); if (c && !c.classList.contains('is-open')) document.querySelector('#dialList [data-dial-toggle="rg-rome-45"]').click(); }""")
        pg.wait_for_timeout(300)
        pg.click('#dialList .cmp-card[data-dial="rg-rome-45"] .cmpr-dial .cmp-listen')
        strg45o = wait_audio(pg, '/italian/audio/b2/rg-rome-45-other.mp3')
        check('ui: Pro — wave-15 Regional rg-rome-45 other 「Voglio magnà qualcosa.」 → B2 stream rg-rome-45-other.mp3 · card not locked',
              bool(okrg15) and bool(strg45o['last']) and strg45o['last']['file'] == B2_BASE + 'rg-rome-45-other.mp3'
              and strg45o['last']['text'] == 'Voglio magnà qualcosa.', {'unlocked': okrg15, 'last': strg45o['last']})
        pg.evaluate("""() => { const c = document.querySelector('#dialList .cmp-card[data-dial="rg-sicily-100"]'); if (c && !c.classList.contains('is-open')) document.querySelector('#dialList [data-dial-toggle="rg-sicily-100"]').click(); }""")
        pg.wait_for_timeout(300)
        pg.click('#dialList .cmp-card[data-dial="rg-sicily-100"] .cmpr-dial .cmp-listen')
        strg100 = wait_audio(pg, '/italian/audio/b2/rg-sicily-100-other.mp3')
        check('ui: Regional 마지막 rg-sicily-100 other 「U pane è bonu.」 → B2 stream rg-sicily-100-other.mp3 (Regional PRO 100%)',
              bool(strg100['last']) and strg100['last']['file'] == B2_BASE + 'rg-sicily-100-other.mp3'
              and strg100['last']['text'] == 'U pane è bonu.', strg100['last'])

        # wave-15 Pro playback — Textbook tb-13-textbook (first) · tb-300-real (curly key, TTS-straight) → Textbook PRO 100%
        pg.evaluate("() => MalPopIT.selectTab('textbook')")
        pg.wait_for_selector('#textbookList .tb-card', timeout=25000)
        oktb15 = pg.evaluate("() => MalPopIT.isPro() && !document.querySelector('#textbookList .tb-card.is-locked[data-id=tb-13]')")
        pg.click('#textbookList .tb-card[data-id="tb-13"] .tb-textbook .cmp-listen')
        sttb13 = wait_audio(pg, '/italian/audio/b2/tb-13-textbook.mp3')
        check('ui: Pro — wave-15 Textbook tb-13 textbook 「Desidero un caffè, per favore.」 → B2 stream tb-13-textbook.mp3 · card not locked',
              bool(oktb15) and bool(sttb13['last']) and sttb13['last']['file'] == B2_BASE + 'tb-13-textbook.mp3'
              and sttb13['last']['text'] == 'Desidero un caffè, per favore.', {'unlocked': oktb15, 'last': sttb13['last']})
        pg.click('#textbookList .tb-card[data-id="tb-300"] .tb-real .cmp-listen')
        sttb300 = wait_audio(pg, '/italian/audio/b2/tb-300-real.mp3')
        check('ui: Textbook 마지막 tb-300 real 「C’è anche la carta?」 (curly key) → B2 stream tb-300-real.mp3 (Textbook PRO 100%)',
              bool(sttb300['last']) and sttb300['last']['file'] == B2_BASE + 'tb-300-real.mp3'
              and sttb300['last']['text'] == 'C’è anche la carta?', sttb300['last'])

        # wave-15 Pro playback — Vocab voc-greet-06 word + example (first) · voc-time-33-ex (last)
        pg.evaluate("() => MalPopIT.selectTab('vocab')")
        pg.wait_for_selector('#vocList .voc-card', timeout=25000)
        pg.fill('#vocSearch', 'a presto')
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-greet-06"]', timeout=8000)
        okvoc = pg.evaluate("() => MalPopIT.isPro() && !document.querySelector('#vocList .voc-card.is-locked[data-id=voc-greet-06]')")
        pg.click('#vocList .voc-card[data-id="voc-greet-06"] .speak-big')
        stvoc = wait_audio(pg, '/italian/audio/b2/voc-greet-06.mp3')
        check('ui: Pro — wave-15 Vocab voc-greet-06 word 「a presto」 → B2 stream voc-greet-06.mp3 · card not locked',
              bool(okvoc) and bool(stvoc['last']) and stvoc['last']['file'] == B2_BASE + 'voc-greet-06.mp3'
              and stvoc['last']['text'] == 'a presto', {'unlocked': okvoc, 'last': stvoc['last']})
        pg.wait_for_timeout(200)
        pg.click('#vocList .voc-card[data-id="voc-greet-06"] .voc-ex .actions .act-primary')
        stvocx = wait_audio(pg, '/italian/audio/b2/voc-greet-06-ex.mp3')
        check('ui: Vocab voc-greet-06 example 「A presto, mi raccomando!」 → B2 stream voc-greet-06-ex.mp3',
              bool(stvocx['last']) and stvocx['last']['file'] == B2_BASE + 'voc-greet-06-ex.mp3'
              and stvocx['last']['text'] == 'A presto, mi raccomando!', stvocx['last'])
        pg.fill('#vocSearch', 'cento metri')
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-time-33"]', timeout=8000)
        pg.click('#vocList .voc-card[data-id="voc-time-33"] .voc-ex .actions .act-primary')
        stvoc33 = wait_audio(pg, '/italian/audio/b2/voc-time-33-ex.mp3')
        check('ui: Vocab voc-time-33 example 「Il museo è a cento metri.」 → B2 stream voc-time-33-ex.mp3 (first 72 Vocab PRO items)',
              bool(stvoc33['last']) and stvoc33['last']['file'] == B2_BASE + 'voc-time-33-ex.mp3'
              and stvoc33['last']['text'] == 'Il museo è a cento metri.', stvoc33['last'])
        check('ui: the wave-15 B2 request really left the app (intercepted + aborted · 0 Class B transactions spent)',
              any('italian/audio/b2/voc-greet-06.mp3' in u for u in b2_reqs), b2_reqs[-3:])

        # wave-16 Pro playback — Vocab voc-time-34 「mille」 word + example (first) · voc-verb2-133 「parere」 (last) · voc-tech-22-ex «guillemets»
        pg.fill('#vocSearch', 'mille')
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-time-34"]', timeout=8000)
        okvoc16 = pg.evaluate("() => MalPopIT.isPro() && !document.querySelector('#vocList .voc-card.is-locked[data-id=voc-time-34]')")
        pg.click('#vocList .voc-card[data-id="voc-time-34"] .speak-big')
        stv16 = wait_audio(pg, '/italian/audio/b2/voc-time-34.mp3')
        check('ui: Pro — wave-16 Vocab voc-time-34 word 「mille」 → B2 stream voc-time-34.mp3 · card not locked',
              bool(okvoc16) and bool(stv16['last']) and stv16['last']['file'] == B2_BASE + 'voc-time-34.mp3'
              and stv16['last']['text'] == 'mille', {'unlocked': okvoc16, 'last': stv16['last']})
        pg.wait_for_timeout(200)
        pg.click('#vocList .voc-card[data-id="voc-time-34"] .voc-ex .actions .act-primary')
        stv16x = wait_audio(pg, '/italian/audio/b2/voc-time-34-ex.mp3')
        check('ui: Vocab voc-time-34 example 「Grazie mille ancora!」 → B2 stream voc-time-34-ex.mp3',
              bool(stv16x['last']) and stv16x['last']['file'] == B2_BASE + 'voc-time-34-ex.mp3'
              and stv16x['last']['text'] == 'Grazie mille ancora!', stv16x['last'])
        pg.fill('#vocSearch', 'parere')
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-verb2-133"]', timeout=8000)
        pg.click('#vocList .voc-card[data-id="voc-verb2-133"] .speak-big')
        stv16l = wait_audio(pg, '/italian/audio/b2/voc-verb2-133.mp3')
        check('ui: Vocab 마지막 voc-verb2-133 word 「parere」 → B2 stream voc-verb2-133.mp3 (wave-16 1,000th clip · next cursor voc-verb2-133-ex)',
              bool(stv16l['last']) and stv16l['last']['file'] == B2_BASE + 'voc-verb2-133.mp3'
              and stv16l['last']['text'] == 'parere', stv16l['last'])
        pg.fill('#vocSearch', 'tastiera non scrive')
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-tech-22"]', timeout=8000)
        pg.click('#vocList .voc-card[data-id="voc-tech-22"] .voc-ex .actions .act-primary')
        stv16g = wait_audio(pg, '/italian/audio/b2/voc-tech-22-ex.mp3')
        check('ui: Vocab voc-tech-22 example 「La tastiera non scrive la lettera « a ».」 (guillemets key) → B2 stream voc-tech-22-ex.mp3',
              bool(stv16g['last']) and stv16g['last']['file'] == B2_BASE + 'voc-tech-22-ex.mp3'
              and stv16g['last']['text'] == 'La tastiera non scrive la lettera « a ».', stv16g['last'])
        check('ui: the wave-16 B2 request really left the app (intercepted + aborted · 0 Class B transactions spent)',
              any('italian/audio/b2/voc-time-34.mp3' in u for u in b2_reqs)
              and any('italian/audio/b2/voc-verb2-133.mp3' in u for u in b2_reqs), b2_reqs[-4:])
        # wave-17 Pro playback — Vocab voc-verb2-134 「usare」 word + example 「Voglio usare oggi.」 · voc-verb2-133-ex 「Voglio un parere oggi.」 (wave-17 first clip) · voc-verb2-137-ex «guillemets» · voc-adj2-183 「terribile」 (last)
        pg.fill('#vocSearch', 'usare')
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-verb2-134"]', timeout=8000)
        okvoc17 = pg.evaluate("() => MalPopIT.isPro() && !document.querySelector('#vocList .voc-card.is-locked[data-id=voc-verb2-134]')")
        pg.click('#vocList .voc-card[data-id="voc-verb2-134"] .speak-big')
        stv17 = wait_audio(pg, '/italian/audio/b2/voc-verb2-134.mp3')
        check('ui: Pro — wave-17 Vocab voc-verb2-134 word 「usare」 → B2 stream voc-verb2-134.mp3 · card not locked',
              bool(okvoc17) and bool(stv17['last']) and stv17['last']['file'] == B2_BASE + 'voc-verb2-134.mp3'
              and stv17['last']['text'] == 'usare', {'unlocked': okvoc17, 'last': stv17['last']})
        pg.wait_for_timeout(200)
        pg.click('#vocList .voc-card[data-id="voc-verb2-134"] .voc-ex .actions .act-primary')
        stv17x = wait_audio(pg, '/italian/audio/b2/voc-verb2-134-ex.mp3')
        check('ui: Vocab voc-verb2-134 example 「Voglio usare oggi.」 → B2 stream voc-verb2-134-ex.mp3',
              bool(stv17x['last']) and stv17x['last']['file'] == B2_BASE + 'voc-verb2-134-ex.mp3'
              and stv17x['last']['text'] == 'Voglio usare oggi.', stv17x['last'])
        pg.fill('#vocSearch', 'Voglio un parere oggi')
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-verb2-133"]', timeout=8000)
        pg.click('#vocList .voc-card[data-id="voc-verb2-133"] .voc-ex .actions .act-primary')
        stv17first = wait_audio(pg, '/italian/audio/b2/voc-verb2-133-ex.mp3')
        check('ui: Vocab voc-verb2-133 example 「Voglio un parere oggi.」 → B2 stream voc-verb2-133-ex.mp3 (wave-17 first clip · wave-16 cursor)',
              bool(stv17first['last']) and stv17first['last']['file'] == B2_BASE + 'voc-verb2-133-ex.mp3'
              and stv17first['last']['text'] == 'Voglio un parere oggi.', stv17first['last'])
        pg.fill('#vocSearch', 'rendere')
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-verb2-137"]', timeout=8000)
        pg.click('#vocList .voc-card[data-id="voc-verb2-137"] .voc-ex .actions .act-primary')
        stv17g = wait_audio(pg, '/italian/audio/b2/voc-verb2-137-ex.mp3')
        check('ui: Vocab voc-verb2-137 example 「«rendere» è un verbo italiano molto usato.」 (guillemets key) → B2 stream voc-verb2-137-ex.mp3',
              bool(stv17g['last']) and stv17g['last']['file'] == B2_BASE + 'voc-verb2-137-ex.mp3'
              and stv17g['last']['text'] == '«rendere» è un verbo italiano molto usato.', stv17g['last'])
        pg.fill('#vocSearch', 'terribile')
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-adj2-183"]', timeout=8000)
        pg.click('#vocList .voc-card[data-id="voc-adj2-183"] .speak-big')
        stv17l = wait_audio(pg, '/italian/audio/b2/voc-adj2-183.mp3')
        check('ui: Vocab 마지막 voc-adj2-183 word 「terribile」 → B2 stream voc-adj2-183.mp3 (wave-17 1,000th clip · next cursor voc-adj2-183-ex 「La zuppa è davvero terribile.」)',
              bool(stv17l['last']) and stv17l['last']['file'] == B2_BASE + 'voc-adj2-183.mp3'
              and stv17l['last']['text'] == 'terribile', stv17l['last'])
        check('ui: the wave-17 B2 request really left the app (intercepted + aborted · 0 Class B transactions spent)',
              any('italian/audio/b2/voc-verb2-133-ex.mp3' in u for u in b2_reqs)
              and any('italian/audio/b2/voc-adj2-183.mp3' in u for u in b2_reqs), b2_reqs[-5:])
        pg.fill('#vocSearch', '')
        pg.evaluate("() => MalPopIT.selectTab('patterns')")
        pg.wait_for_selector('#patList .pat-card', timeout=25000)

        # data fix card: pt2-bn-037 shows the capitalised sentence + filled English gloss (no {E}) → B2 stream
        pg.fill('#patSearch', 'bancomat')
        ok37 = wait_card(pg, '#patList', 'pat-card', 'pt2-bn-037')
        dom37 = pg.evaluate("() => { const c = document.querySelector('#patList .pat-card[data-id=\"pt2-bn-037\"]'); return c ? c.innerText : ''; }")
        pg.click('#patList .pat-card[data-id="pt2-bn-037"] .pat-ex:nth-child(2) .act-primary')
        st37 = wait_audio(pg, '/italian/audio/b2/pt2-bn-037-ex2.mp3')
        check('ui: data-fix pt2-bn-037 — card shows 「Non funziona il bancomat.」/「Il bancomat non funziona più.」 + 「The ATM doesn\'t work.」/「The ATM no longer works.」 · no 「{E}」 · no lowercase sentence start → B2 stream pt2-bn-037-ex2.mp3',
              ok37 and 'Il bancomat non funziona più.' in dom37 and 'The ATM no longer works.' in dom37
              and '{E}' not in dom37 and 'il bancomat non funziona più.' not in dom37
              and bool(st37['last']) and st37['last']['file'] == B2_BASE + 'pt2-bn-037-ex2.mp3'
              and st37['last']['text'] == 'Il bancomat non funziona più.',
              {'found': ok37, 'hasNew': 'Il bancomat non funziona più.' in dom37, 'hasGloss': 'The ATM no longer works.' in dom37,
               'brace': '{E}' in dom37, 'last': st37['last']})

        # wave-9 pattern still streams from B2 (regression)
        pg.fill('#patSearch', 'mia sorella adesso')
        okw9 = wait_card(pg, '#patList', 'pat-card', 'pt-b-914')
        pg.click('#patList .pat-card[data-id="pt-b-914"] .pat-ex:nth-child(1) .act-primary')
        stw9 = wait_audio(pg, '/italian/audio/b2/pt-b-914-ex1.mp3')
        check('ui: wave-9 B2 clip pt-b-914-ex1 still streams from B2 (pt-b-914-ex1.mp3)',
              okw9 and bool(stw9['last']) and stw9['last']['file'] == B2_BASE + 'pt-b-914-ex1.mp3', {'found': okw9, 'last': stw9['last']})
        # wave-8 pattern still streams from B2 (regression)
        pg.fill('#patSearch', 'Vengo da Palermo')
        okw8 = wait_card(pg, '#patList', 'pat-card', 'pt-b-738')
        pg.click('#patList .pat-card[data-id="pt-b-738"] .pat-ex:nth-child(1) .act-primary')
        stw8 = wait_audio(pg, '/italian/audio/b2/pt-b-738-ex1.mp3')
        check('ui: wave-8 B2 clip pt-b-738-ex1 still streams from B2 (pt-b-738-ex1.mp3)',
              okw8 and bool(stw8['last']) and stw8['last']['file'] == B2_BASE + 'pt-b-738-ex1.mp3', {'found': okw8, 'last': stw8['last']})
        # wave-7 pattern still streams from B2
        pg.fill('#patSearch', 'Ho caldo')
        okw7 = wait_card(pg, '#patList', 'pat-card', 'pt-b-555')
        pg.click('#patList .pat-card[data-id="pt-b-555"] .pat-ex:nth-child(1) .act-primary')
        stw7 = wait_audio(pg, '/italian/audio/b2/pt-b-555-ex1.mp3')
        check('ui: wave-7 B2 clip pt-b-555-ex1 still streams from B2 (pt-b-555-ex1.mp3)',
              okw7 and bool(stw7['last']) and stw7['last']['file'] == B2_BASE + 'pt-b-555-ex1.mp3', {'found': okw7, 'last': stw7['last']})

        # Survival: wave-9 svy-delivery-100 (Survival PRO 100%) + data fix sv-phone-048
        pg.evaluate("() => MalPopIT.selectTab('survival')")
        pg.wait_for_selector('#survList .surv-card', timeout=25000)
        pg.fill('#survSearch', 'fascia oraria')
        pg.wait_for_selector('#survList .surv-card[data-id="svy-delivery-100"]', timeout=6000)
        pg.click('#survList .surv-card[data-id="svy-delivery-100"] .actions .act-primary')
        st9s = wait_audio(pg, '/italian/audio/b2/svy-delivery-100.mp3')
        check('ui: wave-9 Survival svy-delivery-100 「Posso cambiare la fascia oraria?」 → B2 stream svy-delivery-100.mp3 (Survival PRO 100%)',
              bool(st9s['last']) and st9s['last']['file'] == B2_BASE + 'svy-delivery-100.mp3', st9s['last'])

        pg.fill('#survSearch', 'Per due persone')
        pg.wait_for_selector('#survList .surv-card[data-id="sv-phone-048"]', timeout=6000)
        fixTxt = pg.locator('#survList .surv-card[data-id="sv-phone-048"]').inner_text()
        pg.click('#survList .surv-card[data-id="sv-phone-048"] .actions .act-primary')
        st9f = wait_audio(pg, '/italian/audio/b2/sv-phone-048.mp3')
        dom_pp = pg.evaluate("() => (document.querySelector('#survList') || {}).innerText || ''")
        check('ui: data-fix sv-phone-048 shows 「Per due persone, per favore.」 (no 「Per per」) → B2 stream sv-phone-048.mp3',
              'Per due persone, per favore.' in fixTxt and 'Per per' not in dom_pp
              and bool(st9f['last']) and st9f['last']['file'] == B2_BASE + 'sv-phone-048.mp3' and st9f['last']['text'] == 'Per due persone, per favore.',
              {'txt_ok': 'Per due persone, per favore.' in fixTxt, 'no_perper': 'Per per' not in dom_pp, 'last': st9f['last']})

        # regressions: wave-6 … wave-1 survival + local-first
        pg.fill('#survSearch', 'Quanti gradi ci sono')
        pg.wait_for_selector('#survList .surv-card[data-id="svy-beach-097"]', timeout=6000)
        pg.click('#survList .surv-card[data-id="svy-beach-097"] .actions .act-primary')
        stw6 = wait_audio(pg, '/italian/audio/b2/svy-beach-097.mp3')
        pg.fill('#survSearch', 'lascio il cappotto')
        pg.wait_for_selector('#survList .surv-card[data-id="svx-night-071"]', timeout=6000)
        pg.click('#survList .surv-card[data-id="svx-night-071"] .actions .act-primary')
        stw5 = wait_audio(pg, '/italian/audio/b2/svx-night-071.mp3')
        pg.fill('#survSearch', 'addebito duplicato')
        pg.wait_for_selector('#survList .surv-card[data-id="svx-bank-044"]', timeout=6000)
        pg.click('#survList .surv-card[data-id="svx-bank-044"] .actions .act-primary')
        stw4 = wait_audio(pg, '/italian/audio/b2/svx-bank-044.mp3')
        pg.fill('#survSearch', 'Vorrei il latte')
        pg.wait_for_selector('#survList .surv-card[data-id="sv-shopping-092"]', timeout=6000)
        pg.click('#survList .surv-card[data-id="sv-shopping-092"] .actions .act-primary')
        stw3 = wait_audio(pg, '/italian/audio/b2/sv-shopping-092.mp3')
        pg.fill('#survSearch', 'oggetti smarriti')
        pg.wait_for_selector('#survList .surv-card[data-id="sv-airport-120"]', timeout=6000)
        pg.click('#survList .surv-card[data-id="sv-airport-120"] .actions .act-primary')
        stw2 = wait_audio(pg, '/italian/audio/b2/sv-airport-120.mp3')
        pg.fill('#survSearch', 'volo di ritorno')
        pg.wait_for_selector('#survList .surv-card[data-id="sv-immigration-07"]', timeout=6000)
        pg.click('#survList .surv-card[data-id="sv-immigration-07"] .actions .act-primary')
        stw1 = wait_audio(pg, '/italian/audio/b2/sv-immigration-07.mp3')
        check('ui: wave-6 svy-beach-097 · wave-5 svx-night-071 · wave-4 svx-bank-044 · wave-3 sv-shopping-092 · wave-2 sv-airport-120 · wave-1 sv-immigration-07 still stream from B2',
              bool(stw6['last']) and stw6['last']['file'] == B2_BASE + 'svy-beach-097.mp3'
              and bool(stw5['last']) and stw5['last']['file'] == B2_BASE + 'svx-night-071.mp3'
              and bool(stw4['last']) and stw4['last']['file'] == B2_BASE + 'svx-bank-044.mp3'
              and bool(stw3['last']) and stw3['last']['file'] == B2_BASE + 'sv-shopping-092.mp3'
              and bool(stw2['last']) and stw2['last']['file'] == B2_BASE + 'sv-airport-120.mp3'
              and bool(stw1['last']) and stw1['last']['file'] == B2_BASE + 'sv-immigration-07.mp3',
              {'w6': stw6['last'], 'w5': stw5['last'], 'w4': stw4['last'], 'w3': stw3['last'], 'w2': stw2['last'], 'w1': stw1['last']})
        pg.fill('#survSearch', 'banco del check-in')
        pg.wait_for_selector('#survList .surv-card[data-id="sv-airport-01"]', timeout=6000)
        pg.click('#survList .surv-card[data-id="sv-airport-01"] .actions .act-primary')
        st3 = wait_audio(pg, '/sv-airport-01.mp3')
        check('ui: local-first kept — sv-airport-01 → audio/sample/sv-airport-01.mp3 (not B2)',
              bool(st3['playing']) and st3['playing']['file'] == 'audio/sample/sv-airport-01.mp3', st3['playing'])

        # wave-9 Rizz: rz-cute-03
        pg.evaluate("() => { MalPopIT.state.vibeMode = 'rizz'; MalPopIT.selectTab('vibe'); }")
        pg.wait_for_selector('#rizzList .rz-card', timeout=25000)
        okrz = pg.evaluate("() => !!document.querySelector('#rizzList .rz-card[data-id=\"rz-cute-03\"]')")
        pg.click('#rizzList .rz-card[data-id="rz-cute-03"] .actions .act-primary')
        strz = wait_audio(pg, '/italian/audio/b2/rz-cute-03.mp3')
        check('ui: wave-9 Rizz rz-cute-03 「Mi piace tanto come ridi.」 → B2 stream rz-cute-03.mp3',
              bool(okrz) and bool(strz['last']) and strz['last']['file'] == B2_BASE + 'rz-cute-03.mp3'
              and strz['last']['text'] == 'Mi piace tanto come ridi.', {'found': okrz, 'last': strz['last']})

        # wave-9 Vibe: vb-greeting-02 casual
        pg.evaluate("() => { MalPopIT.state.vibeMode = 'slider'; MalPopIT.state.vibeCat = 'greeting'; MalPopIT.selectTab('vibe'); }")
        pg.wait_for_selector('#vibeList .vb-card', timeout=25000)
        okvb = pg.evaluate("() => !!document.querySelector('#vibeList .vb-card[data-id=\"vb-greeting-02\"]')")
        pg.click('#vibeList .vb-card[data-id="vb-greeting-02"] .vb-stop[data-vb-lv="0"]')
        pg.wait_for_timeout(200)
        pg.click('#vibeList .vb-card[data-id="vb-greeting-02"] .vb-stage .act-primary')
        stvb = wait_audio(pg, '/italian/audio/b2/vb-greeting-02-casual.mp3')
        check('ui: wave-9 Vibe vb-greeting-02 casual 「Ciao, io sono Giulia.」 → B2 stream vb-greeting-02-casual.mp3',
              bool(okvb) and bool(stvb['last']) and stvb['last']['file'] == B2_BASE + 'vb-greeting-02-casual.mp3', {'found': okvb, 'last': stvb['last']})

        # wave-9 Business: bz-005
        pg.evaluate("() => MalPopIT.selectTab('business')")
        pg.wait_for_selector('#bizList .bz-card', timeout=25000)
        okbz = wait_card(pg, '#bizList', 'bz-card', 'bz-005')
        pg.click('#bizList .bz-card[data-id="bz-005"] .actions .act-primary')
        stbz = wait_audio(pg, '/italian/audio/b2/bz-005.mp3')
        check('ui: wave-9 Business bz-005 → B2 stream bz-005.mp3',
              okbz and bool(stbz['last']) and stbz['last']['file'] == B2_BASE + 'bz-005.mp3', {'found': okbz, 'last': stbz['last']})

        # wave-9 Humor: hm-005
        pg.evaluate("() => MalPopIT.selectTab('humor')")
        pg.wait_for_selector('#humList .hm-card', timeout=25000)
        okhm = wait_card(pg, '#humList', 'hm-card', 'hm-005')
        pg.click('#humList .hm-card[data-id="hm-005"] .actions .act-primary')
        sthm = wait_audio(pg, '/italian/audio/b2/hm-005.mp3')
        check('ui: wave-9 Humor hm-005 「Ti faccio sapere.」 → B2 stream hm-005.mp3',
              okhm and bool(sthm['last']) and sthm['last']['file'] == B2_BASE + 'hm-005.mp3', {'found': okhm, 'last': sthm['last']})

        # wave-9 Literal: lt-005
        pg.evaluate("() => MalPopIT.selectTab('literal')")
        pg.wait_for_selector('#litList .lt-card', timeout=25000)
        oklit = wait_card(pg, '#litList', 'lt-card', 'lt-005')
        pg.click('#litList .lt-card[data-id="lt-005"] .actions .act-primary')
        stlt = wait_audio(pg, '/italian/audio/b2/lt-005.mp3')
        check('ui: wave-9 Literal lt-005 「Penso che sia vero.」 → B2 stream lt-005.mp3',
              oklit and bool(stlt['last']) and stlt['last']['file'] == B2_BASE + 'lt-005.mp3', {'found': oklit, 'last': stlt['last']})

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
        # wave-14 pools on desktop: Literal (100 cards) · Connectors (315) · Regional (400) — no overflow
        pg.evaluate("() => MalPopIT.selectTab('literal')")
        pg.wait_for_selector('#litList .lt-card', timeout=20000)
        pg.evaluate("() => { MalPopIT.state.ltPage = 20; MalPopIT.renderLiteral(); }")
        pg.wait_for_timeout(200)
        dml = overflow(pg, '#litList')
        pg.evaluate("() => MalPopIT.selectTab('connectors')")
        pg.wait_for_selector('#connList .gw-card', timeout=20000)
        pg.evaluate("() => { MalPopIT.state.gwPage = 30; MalPopIT.renderConnectors(); }")
        pg.wait_for_timeout(200)
        dmg = overflow(pg, '#connList')
        pg.evaluate("() => MalPopIT.selectTab('regional')")
        pg.wait_for_selector('#dialList .cmp-card', timeout=20000)
        dmr = overflow(pg, '#dialList')
        check('layout desktop 1280: Literal + Connectors + Regional — no horizontal overflow · buttons inside cards · console 0',
              all(o['w'] <= o['vw'] + 1 and o['cardOver'] == 0 and o['btnOver'] == 0 for o in (dml, dmg, dmr)) and not app_errors(e0),
              {'literal': {k: dml[k] for k in ('w', 'vw', 'cards', 'cardOver', 'nBtn', 'btnOver', 'bad')},
               'connectors': {k: dmg[k] for k in ('w', 'vw', 'cards', 'cardOver', 'nBtn', 'btnOver', 'bad')},
               'regional': {k: dmr[k] for k in ('w', 'vw', 'cards', 'cardOver', 'nBtn', 'btnOver', 'bad')},
               'errs': app_errors(e0)[:2]})
        pg.evaluate("() => MalPopIT.selectTab('textbook')")
        pg.wait_for_selector('#textbookList .tb-card', timeout=20000)
        dmt = overflow(pg, '#textbookList')
        pg.evaluate("() => MalPopIT.selectTab('vocab')")
        pg.wait_for_selector('#vocList .voc-card', timeout=20000)
        pg.fill('#vocSearch', 'terribile')
        pg.wait_for_timeout(300)
        dmv = overflow(pg, '#vocList')
        check('layout desktop 1280: Textbook (300 cards) + Vocab (voc-adj2-183 「terribile」 result) — no horizontal overflow · buttons inside cards · console 0',
              all(o['w'] <= o['vw'] + 1 and o['cardOver'] == 0 and o['btnOver'] == 0 for o in (dmt, dmv)) and not app_errors(e0),
              {'textbook': {k: dmt[k] for k in ('w', 'vw', 'cards', 'cardOver', 'nBtn', 'btnOver', 'bad')},
               'vocab': {k: dmv[k] for k in ('w', 'vw', 'cards', 'cardOver', 'nBtn', 'btnOver', 'bad')},
               'errs': app_errors(e0)[:2]})
        pg.fill('#vocSearch', '')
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
            m.fill('#patSearch', 'Posso usare il cambio')
            m.wait_for_selector('#patList .pat-card[data-id="pt2-bn-149"]', timeout=6000)
            s2 = overflow(m, '#patList')
            m.evaluate("() => MalPopIT.selectTab('textbook')")
            m.wait_for_selector('#textbookList .tb-card', timeout=25000)
            s3 = overflow(m, '#textbookList')
            okw = all(x['w'] <= x['vw'] + 1 and x['cardOver'] == 0 and x['btnOver'] == 0 for x in (s1, s2, s3)) and not app_errors(e)
            check('layout mobile %d: Survival + Patterns + Textbook — no overflow · buttons never clip (n=%d/%d/%d) · console 0'
                  % (W, s1['nBtn'], s2['nBtn'], s3['nBtn']), okw,
                  {'survival': {k: s1[k] for k in ('w', 'vw', 'cardOver', 'btnOver', 'bad')},
                   'patterns': {k: s2[k] for k in ('w', 'vw', 'cardOver', 'btnOver', 'bad')},
                   'textbook': {k: s3[k] for k in ('w', 'vw', 'cardOver', 'btnOver', 'bad')}, 'errs': e[:2]})
            c.close()
        b.close()
    srv.shutdown()

    ok = sum(1 for _, o, _ in results if o)
    total = len(results)
    os.makedirs(os.path.dirname(a.report), exist_ok=True)
    with open(a.report, 'w', encoding='utf-8') as f:
        f.write('MalPop Italian — B2 PRO MP3 QA (wave 17 · 16,570 clips · 16,939 spoken clips · italian/audio/b2/) · %s\n' % time.strftime('%Y-%m-%d %H:%M:%S'))
        f.write('B2 network calls made by this QA: 0 Class B (every B2 URL intercepted + aborted)\n\n')
        for n, o, d in results:
            f.write(('PASS ' if o else 'FAIL ') + n + ((' — ' + str(d)) if d != '' else '') + '\n')
        f.write('\n%d/%d PASS\n' % (ok, total))
    print('%d/%d PASS · report %s' % (ok, total, a.report))
    sys.exit(0 if ok == total else 1)


if __name__ == '__main__':
    main()
