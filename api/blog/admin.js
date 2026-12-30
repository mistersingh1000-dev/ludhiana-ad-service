// JSON API behind /blog-admin/. One POST endpoint; `action` picks the operation.
import { randomBytes } from 'node:crypto';
import { dangerouslyDeleteByTag } from '@vercel/functions';
import * as auth from '../_blog/auth.js';
import { cleanPost, PostError } from '../_blog/post.js';
import { renderPost } from '../_blog/render.js';
import { allScheduled, goesLiveAt } from '../_blog/scheduled.js';
import { staticPosts } from '../_blog/static_posts.js';
import { ConflictError, readIndex, readJson, remove, updateIndex, write, writeJson } from '../_blog/store.js';

const ID = /^[a-f0-9]{16}$/;
const MAX_IMAGE = 3 * 1024 * 1024;

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());

const summary = ({ body, faq, ...meta }) => meta;

async function loadPost(id) {
  const file = ID.test(id) && await readJson(`posts/${id}.json`);
  if (!file) throw new HttpError(404, 'This post was not found. It may have been deleted.');
  return file.value;
}

async function clearCache() {
  if (!process.env.VERCEL) return;
  try {
    await dangerouslyDeleteByTag('blog');
  } catch (err) {
    // Pages then refresh on their own within 10 minutes.
    console.error('cache clear failed', err);
  }
}

async function save(input) {
  const post = cleanPost(input);
  const old = input.id ? await loadPost(input.id) : null;
  const id = old?.id ?? randomBytes(8).toString('hex');
  // Google and shared links point at the address, so it is fixed once live.
  if (old?.date) post.slug = old.slug;

  if ([...staticPosts(), ...allScheduled()].some((p) => p.slug === post.slug)) {
    throw new HttpError(409, 'Another post already uses this page link. Please change it.');
  }
  const day = today();
  const full = {
    ...post, id, updated: day,
    date: old?.date || (post.status === 'published' ? day : ''),
  };
  const checkSlug = (posts) => {
    if (posts.some((p) => p.slug === full.slug && p.id !== id)) {
      throw new HttpError(409, 'Another post already uses this page link. Please change it.');
    }
  };
  checkSlug(await readIndex());
  await writeJson(`posts/${id}.json`, full);
  await updateIndex((posts) => {
    checkSlug(posts);
    return [...posts.filter((p) => p.id !== id), summary(full)];
  });
  if (full.status === 'published' || old?.status === 'published') await clearCache();
  return full;
}

function imageType(data) {
  if (data.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) return ['jpg', 'image/jpeg'];
  if (data.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return ['png', 'image/png'];
  if (data.toString('latin1', 0, 4) === 'RIFF' && data.toString('latin1', 8, 12) === 'WEBP') return ['webp', 'image/webp'];
  throw new HttpError(400, 'Please choose a JPG, PNG or WebP photo.');
}

async function upload(base64) {
  const data = Buffer.from(typeof base64 === 'string' ? base64 : '', 'base64');
  if (data.length > MAX_IMAGE) throw new HttpError(413, 'This photo is too big. Please choose a smaller one.');
  const [ext, type] = imageType(data);
  const name = `${randomBytes(12).toString('hex')}.${ext}`;
  await write(`media/${name}`, data, type);
  return `/blog/media/${name}`;
}

const actions = {
  list: async () => ({
    posts: await readIndex(),
    builtIn: staticPosts(),
    scheduled: allScheduled().map(({ slug, title, date }) => ({ slug, title, date, live: goesLiveAt(date) <= Date.now() })),
  }),
  get: async ({ id }) => ({ post: await loadPost(id) }),
  save: async ({ post }) => ({ post: await save(post ?? {}) }),
  preview: async ({ post }) => ({
    html: renderPost({ ...cleanPost({ ...post, status: 'draft' }), date: today(), updated: today() }),
  }),
  upload: async ({ image }) => ({ url: await upload(image) }),
  delete: async ({ id }) => {
    const post = await loadPost(id);
    await updateIndex((posts) => posts.filter((p) => p.id !== id));
    await remove(`posts/${id}.json`);
    if (post.status === 'published') await clearCache();
    return {};
  },
};

async function run(req, res) {
  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const { action } = body;
  const account = await auth.getAccount();

  if (action === 'status') {
    return { needsSetup: !account, signedIn: !!account && auth.hasSession(req, account.value), user: account && auth.hasSession(req, account.value) ? account.value.user : undefined };
  }
  if (action === 'logout') {
    res.setHeader('Set-Cookie', auth.clearCookie());
    return {};
  }

  if (action === 'setup' || action === 'login') {
    if (auth.tooManyAttempts(req)) throw new HttpError(429, 'Too many tries. Please wait 15 minutes and try again.');
    if (action === 'setup') {
      if (account) throw new HttpError(409, 'The login is already created. Please sign in.');
      if (!auth.setupCodeMatches(body.code)) {
        auth.recordFailure(req);
        throw new HttpError(403, 'The setup code is not correct.');
      }
      const problem = auth.checkCredentialsShape(body.user, body.password);
      if (problem) throw new HttpError(400, problem);
      res.setHeader('Set-Cookie', auth.sessionCookie(await auth.createAccount(body.user, body.password)));
      return {};
    }
    if (!account || !await auth.passwordMatches(account.value, body.user, body.password)) {
      auth.recordFailure(req);
      throw new HttpError(401, 'User ID or password is not correct.');
    }
    auth.clearFailures(req);
    res.setHeader('Set-Cookie', auth.sessionCookie(account.value));
    return {};
  }

  if (!account || !auth.hasSession(req, account.value)) throw new HttpError(401, 'Please sign in again.');

  if (action === 'password') {
    if (auth.tooManyAttempts(req)) throw new HttpError(429, 'Too many tries. Please wait 15 minutes and try again.');
    if (!await auth.passwordMatches(account.value, account.value.user, body.current)) {
      auth.recordFailure(req);
      throw new HttpError(403, 'Your current password is not correct.');
    }
    const problem = auth.checkCredentialsShape(account.value.user, body.password);
    if (problem) throw new HttpError(400, problem);
    res.setHeader('Set-Cookie', auth.sessionCookie(await auth.changePassword(account, body.password)));
    return {};
  }

  if (!Object.hasOwn(actions, action)) throw new HttpError(400, 'Unknown action.');
  return actions[action](body);
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST.' });
  // Browsers cannot send this header from another site without permission.
  if (req.headers['x-blog-admin'] !== '1') return res.status(403).json({ error: 'Not allowed.' });
  try {
    return res.status(200).json(await run(req, res));
  } catch (err) {
    if (err instanceof HttpError) return res.status(err.status).json({ error: err.message });
    if (err instanceof PostError) return res.status(400).json({ error: err.message });
    if (err instanceof ConflictError) {
      return res.status(409).json({ error: 'Something changed on another device. Please reload and try again.' });
    }
    console.error('blog admin failed', err);
    return res.status(500).json({ error: 'Could not reach the blog storage. Please try again.' });
  }
}
