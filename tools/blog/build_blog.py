"""Builds the /blog pages (client case studies) as static HTML.

Run from the repo root:  python3 tools/blog/build_blog.py
Post content lives in tools/blog/posts.py. Every number in a post must come
from a real Meta Ads Manager screenshot or export (see data/client-campaigns/).
"""
import html
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(__file__))
from posts import POSTS  # noqa: E402

SITE = "https://ads.lasmediaagency.online"
WA = "https://wa.me/917009732517?text=" + (
    "Hello%2C%20I%20got%20your%20number%20from%20your%20website.%20I%20am%20interested%20in%20your%20plans%20and%20services."
)
FONTS = (
    '<link rel="preconnect" href="https://fonts.googleapis.com">'
    '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
    '<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800'
    '&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">'
)
WA_ICON = (
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M.06 24l1.68-6.13A11.9 11.9 0 0 1 .16 11.9C.16 5.33 5.5 0 12.06 0a11.8 11.8 0 0 1 8.4 3.49 11.8 11.8 0 0 1 3.48 8.41c0 6.56-5.34 11.9-11.9 11.9a11.9 11.9 0 0 1-5.7-1.45L.06 24zm6.6-3.8c1.7.99 3.3 1.58 5.4 1.58 5.44 0 9.87-4.43 9.88-9.88a9.8 9.8 0 0 0-2.9-6.99A9.8 9.8 0 0 0 12.07 2c-5.45 0-9.88 4.43-9.88 9.88 0 2.02.6 3.6 1.6 5.28l-.98 3.58 3.85-1.54z"/></svg>'
)
AUTHOR = {"@type": "Person", "name": "Manpreet Singh", "url": SITE + "/"}
PUBLISHER = {
    "@type": "Organization",
    "name": "LAS Media Ads Agency",
    "url": SITE + "/",
    "logo": {"@type": "ImageObject", "url": SITE + "/assets/logo-192.png"},
}

e = html.escape


def head(title, desc, url, extra_ld, og_type="article"):
    return f"""<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
<link rel="canonical" href="{url}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="{og_type}">
<meta property="og:site_name" content="LAS Media Ads Agency">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{SITE}/og-image.jpg">
<meta property="og:locale" content="en_IN">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" href="/favicon.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
{FONTS}
<link rel="stylesheet" href="/assets/blog.css?v=20261230">
<script src="/assets/visits.js" defer></script>
{''.join(f'<script type="application/ld+json">{json.dumps(x, ensure_ascii=False)}</script>' for x in extra_ld)}
</head>
<body>
<header class="blog-bar"><div class="wrap">
  <a class="blog-brand" href="/"><img src="/assets/logo-96.webp" width="34" height="34" alt="LAS Media Ads Agency logo">LAS Media Ads Agency</a>
  <nav class="blog-nav"><a href="/">Home</a><a href="/blog/"{' aria-current="page"' if url.endswith('/blog/') else ''}>Blog</a><a href="/results.html">Campaign Results</a><a href="/packages.html">Ads Setup &amp; Pricing</a></nav>
  <a class="blog-cta" href="{WA}">Contact us on WhatsApp</a>
</div></header>
"""


FOOT = f"""<footer class="blog-foot"><div class="wrap">
  <div><a href="/">Home</a> · <a href="/blog/">Blog</a> · <a href="/packages.html">Ads Setup &amp; Pricing</a> · <a href="/results.html">Campaign Results</a> · <a href="/terms.html">Terms &amp; Conditions</a> · <a href="/refund-policy.html">Refund Policy</a> · <a href="/privacy-policy.html">Privacy Policy</a></div>
  <div><a href="/facebook-ads-agency-ludhiana.html">Facebook Ads in Ludhiana</a> · <a href="/google-ads-agency-ludhiana.html">Google Ads</a> · <a href="/youtube-ads-agency-ludhiana.html">YouTube Ads</a> · <a href="/google-maps-listing-ludhiana.html">Google Maps Listing</a> · <a href="/website-development-ludhiana.html">Website Development</a> · <a href="/mobile-app-development-ludhiana.html">Mobile Apps</a> · <a href="/social-media-management-ludhiana.html">Social Media Management</a> · <a href="/facebook-ads-cost-india.html">Facebook Ads Cost</a> · <a href="/click-to-whatsapp-ads.html">WhatsApp Ads</a> · <a href="/facebook-ads-for-insurance-agents.html">Ads for Insurance Agents</a></div>
  <div>Facebook &amp; Instagram ads for businesses across India, from Ludhiana, Punjab · © 2026 LAS Media Ads Agency · <a href="{WA}">WhatsApp</a></div>
</div></footer>
</body>
</html>
"""


def cta(heading="Want results like this for your business?",
        text="We set up and manage Facebook & Instagram ads for businesses across India. Ad setup is ₹1,000 one time, and you pay your ad budget directly to Meta.",
        link=WA, pricing=True):
    ghost = '<a class="btn-ghost" href="/packages.html">See ads setup &amp; pricing</a>' if pricing else ""
    return f"""<div class="cta-box">
  <h2>{e(heading)}</h2>
  <p>{e(text)}</p>
  <a class="btn-wa" href="{link}">{WA_ICON} Contact us on WhatsApp</a>{ghost}
</div>"""


def card(p):
    return f"""<a class="card" href="/blog/{p['slug']}.html">
  <span class="tag">{e(p['tag'])}</span>
  <h3>{e(p['h1'])}</h3>
  <p>{e(p['description'])}</p>
  <span class="big"><em>{e(p['card_stat'])}</em> {e(p['card_stat_label'])}</span>
</a>"""


def faq_ld(p):
    if not p.get("faq"):
        return []
    return [{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {"@type": "Question", "name": q,
             "acceptedAnswer": {"@type": "Answer", "text": re.sub("<[^>]+>", "", a)}}
            for q, a in p["faq"]
        ],
    }]


def build_post(p, others):
    url = f"{SITE}/blog/{p['slug']}.html"
    article_ld = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "headline": p["h1"],
        "description": p["description"],
        "image": SITE + "/og-image.jpg",
        "datePublished": p["date"],
        "dateModified": p["date"],
        "author": AUTHOR,
        "publisher": PUBLISHER,
        "mainEntityOfPage": url,
        "inLanguage": "en-IN",
        "keywords": ", ".join(p["keywords"]),
    }
    crumbs_ld = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Home", "item": SITE + "/"},
            {"@type": "ListItem", "position": 2, "name": "Blog", "item": SITE + "/blog/"},
            {"@type": "ListItem", "position": 3, "name": p["h1"], "item": url},
        ],
    }
    stats = "".join(
        f'<div class="stat"><b>{e(v)}</b><span>{e(l)}</span><small>{e(s)}</small></div>'
        for v, l, s in p["stats"]
    )
    faq = ""
    if p.get("faq"):
        faq = '<section class="faq"><h2>Frequently asked questions</h2>' + "".join(
            f"<h3>{e(q)}</h3><p>{a}</p>" for q, a in p["faq"]
        ) + "</section>"
    related = "".join(card(o) for o in others[:3])
    ctitle, rows = p["chart"]
    mx = max(v for _, v in rows)
    fmt = (lambda v: f"{v:,.0f}") if mx > 2000 else (lambda v: f"₹{v:,.2f}")
    chart = '<figure class="chart"><figcaption>' + e(ctitle) + '</figcaption>' + "".join(
        f'<div class="bar"><span class="bar-l">{e(l)}</span><span class="bar-t"><i style="width:{max(3, v / mx * 100):.1f}%"></i></span><b>{fmt(v)}</b></div>'
        for l, v in rows) + '</figure>'
    insurance = '<li><a href="/facebook-ads-for-insurance-agents.html">Facebook ads for insurance agents</a></li>' if p["tag"].startswith("Insurance") else ""
    service = f'''<div class="svc-box"><h2>Need this for your business?</h2>
<p>LAS Media Ads Agency runs {e(p["service"][0].lower() + p["service"][1:])}. We set up the ad account, design the posters, run the campaigns and send you the results on WhatsApp.</p>
<ul><li><a href="/packages.html">Ads setup &amp; pricing</a></li><li><a href="/facebook-ads-cost-india.html">What Facebook ads cost in India</a></li>{insurance}<li><a href="/results.html">See all our campaign results</a></li><li><a href="/#meta-management-section">How we manage your Meta ads</a></li></ul></div>'''
    out = head(p["title"], p["description"], url, [article_ld, crumbs_ld] + faq_ld(p))
    out += f"""<section class="blog-hero"><div class="wrap"><div class="narrow" style="margin:0">
  <div class="crumbs"><a href="/">Home</a> › <a href="/blog/">Blog</a> › Case study</div>
  <span class="eyebrow">{e(p['tag'])}</span>
  <h1>{e(p['h1'])}</h1>
  <p class="lead">{e(p['lead'])}</p>
  <div class="meta">By Manpreet Singh, LAS Media Ads Agency · <time datetime="{p['date']}">{p['date_human']}</time> · Data source: Meta Ads Manager</div>
</div></div></section>
<main>
<div class="wrap"><div class="stats">{stats}</div></div>
<article><div class="wrap"><div class="narrow">
{chart}
{p['body']}
{service}
{faq}
<p class="note">Numbers above are taken from the client's Meta Ads Manager (lifetime view) as shared with us. A messaging conversation means someone started a WhatsApp/Messenger chat from the ad; it is not the same as a confirmed sale. Results depend on the offer, location, creative and budget, so we never promise fixed numbers.</p>
{cta()}
</div></div></article>
<section class="related"><div class="wrap"><h2>More client results</h2><div class="cards">{related}</div></div></section>
</main>
"""
    out += FOOT
    return out


def write_posts_json(posts):
    """Lists the static posts for api/blog/public.js, which renders the /blog/ index
    together with the posts written in /blog-admin."""
    keys = ("slug", "tag", "h1", "description", "card_stat", "card_stat_label", "date")
    with open("blog/posts.json", "w", encoding="utf-8") as f:
        json.dump([{k: p.get(k, "") for k in keys} for p in posts], f, ensure_ascii=False, indent=1)
        f.write("\n")


def update_sitemap(posts):
    path = "sitemap.xml"
    sm = open(path, encoding="utf-8").read()
    sm = re.sub(r"\s*<url><loc>https://ads\.lasmediaagency\.online/blog/[^<]*</loc>.*?</url>", "", sm)
    latest = max(p["date"] for p in posts)
    lines = [f'  <url><loc>{SITE}/blog/</loc><lastmod>{latest}</lastmod><changefreq>weekly</changefreq><priority>0.8</priority></url>']
    lines += [
        f'  <url><loc>{SITE}/blog/{p["slug"]}.html</loc><lastmod>{p["date"]}</lastmod><changefreq>monthly</changefreq><priority>0.7</priority></url>'
        for p in posts
    ]
    sm = sm.replace("</urlset>", "\n".join(lines) + "\n</urlset>")
    open(path, "w", encoding="utf-8").write(sm)


def main():
    os.makedirs("blog", exist_ok=True)
    for i, p in enumerate(POSTS):
        others = POSTS[i + 1:] + POSTS[:i]
        open(f"blog/{p['slug']}.html", "w", encoding="utf-8").write(build_post(p, others))
    write_posts_json(POSTS)
    update_sitemap(POSTS)
    print(f"Built {len(POSTS)} posts + blog/posts.json")


if __name__ == "__main__":
    main()
