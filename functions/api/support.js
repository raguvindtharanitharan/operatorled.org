// /api/support
//   GET   → the count, the repository's GitHub stars, and the spam check's public key for the page
//   POST  → one new support (after the spam check); returns its id and a private token
//   PATCH → adds an email to that same support, only with its token, only once
import { json, readJson, passedSpamCheck, cleanEmail, cleanSource } from '../../lib/common.js';

const REPO = 'raguvindtharanitharan/operatorled.org';
const STARS_KEY = 'https://operatorled.org/internal/github-stars';
const STARS_SECONDS = 3600;

async function countSupports(env) {
  const row = await env.DB.prepare('SELECT COUNT(*) AS n FROM supports').first();
  return row ? row.n : 0;
}

// The repository's star count, asked of GitHub at most once an hour per data centre (GitHub allows 60
// unsigned requests an hour from one address). Any failure gives null, and the page then shows the link
// without a number.
async function githubStars() {
  const cache = caches.default;
  const hit = await cache.match(STARS_KEY);
  if (hit) return (await hit.json()).stars;
  try {
    const reply = await fetch(`https://api.github.com/repos/${REPO}`, {
      headers: { 'user-agent': 'operatorled.org', accept: 'application/vnd.github+json' },
    });
    if (!reply.ok) return null;
    const stars = (await reply.json()).stargazers_count;
    if (!Number.isInteger(stars)) return null;
    await cache.put(STARS_KEY, new Response(JSON.stringify({ stars }), {
      headers: { 'content-type': 'application/json', 'cache-control': `max-age=${STARS_SECONDS}` },
    }));
    return stars;
  } catch (e) {
    return null;
  }
}

export async function onRequestGet({ env }) {
  const [count, stars] = await Promise.all([countSupports(env), githubStars()]);
  return json({ count, stars, sitekey: env.TURNSTILE_SITEKEY || null });
}

export async function onRequestPost({ request, env }) {
  const body = await readJson(request);
  if (!body) return json({ error: 'The request could not be read.' }, 400);
  if (!(await passedSpamCheck(env, body.turnstile, request))) {
    return json({ error: 'The spam check did not pass. Please try again.' }, 403);
  }
  const token = crypto.randomUUID();
  const row = await env.DB
    .prepare('INSERT INTO supports (token, source) VALUES (?, ?) RETURNING id')
    .bind(token, cleanSource(body.source))
    .first();
  return json({ id: row.id, token, count: await countSupports(env) }, 201);
}

export async function onRequestPatch({ request, env }) {
  const body = await readJson(request);
  if (!body || !Number.isInteger(body.id) || typeof body.token !== 'string') {
    return json({ error: 'The request could not be read.' }, 400);
  }
  const email = cleanEmail(body.email);
  if (!email) return json({ error: 'That email address does not look right.' }, 400);
  const result = await env.DB
    .prepare('UPDATE supports SET email = ? WHERE id = ? AND token = ? AND email IS NULL')
    .bind(email, body.id, body.token)
    .run();
  if (!result.meta.changes) return json({ error: 'This support already has an email, or could not be found.' }, 409);
  return json({ ok: true });
}
