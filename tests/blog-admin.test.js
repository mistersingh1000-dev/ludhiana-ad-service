import assert from 'node:assert/strict';
import { mkdtemp, readFile, readdir } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { after, before, test } from 'node:test';

const dir = await mkdtemp(path.join(os.tmpdir(), 'blog-'));
process.env.BLOG_LOCAL_DIR = dir;
process.env.BLOG_SETUP_CODE = 'test-setup-code-123456';
const { server } = await import('../tools/blog/dev_server.js');
const { cleanBody, slugify } = await import('../api/_blog/post.js');
const { allScheduled, goesLiveAt } = await import('../api/_blog/scheduled.js');

let base;
let cookie = '';
const PASSWORD = 'correct horse battery';
const JPEG = Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(40)]).toString('base64');

before(async () => {
  await new Promise((resolve) => server.listen(0, resolve));
  base = `http://localhost:${server.address().port}`;
});
after(() => server.close());

async function api(action, data = {}, headers = { 'X-Blog-Admin': '1' }) {
  const res = await fetch(`${base}/api/blog/admin`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: cookie, ...headers },
    body: JSON.stringify({ action, ...data }),
  });
  const set = res.headers.get('set-cookie');
  if (set) cookie = set.split(';')[0];
  return { status: res.status, set, ...(await res.json()) };
}
const page = async (url) => {
  const res = await fetch(base + url, { redirect: 'manual' });
  return { status: res.status, headers: res.headers, text: await res.text() };
};
const sample = (extra = {}) => ({
  title: 'Facebook ads for a gym', description: 'How a gym got members.', tags: ['Gym', 'gym', 'Ludhiana'],
  body: '<h2>Start</h2><p>Hello</p>', faq: [{ q: 'Cost?', a: 'It </script> depends.' }], status: 'published', ...extra,
});

test('cleans unsafe HTML', () => {
  const dirty = '<p onclick="x()">Hi<script>alert(1)</script></p><a href="javascript:alert(1)">x</a><img src="https://evil.test/a.png"><h1>T</h1><p></p><div style="color:red">D</div>';
  assert.equal(cleanBody(dirty), '<p>Hi</p><a>x</a><h2>T</h2><p>D</p>');
  const cases = {
    '<p>1 &lt;script&gt; & "2"</p>': '<p>1 &lt;script&gt; &amp; &quot;2&quot;</p>',
    '<a href="java\nscript:alert(1)">x</a><a href="//evil.test">y</a><a href="/\\\\evil.test">z</a>': '<a>x</a><a>y</a><a>z</a>',
    '<a href="&#106;avascript:alert(1)">x</a>': '<a>x</a>',
    '<a href=\'/a"onclick="x\'>x</a>': '<a href="/a&quot;onclick=&quot;x">x</a>',
    '<a href="https://ads.lasmediaagency.online.evil.test/">x</a>': '<a href="https://ads.lasmediaagency.online.evil.test/" rel="noopener" target="_blank">x</a>',
    '<svg><style><img src=x onerror=alert(1)></style></svg><p>ok</p>': '<p>ok</p>',
    '<math><mtext><script>alert(1)</script></mtext></math>after': 'after',
    '<p><ul><li><b>A</b></li></ul></p>': '<ul><li><strong>A</strong></li></ul>',
    '<p>one<br>two</p><p><br></p>': '<p>one<br>two</p>',
    '<table><tr><td>1</td><td></td></tr></table>': '<table><tr><td>1</td><td></td></tr></table>',
    '<img src="/blog/media/0123456789abcdef01234567.jpg" alt=\'a"b\' onerror=x>': '<img src="/blog/media/0123456789abcdef01234567.jpg" alt="a&quot;b" loading="lazy">',
    '<p>open <strong>never closed': '<p>open <strong>never closed</strong></p>',
  };
  for (const [input, expected] of Object.entries(cases)) {
    assert.equal(cleanBody(input), expected);
    assert.equal(cleanBody(expected), expected, 'cleaning twice changes nothing');
  }
  assert.equal(slugify('Gym & Yoga: ₹500 a day!'), 'gym-and-yoga-rs-500-a-day');
});

test('everything is locked before sign-in', async () => {
  for (const action of ['list', 'get', 'save', 'preview', 'upload', 'delete', 'password']) {
    assert.equal((await api(action)).status, 401, action);
  }
  assert.equal((await api('status', {}, {})).status, 403);
});

test('setup needs the code, works once, and stores only a hash', async () => {
  assert.equal((await api('status')).needsSetup, true);
  assert.equal((await api('setup', { code: 'wrong', user: 'manpreet', password: PASSWORD })).status, 403);
  assert.equal((await api('setup', { code: process.env.BLOG_SETUP_CODE, user: 'manpreet', password: 'short' })).status, 400);
  const done = await api('setup', { code: process.env.BLOG_SETUP_CODE, user: 'manpreet', password: PASSWORD });
  assert.equal(done.status, 200);
  assert.match(done.set, /HttpOnly; Secure; SameSite=Strict/);
  assert.equal((await api('setup', { code: process.env.BLOG_SETUP_CODE, user: 'other', password: PASSWORD })).status, 409);
  assert.ok(!(await readFile(path.join(dir, 'auth.json'), 'utf8')).includes(PASSWORD));
});

test('login checks the password and rejects a changed cookie', async () => {
  const good = cookie;
  cookie = good.replace(/=\d/, '=9');
  assert.equal((await api('list')).status, 401);
  cookie = '';
  assert.equal((await api('login', { user: 'manpreet', password: 'nope nope nope' })).status, 401);
  assert.equal((await api('login', { user: 'Manpreet', password: PASSWORD })).status, 200);
  assert.equal((await api('list')).status, 200);
});

test('a draft stays private, then publishes, updates and unpublishes', async () => {
  const draft = await api('save', { post: sample({ status: 'draft' }) });
  const url = `/blog/${draft.post.slug}.html`;
  assert.equal(url, '/blog/facebook-ads-for-a-gym.html');
  assert.equal((await page(url)).status, 404);
  assert.ok(!(await page('/blog/')).text.includes(url));

  const live = await api('save', { post: { ...draft.post, status: 'published' } });
  assert.deepEqual(live.post.tags, ['Gym', 'Ludhiana']);
  const shown = await page(url);
  assert.equal(shown.status, 200);
  assert.equal(shown.headers.get('x-robots-tag'), null);
  assert.match(shown.text, /<link rel="canonical" href="https:\/\/ads\.lasmediaagency\.online\/blog\/facebook-ads-for-a-gym\.html">/);
  assert.match(shown.text, /index,follow/);
  const blocks = [...shown.text.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
  assert.deepEqual(blocks.map((b) => b['@type']), ['BlogPosting', 'BreadcrumbList', 'FAQPage']);
  assert.ok((await page('/blog/')).text.includes(url));
  assert.ok((await page('/blog/sitemap.xml')).text.includes(url));

  // The address must not move after publishing.
  const renamed = await api('save', { post: { ...live.post, title: 'New title', slug: 'new-address' } });
  assert.equal(renamed.post.slug, 'facebook-ads-for-a-gym');
  assert.ok((await page(url)).text.includes('New title'));

  await api('save', { post: { ...renamed.post, status: 'draft' } });
  assert.equal((await page(url)).status, 404);
  assert.equal((await api('delete', { id: live.post.id })).status, 200);
  assert.equal((await api('get', { id: live.post.id })).status, 404);
});

test('a page link cannot be used twice, also not one from a static post', async () => {
  const [first] = JSON.parse(await readFile('blog/posts.json', 'utf8'));
  assert.equal((await api('save', { post: sample({ slug: first.slug }) })).status, 409);
  assert.equal((await api('save', { post: sample({ slug: 'one' }) })).status, 200);
  assert.equal((await api('save', { post: sample({ slug: 'one' }) })).status, 409);
});

test('publishing needs a description and text', async () => {
  assert.equal((await api('save', { post: sample({ description: '' }) })).status, 400);
  assert.equal((await api('save', { post: sample({ body: '<p> </p>' }) })).status, 400);
});

test('photos are checked and served', async () => {
  assert.equal((await api('upload', { image: Buffer.from('<svg onload=x>').toString('base64') })).status, 400);
  const { url } = await api('upload', { image: JPEG });
  const photo = await page(url);
  assert.equal(photo.status, 200);
  assert.equal(photo.headers.get('content-type'), 'image/jpeg');
  assert.equal((await page('/blog/media/..%2f..%2fauth.json')).status, 404);
  assert.equal((await readdir(path.join(dir, 'media'))).length, 1);
});

test('the index still lists the static posts', async () => {
  const list = JSON.parse(await readFile('blog/posts.json', 'utf8'));
  const { text } = await page('/blog/');
  for (const p of list) assert.ok(text.includes(`/blog/${p.slug}.html`), p.slug);
});

test('scheduled posts are complete, one per day, and link only to live pages', async () => {
  const posts = allScheduled();
  const builtIn = JSON.parse(await readFile('blog/posts.json', 'utf8'));
  const slugs = new Set(builtIn.map((p) => p.slug));
  posts.forEach((p, i) => {
    if (i) assert.equal(goesLiveAt(p.date) - goesLiveAt(posts[i - 1].date), 86400000, p.slug);
    assert.equal(p.slug, slugify(p.slug));
    assert.ok(!slugs.has(p.slug), `${p.slug} is used twice`);
    slugs.add(p.slug);
    assert.ok(p.title && p.seoTitle.length <= 70 && p.description.length <= 175, `${p.slug}: ${p.seoTitle.length}, ${p.description.length}`);
    assert.ok(p.tags.length && p.faq.length);
    // Also proves that every tag is closed and allowed.
    const flat = (html) => html.replace(/\s+/g, '').replace(/&quot;/g, '"').replace(/rel="noopener"target="_blank"/g, '');
    assert.equal(flat(cleanBody(p.body)), flat(p.body), p.slug);
  });
  for (const p of posts) {
    for (const [, href] of p.body.matchAll(/href="(\/[^"]*)"/g)) {
      const linked = posts.find((o) => href === `/blog/${o.slug}.html`);
      if (linked) assert.ok(linked.date < p.date, `${p.slug} links to ${href} too early`);
      else await readFile(`.${href}`);
    }
  }
});

test('a scheduled post appears at 9 am India time and not before', async (t) => {
  const [first, second] = allScheduled();
  const url = `/blog/${second.slug}.html`;
  let now = goesLiveAt(second.date) - 1000;
  t.mock.method(Date, 'now', () => now);
  assert.equal((await page(url)).status, 404);
  for (const view of ['/blog/', '/blog/sitemap.xml']) {
    const { text } = await page(view);
    assert.ok(text.includes(first.slug) && !text.includes(second.slug), view);
  }
  now += 1000;
  const shown = await page(url);
  assert.equal(shown.status, 200);
  assert.ok(shown.text.includes(`"datePublished":"${second.date}"`));
  for (const view of ['/blog/', '/blog/sitemap.xml']) assert.ok((await page(view)).text.includes(second.slug), view);
});

test('the admin panel lists scheduled posts and protects their links', async () => {
  const { scheduled } = await api('list');
  assert.equal(scheduled.length, allScheduled().length);
  assert.equal((await api('save', { post: sample({ slug: scheduled.at(-1).slug }) })).status, 409);
});

test('changing the password signs out old sessions, and guessing is limited', async () => {
  const old = cookie;
  assert.equal((await api('password', { current: 'wrong password', password: 'another long one' })).status, 403);
  assert.equal((await api('password', { current: PASSWORD, password: 'another long one' })).status, 200);
  assert.equal((await api('list')).status, 200);
  cookie = old;
  assert.equal((await api('list')).status, 401);
  let last;
  for (let i = 0; i < 9; i++) last = await api('login', { user: 'manpreet', password: 'bad guess here' });
  assert.equal(last.status, 429);
});
