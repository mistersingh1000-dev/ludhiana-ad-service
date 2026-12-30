// HTML for blog posts written in /blog-admin/, and for the /blog/ index.
// Matches the static case studies built by tools/blog/build_blog.py and uses
// the same stylesheet, so change the header, footer or CTA in both places.
import { SITE } from './post.js';

const WA = 'https://wa.me/917009732517?text='
  + encodeURIComponent('Hello, I got your number from your website. I am interested in your plans and services.');
const BRAND = 'LAS Media Ads Agency';
const PUBLISHER = {
  '@type': 'Organization',
  name: BRAND,
  url: `${SITE}/`,
  logo: { '@type': 'ImageObject', url: `${SITE}/assets/logo-192.png` },
};

export const esc = (s) => String(s ?? '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const ld = (data) =>
  `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
const humanDate = (date) => new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
}).format(new Date(`${date}T00:00:00Z`));

export const postUrl = (slug) => `${SITE}/blog/${slug}.html`;

function page({ title, description, url, type = 'article', image, schema = [], index = true, main }) {
  return `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${index ? `<link rel="canonical" href="${esc(url)}">
<meta name="robots" content="index,follow,max-image-preview:large">` : '<meta name="robots" content="noindex">'}
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="${BRAND}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(image || `${SITE}/og-image.jpg`)}">
<meta property="og:locale" content="en_IN">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" href="/favicon.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&amp;family=Inter:wght@400;500;600;700&amp;display=swap">
<link rel="stylesheet" href="/assets/blog.css?v=20261225">
<link rel="stylesheet" href="/assets/blog-post.css?v=20261225">
<script src="/assets/visits.js" defer></script>
${schema.map(ld).join('\n')}
</head>
<body>
<header class="blog-bar"><div class="wrap">
  <a class="blog-brand" href="/"><img src="/assets/logo-96.webp" width="34" height="34" alt="${BRAND} logo">${BRAND}</a>
  <nav class="blog-nav"><a href="/">Home</a><a href="/blog/"${url === `${SITE}/blog/` ? ' aria-current="page"' : ''}>Blog</a><a href="/results.html">Campaign Results</a><a href="/packages.html">Ads Setup &amp; Pricing</a></nav>
  <a class="blog-cta" href="${WA}">Contact us on WhatsApp</a>
</div></header>
${main}
<footer class="blog-foot"><div class="wrap">
  <div><a href="/">Home</a> · <a href="/blog/">Blog</a> · <a href="/packages.html">Ads Setup &amp; Pricing</a> · <a href="/results.html">Campaign Results</a> · <a href="/privacy-policy.html">Privacy Policy</a> · <a href="/terms.html">Terms &amp; Conditions</a> · <a href="/refund-policy.html">Refund Policy</a></div>
  <div><a href="/facebook-ads-agency-ludhiana.html">Facebook Ads in Ludhiana</a> · <a href="/google-ads-agency-ludhiana.html">Google Ads</a> · <a href="/youtube-ads-agency-ludhiana.html">YouTube Ads</a> · <a href="/google-maps-listing-ludhiana.html">Google Maps Listing</a> · <a href="/website-development-ludhiana.html">Website Development</a> · <a href="/mobile-app-development-ludhiana.html">Mobile Apps</a> · <a href="/social-media-management-ludhiana.html">Social Media Management</a> · <a href="/facebook-ads-cost-india.html">Facebook Ads Cost</a> · <a href="/click-to-whatsapp-ads.html">WhatsApp Ads</a> · <a href="/facebook-ads-for-insurance-agents.html">Ads for Insurance Agents</a></div>
  <div>Facebook &amp; Instagram ads for businesses across India, from Ludhiana, Punjab · © ${BRAND} · <a href="${WA}">WhatsApp</a></div>
</div></footer>
</body>
</html>
`;
}

// The closing pitch. A scheduled post picks one with `service`.
const PITCHES = {
  meta: ['Want more enquiries for your business?', 'We design, set up and manage Facebook, Instagram and WhatsApp ads', '/packages.html', 'See ads setup & pricing'],
  google: ['Want calls from people searching on Google?', 'We set up and manage Google Ads', '/google-ads-agency-ludhiana.html', 'See our Google Ads service'],
  youtube: ['Want to promote your business on YouTube?', 'We edit videos and run YouTube ads', '/youtube-ads-agency-ludhiana.html', 'See our YouTube ads service'],
  website: ['Need a website for your business?', 'We build business websites, landing pages and online stores', '/website-development-ludhiana.html', 'See sample websites'],
  app: ['Planning a mobile app?', 'We build Android and iPhone apps for bookings, orders and members', '/mobile-app-development-ludhiana.html', 'See our app service'],
  maps: ['Want your business on Google Maps?', 'We create and improve Google Business Profiles', '/google-maps-listing-ludhiana.html', 'See our Google Maps service'],
  social: ['Need help with your social media?', 'We handle posters, reel editing, page setup and paid promotion', '/social-media-management-ludhiana.html', 'See our social media service'],
};
const cta = (service) => {
  const [heading, work, href, label] = PITCHES[service] || PITCHES.meta;
  return `<div class="cta-box">
  <h2>${esc(heading)}</h2>
  <p>${esc(work)} for businesses in Ludhiana, across Punjab and all over India. Message us with what you need, and we will send you the details and a quotation.</p>
  <a class="btn-wa" href="${WA}">Contact us on WhatsApp</a><a class="btn-ghost" href="${href}">${esc(label)}</a>
</div>`;
};

/** Turns a post from the admin panel into the card shape used by the static posts. */
export const asCard = (post) => ({
  slug: post.slug, tag: post.tags[0] || 'Blog', h1: post.title, description: post.description,
  date: post.date, cover: post.cover, coverAlt: post.coverAlt,
});

const card = (c) => `<a class="card" href="/blog/${esc(c.slug)}.html">
  ${c.cover ? `<img class="card-img" src="${esc(c.cover)}" alt="${esc(c.coverAlt)}" loading="lazy">` : ''}
  <span class="tag">${esc(c.tag)}</span>
  <h3>${esc(c.h1)}</h3>
  <p>${esc(c.description)}</p>
  ${c.card_stat ? `<span class="big"><em>${esc(c.card_stat)}</em> ${esc(c.card_stat_label)}</span>` : ''}
</a>`;

export function renderPost(post, others = []) {
  const url = postUrl(post.slug);
  const title = post.seoTitle || post.title;
  const date = post.date || post.updated;
  const image = post.cover ? SITE + post.cover : '';
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.description,
      image: image || `${SITE}/og-image.jpg`,
      datePublished: date,
      dateModified: post.updated,
      author: { '@type': 'Person', name: 'Manpreet Singh', url: `${SITE}/` },
      publisher: PUBLISHER,
      mainEntityOfPage: url,
      inLanguage: 'en-IN',
      keywords: post.tags.join(', '),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [['Home', `${SITE}/`], ['Blog', `${SITE}/blog/`], [post.title, url]]
        .map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
    },
  ];
  if (post.faq.length) {
    schema.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: post.faq.map(({ q, a }) => ({
        '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    });
  }
  const body = post.body
    .replace(/<table>/g, '<div class="table-scroll"><table>').replace(/<\/table>/g, '</table></div>');
  return page({
    title, description: post.description, url, image, schema,
    main: `<section class="blog-hero"><div class="wrap"><div class="narrow">
  <div class="crumbs"><a href="/">Home</a> › <a href="/blog/">Blog</a></div>
  ${post.tags.length ? `<span class="eyebrow">${esc(post.tags[0])}</span>` : ''}
  <h1>${esc(post.title)}</h1>
  <p class="lead">${esc(post.description)}</p>
  <div class="meta">By Manpreet Singh, ${BRAND} · <time datetime="${esc(date)}">${esc(humanDate(date))}</time></div>
</div></div></section>
<main>
<article><div class="wrap"><div class="narrow">
${post.cover ? `<img class="post-cover" src="${esc(post.cover)}" alt="${esc(post.coverAlt || post.title)}">` : ''}
${body}
${post.faq.length ? `<section class="faq"><h2>Frequently asked questions</h2>${post.faq
    .map(({ q, a }) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}</section>` : ''}
${post.tags.length ? `<ul class="post-tags">${post.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
${cta(post.service)}
</div></div></article>
${others.length ? `<section class="related"><div class="wrap"><h2>More from our blog</h2><div class="cards">${others.slice(0, 3).map(card).join('')}</div></div></section>` : ''}
</main>`,
  });
}

export function renderIndex(cards) {
  const url = `${SITE}/blog/`;
  return page({
    title: `Facebook & Instagram Ads Case Studies and Tips | ${BRAND} Blog`,
    description: 'Real Meta ads results from our clients and simple tips on Facebook and Instagram ads: '
      + 'cost per lead, WhatsApp enquiries, reach and what worked.',
    url,
    type: 'website',
    schema: [{
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: `${BRAND} Blog`,
      url,
      publisher: PUBLISHER,
      blogPost: cards.map((c) => ({
        '@type': 'BlogPosting', headline: c.h1, url: postUrl(c.slug), datePublished: c.date,
      })),
    }],
    main: `<section class="blog-hero"><div class="wrap">
  <span class="eyebrow">Blog</span>
  <h1>Real Meta ads results from real businesses</h1>
  <p class="lead">Client case studies and simple tips on Facebook and Instagram ads: what we ran, what it cost and what worked.</p>
</div></section>
<main><div class="wrap blog-list">
<div class="cards">${cards.map(card).join('\n')}</div>
${cta()}
</div></main>`,
  });
}

export const renderNotFound = () => page({
  title: `Post not found | ${BRAND}`,
  description: '',
  url: `${SITE}/blog/`,
  index: false,
  main: `<section class="blog-hero"><div class="wrap"><h1>Post not found</h1>
<p class="lead">This post was moved or removed. <a href="/blog/">See all posts</a></p></div></section>`,
});

export const renderSitemap = (posts) => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${SITE}/blog/</loc></url>
${posts.map((p) => `  <url><loc>${postUrl(p.slug)}</loc><lastmod>${p.updated}</lastmod></url>`).join('\n')}
</urlset>
`;
