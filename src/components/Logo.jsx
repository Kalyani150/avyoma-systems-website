import { useId } from 'react';

const base = import.meta.env.BASE_URL;

/**
 * Official Avyoma logo (AVYOMA — BEYOND BOUNDARIES).
 * `light` uses the white version for dark backgrounds.
 */
export default function Logo({ light = false, size = 'md' }) {
  return (
    <img
      className={`avy-logo-img avy-logo-img--${size}`}
      src={`${base}brand/${light ? 'avyoma-logo-light.png' : 'avyoma-logo.png'}`}
      alt="Avyoma — Beyond Boundaries"
      width="900"
      height="199"
    />
  );
}

/** Official BOSS logo artwork (with tagline), shown on a light background. */
export function BossLogoImage({ className = '' }) {
  return (
    <img
      className={`boss-logo-img ${className}`}
      src={`${base}brand/boss-logo.jpg`}
      alt="BOSS — Build. Operate. Scale. Succeed."
      width="1020"
      height="450"
    />
  );
}

/** The split blue ring used as the "O" in BOSS and as the BOSS app icon. */
export function BossRing({ className = '', size }) {
  const id = useId().replace(/:/g, '');
  const r = 36;
  const c = 2 * Math.PI * r;
  const gap = c * 0.045;
  return (
    <svg className={`boss-ring ${className}`} viewBox="0 0 100 100" aria-hidden="true" width={size} height={size}>
      <defs>
        <linearGradient id={`rg${id}`} x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0" stopColor="#7DB6F2" />
          <stop offset="0.45" stopColor="#3F8BEA" />
          <stop offset="1" stopColor="#2456A6" />
        </linearGradient>
      </defs>
      <circle
        cx="50" cy="50" r={r} fill="none" stroke={`url(#rg${id})`} strokeWidth="21"
        strokeDasharray={`${c / 4 - gap} ${gap}`}
        transform="rotate(-32 50 50)"
      />
    </svg>
  );
}

/**
 * BOSS wordmark — heavy "B", ring "O", "SS".
 * variant: 'light' (white letters on dark) | 'dark' (navy letters on light)
 */
export function BossLogo({ variant = 'light', tagline = false, className = '' }) {
  return (
    <span className={`boss-logo boss-logo--${variant} ${className}`}>
      <span className="boss-logo__word" role="img" aria-label="BOSS">
        <span aria-hidden="true">B</span>
        <BossRing />
        <span aria-hidden="true">SS</span>
      </span>
      {tagline && (
        <span className="boss-logo__tagline">Build. Operate. Scale. Succeed.</span>
      )}
    </span>
  );
}

/** Compact BOSS app icon (ring on a navy tile) for small placements. */
export function BossMark({ size = 56 }) {
  return (
    <span className="boss-mark" style={{ width: size, height: size }} aria-hidden="true">
      <BossRing size={Math.round(size * 0.68)} />
    </span>
  );
}
