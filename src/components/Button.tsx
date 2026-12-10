import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

type Variant = 'primary' | 'secondary' | 'ghost' | 'light';

interface ButtonProps {
  to: string;
  children: ReactNode;
  variant?: Variant;
  withArrow?: boolean;
  className?: string;
}

const base =
  'group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-heading text-[13px] font-bold uppercase tracking-[0.14em] transition-all duration-300 ease-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2';

const variants: Record<Variant, string> = {
  primary:
    'bg-sage text-espresso hover:bg-sage-deep hover:text-ivory focus-visible:outline-sage',
  secondary:
    'border border-espresso/25 text-espresso hover:border-espresso hover:bg-espresso hover:text-ivory focus-visible:outline-espresso',
  ghost:
    'border border-ivory/35 text-ivory hover:bg-ivory hover:text-espresso focus-visible:outline-ivory',
  light:
    'bg-ivory text-espresso hover:bg-white focus-visible:outline-ivory',
};

export default function Button({
  to,
  children,
  variant = 'primary',
  withArrow = true,
  className = '',
}: ButtonProps) {
  return (
    <Link
      to={to}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}

      {withArrow && (
        <ArrowRight
          size={15}
          strokeWidth={2.4}
          className="shrink-0 transition-transform duration-300 ease-soft group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </Link>
  );
}