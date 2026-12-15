import { useEffect, useRef } from 'react';

interface HeroChipProps {
  label: string;
  value: string;
  icon?: 'search' | 'calendar' | 'scissors' | 'check';
  className?: string;
  delay?: string;
}

const icons = {
  search:
    'M11 4a7 7 0 1 0 4.9 12l4 4 1.4-1.4-4-4A7 7 0 0 0 11 4Z',
  calendar:
    'M7 2v3M17 2v3M3 9h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z',
  scissors:
    'M6 3l12 12M18 3L6 15M7.5 17.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Zm14 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z',
  check: 'M4 12l5 5L20 6',
};

export default function HeroChip({
  label,
  value,
  icon = 'check',
  className = '',
  delay = '0s',
}: HeroChipProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current) {
      ref.current.style.setProperty('--rz-rotate', '0deg');
      ref.current.style.animationDelay = delay;
    }
  }, [delay]);

  return (
    <div
      ref={ref}
      className={`rz-float-slow flex min-h-[68px] w-full min-w-0 items-center gap-2 rounded-xl bg-ivory/95 px-3 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.35)] backdrop-blur-sm sm:gap-2.5 sm:px-3.5 sm:py-3 lg:gap-3 lg:px-4 ${className}`}
    >
      {/* Icon */}
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sage text-espresso sm:h-9 sm:w-9">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d={icons[icon]} />
        </svg>
      </span>

      {/* Text Content */}
      <span className="flex min-w-0 flex-1 flex-col justify-center gap-0.5 overflow-hidden">
        {label.trim() !== '' && (
          <span className="block truncate font-heading text-[9px] font-bold uppercase leading-tight tracking-[0.08em] text-taupe sm:text-[10px] sm:tracking-[0.1em]">
            {label}
          </span>
        )}

        <span className="block break-words font-heading text-[12px] font-bold leading-[1.25] text-espresso sm:text-[13px] md:text-[12px] lg:text-[13px]">
          {value}
        </span>
      </span>
    </div>
  );
}