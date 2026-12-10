import ScrollReveal from './ScrollReveal';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'light',
  className = '',
}: SectionHeadingProps) {
  const dark = tone === 'dark';
  return (
    <ScrollReveal
      className={`${align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${className}`}
    >
      {eyebrow && (
        <p
          className={`eyebrow ${align === 'center' ? 'justify-center' : ''} ${
            dark ? 'text-sage' : ''
          }`}
        >
          {align === 'center' && <span className="eyebrow-line" aria-hidden />}
          {eyebrow}
          {align !== 'center' && <span className="eyebrow-line" aria-hidden />}
        </p>
      )}
      <h2
        className={`mt-4 text-[clamp(1.5rem,3.2vw,2.25rem)] font-bold ${
          dark ? 'text-ivory' : ''
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-[15px] leading-relaxed md:text-[16px] ${
            dark ? 'text-ivory/70' : 'text-taupe'
          }`}
        >
          {description}
        </p>
      )}
    </ScrollReveal>
  );
}
