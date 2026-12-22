import { ShieldCheck as IcShield, Layers as IcLayers } from 'lucide-react';
/* Custom, lightweight SVG illustrations (no external images needed). */

export function HeroVisual() {
  return (
    <svg className="hero-visual" viewBox="0 0 560 500" role="img" aria-label="Illustration of connected business systems on an intelligent platform">
      <defs>
        <linearGradient id="hv-core" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7FB3DF" />
          <stop offset="1" stopColor="#0A62A4" />
        </linearGradient>
        <linearGradient id="hv-card" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="rgba(255,255,255,0.14)" />
          <stop offset="1" stopColor="rgba(255,255,255,0.05)" />
        </linearGradient>
        <radialGradient id="hv-glow">
          <stop offset="0" stopColor="#7FB3DF" stopOpacity="0.55" />
          <stop offset="1" stopColor="#7FB3DF" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="280" cy="250" r="210" fill="url(#hv-glow)" />
      <g fill="none" stroke="rgba(127, 179, 223,0.28)">
        <circle cx="280" cy="250" r="190" strokeDasharray="2 8" />
        <circle cx="280" cy="250" r="135" />
        <circle cx="280" cy="250" r="80" strokeDasharray="4 6" />
      </g>

      {/* connections */}
      <g stroke="rgba(127, 179, 223,0.55)" strokeWidth="1.5" fill="none">
        <path d="M280 250 L110 120" />
        <path d="M280 250 L455 110" />
        <path d="M280 250 L470 360" />
        <path d="M280 250 L110 390" />
        <path d="M280 250 L280 60" />
      </g>
      <g fill="#7FB3DF">
        <circle className="pulse" cx="195" cy="185" r="3.5" />
        <circle className="pulse pulse--2" cx="368" cy="180" r="3.5" />
        <circle className="pulse pulse--3" cx="375" cy="305" r="3.5" />
        <circle className="pulse" cx="195" cy="320" r="3.5" />
      </g>

      {/* core */}
      <g className="float">
        <rect x="230" y="200" width="100" height="100" rx="26" fill="url(#hv-core)" />
        <rect x="230" y="200" width="100" height="100" rx="26" fill="none" stroke="rgba(255,255,255,0.35)" />
        <circle cx="280" cy="250" r="26" fill="none" stroke="#fff" strokeWidth="7" strokeDasharray="38 3" transform="rotate(-40 280 250)" />
        <circle cx="280" cy="250" r="6" fill="#fff" />
      </g>

      {/* card: workflow */}
      <g className="float float--slow">
        <rect x="30" y="70" width="170" height="104" rx="16" fill="url(#hv-card)" stroke="rgba(255,255,255,0.18)" />
        <text x="48" y="98" fill="#fff" fontSize="12" fontWeight="600" fontFamily="Inter, sans-serif">Workflow</text>
        <g>
          <circle cx="58" cy="128" r="9" fill="#7FB3DF" />
          <path d="m54 128 3 3 5-6" stroke="#07122E" strokeWidth="2" fill="none" />
          <rect x="74" y="123" width="70" height="8" rx="4" fill="rgba(255,255,255,0.4)" />
          <circle cx="58" cy="154" r="9" fill="none" stroke="#7FB3DF" strokeWidth="2" />
          <rect x="74" y="149" width="95" height="8" rx="4" fill="rgba(255,255,255,0.22)" />
        </g>
      </g>

      {/* card: analytics */}
      <g className="float">
        <rect x="380" y="52" width="160" height="120" rx="16" fill="url(#hv-card)" stroke="rgba(255,255,255,0.18)" />
        <text x="398" y="80" fill="#fff" fontSize="12" fontWeight="600" fontFamily="Inter, sans-serif">Insights</text>
        <g fill="#7FB3DF">
          <rect x="400" y="128" width="14" height="28" rx="3" opacity="0.5" />
          <rect x="422" y="114" width="14" height="42" rx="3" opacity="0.7" />
          <rect x="444" y="120" width="14" height="36" rx="3" opacity="0.6" />
          <rect x="466" y="100" width="14" height="56" rx="3" />
          <rect x="488" y="92" width="14" height="64" rx="3" fill="#fff" />
        </g>
      </g>

      {/* card: modules */}
      <g className="float float--slow">
        <rect x="390" y="320" width="150" height="100" rx="16" fill="url(#hv-card)" stroke="rgba(255,255,255,0.18)" />
        <text x="408" y="348" fill="#fff" fontSize="12" fontWeight="600" fontFamily="Inter, sans-serif">Integrated</text>
        <g>
          <rect x="408" y="362" width="34" height="34" rx="8" fill="#0A62A4" />
          <rect x="448" y="362" width="34" height="34" rx="8" fill="#7FB3DF" opacity="0.7" />
          <rect x="488" y="362" width="34" height="34" rx="8" fill="rgba(255,255,255,0.25)" />
        </g>
      </g>

      {/* card: secure */}
      <g className="float">
        <rect x="24" y="340" width="168" height="90" rx="16" fill="url(#hv-card)" stroke="rgba(255,255,255,0.18)" />
        <path d="M58 366 l18 7 v12 c0 11 -8 18 -18 21 c-10 -3 -18 -10 -18 -21 v-12z" fill="none" stroke="#7FB3DF" strokeWidth="2.2" />
        <path d="m51 386 5 5 9 -10" stroke="#fff" strokeWidth="2.2" fill="none" />
        <text x="90" y="378" fill="#fff" fontSize="12" fontWeight="600" fontFamily="Inter, sans-serif">Secure</text>
        <rect x="90" y="390" width="78" height="7" rx="3.5" fill="rgba(255,255,255,0.25)" />
      </g>

      <circle cx="280" cy="60" r="16" fill="#07122E" stroke="#7FB3DF" strokeWidth="2" />
      <circle cx="280" cy="60" r="5" fill="#7FB3DF" />
    </svg>
  );
}

export function OrgVisual() {
  return (
    <svg className="org-visual" viewBox="0 0 480 400" role="img" aria-label="Illustration of departments connected through one organization">
      <defs>
        <linearGradient id="ov-a" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0A62A4" />
          <stop offset="1" stopColor="#7FB3DF" />
        </linearGradient>
      </defs>
      <rect x="10" y="10" width="460" height="380" rx="28" fill="#F1F5FA" />
      <g stroke="#C9D6EE" strokeWidth="2" fill="none">
        <path d="M240 118 V170 M120 170 H360 M120 170 V210 M240 170 V210 M360 170 V210" />
        <path d="M120 270 V300 H360 V270 M240 270 V300" strokeDasharray="5 6" />
      </g>
      <g>
        <rect x="170" y="50" width="140" height="68" rx="16" fill="#07122E" />
        <circle cx="200" cy="84" r="14" fill="url(#ov-a)" />
        <rect x="222" y="74" width="66" height="8" rx="4" fill="rgba(255,255,255,0.8)" />
        <rect x="222" y="88" width="44" height="7" rx="3.5" fill="rgba(255,255,255,0.35)" />
      </g>
      {[60, 180, 300].map((x, i) => (
        <g key={x}>
          <rect x={x} y="210" width="120" height="60" rx="14" fill="#fff" stroke="#DCE5F5" />
          <rect x={x + 16} y="226" width="28" height="28" rx="8" fill={i === 1 ? 'url(#ov-a)' : '#E4ECFA'} />
          <rect x={x + 54} y="230" width="50" height="7" rx="3.5" fill="#9FB4D8" />
          <rect x={x + 54} y="243" width="34" height="7" rx="3.5" fill="#D3DEF1" />
        </g>
      ))}
      <rect x="150" y="300" width="180" height="56" rx="14" fill="#fff" stroke="#DCE5F5" />
      <g fill="#7FB3DF">
        <rect x="170" y="334" width="10" height="10" rx="2" opacity="0.5" />
        <rect x="186" y="326" width="10" height="18" rx="2" opacity="0.7" />
        <rect x="202" y="318" width="10" height="26" rx="2" />
      </g>
      <rect x="226" y="320" width="84" height="7" rx="3.5" fill="#9FB4D8" />
      <rect x="226" y="334" width="60" height="7" rx="3.5" fill="#D3DEF1" />
      <circle cx="420" cy="70" r="26" fill="none" stroke="#7FB3DF" strokeDasharray="3 5" />
      <circle cx="60" cy="110" r="16" fill="none" stroke="#0A62A4" opacity="0.4" />
    </svg>
  );
}

/** BOSS: one core, every module connected — conveys an integrated platform. */
export function PlatformHub({ labels }) {
  const n = labels.length;
  const cx = 300, cy = 260, r = 200;
  return (
    <svg className="platform-hub" viewBox="0 0 600 520" role="img" aria-label="BOSS platform core connected to all business modules">
      <defs>
        <linearGradient id="ph-core" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7FB3DF" />
          <stop offset="1" stopColor="#0A62A4" />
        </linearGradient>
        <radialGradient id="ph-glow">
          <stop offset="0" stopColor="#7FB3DF" stopOpacity="0.45" />
          <stop offset="1" stopColor="#7FB3DF" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={cx} cy={cy} r="170" fill="url(#ph-glow)" />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(127, 179, 223,0.25)" strokeDasharray="3 7" />
      <circle cx={cx} cy={cy} r="120" fill="none" stroke="rgba(127, 179, 223,0.2)" />
      {labels.map((label, i) => {
        const a = (i / n) * Math.PI * 2 - Math.PI / 2 + (n > 10 ? 0.5417 * (Math.PI * 2 / n) : 0);
        const many = n > 10;
        const rr = many ? (i % 2 ? 135 : 255) : r; // layout solved for zero label overlap
        const x = cx + Math.cos(a) * rr * (many ? 1 : 0.92);
        const y = cy + Math.sin(a) * rr * (many ? 0.94 : 0.9);
        const w = Math.max(n > 10 ? 74 : 90, label.length * (n > 10 ? 7.2 : 8.6) + 30);
        return (
          <g key={label}>
            <line x1={cx} y1={cy} x2={x} y2={y} stroke="rgba(127, 179, 223,0.45)" strokeWidth="1.3" />
            <g className={`float ${i % 2 ? 'float--slow' : ''}`}>
              <rect x={x - w / 2} y={y - 16} width={w} height="32" rx="16" fill="rgba(7, 18, 46,0.92)" stroke="rgba(127, 179, 223,0.6)" />
              <circle cx={x - w / 2 + 14} cy={y} r="4" fill="#7FB3DF" />
              <text x={x - w / 2 + 24} y={y + 4.5} fill="#fff" fontSize={n > 10 ? 12 : 14} fontWeight="600" fontFamily="Inter, sans-serif">{label}</text>
            </g>
          </g>
        );
      })}
      <g>
        <circle cx={cx} cy={cy} r="62" fill="#07122E" stroke="rgba(127, 179, 223,0.7)" strokeWidth="2" />
        <circle cx={cx} cy={cy} r="48" fill="url(#ph-core)" />
        <text x={cx} y={cy + 7} textAnchor="middle" fill="#fff" fontSize="21" fontWeight="800" letterSpacing="1.5" fontFamily="'Plus Jakarta Sans', Inter, sans-serif">BOSS</text>
      </g>
    </svg>
  );
}

/** Small abstract visual per BOSS module (illustrative only — not a real UI). */
export function ModuleVisual({ type }) {
  const c1 = '#0A62A4', c2 = '#7FB3DF', c3 = '#D6E3F7';
  const body = {
    vendors: (
      <>
        <path d="M40 32 L80 18 M40 32 L80 46 M40 32 L120 32" stroke={c3} strokeWidth="2" />
        <circle cx="40" cy="32" r="12" fill={c1} />
        <circle cx="80" cy="18" r="9" fill={c2} />
        <circle cx="80" cy="46" r="9" fill={c2} opacity="0.6" />
        <circle cx="120" cy="32" r="9" fill={c3} />
      </>
    ),
    workspace: (
      <>
        <rect x="24" y="10" width="78" height="44" rx="8" fill={c3} />
        <rect x="58" y="20" width="78" height="40" rx="8" fill="#fff" stroke={c2} strokeWidth="1.5" />
        <rect x="68" y="30" width="40" height="5" rx="2.5" fill={c1} />
        <rect x="68" y="40" width="56" height="5" rx="2.5" fill={c3} />
      </>
    ),
    vault: (
      <>
        <rect x="42" y="8" width="44" height="52" rx="6" fill={c3} />
        <rect x="52" y="4" width="44" height="52" rx="6" fill="#fff" stroke={c2} strokeWidth="1.5" />
        <rect x="60" y="16" width="26" height="4" rx="2" fill={c3} />
        <rect x="60" y="24" width="20" height="4" rx="2" fill={c3} />
        <rect x="96" y="30" width="30" height="26" rx="6" fill={c1} />
        <path d="M103 30 v-6 a8 8 0 0 1 16 0 v6" stroke={c1} strokeWidth="3" fill="none" />
        <circle cx="111" cy="43" r="3.5" fill="#fff" />
      </>
    ),
    inventory: (
      <>
        <rect x="34" y="34" width="30" height="24" rx="4" fill={c1} />
        <rect x="68" y="34" width="30" height="24" rx="4" fill={c2} />
        <rect x="51" y="8" width="30" height="24" rx="4" fill={c2} opacity="0.6" />
        <path d="M104 46 h26 m-8 -7 l8 7 -8 7" stroke={c1} strokeWidth="2.5" fill="none" />
      </>
    ),
    import: (
      <>
        <rect x="20" y="12" width="30" height="16" rx="4" fill={c3} />
        <rect x="20" y="36" width="30" height="16" rx="4" fill={c3} />
        <path d="M54 20 Q75 20 84 30 M54 44 Q75 44 84 34" stroke={c2} strokeWidth="2" fill="none" />
        <ellipse cx="110" cy="16" rx="22" ry="7" fill={c2} />
        <path d="M88 16 v32 a22 7 0 0 0 44 0 v-32" fill={c1} />
        <ellipse cx="110" cy="16" rx="22" ry="7" fill={c2} />
      </>
    ),
    finance: (
      <>
        <path d="M18 54 H140" stroke={c3} strokeWidth="2" />
        <path d="M22 46 L50 36 L74 42 L100 22 L136 14" stroke={c1} strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M22 46 L50 36 L74 42 L100 22 L136 14 V54 H22Z" fill={c2} opacity="0.15" />
        <circle cx="100" cy="22" r="4.5" fill={c2} />
      </>
    ),
    procurement: (
      <>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <circle cx={34 + i * 46} cy="32" r="12" fill={i < 2 ? c1 : '#fff'} stroke={c1} strokeWidth="2" />
            {i < 2 && <path d={`M${28 + i * 46} 32 l4 4 8 -8`} stroke="#fff" strokeWidth="2.2" fill="none" />}
            {i < 2 && <path d={`M${47 + i * 46} 32 h20`} stroke={c2} strokeWidth="2" strokeDasharray="3 3" />}
          </g>
        ))}
      </>
    ),
    hr: (
      <>
        <path d="M79 22 V32 H40 V40 M79 32 H118 V40 M79 32 V40" stroke={c3} strokeWidth="2" fill="none" />
        <circle cx="79" cy="13" r="9" fill={c1} />
        <circle cx="40" cy="48" r="8" fill={c2} />
        <circle cx="79" cy="48" r="8" fill={c2} />
        <circle cx="118" cy="48" r="8" fill={c2} opacity="0.6" />
      </>
    ),
    projects: (
      <>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={22 + i * 40} y="8" width="34" height="50" rx="6" fill="#F1F5FA" />
            <rect x={26 + i * 40} y="13" width="26" height="12" rx="3" fill={i === 2 ? c2 : c1} opacity={i === 0 ? 0.5 : 1} />
            {i < 2 && <rect x={26 + i * 40} y="29" width="26" height="12" rx="3" fill={c3} />}
          </g>
        ))}
      </>
    ),
    reports: (
      <>
        <circle cx="46" cy="32" r="20" fill="none" stroke={c3} strokeWidth="9" />
        <circle cx="46" cy="32" r="20" fill="none" stroke={c1} strokeWidth="9" strokeDasharray="78 200" transform="rotate(-90 46 32)" />
        <circle cx="46" cy="32" r="20" fill="none" stroke={c2} strokeWidth="9" strokeDasharray="30 200" strokeDashoffset="-80" transform="rotate(-90 46 32)" />
        <rect x="86" y="36" width="10" height="20" rx="2" fill={c3} />
        <rect x="102" y="24" width="10" height="32" rx="2" fill={c2} />
        <rect x="118" y="12" width="10" height="44" rx="2" fill={c1} />
      </>
    ),
    org: (
      <>
        <rect x="58" y="6" width="42" height="16" rx="5" fill={c1} />
        <path d="M79 22 V30 H34 V38 M79 30 H124 V38 M79 30 V38" stroke={c3} strokeWidth="2" fill="none" />
        <rect x="16" y="38" width="36" height="16" rx="5" fill={c2} />
        <rect x="61" y="38" width="36" height="16" rx="5" fill={c2} opacity="0.7" />
        <rect x="106" y="38" width="36" height="16" rx="5" fill={c3} />
      </>
    ),
    crm: (
      <>
        <path d="M30 10 H128 L112 26 H46Z" fill={c3} />
        <path d="M46 30 H112 L100 42 H58Z" fill={c2} />
        <path d="M58 46 H100 L92 56 H66Z" fill={c1} />
        <circle cx="134" cy="50" r="7" fill={c1} />
        <path d="m130 50 3 3 5-6" stroke="#fff" strokeWidth="1.8" fill="none" />
      </>
    ),
    ai: (
      <>
        {[[30, 12], [30, 52], [128, 12], [128, 52], [79, 4], [79, 60]].map(([x, y], i) => (
          <g key={i}>
            <line x1="79" y1="32" x2={x} y2={y} stroke={c3} strokeWidth="1.6" />
            <circle cx={x} cy={y} r="4.5" fill={i % 2 ? c2 : c3} />
          </g>
        ))}
        <circle cx="79" cy="32" r="14" fill={c1} />
        <text x="79" y="37" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff" fontFamily="Montserrat, Inter, sans-serif">AI</text>
      </>
    ),
    product: (
      <>
        <path d="M44 20 L66 10 L88 20 L66 30Z" fill={c2} />
        <path d="M44 20 V44 L66 54 V30Z" fill={c1} />
        <path d="M88 20 V44 L66 54 V30Z" fill={c2} opacity="0.6" />
        <rect x="100" y="14" width="36" height="6" rx="3" fill={c1} />
        <rect x="100" y="26" width="28" height="6" rx="3" fill={c3} />
        <rect x="100" y="38" width="32" height="6" rx="3" fill={c3} />
      </>
    ),
    tender: (
      <>
        <rect x="26" y="6" width="44" height="52" rx="6" fill="#fff" stroke={c2} strokeWidth="1.5" />
        <rect x="34" y="16" width="28" height="4" rx="2" fill={c1} />
        <rect x="34" y="26" width="22" height="4" rx="2" fill={c3} />
        <rect x="34" y="34" width="26" height="4" rx="2" fill={c3} />
        <path d="M80 32 H104" stroke={c2} strokeWidth="2" strokeDasharray="3 3" />
        <circle cx="120" cy="32" r="16" fill={c1} />
        <path d="M113 26 h14 v4 a7 7 0 0 1 -14 0z M120 37 v6 M115 44 h10" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />
      </>
    ),
    compliance: (
      <>
        <path d="M62 6 l22 8 v14 c0 14 -10 22 -22 26 c-12 -4 -22 -12 -22 -26 v-14z" fill={c1} />
        <path d="m53 30 6 6 12 -13" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
        {[14, 30, 46].map((y, i) => (
          <g key={y}>
            <rect x="98" y={y - 4} width="8" height="8" rx="2" fill={i < 2 ? c2 : c3} />
            <rect x="112" y={y - 3} width={i === 1 ? 20 : 26} height="6" rx="3" fill={c3} />
          </g>
        ))}
      </>
    ),
    manufacturing: (
      <>
        <path d="M18 56 V30 L38 40 V30 L58 40 V30 L78 40 V18 H92 V56Z" fill={c1} />
        <rect x="26" y="44" width="8" height="8" rx="1.5" fill={c2} />
        <rect x="44" y="44" width="8" height="8" rx="1.5" fill={c2} />
        <rect x="62" y="44" width="8" height="8" rx="1.5" fill={c2} />
        <circle cx="122" cy="34" r="15" fill="none" stroke={c2} strokeWidth="6" strokeDasharray="6 4" />
        <circle cx="122" cy="34" r="5" fill={c1} />
      </>
    ),
    quality: (
      <>
        <circle cx="56" cy="30" r="17" fill="none" stroke={c1} strokeWidth="5" />
        <path d="M68 42 L84 58" stroke={c1} strokeWidth="6" strokeLinecap="round" />
        <path d="m48 30 6 6 10 -11" stroke={c2} strokeWidth="3" fill="none" strokeLinecap="round" />
        <rect x="98" y="12" width="38" height="12" rx="6" fill={c3} />
        <rect x="98" y="12" width="30" height="12" rx="6" fill={c2} />
        <rect x="98" y="32" width="38" height="12" rx="6" fill={c3} />
        <rect x="98" y="32" width="20" height="12" rx="6" fill={c1} />
      </>
    ),
  }[type];
  return (
    <svg className="module-visual" viewBox="0 0 158 64" aria-hidden="true">
      {body}
    </svg>
  );
}

/* ===================================================================
   CompanyVisual — professional workspace illustration for the Home
   cover: a desktop with a clean operations view, a phone, and two
   capability tags. Generic UI (no product name, no figures).
   =================================================================== */
const area = 'M150 300 L150 262 C175 255 190 232 215 236 S255 258 280 240 S320 205 345 214 S365 198 372 192 L372 300 Z';
const line = 'M150 262 C175 255 190 232 215 236 S255 258 280 240 S320 205 345 214 S365 198 372 192';
const bars = [44, 62, 38, 70, 54, 82, 66];

export function CompanyVisual() {
  return (
    <div className="company-visual" role="img" aria-label="Business software shown on a desktop and a phone">
      <svg viewBox="0 0 600 520" aria-hidden="true" focusable="false">
        <defs>
          <radialGradient id="pvGlow" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#2BA8F2" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#2BA8F2" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="pvArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0A62A4" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#0A62A4" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="pvBar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2BA8F2" />
            <stop offset="100%" stopColor="#0A62A4" />
          </linearGradient>
          <linearGradient id="pvStand" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c9d6e8" />
            <stop offset="100%" stopColor="#8ea3c2" />
          </linearGradient>
          <filter id="pvShadow" x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="0" dy="22" stdDeviation="20" floodColor="#020817" floodOpacity="0.55" />
          </filter>
          <clipPath id="pvScreen"><rect x="24" y="44" width="512" height="332" rx="12" /></clipPath>
        </defs>

        <ellipse cx="300" cy="250" rx="300" ry="240" fill="url(#pvGlow)" />

        {/* Monitor stand */}
        <path d="M255 396 L345 396 L356 448 L244 448 Z" fill="url(#pvStand)" />
        <rect x="200" y="446" width="200" height="12" rx="6" fill="#b6c5da" />

        {/* Monitor */}
        <g filter="url(#pvShadow)">
          <rect x="16" y="36" width="528" height="364" rx="18" fill="#0b1633" />
        </g>
        <g clipPath="url(#pvScreen)">
          <rect x="24" y="44" width="512" height="332" fill="#F4F7FB" />
          {/* window bar */}
          <rect x="24" y="44" width="512" height="28" fill="#E6EDF6" />
          <circle cx="40" cy="58" r="4" fill="#f87171" /><circle cx="53" cy="58" r="4" fill="#fbbf24" /><circle cx="66" cy="58" r="4" fill="#34d399" />
          <rect x="200" y="51" width="160" height="14" rx="7" fill="#fff" />
          {/* sidebar */}
          <rect x="24" y="72" width="100" height="304" fill="#07122E" />
          <rect x="38" y="88" width="22" height="22" rx="6" fill="url(#pvBar)" />
          <rect x="66" y="94" width="44" height="8" rx="4" fill="#5b7bb0" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i}>
              <rect x="34" y={130 + i * 30} width="80" height="22" rx="6" fill={i === 0 ? '#0A62A4' : 'transparent'} />
              <rect x="42" y={137 + i * 30} width="8" height="8" rx="2" fill={i === 0 ? '#fff' : '#3d5a8a'} />
              <rect x="56" y={138 + i * 30} width={i === 0 ? 46 : 34 + (i % 3) * 8} height="6" rx="3" fill={i === 0 ? '#fff' : '#3d5a8a'} />
            </g>
          ))}
          {/* heading */}
          <text x="140" y="98" fontSize="13" fontWeight="700" fill="#0B1530" fontFamily="Plus Jakarta Sans, Inter, sans-serif">Operations overview</text>
          <rect x="140" y="106" width="110" height="6" rx="3" fill="#c9d4e4" />
          <rect x="452" y="86" width="70" height="22" rx="11" fill="#0A62A4" />
          <rect x="466" y="94" width="42" height="6" rx="3" fill="#fff" />
          {/* KPI tiles */}
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x={140 + i * 96} y="124" width="88" height="56" rx="10" fill="#fff" stroke="#e3e9f2" />
              <rect x={150 + i * 96} y="135" width="36" height="6" rx="3" fill="#a9b6ca" />
              <rect x={150 + i * 96} y="149" width={30 + ((i * 13) % 20)} height="11" rx="4" fill="#0B1530" />
              <rect x={150 + i * 96} y="166" width="68" height="5" rx="2.5" fill="#e3e9f2" />
              <rect x={150 + i * 96} y="166" width={34 + ((i * 17) % 30)} height="5" rx="2.5" fill={i % 2 ? '#2BA8F2' : '#0A62A4'} />
            </g>
          ))}
          {/* area chart panel */}
          <rect x="140" y="192" width="244" height="120" rx="10" fill="#fff" stroke="#e3e9f2" />
          <rect x="150" y="202" width="60" height="6" rx="3" fill="#a9b6ca" />
          {[230, 254, 278].map((y) => <line key={y} x1="150" x2="372" y1={y + 22} y2={y + 22} stroke="#eef2f8" />)}
          <path d={area} fill="url(#pvArea)" />
          <path d={line} fill="none" stroke="#0A62A4" strokeWidth="2.5" strokeLinecap="round" className="pv-line" />
          <circle cx="345" cy="214" r="4.5" fill="#fff" stroke="#0A62A4" strokeWidth="2.5" />
          {/* bar panel */}
          <rect x="392" y="192" width="132" height="120" rx="10" fill="#fff" stroke="#e3e9f2" />
          <rect x="402" y="202" width="48" height="6" rx="3" fill="#a9b6ca" />
          {bars.map((h, i) => (
            <rect key={i} className="pv-bar" style={{ animationDelay: `${i * 0.08}s` }} x={404 + i * 16} y={300 - h} width="9" height={h} rx="3" fill={i === 5 ? 'url(#pvBar)' : '#cfe0f3'} />
          ))}
          {/* table rows */}
          <rect x="140" y="320" width="384" height="56" rx="10" fill="#fff" stroke="#e3e9f2" />
          {[0, 1].map((i) => (
            <g key={i}>
              <circle cx="156" cy={336 + i * 22} r="6" fill={i ? '#e0edf9' : '#d8f3ea'} />
              <rect x="170" y={333 + i * 22} width={90 - i * 14} height="6" rx="3" fill="#56627A" opacity="0.55" />
              <rect x="300" y={333 + i * 22} width="60" height="6" rx="3" fill="#c9d4e4" />
              <rect x="440" y={330 + i * 22} width="46" height="12" rx="6" fill={i ? '#e0edf9' : '#d8f3ea'} />
            </g>
          ))}
        </g>

        {/* Phone */}
        <g filter="url(#pvShadow)">
          <rect x="452" y="228" width="132" height="252" rx="22" fill="#07122E" />
        </g>
        <rect x="459" y="235" width="118" height="238" rx="16" fill="#fff" />
        <rect x="500" y="241" width="36" height="6" rx="3" fill="#07122E" />
        <rect x="470" y="260" width="58" height="7" rx="3.5" fill="#0B1530" />
        <rect x="470" y="272" width="40" height="5" rx="2.5" fill="#a9b6ca" />
        <circle cx="518" cy="322" r="30" fill="none" stroke="#e3e9f2" strokeWidth="8" />
        <circle cx="518" cy="322" r="30" fill="none" stroke="url(#pvBar)" strokeWidth="8" strokeLinecap="round"
          strokeDasharray="188.5" strokeDashoffset="47" transform="rotate(-90 518 322)" className="pv-ring" />
        <rect x="506" y="318" width="24" height="8" rx="4" fill="#0B1530" />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x="468" y={370 + i * 32} width="100" height="26" rx="8" fill="#F4F7FB" />
            <circle cx="481" cy={383 + i * 32} r="6" fill={i < 2 ? '#0A62A4' : '#cfe0f3'} />
            {i < 2 && <path d={`M478 ${383 + i * 32} l2.2 2.2 4-4.4`} fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />}
            <rect x="493" y={379 + i * 32} width={58 - i * 10} height="6" rx="3" fill="#8a97ad" />
          </g>
        ))}
      </svg>

      <div className="cv-card cv-card--tl"><span><IcShield size={18} /></span>Secure &amp; Reliable</div>
      <div className="cv-card cv-card--bl"><span><IcLayers size={18} /></span>Integrated Operations</div>
    </div>
  );
}
