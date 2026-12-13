// Shared by the two functions under functions/api/. Kept outside functions/ so it is not a route.

export function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });
}

// Reads a small JSON body; anything larger than 16 KB or unparseable is refused.
export async function readJson(request) {
  const length = Number(request.headers.get('content-length') || 0);
  if (length > 16384) return null;
  try {
    const body = await request.json();
    return body && typeof body === 'object' ? body : null;
  } catch {
    return null;
  }
}

// Asks Cloudflare Turnstile whether the browser passed the invisible spam check.
// The visitor's address is passed to Cloudflare for the check and never stored.
export async function passedSpamCheck(env, token, request) {
  if (!env.TURNSTILE_SECRET || typeof token !== 'string' || !token || token.length > 2048) return false;
  const form = new FormData();
  form.append('secret', env.TURNSTILE_SECRET);
  form.append('response', token);
  const ip = request.headers.get('CF-Connecting-IP');
  if (ip) form.append('remoteip', ip);
  try {
    const reply = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form });
    if (!reply.ok) return false;
    const result = await reply.json();
    return result.success === true;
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
