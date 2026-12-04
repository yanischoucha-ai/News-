#!/usr/bin/env python3
"""Images de partage (1200x630) des outils gratuits, générées localement (aucun service externe).
Usage : python3 scripts/og-tools.py   (relancer après l'ajout d'un outil ou un changement de titre)"""
import json, subprocess, os
from PIL import Image, ImageDraw, ImageFont
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
F = '/usr/share/fonts/opentype/inter/'
def font(w, sz):
    for n in [f'Inter-{w}.otf', f'InterDisplay-{w}.otf']:
        if os.path.exists(F + n): return ImageFont.truetype(F + n, sz)
    return ImageFont.load_default()
data = json.loads(subprocess.check_output(['node', '-e', """
const EX=require('./scripts/extras.js');const U=require('./scripts/tools-ui.js');
console.log(JSON.stringify(EX.TOOLS.map(t=>({id:t.id,fr:t.fr?t.fr.title:null,en:t.en?t.en.title:null,pts:{fr:(U.META[t.id]||{}).fr||[],en:(U.META[t.id]||{}).en||[]}}))))"""], cwd=ROOT))
G = (10, 122, 68)
def wrap(d, text, f, maxw):
    words, lines, cur = text.split(), [], ''
    for w in words:
        t = (cur + ' ' + w).strip()
        if d.textlength(t, font=f) <= maxw: cur = t
        else: lines.append(cur); cur = w
    lines.append(cur); return lines
def make(title, pts, kicker, foot, out):
    im = Image.new('RGB', (1200, 630), (255, 255, 255)); d = ImageDraw.Draw(im)
    d.rectangle([0, 0, 1200, 630], fill=(244, 246, 243)); d.rectangle([0, 0, 22, 630], fill=G)
    d.text((80, 70), kicker.upper(), font=font('SemiBold', 30), fill=G)
    ft = font('Bold', 64); y = 125
    for l in wrap(d, title, ft, 1040)[:3]: d.text((80, y), l, font=ft, fill=(13, 13, 13)); y += 78
    y += 20; fp = font('Medium', 34)
    for p in pts[:3]:
        d.ellipse([84, y + 13, 100, y + 29], fill=G); d.text((120, y), p, font=fp, fill=(58, 58, 58)); y += 52
    d.text((80, 560), foot, font=font('SemiBold', 30), fill=(13, 13, 13))
    d.text((1120 - d.textlength('margebrief.com', font=font('Bold', 30)), 560), 'margebrief.com', font=font('Bold', 30), fill=G)
    im.save(out, optimize=True)
for t in data:
    if t['fr']: make(t['fr'], t['pts']['fr'], 'Outil gratuit', 'Sans inscription · rien n’est envoyé', f'{ROOT}/assets/img/og/tool-{t["id"]}-fr.png')
    if t['en']: make(t['en'], t['pts']['en'], 'Free tool', 'No signup · nothing is uploaded', f'{ROOT}/assets/img/og/tool-{t["id"]}-en.png')
make('Outils gratuits pour hôtes, artisans et SaaS', ['Taxe de séjour, compteur 120 nuits, TVA travaux', 'Rapport photo, avenant, factures impayées', 'Calcul dans votre navigateur'], 'Boîte à outils', 'Gratuit · sans inscription', f'{ROOT}/assets/img/og/tools-fr.png')
make('Free tools for hosts, contractors and SaaS', ['Augusta rule tracker, markup vs margin, lien deadlines', 'Change order form, photo report, STR hours log', 'Runs in your browser'], 'Toolbox', 'Free · no signup', f'{ROOT}/assets/img/og/tools-en.png')
print('ok', len(data) * 2 + 2)
