// Checks and cleans a post sent by the admin panel.
import sanitizeHtml from 'sanitize-html';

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
  return sanitizeHtml(typeof html === 'string' ? html.slice(0, 300000) : '', {
    allowedTags: ['p', 'h2', 'h3', 'ul', 'ol', 'li', 'strong', 'em', 'u', 'a', 'br', 'blockquote', 'img',
      'table', 'thead', 'tbody', 'tr', 'th', 'td'],
    allowedAttributes: { a: ['href', 'rel', 'target'], img: ['src', 'alt', 'loading'] },
    allowedSchemes: ['https', 'http', 'mailto', 'tel'],
    allowProtocolRelative: false,
    transformTags: {
      h1: 'h2',
      h4: 'h3',
      h5: 'h3',
      h6: 'h3',
      b: 'strong',
      i: 'em',
      div: 'p',
      a: (tagName, attribs) => {
        const href = (attribs.href || '').trim();
        const external = /^https?:/i.test(href) && !href.toLowerCase().startsWith(SITE);
        return { tagName, attribs: external ? { href, rel: 'noopener', target: '_blank' } : { href } };
      },
      img: (tagName, attribs) => ({
        tagName,
        attribs: { src: attribs.src || '', alt: attribs.alt || '', loading: 'lazy' },
      }),
    },
    exclusiveFilter: (frame) =>
      (frame.tag === 'img' && !MEDIA_PATH.test(frame.attribs.src))
      || (['p', 'h2', 'h3', 'li', 'blockquote', 'strong', 'em', 'u', 'a'].includes(frame.tag)
        && !frame.text.trim() && !frame.mediaChildren.length),
  }).trim();
}

export const plainText = (html) =>
  sanitizeHtml(html.replace(/<\/(p|h2|h3|li|td|th|blockquote)>|<br\s*\/?>/g, ' '), { allowedTags: [], allowedAttributes: {} })
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();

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
    if (!plainText(post.body)) throw new PostError('Please write the post before you publish.');
  }
  return post;
}
