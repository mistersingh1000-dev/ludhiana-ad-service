// The static case studies, listed by tools/blog/build_blog.py in blog/posts.json.
import { readFileSync } from 'node:fs';
import path from 'node:path';

export function staticPosts() {
  try {
    return JSON.parse(readFileSync(path.join(process.cwd(), 'blog', 'posts.json'), 'utf8'));
  } catch (err) {
    if (err.code === 'ENOENT') return [];
    throw err;
  }
}
