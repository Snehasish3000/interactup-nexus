import React from 'react';

interface BrandMarkProps {
  className?: string;
  showWordmark?: boolean;
  compact?: boolean;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  className = '',
  showWordmark = true,
  compact = false,
}) => {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width={compact ? 30 : 36}
        height={compact ? 30 : 36}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="14"
          className="fill-ink dark:fill-surface"
        />
        <rect
          x="2.75"
          y="2.75"
          width="58.5"
          height="58.5"
          rx="13.25"
          stroke="var(--lens-accent)"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        <circle
          cx="32"
          cy="32"
          r="19"
          stroke="var(--lens-accent)"
          strokeWidth="2.5"
          strokeDasharray="6 4"
        />
        <path
          d="M21 27C21 22.5817 24.5817 19 29 19H35C39.4183 19 43 22.5817 43 27V33C43 37.4183 39.4183 41 35 41H30L23.5 45.5V40.1C21.95 38.45 21 36.1 21 33V27Z"
          stroke="#F7F5F0"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <circle cx="27" cy="30" r="2.2" fill="var(--lens-accent)" />
        <circle cx="32" cy="30" r="2.2" fill="#F7F5F0" />
        <circle cx="37" cy="30" r="2.2" fill="var(--lens-accent)" />
        <circle cx="32" cy="13" r="2.6" fill="#F7F5F0" />
        <circle cx="48.5" cy="41.5" r="2.6" fill="var(--lens-accent)" />
        <circle cx="15.5" cy="41.5" r="2.6" fill="#F7F5F0" />
      </svg>

      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-base sm:text-lg font-bold tracking-tight text-ink">
            Interact<span style={{ color: 'var(--lens-accent)' }}>Up</span>
            <span className="ml-1.5 font-mono text-[10px] font-medium uppercase tracking-widest text-subtle align-middle">
              NEXUS
            </span>
          </span>
          {!compact && (
            <span className="font-mono text-[10px] tracking-wider uppercase text-subtle mt-0.5">
              National Youth NGO
            </span>
          )}
        </span>
      )}
    </span>
  );
};
