// Storage for posts written in /blog-admin/. Uses a private Vercel Blob store.
// BLOG_LOCAL_DIR switches to a folder on disk, for tests and local work only.
import { get, put, del } from '@vercel/blob';
import { createHash } from 'node:crypto';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';

// Preview deployments share the store but not the posts or the login.
const PREFIX = process.env.VERCEL_ENV === 'production' ? 'blog/' : 'blog-preview/';
const localDir = () => process.env.BLOG_LOCAL_DIR || '';

export class ConflictError extends Error {}

const etagOf = (data) => createHash('sha1').update(data).digest('hex');

async function localRead(name) {
  try {
    return await readFile(path.join(localDir(), name));
  } catch (err) {
    if (err.code === 'ENOENT') return null;
    throw err;
  }
}

/** Returns { data: Buffer, etag } or null when the file does not exist. */
export async function read(name) {
  if (localDir()) {
    const data = await localRead(name);
    return data && { data, etag: etagOf(data) };
  }
  const res = await get(PREFIX + name, { access: 'private', useCache: false });
  if (!res || res.statusCode !== 200) return null;
  return { data: Buffer.from(await new Response(res.stream).arrayBuffer()), etag: res.blob.etag };
}

export async function readJson(name) {
  const file = await read(name);
  return file && { value: JSON.parse(file.data.toString('utf8')), etag: file.etag };
}

/**
 * Writes a file. `etag` must be the etag that was read, or null to create a new
 * file. Throws ConflictError if someone else wrote the file in between.
 * Leave `etag` undefined to overwrite without a check.
 */
export async function write(name, data, contentType, etag) {
  if (localDir()) {
    const current = await localRead(name);
    if (etag !== undefined && (current ? etagOf(current) : null) !== etag) throw new ConflictError(name);
    const file = path.join(localDir(), name);
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, data);
    return;
  }
  try {
    await put(PREFIX + name, data, {
      access: 'private',
      contentType,
      addRandomSuffix: false,
      ...(etag ? { ifMatch: etag } : { allowOverwrite: etag === undefined }),
    });
  } catch (err) {
    if (etag !== undefined && /precondition|already exists/i.test(`${err.name} ${err.message}`)) {
      throw new ConflictError(name);
    }
    throw err;
  }
}

export const writeJson = (name, value, etag) =>
  write(name, JSON.stringify(value), 'application/json', etag);

export async function remove(name) {
  if (localDir()) return rm(path.join(localDir(), name), { force: true });
  await del(PREFIX + name);
}

/** The index holds the details of every post except its body, newest first. */
export async function readIndex() {
  return (await readJson('index.json'))?.value.posts ?? [];
}

export async function updateIndex(change) {
  for (let attempt = 0; ; attempt++) {
    const file = await readJson('index.json');
    const posts = change(file?.value.posts ?? []);
    posts.sort((a, b) => (b.date || b.updated).localeCompare(a.date || a.updated));
    try {
      return await writeJson('index.json', { posts }, file ? file.etag : null);
    } catch (err) {
      if (!(err instanceof ConflictError) || attempt >= 3) throw err;
    }
  }
}
