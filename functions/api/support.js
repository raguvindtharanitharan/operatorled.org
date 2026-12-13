// /api/support
//   GET   → the count, and the spam check's public key for the page
//   POST  → one new support (after the spam check); returns its id and a private token
//   PATCH → adds an email to that same support, only with its token, only once
import { json, readJson, passedSpamCheck, cleanEmail, cleanSource } from '../../lib/common.js';

async function countSupports(env) {
  const row = await env.DB.prepare('SELECT COUNT(*) AS n FROM supports').first();
  return row ? row.n : 0;
}

export async function onRequestGet({ env }) {
  return json({ count: await countSupports(env), sitekey: env.TURNSTILE_SITEKEY || null });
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
