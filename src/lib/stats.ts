import { getApps, getReleases, type App, type Release } from './apps';

export interface HeatCell {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
  isLatestDay: boolean;
  isFuture: boolean;
}

export interface HeatMonth {
  labelZh: string;
  labelEn: string;
}

export interface AppReleaseCount {
  app: App;
  count: number;
  latest?: Release;
}

export interface RecentReleaseItem {
  app: App;
  release: Release;
}

export interface WorkshopStats {
  totalReleases: number;
  last30Days: number;
  latestDate: string;
  latestDayCount: number;
  firstDate: string;
  spanDays: number;
  heatmap: HeatCell[];
  months: HeatMonth[];
  perApp: AppReleaseCount[];
  maxAppCount: number;
  recent: RecentReleaseItem[];
}

const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function toYmd(d: Date): string {
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function parseYmd(s: string): Date {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

export async function getWorkshopStats(recentLimit = 7): Promise<WorkshopStats> {
  const apps = await getApps();
  const entries = await Promise.all(
    apps.map(async (app) => ({ app, releases: await getReleases(app.id) })),
  );

  const days: Record<string, number> = {};
  const all: RecentReleaseItem[] = [];
  const perApp: AppReleaseCount[] = [];

  for (const { app, releases } of entries) {
    perApp.push({ app, count: releases.length, latest: releases[0] });
    for (const release of releases) {
      const ymd = toYmd(release.date);
      days[ymd] = (days[ymd] ?? 0) + 1;
      all.push({ app, release });
    }
  }

  perApp.sort((a, b) => b.count - a.count || a.app.data.order - b.app.data.order);
  const maxAppCount = Math.max(1, ...perApp.map((p) => p.count));

  all.sort(
    (a, b) =>
      b.release.date.getTime() - a.release.date.getTime() ||
      (b.release.build ?? '').localeCompare(a.release.build ?? '') ||
      a.app.data.order - b.app.data.order,
  );

  const keys = Object.keys(days).sort();
  const totalReleases = all.length;
  const firstDate = keys[0] ?? '2026-08-07';
  const latestDate = keys[keys.length - 1] ?? firstDate;
  const latestDayCount = days[latestDate] ?? 0;

  const anchor = parseYmd(latestDate);
  const first = parseYmd(firstDate);
  const spanDays = Math.max(1, Math.round((anchor.getTime() - first.getTime()) / 86_400_000) + 1);

  // Start on Monday of firstDate's week; end on Sunday of latestDate's week
  const start = new Date(first.getTime());
  start.setUTCDate(start.getUTCDate() - ((start.getUTCDay() + 6) % 7));
  const end = new Date(anchor.getTime());
  end.setUTCDate(end.getUTCDate() + (6 - ((end.getUTCDay() + 6) % 7)));

  const heatmap: HeatCell[] = [];
  const months: HeatMonth[] = [];
  let lastMonth = -1;
  let last30Days = 0;

  for (let d = new Date(start.getTime()); d <= end; d.setUTCDate(d.getUTCDate() + 1)) {
    const ymd = toYmd(d);
    const count = days[ymd] ?? 0;
    const ageDays = (anchor.getTime() - d.getTime()) / 86_400_000;
    if (ageDays >= 0 && ageDays <= 30) last30Days += count;

    const isFuture = d.getTime() > anchor.getTime();
    const level: HeatCell['level'] =
      isFuture || count === 0 ? 0 : count <= 1 ? 1 : count <= 3 ? 2 : count <= 6 ? 3 : 4;

    heatmap.push({
      date: ymd,
      count: isFuture ? 0 : count,
      level,
      isLatestDay: ymd === latestDate,
      isFuture,
    });

    if ((d.getUTCDay() + 6) % 7 === 0) {
      const m = d.getUTCMonth();
      if (m !== lastMonth) {
        months.push({ labelZh: `${m + 1} 月`, labelEn: MONTHS_EN[m] });
        lastMonth = m;
      } else {
        months.push({ labelZh: '', labelEn: '' });
      }
    }
  }

  // Surface the newest release of each recently updated app first so same-day point releases don't hide other updated apps
  const latestPerApp: RecentReleaseItem[] = [];
  const seenApps = new Set<string>();
  const rest: RecentReleaseItem[] = [];
  for (const item of all) {
    if (!seenApps.has(item.app.id)) {
      seenApps.add(item.app.id);
      latestPerApp.push(item);
    } else {
      rest.push(item);
    }
  }
  const recent = [...latestPerApp, ...rest].slice(0, recentLimit);

  return {
    totalReleases,
    last30Days,
    latestDate,
    latestDayCount,
    firstDate,
    spanDays,
    heatmap,
    months,
    perApp,
    maxAppCount,
    recent,
  };
}
