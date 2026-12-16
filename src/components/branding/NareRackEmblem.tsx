import { THEME } from '../../constants/theme';

interface NareRackEmblemProps {
  className?: string;
}

export function NareRackEmblem({ className = 'w-9 h-9' }: NareRackEmblemProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" aria-label="Nare Rack Logo">
      {[13.5, 23, 32.5].map((y, idx) => (
        <path
          key={idx}
          d={`M12 ${y}C16 ${y + 2.5} 20 ${y - 2} 24 ${y}C28 ${y + 2} 32 ${y - 2} 36 ${y}V${y + 4.5}C32 ${y + 2.5} 28 ${y + 6.5} 24 ${y + 4.5}C20 ${y + 2.5} 16 ${y + 7} 12 ${y + 4.5}V${y}Z`}
          fill={THEME.olive}
          stroke={THEME.ink}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
      ))}
      <path
        d="M9.5 7C12.2 7 13.5 9.2 13.5 12C13.5 14.8 12.2 17 12.2 20C12.2 23 13.5 24.5 13.5 27.5C13.5 30.5 12.2 32 12.2 35C12.2 37.5 13.2 40 9.5 40C6.5 40 5.5 37.5 5.5 35C5.5 32 6.8 30.5 6.8 27.5C6.8 24.5 5.5 23 5.5 20C5.5 17 6.8 14.8 6.8 12C6.8 9.2 6.8 7 9.5 7Z"
        fill={THEME.birch}
        stroke={THEME.ink}
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path
        d="M38.5 7C41.2 7 42.5 9.2 42.5 12C42.5 14.8 41.2 17 41.2 20C41.2 23 42.5 24.5 42.5 27.5C42.5 30.5 41.2 32 41.2 35C41.2 37.5 42.2 40 38.5 40C35.5 40 34.5 37.5 34.5 35C34.5 32 35.8 30.5 35.8 27.5C35.8 24.5 34.5 23 34.5 20C34.5 17 35.8 14.8 35.8 12C35.8 9.2 35.8 7 38.5 7Z"
        fill={THEME.birch}
        stroke={THEME.ink}
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      {[14.5, 24, 33.5].map((y, idx) => (
        <g key={idx}>
          <rect x="7.5" y={y} width="4" height="2.4" rx="1.2" fill={THEME.terracotta} />
          <rect x="36.5" y={y} width="4" height="2.4" rx="1.2" fill={THEME.terracotta} />
        </g>
      ))}
      <circle cx="9.5" cy="42.5" r="2.8" fill={THEME.terracotta} stroke={THEME.ink} strokeWidth="2" />
      <circle cx="38.5" cy="42.5" r="2.8" fill={THEME.terracotta} stroke={THEME.ink} strokeWidth="2" />
    </svg>
  );
}
