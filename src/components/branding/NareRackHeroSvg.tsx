import { THEME } from '../../constants/theme';

interface NareRackHeroSvgProps {
  className?: string;
}

export function NareRackHeroSvg({ className = 'w-64 h-64' }: NareRackHeroSvgProps) {
  return (
    <svg viewBox="0 0 280 265" className={className} fill="none">
      <ellipse cx="140" cy="246" rx="100" ry="11" fill="#2D241E" fillOpacity="0.09" />
      {[56, 120, 184].map((y, idx) => (
        <g key={idx}>
          <path
            d={`M56 ${y} C92 ${y + 18}, 118 ${y - 14}, 152 ${y + 4} C184 ${y + 20}, 204 ${y - 6}, 224 ${y} L224 ${y + 26} C204 ${y + 20}, 184 ${y + 46}, 152 ${y + 30} C118 ${y + 12}, 92 ${y + 44}, 56 ${y + 26} Z`}
            fill={THEME.olive}
            stroke={THEME.ink}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path
            d={`M58 ${y - 6} L222 ${y - 6} L222 ${y} L58 ${y} Z`}
            fill={THEME.oliveDark}
            stroke={THEME.ink}
            strokeWidth="2.2"
          />
        </g>
      ))}
      <path
        d="M42 24 C58 24, 66 38, 66 54 C66 70, 58 82, 58 100 C58 118, 66 128, 66 146 C66 164, 58 174, 58 192 C58 208, 65 222, 42 222 C24 222, 18 208, 18 192 C18 174, 26 164, 26 146 C26 128, 18 118, 18 100 C18 82, 26 70, 26 54 C26 38, 26 24, 42 24 Z"
        fill={THEME.birch}
        stroke={THEME.ink}
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path
        d="M238 24 C254 24, 262 38, 262 54 C262 70, 254 82, 254 100 C254 118, 262 128, 262 146 C262 164, 254 174, 254 192 C254 208, 261 222, 238 222 C220 222, 214 208, 214 192 C214 174, 222 164, 222 146 C222 128, 214 118, 214 100 C214 82, 222 70, 222 54 C222 38, 222 24, 238 24 Z"
        fill={THEME.birch}
        stroke={THEME.ink}
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      {[64, 128, 192].map((y, i) => (
        <g key={i}>
          <rect x="28" y={y} width="28" height="10" rx="5" fill={THEME.terracotta} stroke={THEME.ink} strokeWidth="2.4" />
          <rect x="224" y={y} width="28" height="10" rx="5" fill={THEME.terracotta} stroke={THEME.ink} strokeWidth="2.4" />
        </g>
      ))}
      <circle cx="32" cy="234" r="10.5" fill={THEME.terracotta} stroke={THEME.ink} strokeWidth="2.8" />
      <circle cx="54" cy="238" r="10.5" fill={THEME.terracotta} stroke={THEME.ink} strokeWidth="2.8" />
      <circle cx="226" cy="234" r="10.5" fill={THEME.terracotta} stroke={THEME.ink} strokeWidth="2.8" />
      <circle cx="248" cy="238" r="10.5" fill={THEME.terracotta} stroke={THEME.ink} strokeWidth="2.8" />
    </svg>
  );
}
