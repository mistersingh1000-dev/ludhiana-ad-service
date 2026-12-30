// Public blog pages. vercel.json sends /blog/, /blog/<slug>.html,
// /blog/sitemap.xml and /blog/media/<file> here. Files in the repo win first.
import { read, readIndex, readJson } from '../_blog/store.js';
import { MEDIA_PATH } from '../_blog/post.js';
import { asCard, renderIndex, renderNotFound, renderPost, renderSitemap } from '../_blog/render.js';
import { liveScheduled } from '../_blog/scheduled.js';
import { staticPosts } from '../_blog/static_posts.js';

const TYPES = { jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp' };
const byDate = (a, b) => b.date.localeCompare(a.date);

function send(res, status, type, body, cache = 'page') {
  res.setHeader('Content-Type', type);
  if (cache === 'page') {
    // Kept on Vercel's CDN and cleared by the admin panel after every change.
    res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
    res.setHeader('Vercel-CDN-Cache-Control', 'max-age=600');
    res.setHeader('Vercel-Cache-Tag', 'blog');
  } else {
    res.setHeader('Cache-Control', cache);
  }
  res.status(status).send(body);
}

export default async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') return res.status(405).end();
  const { view, slug = '', file = '' } = req.query;
  const html = 'text/html; charset=utf-8';

  try {
    if (view === 'media') {
      const found = MEDIA_PATH.test(`/blog/media/${file}`) && await read(`media/${file}`);
      if (!found) return send(res, 404, 'text/plain', 'Not found', 'no-store');
      return send(res, 200, TYPES[file.split('.').pop()], found.data, 'public, max-age=31536000, immutable');
    }

    const scheduled = liveScheduled();
    const planned = scheduled.find((p) => p.slug === slug);
    // A scheduled post does not need storage, so it opens even if storage is down.
    const written = await readIndex().catch((err) => {
      if (!planned) throw err;
      console.error('blog storage failed', err);
      return [];
    });
    const published = [...written.filter((p) => p.status === 'published'), ...scheduled];
    if (view === 'sitemap') return send(res, 200, 'application/xml; charset=utf-8', renderSitemap(published));

    const cards = [...published.map(asCard), ...staticPosts()].sort(byDate);
    if (view === 'index') return send(res, 200, html, renderIndex(cards));

    const meta = published.find((p) => p.slug === slug);
    const post = planned || (meta && (await readJson(`posts/${meta.id}.json`))?.value);
    if (!post) return send(res, 404, html, renderNotFound());
    return send(res, 200, html, renderPost(post, cards.filter((c) => c.slug !== slug)));
  } catch (err) {
    console.error('blog page failed', err);
    // Posts from the repo must stay reachable even if storage is down.
    if (view === 'index') {
      const cards = [...liveScheduled().map(asCard), ...staticPosts()].sort(byDate);
      return send(res, 200, html, renderIndex(cards), 'no-store');
    }
    return send(res, 503, 'text/plain; charset=utf-8', 'The blog is not available right now. Please try again soon.', 'no-store');
  }
}
