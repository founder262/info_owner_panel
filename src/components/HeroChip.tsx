import { useEffect, useRef } from 'react';
interface HeroChipProps {
  label: string;
  value: string;
  icon?: 'search' | 'calendar' | 'scissors' | 'check';
  className?: string;
  delay?: string;
}

const icons = {
  search: 'M11 4a7 7 0 1 0 4.9 12l4 4 1.4-1.4-4-4A7 7 0 0 0 11 4Z',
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
      className={`rz-float-slow flex items-center gap-3 rounded-xl bg-ivory/95 px-4 py-3 shadow-[0_12px_40px_rgba(0,0,0,0.35)] backdrop-blur-sm ${className}`}
    >
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sage text-espresso">
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d={icons[icon]} />
        </svg>
      </span>
      <span>
        <span className="block font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-taupe">
          {label}
        </span>
        <span className="block font-heading text-[13px] font-bold text-espresso">
          {value}
        </span>
      </span>
    </div>
  );
}
