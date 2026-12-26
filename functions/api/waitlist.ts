import type { Env } from '../_lib/env';
import { sanitizeSource } from '../_lib/downloads';
import { error, isSameOrigin, json } from '../_lib/http';

const ALLOWED_PRODUCTS = new Set([
  'aetherroute-ios',
  'aethercapture',
  'aether-privacyveil',
  'aetherguard',
  'aether-hub',
]);

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"']+@[^\s@<>()[\]\\,;:"']+\.[^\s@<>()[\]\\,;:"']{2,}$/;

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  if (!isSameOrigin(request)) return error(403, 'bad_origin');
  const contentType = (request.headers.get('Content-Type') ?? '').split(';')[0].trim().toLowerCase();
  if (contentType !== 'application/json') return error(415, 'unsupported_media_type');

  const rawText = await request.text();
  if (!rawText || rawText.length > 4096) return error(400, 'invalid');
  let body: Record<string, unknown>;
  try {
    const parsed = JSON.parse(rawText);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return error(400, 'invalid');
    body = parsed as Record<string, unknown>;
  } catch {
    return error(400, 'bad_json');
  }

  const product = typeof body.product === 'string' ? body.product.trim().toLowerCase() : '';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const lang = body.lang === 'en' ? 'en' : 'zh';
  const source = typeof body.source === 'string' ? sanitizeSource(body.source) : null;

  if (!ALLOWED_PRODUCTS.has(product)) return error(400, 'invalid_product');
  if (!email || email.length > 180 || !EMAIL_RE.test(email)) return error(400, 'invalid_email');

  try {
    const existing = await env.DB.prepare(
      'SELECT id FROM waitlist_signups WHERE product = ? AND email = ?',
    ).bind(product, email).first<{ id: number }>();

    if (existing) {
      return json({ ok: true, alreadyJoined: true, product }, 200);
    }

    await env.DB.prepare(
      `INSERT INTO waitlist_signups (product, email, lang, source, created_at)
       VALUES (?, ?, ?, ?, ?)
       ON CONFLICT (product, email) DO NOTHING`,
    ).bind(product, email, lang, source, Date.now()).run();

    return json({ ok: true, alreadyJoined: false, product }, 201);
  } catch {
    return error(503, 'waitlist_unavailable');
  }
};
