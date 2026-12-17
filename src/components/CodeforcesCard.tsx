import { useEffect, useState } from 'react';
import { identity } from '../data/content';

interface Stats {
  rating: number;
  rank: string;
  maxRating: number;
}

const CACHE_KEY = 'cf-stats';
const title = (s: string) => s.replace(/\b\w/g, (c) => c.toUpperCase());

/** Live Codeforces rating from the public API, cached for the browser session. */
export function CodeforcesCard() {
  const { handle, url } = identity.codeforces;
  const [stats, setStats] = useState<Stats | null>(() => {
    try {
      return JSON.parse(sessionStorage.getItem(CACHE_KEY) ?? 'null');
    } catch {
      return null;
    }
  });
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (stats) return;
    const controller = new AbortController();
    fetch(`https://codeforces.com/api/user.info?handles=${handle}`, { signal: controller.signal })
      .then((r) => r.json())
      .then((data) => {
        const user = data?.result?.[0];
        if (data?.status !== 'OK' || typeof user?.rating !== 'number') throw new Error('No rating');
        const next = { rating: user.rating, rank: user.rank, maxRating: user.maxRating };
        sessionStorage.setItem(CACHE_KEY, JSON.stringify(next));
        setStats(next);
      })
      .catch((e) => e.name !== 'AbortError' && setFailed(true));
    return () => controller.abort();
  }, [handle, stats]);

  return (
    <li className="card card-interactive relative flex items-baseline justify-between gap-gutter-md overflow-hidden p-gutter-md md:flex-col md:justify-start md:gap-gutter-xs md:p-gutter-lg">
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary to-transparent"
      />
      <p className="flex items-baseline gap-gutter-sm font-headline text-title-lg text-primary tabular-nums md:text-headline-md">
        {stats ? stats.rating : failed ? 'Codeforces' : '····'}
        {stats && (
          <span className="flex items-center gap-1 font-label text-label-sm text-on-surface-variant">
            <span aria-hidden="true" className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            live
          </span>
        )}
      </p>
      <p
        className="text-right text-body-sm text-on-surface-variant md:text-left"
        aria-live="polite"
      >
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-outline underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
        >
          Codeforces
        </a>
        {stats
          ? ` rating · ${title(stats.rank)}, max ${stats.maxRating}`
          : failed
            ? ' profile'
            : ' rating loading'}
      </p>
    </li>
  );
}
