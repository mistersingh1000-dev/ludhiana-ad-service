// Checks and cleans a post sent by the admin panel.
import { cleanHtml, htmlToText } from './html.js';

export const SITE = 'https://ads.lasmediaagency.online';
export const MEDIA_PATH = /^\/blog\/media\/[a-f0-9]{24}\.(jpg|png|webp)$/;

export class PostError extends Error {}

const text = (value, max) =>
  (typeof value === 'string' ? value : '').replace(/\s+/g, ' ').trim().slice(0, max);

export function slugify(value) {
  return text(value, 300)
    .toLowerCase()
    .replace(/₹/g, 'rs ')
    .replace(/&/g, ' and ')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f'’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .slice(0, 80)
    .replace(/^-+|-+$/g, '');
}

export function cleanBody(html) {
  return cleanHtml(typeof html === 'string' ? html.slice(0, 300000) : '', {
    ownSite: SITE,
    allowImage: (src) => MEDIA_PATH.test(src),
  });
}

export function cleanPost(input) {
  const src = input && typeof input === 'object' ? input : {};
  const title = text(src.title, 160);
  const tags = [];
  for (const raw of Array.isArray(src.tags) ? src.tags : []) {
    const tag = text(raw, 40);
    if (tag && tags.length < 10 && !tags.some((t) => t.toLowerCase() === tag.toLowerCase())) tags.push(tag);
  }
  const faq = (Array.isArray(src.faq) ? src.faq : [])
    .slice(0, 12)
    .map((item) => ({ q: text(item?.q, 250), a: text(item?.a, 1500) }))
    .filter((item) => item.q && item.a);
  const post = {
    title,
    seoTitle: text(src.seoTitle, 120),
    slug: slugify(src.slug || title),
    description: text(src.description, 320),
    tags,
    cover: MEDIA_PATH.test(src.cover) ? src.cover : '',
    coverAlt: text(src.coverAlt, 200),
    body: cleanBody(src.body),
    faq,
    status: src.status === 'published' ? 'published' : 'draft',
  };
  if (!post.title) throw new PostError('Please write a title first.');
  if (!post.slug) throw new PostError('Please write the page link in English letters.');
  if (post.status === 'published') {
    if (!post.description) throw new PostError('Please write a description before you publish.');
    if (!htmlToText(post.body)) throw new PostError('Please write the post before you publish.');
  }
  return post;
}
