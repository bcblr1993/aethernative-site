import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createD1 } from './d1';
import { onRequestPost as waitlistPost } from '../../functions/api/waitlist';
import { onRequestGet as adminWaitlistGet } from '../../functions/api/admin/waitlist';
import { onRequest as download } from '../../functions/api/download/[app]/[version]';
import { onRequestGet as adminDownloads } from '../../functions/api/admin/downloads';
import { createSession, upsertUser } from '../../functions/_lib/session';

const target = 'https://github.com/bcblr1993/AetherRoute/releases/download/v4.0.2/AetherRoute.dmg';
let env: any;
let pending: Promise<unknown>[];

beforeEach(() => {
  pending = [];
  env = {
    DB: createD1(),
    ASSETS: { fetch: vi.fn(async () => new Response(JSON.stringify({ aetherroute: { '4.0.2': target } }))) },
  };
});

async function cookie(admin: boolean) {
  const user = await upsertUser(env.DB, { provider: 'google', id: 'wl-test', name: 'Test', email: null, avatarUrl: null });
  if (admin) env.DB.raw.prepare('UPDATE users SET is_admin = 1 WHERE id = ?').run(user.id);
  return (await createSession(env.DB, user.id, 'test')).map((c) => c.split(';')[0]).join('; ');
}

describe('waitlist API', () => {
  it('accepts valid signups, deduplicates repeats, and rejects invalid inputs or cross-origin posts', async () => {
    const post = (body: unknown, origin = 'https://aethernative.com') =>
      waitlistPost({
        request: new Request('https://aethernative.com/api/waitlist', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Origin: origin },
          body: JSON.stringify(body),
        }),
        env,
      } as any);

    const badOrigin = await post({ product: 'aetherroute-ios', email: 'a@example.com' }, 'https://evil.example');
    expect(badOrigin.status).toBe(403);

    const badProd = await post({ product: 'unknown-app', email: 'a@example.com' });
    expect(badProd.status).toBe(400);

    const badEmail = await post({ product: 'aetherroute-ios', email: 'not-an-email' });
    expect(badEmail.status).toBe(400);

    const first = await post({ product: 'aetherroute-ios', email: 'User@Example.com', lang: 'en', source: 'hackernews' });
    expect(first.status).toBe(201);
    expect(await first.json()).toEqual({ ok: true, alreadyJoined: false, product: 'aetherroute-ios' });

    const second = await post({ product: 'aetherroute-ios', email: 'user@example.com', lang: 'en' });
    expect(second.status).toBe(200);
    expect(await second.json()).toEqual({ ok: true, alreadyJoined: true, product: 'aetherroute-ios' });

    // Non-admin blocked; admin can read aggregates & signups
    const nonAdmin = await adminWaitlistGet({
      env,
      request: new Request('https://aethernative.com/api/admin/waitlist', { headers: { Cookie: await cookie(false) } }),
    } as any);
    expect(nonAdmin.status).toBe(403);

    const adminRes = await adminWaitlistGet({
      env,
      request: new Request('https://aethernative.com/api/admin/waitlist', { headers: { Cookie: await cookie(true) } }),
    } as any);
    expect(adminRes.status).toBe(200);
    const data = await adminRes.json();
    expect(data.counts).toEqual([{ product: 'aetherroute-ios', count: 1 }]);
    expect(data.signups[0].email).toBe('user@example.com');
    expect(data.signups[0].source).toBe('hackernews');
  });
});

describe('aggregate download source attribution', () => {
  it('records sanitized utm/src aggregates without storing PII and ignores invalid source strings', async () => {
    const req = (query: string) =>
      new Request(`https://aethernative.com/api/download/aetherroute/4.0.2${query}`, {
        method: 'GET',
        headers: {
          'User-Agent': 'Mozilla/5.0 Safari/604.1',
          'Accept-Language': 'en-US,en;q=0.9',
          'Sec-Fetch-Mode': 'navigate',
          'Sec-Fetch-Dest': 'document',
        },
      });

    await download({ request: req('?src=Show_HN'), env, params: { app: 'aetherroute', version: '4.0.2' }, waitUntil: (p: Promise<unknown>) => pending.push(p) } as any);
    await download({ request: req('?utm_source=show_hn'), env, params: { app: 'aetherroute', version: '4.0.2' }, waitUntil: (p: Promise<unknown>) => pending.push(p) } as any);
    await download({ request: req('?src=bad/source;drop'), env, params: { app: 'aetherroute', version: '4.0.2' }, waitUntil: (p: Promise<unknown>) => pending.push(p) } as any);
    await Promise.all(pending);

    const adminRes = await adminDownloads({
      env,
      request: new Request('https://aethernative.com/api/admin/downloads', { headers: { Cookie: await cookie(true) } }),
    } as any);
    const report = await adminRes.json();
    expect(report.sources).toEqual([{ source: 'show_hn', app_id: 'aetherroute', requests: 2 }]);
  });
});
