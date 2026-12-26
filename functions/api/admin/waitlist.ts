import type { Env } from '../../_lib/env';
import { json } from '../../_lib/http';
import { requireAdmin } from '../../_lib/session';

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const admin = await requireAdmin(env.DB, request);
  if ('response' in admin) return admin.response;

  const [counts, recent] = await Promise.all([
    env.DB.prepare(
      'SELECT product, COUNT(*) AS count FROM waitlist_signups GROUP BY product ORDER BY count DESC, product',
    ).all(),
    env.DB.prepare(
      'SELECT id, product, email, lang, source, created_at FROM waitlist_signups ORDER BY created_at DESC LIMIT 200',
    ).all(),
  ]);

  return json({ counts: counts.results, signups: recent.results });
};
