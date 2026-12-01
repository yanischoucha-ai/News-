#!/usr/bin/env python3
"""Aperçus réalistes des outils (page Outils) : capture du résultat ou de la 1re page du PDF, avec des données d'exemple.
Usage : python3 scripts/tool-previews.py   (relancer après une refonte visuelle d'un outil). Sorties : assets/img/tools/pv-<id>-<lang>.jpg"""
import asyncio, http.server, threading, functools, os, subprocess, tempfile, io
from playwright.async_api import async_playwright
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'assets/img/tools')
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 8791), functools.partial(Q, directory=ROOT)); threading.Thread(target=srv.serve_forever, daemon=True).start()
B = 'http://127.0.0.1:8791/'
W, H = 720, 450  # 16:10

def fit(png_bytes, name, top=0):
    im = Image.open(io.BytesIO(png_bytes)).convert('RGB')
    s = W / im.width; im = im.resize((W, round(im.height * s)), Image.LANCZOS)
    canvas = Image.new('RGB', (W, H), (246, 248, 245))
    canvas.paste(im.crop((0, top, W, min(im.height, top + H))), (0, 0))
    canvas.save(os.path.join(OUT, name), 'JPEG', quality=80, optimize=True, progressive=True)

def pdf_page(path, name):
    with tempfile.TemporaryDirectory() as d:
        subprocess.run(['pdftoppm', '-r', '150', '-png', '-f', '1', '-l', '1', path, d + '/p'], check=True)
        f = [x for x in os.listdir(d) if x.endswith('.png')][0]
        page = Image.open(os.path.join(d, f)).convert('RGB')
    # page posée sur un fond, vue du haut
    pw = 680; page = page.resize((pw, round(page.height * pw / page.width)), Image.LANCZOS)
    canvas = Image.new('RGB', (W, H), (232, 238, 233))
    sh = Image.new('RGB', (pw, H), (200, 208, 201)); canvas.paste(sh, (26, 26))
    canvas.paste(page.crop((0, 0, pw, H - 20)), (20, 20))
    canvas.save(os.path.join(OUT, name), 'JPEG', quality=80, optimize=True, progressive=True)

async def shot(pg, sel, name, pad=0, top=0):
    el = pg.locator(sel).first
    await el.scroll_into_view_if_needed(); await pg.wait_for_timeout(250)
    fit(await el.screenshot(), name, top)

async def dl(pg, btn, path):
    async with pg.expect_download() as d: await pg.click(btn)
    await (await d.value).save_as(path)

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        async def page():
            ctx = await b.new_context(viewport={'width': 540, 'height': 1100}, device_scale_factor=2, accept_downloads=True)
            pg = await ctx.new_page()
            await pg.add_init_script("document.addEventListener('DOMContentLoaded',function(){var s=document.createElement('style');s.textContent='.mh,.skip-link,.s-tool-bar{display:none!important}';document.head.appendChild(s);});")
            return ctx, pg
        tmp = tempfile.mkdtemp()
        for lang in ('fr', 'en'):
            base = 'fr/outils/' if lang == 'fr' else 'en/tools/'
            calcs = {'hotes': ('calculateur-rentabilite-location-courte-duree', 'short-term-rental-profit-calculator', '.calc-out'),
                     'artisans': ('calculateur-cout-appel-manque', 'missed-call-cost-calculator', '.s-tool-out'),
                     'tarif': ('calculateur-tarif-horaire-artisan', 'contractor-hourly-rate-calculator', '.s-tool-out'),
                     'saas': ('calculateur-cac-delai-recuperation', 'cac-payback-calculator', '.s-tool-out'),
                     'social': ('calculateur-rentabilite-reseaux-sociaux-saas', 'saas-social-media-roi-calculator', '.s-tool-out'),
                     'contenu': ('calculateur-roi-contenu-seo-saas', 'saas-content-roi-calculator', '.s-tool-out')}
            for tid, (fr, en, sel) in calcs.items():
                ctx, pg = await page(); await pg.goto(B + base + (fr if lang == 'fr' else en) + '.html'); await pg.wait_for_timeout(600)
                if tid == 'hotes' and lang == 'en':
                    for k, v in (('rate', '210'), ('occ', '68')): await pg.fill(f'[name={k}]', v); await pg.dispatch_event(f'[name={k}]', 'input')
                    await pg.wait_for_timeout(300)
                await shot(pg, sel, f'pv-{tid}-{lang}.jpg'); await ctx.close()
            # frais
            ctx, pg = await page(); await pg.goto(B + base + ('prix-airbnb-booking-frais-hote' if lang == 'fr' else 'airbnb-vrbo-fee-calculator') + '.html'); await pg.wait_for_timeout(500)
            await pg.set_viewport_size({'width': 900, 'height': 1100}); await pg.wait_for_timeout(300)
            await shot(pg, '#fp-out', f'pv-fees-{lang}.jpg'); await ctx.close()
            # livret
            ctx, pg = await page(); await pg.goto(B + base + ('livret-accueil-airbnb-gratuit' if lang == 'fr' else 'airbnb-welcome-book-template') + '.html'); await pg.wait_for_timeout(500)
            await pg.click('#wb-example'); await pg.wait_for_timeout(300); await dl(pg, '#wb-pdf', tmp + '/wb.pdf'); pdf_page(tmp + '/wb.pdf', f'pv-livret-{lang}.jpg'); await ctx.close()
            # avenant / change order
            ctx, pg = await page(); pre = 'av' if lang == 'fr' else 'co'
            await pg.goto(B + base + ('avenant-travaux-supplementaires' if lang == 'fr' else 'change-order-form') + '.html'); await pg.wait_for_timeout(500)
            F = {'fr': {'client': 'M. et Mme Martin', 'address': '8 rue des Lilas, 69003 Lyon', 'contract': 'Devis n° 2026-041 du 3 octobre', 'company': 'Dupont Rénovation', 'license': '123 456 789 00012', 'contact': '12 av. Jean-Jaurès, 69007 Lyon · 06 12 34 56 78', 'scope': 'Remplacement du plancher pourri découvert sous l’ancienne baignoire (environ 4 m2) avant la pose du carrelage.', 'orig': '18500', 'days': '3', 'sname1': 'Paul Dupont, gérant', 'sname2': 'Jean Martin'},
                 'en': {'client': 'John and Mary Miller', 'address': '1200 Oak Street, Austin, TX', 'contract': 'Contract #2026-041, signed Oct 3', 'company': 'Smith Remodeling LLC', 'license': 'Lic. #123456', 'contact': '(555) 010-0000 · office@example.com', 'scope': 'Replace rotted subfloor found under the old tub (about 40 sq ft) before tile install.', 'orig': '24500', 'days': '3', 'sname1': 'Dan Smith, owner', 'sname2': 'John Miller'}}[lang]
            await pg.evaluate("document.querySelectorAll('details').forEach(d=>d.open=true)")
            for k, v in F.items(): await pg.fill(f'#{pre}-{k}', v)
            rows = pg.locator(f'#{pre}-items .co-row:not(.co-head)')
            L = [('Main-d’œuvre : dépose et pose du plancher', '8', '45'), ('Panneaux OSB 22 mm', '4', '38')] if lang == 'fr' else [('Labor: remove and replace subfloor', '8', '65'), ('3/4 in. plywood sheets', '4', '52')]
            for i, (d_, q, u) in enumerate(L):
                if i: await pg.click(f'#{pre}-add')
                r = rows.nth(i); await r.locator('[data-k=d]').fill(d_); await r.locator('[data-k=q]').fill(q); await r.locator('[data-k=u]').fill(u)
            for k in (1, 2):
                c = pg.locator(f'#{pre}-sig{k}'); bb = await c.bounding_box()
                await pg.mouse.move(bb['x'] + 30, bb['y'] + 50); await pg.mouse.down()
                for t in range(0, 40): await pg.mouse.move(bb['x'] + 30 + t * 4, bb['y'] + 50 + (12 if t % 6 < 3 else -10))
                await pg.mouse.up()
            await dl(pg, f'#{pre}-go', tmp + '/co.pdf'); pdf_page(tmp + '/co.pdf', f'pv-co-{lang}.jpg'); await ctx.close()
            # impayés / lien
            ctx, pg = await page()
            if lang == 'fr':
                await pg.goto(B + base + 'facture-impayee-relance-penalites-retard.html'); await pg.wait_for_timeout(500)
                for k, v in {'client': 'SARL Bâtir Plus', 'amount': '3600', 'ref': 'Facture F-2026-118'}.items(): await pg.fill('#ip-' + k, v)
                await pg.fill('#ip-due', '2026-11-01'); await pg.dispatch_event('#ip-due', 'change'); await pg.click('#ip-save')
                await shot(pg, '#ip-out', 'pv-lien-fr.jpg')
            else:
                await pg.goto(B + base + 'mechanics-lien-deadline-calculator.html'); await pg.wait_for_timeout(500)
                await pg.select_option('#gp-state', 'TX')
                for k, v in {'owner': 'John and Mary Miller', 'address': '1200 Oak Street, Austin, TX 78704', 'job': 'Kitchen remodel, invoice #1042', 'total': '48000', 'paid': '40000'}.items(): await pg.fill('#gp-' + k, v)
                for k, v in (('due', '2026-11-03'), ('done', '2026-10-24')): await pg.fill('#gp-' + k, v); await pg.dispatch_event('#gp-' + k, 'change')
                await pg.click('#gp-save'); await shot(pg, '#gp-out', 'pv-lien-en.jpg')
            await ctx.close()
        # carnet d'heures (US)
        ctx, pg = await page(); await pg.goto(B + 'en/tools/str-material-participation-tracker.html'); await pg.wait_for_timeout(500)
        try:
            await pg.fill('#sh-stays', '38'); await pg.fill('#sh-nights', '150')
            for d_, h, t in [('2026-%02d-%02d' % (1 + i // 3, 3 + (i % 3) * 9), str(4 + i % 4), 'Turnover inspection, guest messages and pricing') for i in range(30)]:
                await pg.fill('#sh-date', d_); await pg.fill('#sh-hours', h); await pg.select_option('#sh-task', index=1 + len(d_) % 3); await pg.fill('#sh-note', t)
                await pg.locator('#sh-form [type=submit], #sh-form button').first.click(); await pg.wait_for_timeout(200)
        except Exception as e: print('strhours input:', e)
        await shot(pg, '#sh-result', 'pv-strhours-en.jpg'); await ctx.close()
        await b.close()
    # rapport photo : aperçu existant
    for lang in ('fr', 'en'):
        src = Image.open(os.path.join(OUT, f'rapport-photo-exemple-{lang}.jpg')).convert('RGB')
        buf = io.BytesIO(); src.save(buf, 'PNG'); tmpf = tempfile.mktemp(suffix='.pdf'); src.save(tmpf, 'PDF'); pdf_page(tmpf, f'pv-photo-{lang}.jpg')
    print('ok', sorted(x for x in os.listdir(OUT) if x.startswith('pv-')))
asyncio.run(main())
