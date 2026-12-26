#!/usr/bin/env python3
"""Audit SEO des articles indexables (lecture seule). Usage : python3 scripts/seo-audit.py
Signale : titre Google > 60 caractères, description hors 110-160, H1 absent ou multiple,
image d'illustration absente, JSON-LD invalide, liens internes cassés, article orphelin
(moins de 2 liens entrants), titres ou descriptions en double, H1 trop proches (risque de doublon).
Corriger les titres et descriptions dans assets/data/seo.json, puis node scripts/update-editorial-clock.js."""
import re, os, glob, json, html, itertools, collections

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
STOP = {'2026', '2027', 'what', 'your', 'pour', 'dans', 'avec', 'that', 'with', 'from', 'calcul', 'math', 'quoi', 'faut'}

def exists(p):
    p = p.lstrip('/')
    return os.path.exists(p) or os.path.exists(p + '.html') or os.path.exists(os.path.join(p, 'index.html'))

pages = {f: open(f, errors='ignore').read() for f in glob.glob('fr/**/*.html', recursive=True) + glob.glob('en/**/*.html', recursive=True) + ['index.html']}
inbound = collections.Counter()
for f, t in pages.items():
    for h in set(re.findall(r'href="(/(?:fr|en)/[^"#?]+)"', t)):
        if h.replace('.html', '') != '/' + f.replace('.html', ''):
            inbound[h.replace('.html', '')] += 1

issues, titles, descs, h1s = [], collections.defaultdict(list), collections.defaultdict(list), {}
for f, t in pages.items():
    if 'noindex' in t or not re.search(r'"@type":\s*"Article"', t):
        continue
    m = re.search(r'<title>(.*?)</title>', t)
    title = html.unescape(m.group(1)).split(' — ')[0] if m else ''
    desc = html.unescape((re.search(r'<meta name="description" content="([^"]*)"', t) or [None, ''])[1])
    titles[title].append(f); descs[desc].append(f)
    if len(title) > 60: issues.append(f'TITRE {len(title)} car. : {f} -> ajouter un titre dans assets/data/seo.json')
    if not 110 <= len(desc) <= 160: issues.append(f'DESCRIPTION {len(desc)} car. : {f}')
    n1 = len(re.findall(r'<h1', t))
    if n1 != 1: issues.append(f'H1 x{n1} : {f}')
    h = re.search(r'<h1[^>]*>([^<]*)', t)
    if h: h1s[f] = {w for w in re.findall(r'\w{4,}', h.group(1).lower()) if w not in STOP}
    if '/assets/img/articles/' not in t: issues.append(f'IMAGE absente : {f}')
    # Marché US (ajouté le 5 déc. 2026) : un article EN ne cite pas de prix en euros ni de source française.
    if f.startswith('en/'):
        art = re.search(r'<article[\s\S]*?</article>', t); art = art.group(0) if art else t
        if '€' in re.sub(r'<script[\s\S]*?</script>', '', art): issues.append(f'EUROS dans un article US : {f} -> prix en dollars d’un fournisseur présent aux États-Unis')
        if re.search(r'href="https?://[^"]*(\.gouv\.fr|legifrance|service-public\.fr|urssaf\.fr|impots\.gouv)', art): issues.append(f'SOURCE française dans un article US : {f}')
    if f.startswith('fr/'):
        art = re.search(r'<article[\s\S]*?</article>', t); art = art.group(0) if art else t
        if re.search(r'href="https?://[^"]*(irs\.gov|federalregister\.gov|fcc\.gov)', art): issues.append(f'SOURCE américaine dans un article FR : {f} (vérifier que c’est voulu)')
    for j in re.findall(r'<script type="application/ld\+json">(.*?)</script>', t, re.S):
        try: json.loads(j)
        except Exception: issues.append(f'JSON-LD invalide : {f}')
    for lnk in re.findall(r'(?:href|src)="(/[^"#?]*)"', t):
        if lnk != '/' and not exists(lnk) and not lnk.startswith(('/fr/tribune', '/en/community', '/_vercel', '/api')):
            issues.append(f'LIEN cassé {lnk} : {f}')
    if inbound['/' + f.replace('.html', '')] < 2: issues.append(f'ORPHELIN ({inbound["/" + f.replace(".html", "")]} lien entrant) : {f}')

for k, v in titles.items():
    if len(v) > 1: issues.append(f'TITRE en double « {k} » : {v}')
for k, v in descs.items():
    if len(v) > 1: issues.append(f'DESCRIPTION en double : {v}')
for a, b in itertools.combinations(h1s, 2):
    if a[:2] == b[:2] and h1s[a] and h1s[b]:
        j = len(h1s[a] & h1s[b]) / min(len(h1s[a]), len(h1s[b]))
        linked = (b.replace('.html', '').split('/')[-1] in pages[a]) and (a.replace('.html', '').split('/')[-1] in pages[b])
        if j >= 0.6 and not linked: issues.append(f'DOUBLON possible ({j:.0%} des mots du H1) : {a} / {b} -> fusionner, ou différencier les requêtes et les faire se citer')

# Séparation France / États-Unis (scripts/audit-langues.js) : un point signalé ici interdit de publier
import subprocess
r = subprocess.run(['node', 'scripts/audit-langues.js'], capture_output=True, text=True)
if r.returncode: issues += [x for x in (r.stdout or r.stderr).splitlines() if x.strip()]

print(f'{len(h1s)} articles indexables audités, {len(issues)} point(s) :')
for i in issues: print(' -', i)
