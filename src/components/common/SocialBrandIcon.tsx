import { useId } from 'react';

export type SocialPlatform = 
  | 'facebook' 
  | 'tiktok' 
  | 'instagram' 
  | 'zalo' 
  | 'youtube' 
  | 'linkedin'
  | string;

interface SocialBrandIconProps {
  name: SocialPlatform;
  className?: string;
  size?: number;
}

export function normalizePlatformName(name: string): { key: string; displayName: string } {
  const lower = (name || '').toLowerCase().trim();
  if (lower === 'fb' || lower.includes('facebook') || lower.includes('fanpage')) {
    return { key: 'facebook', displayName: 'Facebook' };
  }
  if (lower === 'tt' || lower.includes('tiktok') || lower.includes('tik tok')) {
    return { key: 'tiktok', displayName: 'TikTok' };
  }
  if (lower === 'ig' || lower.includes('instagram') || lower.includes('insta')) {
    return { key: 'instagram', displayName: 'Instagram' };
  }
  if (lower === 'za' || lower.includes('zalo') || lower.includes('oa')) {
    return { key: 'zalo', displayName: 'Zalo OA' };
  }
  if (lower === 'yt' || lower.includes('youtube')) {
    return { key: 'youtube', displayName: 'YouTube' };
  }
  if (lower === 'li' || lower.includes('linkedin')) {
    return { key: 'linkedin', displayName: 'LinkedIn' };
  }
  return { key: lower, displayName: name };
}

export function SocialBrandIcon({ name, className = 'w-4 h-4', size = 16 }: SocialBrandIconProps) {
  const { key } = normalizePlatformName(name);
  const gradientId = useId();

  switch (key) {
    case 'facebook':
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          fill="none"
          className={className}
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Facebook Official Circle with 'f' */}
          <circle cx="12" cy="12" r="11" fill="#1877F2" />
          <path
            d="M13.5 8H15V5.5H12.8C10.7 5.5 9.5 6.8 9.5 9.1V11H7.5V13.5H9.5V19.5H12.2V13.5H14.5L14.9 11H12.2V9.3C12.2 8.5 12.6 8 13.5 8Z"
            fill="white"
          />
        </svg>
      );

    case 'tiktok':
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          fill="none"
          className={className}
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* TikTok Dark Background Badge with Dual-tone Note */}
          <rect width="24" height="24" rx="5" fill="#0F172A" />
          <g transform="translate(1, 0.5)">
            <path
              d="M15.5 7.8c-.8-.5-1.5-1.3-1.8-2.2V14a3.8 3.8 0 1 1-3.8-3.8c.3 0 .7 0 1 .1v2.3a1.6 1.6 0 1 0 1 1.5V4h2.2c.2 1.4 1.2 2.5 2.6 2.8v1.9c-.4-.1-.8-.4-1.2-.9z"
              fill="#FE2C55"
            />
            <path
              d="M14.8 7.1c-.8-.5-1.5-1.3-1.8-2.2v8.4a3.8 3.8 0 1 1-3.8-3.8c.3 0 .7 0 1 .1v2.3a1.6 1.6 0 1 0 1 1.5V3.3h2.2c.2 1.4 1.2 2.5 2.6 2.8v1.9c-.4-.1-.8-.4-1.2-.9z"
              fill="#00F2FE"
              style={{ mixBlendMode: 'screen' }}
            />
            <path
              d="M15.1 7.4c-.8-.5-1.5-1.3-1.8-2.2v8.4a3.8 3.8 0 1 1-3.8-3.8c.3 0 .7 0 1 .1v2.3a1.6 1.6 0 1 0 1 1.5V3.6h2.2c.2 1.4 1.2 2.5 2.6 2.8v1.9c-.4-.1-.8-.4-1.2-.9z"
              fill="white"
            />
          </g>
        </svg>
      );

    case 'instagram':
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          fill="none"
          className={className}
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id={gradientId} cx="30%" cy="107%" r="130%">
              <stop offset="0%" stopColor="#fdf497" />
              <stop offset="10%" stopColor="#fdf497" />
              <stop offset="50%" stopColor="#fd5949" />
              <stop offset="70%" stopColor="#d6249f" />
              <stop offset="100%" stopColor="#285AEB" />
            </radialGradient>
          </defs>
          <rect width="24" height="24" rx="6" fill={`url(#${gradientId})`} />
          <rect
            x="4"
            y="4"
            width="16"
            height="16"
            rx="5"
            stroke="white"
            strokeWidth="1.8"
            fill="none"
          />
          <circle cx="12" cy="12" r="3.8" stroke="white" strokeWidth="1.8" fill="none" />
          <circle cx="16.5" cy="7.5" r="1.1" fill="white" />
        </svg>
      );

    case 'zalo':
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          fill="none"
          className={className}
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Zalo Blue Chat Bubble Badge with Crisp Typography */}
          <rect width="24" height="24" rx="6" fill="#0068FF" />
          {/* Z */}
          <path
            d="M5 9.2h4.5l-3.6 5.3v.5H10v-1.4H6.8l3.6-5.3V8H5v1.2z"
            fill="white"
          />
          {/* a */}
          <path
            d="M13.2 11.2a1.8 1.8 0 0 0-1.8 1.8 1.8 1.8 0 0 0 1.8 1.8c.8 0 1.4-.4 1.7-1v.9h1.3v-3.4h-1.3v.8c-.3-.6-.9-.9-1.7-.9zm.2 2.5a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8z"
            fill="white"
          />
          {/* l */}
          <path d="M17.5 8h1.3v7h-1.3V8z" fill="white" />
          {/* o */}
          <ellipse cx="20.5" cy="13" rx="1.2" ry="1.8" stroke="white" strokeWidth="1.1" fill="none" />
        </svg>
      );

    case 'youtube':
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          fill="none"
          className={className}
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="24" height="24" rx="5" fill="#FF0000" />
          <path d="M10 8.5L16 12L10 15.5V8.5Z" fill="white" />
        </svg>
      );

    case 'linkedin':
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          fill="none"
          className={className}
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="24" height="24" rx="5" fill="#0A66C2" />
          <path
            d="M6.5 9.5H9v7.5H6.5V9.5zm1.25-4a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM11 9.5h2.4v1.1h.03c.33-.63 1.15-1.3 2.37-1.3 2.53 0 3 1.66 3 3.83V17h-2.5v-4.3c0-1.03-.02-2.35-1.43-2.35-1.43 0-1.65 1.12-1.65 2.27V17H11V9.5z"
            fill="white"
          />
        </svg>
      );

    default:
      return (
        <span className="text-[10px] font-bold text-slate-600 uppercase">
          {name.slice(0, 2)}
        </span>
      );
  }
}

interface SocialBrandBadgeProps {
  name: SocialPlatform;
  className?: string;
  showTooltip?: boolean;
}

export function SocialBrandBadge({
  name,
  className = '',
  showTooltip = true,
}: SocialBrandBadgeProps) {
  const { displayName } = normalizePlatformName(name);

  return (
    <div
      className={`w-7 h-7 bg-white border border-slate-200/80 rounded-lg flex items-center justify-center shadow-2xs shrink-0 hover:border-slate-300 hover:scale-105 transition-all cursor-pointer ${className}`}
      title={showTooltip ? displayName : undefined}
    >
      <SocialBrandIcon name={name} className="w-4 h-4 rounded-[4px]" size={16} />
    </div>
  );
}
