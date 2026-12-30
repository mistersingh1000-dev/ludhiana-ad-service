"""Builds the search landing pages in the repo root, e.g. /facebook-ads-cost-india.html.

Run from the repo root:  python3 tools/blog/build_pages.py
Content lives in tools/blog/pages.py. Shares the header, footer and cards with
build_blog.py. Also keeps these pages in sitemap.xml.
"""
import re
from urllib.parse import quote

from build_blog import AUTHOR, FOOT, PUBLISHER, SITE, card, cta, e, faq_ld, head
from pages import DATE, PAGES
from posts import POSTS

BY_SLUG = {p["slug"]: p for p in POSTS}


def schema(p, url):
    crumbs = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Home", "item": SITE + "/"},
            {"@type": "ListItem", "position": 2, "name": p["crumb"], "item": url},
        ],
    }
    if p.get("article"):
        main = {
            "@context": "https://schema.org", "@type": "Article", "headline": p["h1"],
            "description": p["description"], "image": SITE + "/og-image.jpg",
            "datePublished": DATE, "dateModified": DATE, "author": AUTHOR,
            "publisher": PUBLISHER, "mainEntityOfPage": url, "inLanguage": "en-IN",
        }
    else:
        main = {
            "@context": "https://schema.org", "@type": "Service", "name": p["h1"],
            "serviceType": p["service"], "description": p["description"], "url": url,
            "provider": {"@id": SITE + "/#business", "@type": "ProfessionalService",
                         "name": "LAS Media Ads Agency", "url": SITE + "/"},
            "areaServed": p["area"],
        }
    return [main, crumbs] + faq_ld(p)


def build(p):
    url = f"{SITE}/{p['slug']}.html"
    stats = "".join(
        f'<div class="stat"><b>{e(v)}</b><span>{e(l)}</span><small>{e(s)}</small></div>'
        for v, l, s in p["stats"])
    faq = "".join(f"<h3>{e(q)}</h3><p>{e(a)}</p>" for q, a in p["faq"])
    more = "".join(f'<li><a href="/{o["slug"]}.html">{e(o["crumb"])}</a></li>' for o in PAGES if o is not p)
    related = note = ""
    if p.get("related"):
        cards = "".join(card(BY_SLUG[s]) for s in p["related"])
        related = f'<section class="related"><div class="wrap"><h2>Client results</h2><div class="cards">{cards}</div></div></section>'
        note = '<p class="note">Client numbers are from Meta Ads Manager. Results depend on the offer, location, ad and budget, so we never promise fixed numbers.</p>'
    box = cta()
    if p.get("cta"):
        box = cta(*p["cta"], link="https://wa.me/917009732517?text=" + quote(p["ask"], safe=""), pricing=False)
    og = "article" if p.get("article") else "website"
    return head(p["title"], p["description"], url, schema(p, url), og) + f"""<section class="blog-hero"><div class="wrap"><div class="narrow" style="margin:0">
  <div class="crumbs"><a href="/">Home</a> › {e(p['crumb'])}</div>
  <span class="eyebrow">{e(p['eyebrow'])}</span>
  <h1>{e(p['h1'])}</h1>
  <p class="lead">{e(p['lead'])}</p>
</div></div></section>
<main>
<div class="wrap"><div class="stats">{stats}</div></div>
<article class="landing"><div class="wrap"><div class="narrow">
{p['body'].strip()}
<section class="faq"><h2>Frequently asked questions</h2>{faq}</section>
<div class="svc-box"><h2>Our services and guides</h2><ul>{more}</ul></div>
{note}
{box}
</div></div></article>
{related}
</main>
""" + FOOT


def update_sitemap():
    sm = open("sitemap.xml", encoding="utf-8").read()
    for p in PAGES:
        sm = re.sub(rf"\s*<url><loc>{re.escape(SITE)}/{p['slug']}\.html</loc>.*?</url>", "", sm)
    lines = "\n".join(
        f'  <url><loc>{SITE}/{p["slug"]}.html</loc><lastmod>{DATE}</lastmod></url>' for p in PAGES)
    open("sitemap.xml", "w", encoding="utf-8").write(sm.replace("</urlset>", lines + "\n</urlset>"))


if __name__ == "__main__":
    for page in PAGES:
        with open(f"{page['slug']}.html", "w", encoding="utf-8") as f:
            f.write(build(page))
    update_sitemap()
    print(f"Built {len(PAGES)} landing pages")
