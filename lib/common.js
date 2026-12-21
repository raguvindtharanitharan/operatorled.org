// Shared by the two functions under functions/api/. Kept outside functions/ so it is not a route.

export function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });
}

const MAX_BODY = 16384;

// Reads a small JSON body; anything larger than 16 KB or unparseable is refused. The size is checked on
// what actually arrives, not only on what the request claims, so a body that states no size is held to
// the same limit.
export async function readJson(request) {
  const length = Number(request.headers.get('content-length') || 0);
  if (length > MAX_BODY) return null;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY) return null;
    const body = JSON.parse(text);
    return body && typeof body === 'object' ? body : null;
  } catch {
    return null;
  }
}

// The websites a spam-check pass may come from, from TURNSTILE_HOSTNAMES (comma-separated). Locally,
// .dev.vars sets it to the host Cloudflare's test keys report. With none set, every pass is refused.
function allowedHostnames(env) {
  return String(env.TURNSTILE_HOSTNAMES || '').split(',').map(h => h.trim().toLowerCase()).filter(Boolean);
}

// Asks Cloudflare Turnstile whether the browser passed the invisible spam check, on one of our own
// websites. The visitor's address is passed to Cloudflare for the check and never stored.
export async function passedSpamCheck(env, token, request) {
  if (!env.TURNSTILE_SECRET || typeof token !== 'string' || !token || token.length > 2048) return false;
  const hostnames = allowedHostnames(env);
  if (!hostnames.length) return false;
  const form = new FormData();
  form.append('secret', env.TURNSTILE_SECRET);
  form.append('response', token);
  const ip = request.headers.get('CF-Connecting-IP');
  if (ip) form.append('remoteip', ip);
  try {
    const reply = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form });
    if (!reply.ok) return false;
    const result = await reply.json();
    return result.success === true && hostnames.includes(String(result.hostname || '').toLowerCase());
  } catch {
    return false;
  }
}

// A plain email check: something@something.something, at most 254 characters. Null when it isn't one.
export function cleanEmail(value) {
  if (typeof value !== 'string') return null;
  const email = value.trim().toLowerCase();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;
  return email;
}

// Where the visitor came from: letters, digits, dots, dashes and underscores, at most 64 characters.
export function cleanSource(value) {
  if (typeof value !== 'string') return null;
  const source = value.trim().slice(0, 64).replace(/[^\w.\-]/g, '');
  return source || null;
}
