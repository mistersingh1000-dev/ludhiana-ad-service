// Posts that go live by themselves, one a day at 9 am India time. Nothing has
// to run on the day: the public pages only show posts whose time has come.
//
// To add posts, append to the last part file (or add a new one below) with the
// next free date. Rules:
// - The repo is public, so upcoming posts can be read on GitHub before they go live.
// - Client numbers must come from tools/blog/posts.py, tools/blog/pages.py or
//   assets/campaign-results.json. Prices must match packages.html.
// - `service` picks the closing pitch (PITCHES in render.js); without it the post pitches Meta ads.
// - Link only to pages that are live by the post's date (tests check this).
import part1 from './scheduled/part1.js';
import part2 from './scheduled/part2.js';
import part3 from './scheduled/part3.js';
import part4 from './scheduled/part4.js';
import part5 from './scheduled/part5.js';

export const goesLiveAt = (date) => Date.parse(`${date}T09:00:00+05:30`);

const POSTS = [...part1, ...part2, ...part3, ...part4, ...part5].map((post) => ({
  cover: '', coverAlt: '', ...post, status: 'published', updated: post.updated ?? post.date,
}));

/** Every scheduled post, live or not, oldest first. */
export const allScheduled = () => POSTS;

/** The scheduled posts that visitors can see at `now`. */
export const liveScheduled = (now = Date.now()) => POSTS.filter((p) => goesLiveAt(p.date) <= now);
