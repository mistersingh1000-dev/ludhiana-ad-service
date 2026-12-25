// Cleans post HTML by building it again from scratch: only the tags and
// attributes written out below can appear in the result, and all text and
// attribute values are escaped.
import { Parser } from 'htmlparser2';

const RENAME = { h1: 'h2', h4: 'h3', h5: 'h3', h6: 'h3', b: 'strong', i: 'em', div: 'p' };
const INLINE = new Set(['strong', 'em', 'u', 'a']);
const TEXT_BLOCKS = new Set(['p', 'h2', 'h3']);
const TABLE = new Set(['table', 'thead', 'tbody', 'tr', 'th', 'td']);
const ALLOWED = new Set([...INLINE, ...TEXT_BLOCKS, ...TABLE, 'ul', 'ol', 'li', 'blockquote']);
const SKIP = new Set(['script', 'style', 'title', 'textarea', 'template', 'iframe', 'noscript', 'svg', 'math', 'xmp', 'noembed', 'noframes', 'plaintext']);

const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function linkAttributes(href, ownSite) {
  // Browsers ignore control characters and spaces inside a scheme, so drop them.
  const url = (href || '').replace(/[\u0000-\u0020\u007f]/g, '');
  if (/^(mailto:|tel:|#)/i.test(url) || /^\/(?![/\\])/.test(url)) return ` href="${escape(url)}"`;
  if (!/^https?:\/\//i.test(url)) return '';
  const own = url === ownSite || url.startsWith(`${ownSite}/`);
  return ` href="${escape(url)}"${own ? '' : ' rel="noopener" target="_blank"'}`;
}

export function cleanHtml(html, { ownSite, allowImage }) {
  // Each open element collects its content, so empty ones can be left out.
  const root = { tag: '', out: '' };
  const stack = [root];
  let skipping = 0;
  const top = () => stack[stack.length - 1];

  const close = () => {
    const { tag, attributes, out } = stack.pop();
    const keep = tag === 'td' || tag === 'th' || out.replace(/<br>|&nbsp;|\s/g, '') !== '';
    top().out += keep ? `<${tag}${attributes}>${out}</${tag}>` : (INLINE.has(tag) ? out : '');
  };

  const parser = new Parser({
    onopentag(name, attribs) {
      if (skipping || SKIP.has(name)) {
        skipping += SKIP.has(name) ? 1 : 0;
        return;
      }
      if (name === 'br') top().out += '<br>';
      if (name === 'img' && allowImage(attribs.src || '')) {
        top().out += `<img src="${escape(attribs.src)}" alt="${escape(attribs.alt || '')}" loading="lazy">`;
      }
      const tag = Object.hasOwn(RENAME, name) ? RENAME[name] : name;
      if (!ALLOWED.has(tag)) return;
      // A paragraph or heading cannot hold another block.
      if (!INLINE.has(tag)) while (TEXT_BLOCKS.has(top().tag) || INLINE.has(top().tag)) close();
      stack.push({ tag, name, attributes: tag === 'a' ? linkAttributes(attribs.href, ownSite) : '', out: '' });
    },
    ontext(text) {
      if (!skipping) top().out += escape(text.replace(/\u00a0/g, ' '));
    },
    onclosetag(name) {
      if (SKIP.has(name)) {
        skipping = Math.max(0, skipping - 1);
        return;
      }
      if (skipping || !stack.some((item) => item.name === name)) return;
      while (top().name !== name) close();
      close();
    },
  }, { decodeEntities: true, lowerCaseTags: true });
  parser.end(html);
  while (stack.length > 1) close();
  return root.out.trim();
}

export function htmlToText(html) {
  let out = '';
  const parser = new Parser({ ontext(text) { out += text; }, onclosetag() { out += ' '; } }, { decodeEntities: true });
  parser.end(html);
  return out.replace(/\s+/g, ' ').trim();
}
