// /api/comment
//   POST → one private comment (after the spam check). Never shown on the page.
import { json, readJson, passedSpamCheck, cleanEmail, cleanSource } from '../../lib/common.js';

export async function onRequestPost({ request, env }) {
  const body = await readJson(request);
  if (!body) return json({ error: 'The request could not be read.' }, 400);
  const text = typeof body.text === 'string' ? body.text.trim() : '';
  if (!text) return json({ error: 'The comment is empty.' }, 400);
  if (text.length > 4000) return json({ error: 'The comment is longer than 4,000 characters.' }, 400);
  let email = null;
  if (typeof body.email === 'string' && body.email.trim()) {
    email = cleanEmail(body.email);
    if (!email) return json({ error: 'That email address does not look right.' }, 400);
  }
  if (!(await passedSpamCheck(env, body.turnstile, request))) {
    return json({ error: 'The spam check did not pass. Please try again.' }, 403);
  }
  await env.DB
    .prepare('INSERT INTO comments (text, email, source) VALUES (?, ?, ?)')
    .bind(text, email, cleanSource(body.source))
    .run();
  return json({ ok: true }, 201);
}
