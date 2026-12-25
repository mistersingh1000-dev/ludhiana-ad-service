// Server-side login for the admin area (/crm). Runs on Vercel before any /crm file is served.
// Set CRM_USER and CRM_PASS in Vercel → Project → Settings → Environment Variables.
export const config = { matcher: ['/crm', '/crm/:path*'] };

function safeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export default function middleware(request) {
  const user = process.env.CRM_USER;
  const pass = process.env.CRM_PASS;
  if (!user || !pass) {
    return new Response('Admin area is locked: CRM_USER and CRM_PASS are not set on the server.', {
      status: 503,
      headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' },
    });
  }
  const header = request.headers.get('authorization') || '';
  if (header.startsWith('Basic ')) {
    try {
      const decoded = atob(header.slice(6));
      const i = decoded.indexOf(':');
      if (i > -1 && safeEqual(decoded.slice(0, i), user) && safeEqual(decoded.slice(i + 1), pass)) {
        return; // allowed: continue to the static file
      }
    } catch {
      // fall through to the login prompt
    }
  }
  return new Response('Login required', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="LAS CRM Admin", charset="UTF-8"',
      'cache-control': 'no-store',
    },
  });
}
