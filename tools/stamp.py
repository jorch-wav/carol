#!/usr/bin/env python3
"""Cache-busting for the online version: every script, style, the worklet and the engine get ?v=<hash of the file> in
index.html (an import map covers the modules the scripts import). iPad/iPhone Safari keeps files for 10 minutes
(GitHub Pages: max-age=600) and used to mix old and new files after a publish. Run by tools/publish.sh; safe to rerun."""
import hashlib, json, pathlib, re
web = pathlib.Path(__file__).resolve().parent.parent / 'web'
h = lambda p: hashlib.md5((web / p).read_bytes()).hexdigest()[:8]
js = sorted(str(p.relative_to(web)) for p in (web / 'js').glob('*.js'))
v = {p: f'{p}?v={h(p)}' for p in js + ['carol.wasm'] + [str(p.relative_to(web)) for p in (web / 'css').glob('*.css')]}
html = (web / 'index.html').read_text()
block = ('<!-- stamp (tools/stamp.py) -->\n<script>window.CAROL_V = ' + json.dumps({k: v[k] for k in ('js/worklet.js', 'carol.wasm')}) + ';</script>\n'
         + '<script type="importmap">' + json.dumps({'imports': {'./' + p: './' + v[p] for p in js}}) + '</script>\n<!-- /stamp -->')
html = re.sub(r'<!-- stamp \(tools/stamp.py\) -->.*?<!-- /stamp -->', lambda m: block, html, flags=re.S) if '<!-- stamp' in html \
    else html.replace('<link rel="stylesheet" href="css/carol.css">', block + '\n<link rel="stylesheet" href="css/carol.css">', 1)
html = re.sub(r'href="(css/[\w.-]+\.css)(\?v=\w+)?"', lambda m: f'href="{v.get(m.group(1), m.group(1))}"', html)
html = re.sub(r'src="(js/main\.js)(\?v=\w+)?"', lambda m: f'src="{v[m.group(1)]}"', html)
(web / 'index.html').write_text(html)
print('stamped', len(v), 'files')
