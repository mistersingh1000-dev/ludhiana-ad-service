// Login for /blog-admin/. The user ID and a scrypt hash of the password are in
// the private Blob store. Nothing secret is in the repo or in page code.
import { createHmac, randomBytes, scrypt, timingSafeEqual, createHash } from 'node:crypto';
import { promisify } from 'node:util';
import { readJson, writeJson } from './store.js';

const scryptAsync = promisify(scrypt);
const COOKIE = 'blog_admin';
const SESSION_DAYS = 14;
export const MIN_PASSWORD = 10;

const hashPassword = (password, salt) => scryptAsync(password.normalize('NFKC'), salt, 32);
const digest = (s) => createHash('sha256').update(String(s)).digest();
const same = (a, b) => timingSafeEqual(digest(a), digest(b));

export async function getAccount() {
  return (await readJson('auth.json')) ?? null;
}

async function makeAccount(user, password) {
  const salt = randomBytes(16).toString('hex');
  const hash = (await hashPassword(password, salt)).toString('hex');
  // A new session secret signs out every other device.
  return { user, salt, hash, secret: randomBytes(32).toString('hex') };
}

export function checkCredentialsShape(user, password) {
  if (typeof user !== 'string' || !/^[A-Za-z0-9._@-]{3,60}$/.test(user)) {
    return 'User ID must be 3 or more letters or numbers, without spaces.';
  }
  if (typeof password !== 'string' || password.length < MIN_PASSWORD || password.length > 200) {
    return `Password must be at least ${MIN_PASSWORD} characters.`;
  }
  if (password.toLowerCase().includes(user.toLowerCase()) || /^(.)\1*$/.test(password)
      || '01234567890123456789'.includes(password)) {
    return 'This password is too easy to guess. Please choose a different one.';
  }
  return null;
}

export function setupCodeMatches(code) {
  const expected = process.env.BLOG_SETUP_CODE || '';
  return expected.length >= 16 && typeof code === 'string' && same(code.trim(), expected);
}

/** Creates the first account. Throws ConflictError if one already exists. */
export async function createAccount(user, password) {
  const account = await makeAccount(user, password);
  await writeJson('auth.json', account, null);
  return account;
}

export async function changePassword(file, password) {
  const account = await makeAccount(file.value.user, password);
  await writeJson('auth.json', account, file.etag);
  return account;
}

export async function passwordMatches(account, user, password) {
  if (typeof user !== 'string' || typeof password !== 'string' || password.length > 200) return false;
  const hash = await hashPassword(password, account.salt);
  const passwordOk = timingSafeEqual(hash, Buffer.from(account.hash, 'hex'));
  return same(user.trim().toLowerCase(), account.user.toLowerCase()) && passwordOk;
}

const sign = (account, exp) => createHmac('sha256', account.secret).update(`v1.${exp}`).digest('base64url');

const cookie = (value, maxAge) =>
  `${COOKIE}=${value}; Path=/api/blog; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=Strict`;

export function sessionCookie(account, now = Date.now()) {
  const exp = now + SESSION_DAYS * 86400e3;
  return cookie(`${exp}.${sign(account, exp)}`, SESSION_DAYS * 86400);
}
export const clearCookie = () => cookie('', 0);

export function hasSession(req, account, now = Date.now()) {
  const match = /(?:^|;\s*)blog_admin=(\d+)\.([\w-]+)/.exec(req.headers.cookie || '');
  return !!match && Number(match[1]) > now && same(match[2], sign(account, match[1]));
}

// Slows down password guessing. The count is per server instance, so it is a
// second layer on top of the minimum password length, not the only defence.
const attempts = new Map();
const WINDOW = 15 * 60e3;
const LIMIT = 8;

const clientIp = (req) => String(req.headers['x-real-ip'] || req.socket?.remoteAddress || 'unknown');

export function tooManyAttempts(req, now = Date.now()) {
  const entry = attempts.get(clientIp(req));
  return !!entry && now - entry.since < WINDOW && entry.count >= LIMIT;
}
export function recordFailure(req, now = Date.now()) {
  if (attempts.size > 5000) attempts.clear();
  const entry = attempts.get(clientIp(req));
  if (entry && now - entry.since < WINDOW) entry.count++;
  else attempts.set(clientIp(req), { count: 1, since: now });
}
export const clearFailures = (req) => attempts.delete(clientIp(req));
