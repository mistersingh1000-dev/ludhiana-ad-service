const $ = (selector, root = document) => root.querySelector(selector);
const form = $('#post-form');
const bodyBox = $('#body');
const BACKUP = 'blog-admin-unsaved';
const SITE = 'ads.lasmediaagency.online';

let post = null; // the post open in the editor
let dirty = false;
let slugTouched = false;
let onPhoto = null;

class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

async function api(action, data = {}) {
  let res;
  try {
    res = await fetch('/api/blog/admin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Blog-Admin': '1' },
      body: JSON.stringify({ action, ...data }),
    });
  } catch {
    throw new ApiError('No internet connection. Your text is safe on this device.', 0);
  }
  const out = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(out.error || 'Something went wrong. Please try again.', res.status);
  return out;
}

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

let toastTimer;
function toast(content, bad = false) {
  const box = $('#toast');
  box.replaceChildren(content);
  box.classList.toggle('bad', bad);
  box.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { box.hidden = true; }, 6000);
}

/** Runs a click handler with its button disabled, and shows any error. */
async function busy(button, work) {
  button.disabled = true;
  try {
    await work();
  } catch (err) {
    toast(err.message, true);
    if (err.status === 401) show('login');
  } finally {
    button.disabled = false;
  }
}

function show(view) {
  $('#loading').hidden = true;
  for (const section of document.querySelectorAll('main > section')) section.hidden = section.id !== `view-${view}`;
  $('#nav').hidden = view === 'login' || view === 'setup';
  window.scrollTo(0, 0);
}

// ---------------------------------------------------------------- sign in

async function start() {
  try {
    const status = await api('status');
    if (status.needsSetup) {
      const code = /^#setup=([\w-]+)$/.exec(location.hash)?.[1];
      if (code) $('#setup-form').elements.code.value = code;
      return show('setup');
    }
    if (!status.signedIn) return show('login');
    $('#account-user').textContent = status.user;
    await openList();
  } catch (err) {
    $('#loading').textContent = err.message;
  }
}

function accountForm(id, submit) {
  $(id).addEventListener('submit', async (event) => {
    event.preventDefault();
    const target = event.currentTarget;
    const error = $('.error', target);
    const button = $('button', target);
    error.textContent = '';
    button.disabled = true;
    try {
      await submit(Object.fromEntries(new FormData(target)));
      target.reset();
    } catch (err) {
      error.textContent = err.message;
    } finally {
      button.disabled = false;
    }
  });
}

/** After signing in, return to a post that was open when the session ended. */
async function signedIn() {
  history.replaceState(null, '', location.pathname);
  const status = await api('status');
  if (!status.signedIn) throw new Error('Your browser blocked the sign-in cookie. Please allow cookies for this site.');
  $('#account-user').textContent = status.user;
  if (post && dirty) return show('edit');
  await openList();
}

accountForm('#login-form', async ({ user, password }) => {
  await api('login', { user, password });
  await signedIn();
});
accountForm('#setup-form', async ({ code, user, password, again }) => {
  if (password !== again) throw new Error('The two passwords are not the same.');
  await api('setup', { code, user: user.trim(), password });
  await signedIn();
});
accountForm('#password-form', async ({ current, password }) => {
  await api('password', { current, password });
  toast('Password changed');
});
$('#logout').addEventListener('click', (e) => busy(e.target, async () => {
  if (!canLeave()) return;
  await api('logout');
  show('login');
}));
$('#open-account').addEventListener('click', () => { if (canLeave()) show('account'); });

// ------------------------------------------------------------------- list

const postLink = (slug) => `/blog/${slug}.html`;
const niceDate = (d) => new Date(`${d}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const viewLink = (slug) => el('a', { href: postLink(slug), target: '_blank', rel: 'noopener', textContent: 'View' });

async function openList() {
  const { posts, builtIn, scheduled } = await api('list');
  $('#posts').replaceChildren(...posts.map((p) => {
    const live = p.status === 'published';
    const edit = el('button', { type: 'button', textContent: 'Edit' });
    edit.addEventListener('click', () => busy(edit, async () => openEditor((await api('get', { id: p.id })).post)));
    return el('div', { className: 'post' },
      ...(p.cover ? [el('img', { src: p.cover, alt: '' })] : []),
      el('div', {}, el('b', { textContent: p.title }),
        el('span', { className: live ? 'live' : '', textContent: live ? 'Published' : 'Draft' }),
        el('span', { textContent: ` · ${niceDate(p.date || p.updated)}` })),
      el('div', { className: 'row' }, ...(live ? [viewLink(p.slug)] : []), edit));
  }));
  if (!posts.length) {
    $('#posts').append(el('div', { className: 'empty' }, el('b', { textContent: 'No posts here yet' }),
      el('p', { className: 'muted', textContent: 'Tap "New post" to write your first one.' })));
  }
  $('#built-in').hidden = !builtIn.length;
  $('#built-in summary').textContent = `Client result posts (${builtIn.length})`;
  $('#built-in div').replaceChildren(...builtIn.map((p) => el('div', { className: 'post' },
    el('div', {}, el('b', { textContent: p.h1 }), el('span', { textContent: niceDate(p.date) })),
    el('div', { className: 'row' }, viewLink(p.slug)))));
  const waiting = scheduled.filter((p) => !p.live).length;
  $('#scheduled').hidden = !scheduled.length;
  $('#scheduled summary').textContent = `Daily posts (${scheduled.length - waiting} live, ${waiting} coming)`;
  $('#scheduled div').replaceChildren(...scheduled.map((p) => el('div', { className: 'post' },
    el('div', {}, el('b', { textContent: p.title }),
      el('span', { className: p.live ? 'live' : '', textContent: p.live ? 'Published' : 'Goes live' }),
      el('span', { textContent: ` · ${niceDate(p.date)}${p.live ? '' : ', 9 am'}` })),
    ...(p.live ? [el('div', { className: 'row' }, viewLink(p.slug))] : []))));
  show('list');
}

function canLeave() {
  if (!dirty) return true;
  if (!confirm('You have unsaved changes. Leave without saving?')) return false;
  dropBackup();
  return true;
}
function dropBackup() {
  dirty = false;
  localStorage.removeItem(BACKUP);
}
for (const button of document.querySelectorAll('[data-go=list]')) {
  button.addEventListener('click', () => { if (canLeave()) busy(button, openList); });
}
$('#new-post').addEventListener('click', () => openEditor(null));

// ----------------------------------------------------------------- editor

const EMPTY = { id: '', title: '', seoTitle: '', slug: '', description: '', tags: [], cover: '', coverAlt: '', body: '', faq: [], status: 'draft', date: '' };

function readBackup() {
  try {
    return JSON.parse(localStorage.getItem(BACKUP));
  } catch {
    return null;
  }
}

function openEditor(saved) {
  const backup = readBackup();
  const restore = backup && backup.id === (saved?.id ?? '');
  fill({ ...EMPTY, ...saved, ...(restore ? backup : {}), status: saved?.status ?? 'draft', date: saved?.date ?? '' });
  dirty = !!restore;
  $('#restored').hidden = !restore;
  $('#discard').onclick = () => { dropBackup(); openEditor(saved); };
  $('#save-state').textContent = '';
  show('edit');
}

function fill(data) {
  post = data;
  for (const name of ['title', 'description', 'seoTitle', 'slug', 'coverAlt']) form.elements[name].value = data[name];
  form.elements.tags.value = data.tags.join(', ');
  // Cleaned again here because a backup comes from this browser, not the server.
  bodyBox.replaceChildren(cleanHtml(data.body));
  $('#faq').replaceChildren(...data.faq.map(faqRow));
  slugTouched = !!data.id;
  form.elements.slug.disabled = !!data.date;
  $('#slug-help').textContent = data.date
    ? 'This link is fixed, so Google and shared links keep working.'
    : 'Short English words, like gym-facebook-ads-ludhiana.';
  setCover(data.cover);
  const live = data.status === 'published';
  $('#publish').textContent = live ? 'Update live post' : 'Publish';
  $('#save-draft').textContent = live ? 'Unpublish' : 'Save draft';
  $('#delete').hidden = !data.id;
  refresh();
}

const collect = () => ({
  id: post.id,
  title: form.elements.title.value,
  description: form.elements.description.value,
  seoTitle: form.elements.seoTitle.value,
  slug: form.elements.slug.value,
  tags: form.elements.tags.value.split(',').map((t) => t.trim()).filter(Boolean),
  cover: post.cover,
  coverAlt: form.elements.coverAlt.value,
  body: bodyBox.innerHTML,
  faq: [...document.querySelectorAll('.qa')].map((row) => ({ q: $('input', row).value, a: $('textarea', row).value })),
});

const slugify = (s) => s.toLowerCase().replace(/₹/g, 'rs ').replace(/&/g, ' and ').normalize('NFKD')
  .replace(/[\u0300-\u036f'’]/g, '').replace(/[^a-z0-9]+/g, '-').slice(0, 80).replace(/^-+|-+$/g, '');

function refresh() {
  const { title, description, seoTitle, slug, tags, faq } = collect();
  const shownTitle = seoTitle || title;
  const words = bodyBox.innerText.trim().split(/\s+/).filter(Boolean).length;
  $('#g-url').textContent = `${SITE} › blog › ${slug || '...'}`;
  $('#g-title').textContent = shownTitle || 'Your title';
  $('#g-desc').textContent = description || 'Your description';
  $('[data-count=description]').textContent = `${description.length} letters. Best is 100 to 160.`;
  $('[data-count=seoTitle]').textContent = seoTitle
    ? `${seoTitle.length} letters. Best is up to 60.` : 'Leave empty to use the post title.';
  const checks = [
    [shownTitle.length >= 20 && shownTitle.length <= 65, 'Title is 20 to 65 letters'],
    [description.length >= 100 && description.length <= 160, 'Description is 100 to 160 letters'],
    [words >= 500, `Post has 500 or more words (now ${words})`],
    [!!$('h2', bodyBox), 'Post has at least one heading'],
    [!!post.cover, 'Main photo added'],
    [tags.length > 0, 'At least one tag'],
    [!!$('a[href]', bodyBox), 'Has a link, for example to your pricing page'],
    [faq.some((f) => f.q.trim() && f.a.trim()), 'Has a question and answer'],
  ];
  $('#checks').replaceChildren(...checks.map(([ok, label]) => el('li', { className: ok ? 'ok' : '', textContent: label })));
}

let backupTimer;
function changed() {
  dirty = true;
  $('#save-state').textContent = 'Not saved yet';
  if (!slugTouched) form.elements.slug.value = slugify(form.elements.title.value);
  refresh();
  clearTimeout(backupTimer);
  backupTimer = setTimeout(() => {
    if (dirty) localStorage.setItem(BACKUP, JSON.stringify(collect()));
  }, 500);
}
form.addEventListener('submit', (event) => event.preventDefault());
form.addEventListener('input', (event) => {
  if (event.target.name === 'slug') slugTouched = event.target.value !== '';
  if (event.target.id !== 'file') changed();
});
form.elements.slug.addEventListener('blur', (event) => { event.target.value = slugify(event.target.value); refresh(); });
window.addEventListener('beforeunload', (event) => { if (dirty) event.preventDefault(); });

async function save(status) {
  clearTimeout(backupTimer);
  const { post: saved } = await api('save', { post: { ...collect(), status } });
  dropBackup();
  $('#restored').hidden = true;
  fill(saved);
  $('#save-state').textContent = 'Saved';
  return saved;
}
$('#publish').addEventListener('click', (e) => busy(e.target, async () => {
  const wasLive = post.status === 'published';
  const saved = await save('published');
  toast(el('span', {}, wasLive ? 'Live post updated. ' : 'Published! ',
    el('a', { href: postLink(saved.slug), target: '_blank', rel: 'noopener', textContent: 'View post' })));
}));
$('#save-draft').addEventListener('click', (e) => busy(e.target, async () => {
  const wasLive = post.status === 'published';
  if (wasLive && !confirm('Remove this post from the website? It will stay here as a draft.')) return;
  await save('draft');
  toast(wasLive ? 'Post removed from the website and kept as a draft' : 'Draft saved');
}));
$('#delete').addEventListener('click', (e) => busy(e.target, async () => {
  if (!confirm('Delete this post forever? This cannot be undone.')) return;
  await api('delete', { id: post.id });
  dropBackup();
  await openList();
  toast('Post deleted');
}));
$('#preview').addEventListener('click', (e) => busy(e.target, async () => {
  const { html } = await api('preview', { post: collect() });
  $('#preview-box iframe').srcdoc = html;
  $('#preview-box').showModal();
}));
$('#close-preview').addEventListener('click', () => $('#preview-box').close());

// ------------------------------------------------------- text and pasting

document.execCommand('defaultParagraphSeparator', false, 'p');

const KEEP = new Set(['P', 'H2', 'H3', 'UL', 'OL', 'LI', 'STRONG', 'EM', 'U', 'A', 'BR', 'BLOCKQUOTE', 'IMG', 'TABLE', 'THEAD', 'TBODY', 'TR', 'TH', 'TD']);
const RENAME = { H1: 'H2', H4: 'H3', H5: 'H3', H6: 'H3', B: 'STRONG', I: 'EM' };
const DROP = new Set(['SCRIPT', 'STYLE', 'META', 'LINK', 'TITLE', 'TEMPLATE', 'IFRAME', 'SVG']);
const SAFE_LINK = /^(https?:|mailto:|tel:|\/(?!\/)|#)/i;

/** Keeps only simple formatting. The server cleans the post again on save. */
function cleanHtml(html) {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const walk = (source, target) => {
    for (const node of source.childNodes) {
      if (node.nodeType === Node.TEXT_NODE) target.append(node.data);
      if (node.nodeType !== Node.ELEMENT_NODE || DROP.has(node.tagName.toUpperCase())) continue;
      const tag = RENAME[node.tagName] || node.tagName;
      if (!KEEP.has(tag)) {
        walk(node, target);
        continue;
      }
      if (tag === 'IMG' && !node.getAttribute('src')?.startsWith('/blog/media/')) continue;
      const copy = document.createElement(tag);
      if (tag === 'A' && SAFE_LINK.test(node.getAttribute('href') || '')) copy.setAttribute('href', node.getAttribute('href'));
      if (tag === 'IMG') {
        copy.setAttribute('src', node.getAttribute('src'));
        copy.alt = node.getAttribute('alt') || '';
      }
      walk(node, copy);
      target.append(copy);
    }
  };
  const out = document.createDocumentFragment();
  walk(doc.body, out);
  return out;
}

const escapeText = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

bodyBox.addEventListener('paste', (event) => {
  event.preventDefault();
  const html = event.clipboardData.getData('text/html');
  const plain = event.clipboardData.getData('text/plain');
  if (html) {
    const holder = el('div');
    holder.append(cleanHtml(html));
    document.execCommand('insertHTML', false, holder.innerHTML);
  } else if (/\n\s*\n/.test(plain)) {
    document.execCommand('insertHTML', false, plain.trim().split(/\n\s*\n/)
      .map((part) => `<p>${escapeText(part.trim()).replace(/\n/g, '<br>')}</p>`).join(''));
  } else {
    document.execCommand('insertText', false, plain);
  }
});

// Buttons must not take the cursor out of the text.
$('.toolbar').addEventListener('mousedown', (event) => event.preventDefault());
$('.toolbar').addEventListener('click', (event) => {
  const { cmd, block } = event.target.closest('button')?.dataset ?? {};
  if (!cmd && !block) return;
  bodyBox.focus();
  if (block) document.execCommand('formatBlock', false, block);
  else document.execCommand(cmd);
  changed();
});
document.addEventListener('selectionchange', () => {
  if (document.activeElement !== bodyBox) return;
  const block = document.queryCommandValue('formatBlock').toLowerCase();
  for (const button of document.querySelectorAll('.toolbar [data-block]')) button.setAttribute('aria-pressed', button.dataset.block === block);
  for (const button of document.querySelectorAll('.toolbar [data-cmd]')) button.setAttribute('aria-pressed', document.queryCommandState(button.dataset.cmd));
});

function cursor() {
  const selection = getSelection();
  return selection.rangeCount && bodyBox.contains(selection.anchorNode) ? selection.getRangeAt(0).cloneRange() : null;
}
function setCursor(range) {
  bodyBox.focus();
  const selection = getSelection();
  selection.removeAllRanges();
  if (!range) {
    range = document.createRange();
    range.selectNodeContents(bodyBox);
    range.collapse(false);
  }
  selection.addRange(range);
}

$('#add-link').addEventListener('click', () => {
  const range = cursor();
  let href = prompt('Paste the link', '/packages.html')?.trim();
  if (!href) return;
  if (!SAFE_LINK.test(href)) href = `https://${href}`;
  setCursor(range);
  if (range && !range.collapsed) document.execCommand('createLink', false, href);
  else document.execCommand('insertHTML', false, `<a href="${escapeText(href).replace(/"/g, '&quot;')}">${escapeText(href)}</a>`);
  changed();
});

function faqRow({ q = '', a = '' } = {}) {
  const remove = el('button', { type: 'button', textContent: 'Remove' });
  const row = el('div', { className: 'qa' },
    el('label', {}, 'Question', el('input', { value: q, maxLength: 250 })),
    el('label', {}, 'Answer', el('textarea', { value: a, rows: 3, maxLength: 1500 })), remove);
  remove.addEventListener('click', () => { row.remove(); changed(); });
  return row;
}
$('#add-faq').addEventListener('click', () => {
  const row = faqRow();
  $('#faq').append(row);
  $('input', row).focus();
});

// ----------------------------------------------------------------- photos

function setCover(url) {
  post.cover = url;
  $('#cover-img').src = url || 'data:,';
  $('#cover-img').hidden = $('#remove-cover').hidden = $('#cover-alt').hidden = !url;
  $('#pick-cover').textContent = url ? 'Change photo' : 'Choose photo';
}

/** Makes the photo smaller for fast pages. This also removes its GPS location. */
async function shrink(file) {
  const bitmap = await createImageBitmap(file).catch(() => {
    throw new Error('This photo could not be opened. Please choose a JPG or PNG.');
  });
  const scale = Math.min(1, 1400 / Math.max(bitmap.width, bitmap.height));
  const canvas = el('canvas', { width: Math.round(bitmap.width * scale), height: Math.round(bitmap.height * scale) });
  const context = canvas.getContext('2d');
  context.fillStyle = '#fff';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', 0.84).split(',')[1];
}

function choosePhoto(done) {
  onPhoto = done;
  $('#file').value = '';
  $('#file').click();
}
$('#file').addEventListener('change', async (event) => {
  const [file] = event.target.files;
  if (!file) return;
  toast('Uploading photo…');
  try {
    const { url } = await api('upload', { image: await shrink(file) });
    onPhoto(url);
    changed();
    toast('Photo added');
  } catch (err) {
    toast(err.message, true);
    if (err.status === 401) show('login');
  }
});
$('#pick-cover').addEventListener('click', () => choosePhoto(setCover));
$('#remove-cover').addEventListener('click', () => { setCover(''); changed(); });
$('#add-image').addEventListener('click', () => {
  const range = cursor();
  choosePhoto((url) => {
    const alt = prompt('What is in the photo? (helps Google)', '') || '';
    setCursor(range);
    document.execCommand('insertHTML', false, `<p><img src="${url}" alt="${escapeText(alt).replace(/"/g, '&quot;')}"></p><p><br></p>`);
  });
});

start();
