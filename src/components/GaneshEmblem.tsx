import React from 'react';

interface GaneshEmblemProps {
  className?: string;
  variant?: 'gold-on-wine' | 'gold-medallion';
}

export const GaneshEmblem: React.FC<GaneshEmblemProps> = ({
  className = 'w-16 h-16',
  variant = 'gold-medallion',
}) => {
  const id = React.useId();
  const gradId = `goldGrad-${id}`;

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Shri Ganesh Ji Emblem"
      role="img"
    >
      <defs>
        <linearGradient id={gradId} x1="12" y1="10" x2="108" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#b0822a" />
          <stop offset="35%" stopColor="#f2da99" />
          <stop offset="68%" stopColor="#c9a24d" />
          <stop offset="100%" stopColor="#f5e3af" />
        </linearGradient>
      </defs>

      {variant === 'gold-medallion' && (
        <circle
          cx="60"
          cy="60"
          r="54"
          fill="#6e1f2f"
          fillOpacity="0.06"
          stroke={`url(#${gradId})`}
          strokeWidth="1.4"
        />
      )}

      {/* Subtle dotted lotus halo */}
      <circle
        cx="60"
        cy="60"
        r="49"
        stroke={`url(#${gradId})`}
        strokeWidth="1"
        strokeDasharray="2 3.5"
        opacity="0.82"
      />

      {/* Crown (Mukut) */}
      <path
        d="M48 31 C52 21, 56 17, 60 15 C64 17, 68 21, 72 31 Z"
        stroke={`url(#${gradId})`}
        strokeWidth="2.1"
        strokeLinejoin="round"
        fill={`url(#${gradId})`}
        fillOpacity="0.2"
      />
      <path
        d="M44 35 C52 31.5, 68 31.5, 76 35"
        stroke={`url(#${gradId})`}
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <circle cx="60" cy="23" r="1.8" fill={`url(#${gradId})`} />

      {/* Tilak */}
      <path
        d="M60 39 L60 45 M56.5 41.5 C58.5 43.5, 61.5 43.5, 63.5 41.5"
        stroke={`url(#${gradId})`}
        strokeWidth="1.9"
        strokeLinecap="round"
      />

      {/* Left & Right Ears */}
      <path
        d="M45 43 C32 41, 27 53, 33 63 C37 69, 44 67, 46 62"
        stroke={`url(#${gradId})`}
        strokeWidth="2.2"
        strokeLinecap="round"
        fill={`url(#${gradId})`}
        fillOpacity="0.1"
      />
      <path
        d="M75 43 C88 41, 93 53, 87 63 C83 69, 76 67, 74 62"
        stroke={`url(#${gradId})`}
        strokeWidth="2.2"
        strokeLinecap="round"
        fill={`url(#${gradId})`}
        fillOpacity="0.1"
      />

      {/* Eyes */}
      <path
        d="M49.5 48.5 C51.5 47, 54 47, 55.5 48.5"
        stroke={`url(#${gradId})`}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M64.5 48.5 C66 47, 68.5 47, 70.5 48.5"
        stroke={`url(#${gradId})`}
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Forehead & Graceful Curved Trunk */}
      <path
        d="M46 42 C46 35, 74 35, 74 42 C74 52, 68 57, 65 62 C61 68, 56 76, 63 82 C67 85.5, 74 84, 75 78.5 C76 74, 72 72, 69 75"
        stroke={`url(#${gradId})`}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M55 56 C55 64, 51 74, 55 83"
        stroke={`url(#${gradId})`}
        strokeWidth="1.9"
        strokeLinecap="round"
      />

      {/* Tusks */}
      <path
        d="M50 61 C47 64, 46 67, 48.5 69"
        stroke={`url(#${gradId})`}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M70 61 C72.5 63.5, 73 66, 71 67.5"
        stroke={`url(#${gradId})`}
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Sacred Lotus Base / Om Curves */}
      <path
        d="M36 93 C44 87, 52 87, 60 92 C68 87, 76 87, 84 93"
        stroke={`url(#${gradId})`}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M43 97.5 C50 94, 70 94, 77 97.5"
        stroke={`url(#${gradId})`}
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.85"
      />
    </svg>
  );
};
