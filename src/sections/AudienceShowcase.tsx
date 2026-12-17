import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import ResponsiveImage from '@/components/ResponsiveImage';
import type { ImageAsset } from '@/images';

interface AudienceShowcaseProps {
  title: string;
  description: string;
  image: ImageAsset;
  eyebrow: string;
  reverse?: boolean;
  ctaTo?: string;
  ctaLabel?: string;
}

export default function AudienceShowcase({
  title,
  description,
  image,
  eyebrow,
  reverse = false,
  ctaTo,
  ctaLabel,
}: AudienceShowcaseProps) {
  return (
    <div className="grid min-w-0 items-center gap-6 lg:grid-cols-2 lg:gap-14 lg:gap-x-20">

      {/* Mobile and Tablet Eyebrow */}

      <div className="order-1 lg:hidden">
        <p className="eyebrow">
          <span className="eyebrow-line" aria-hidden />
          {eyebrow}
        </p>
      </div>

      {/* Image */}

      <ScrollReveal
        className={`order-2 min-w-0 ${
          reverse ? 'lg:order-2' : 'lg:order-1'
        }`}
      >
        <div className="rz-image-reveal is-visible rz-frame aspect-[4/3] overflow-hidden rounded-2xl md:aspect-[16/10] lg:aspect-[4/3.6]">
          <ResponsiveImage
            asset={image}
            aspect="4 / 3"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </ScrollReveal>

      {/* Text Content */}

      <ScrollReveal
        delay={100}
        className={`order-3 min-w-0 ${
          reverse ? 'lg:order-1' : 'lg:order-2'
        }`}
      >
        <div className="max-w-xl">

          {/* Desktop Eyebrow */}

          <p className="eyebrow hidden lg:flex">
            <span className="eyebrow-line" aria-hidden />
            {eyebrow}
          </p>

          <h3 className="mt-0 text-[clamp(1.375rem,2.8vw,1.875rem)] font-bold lg:mt-4">
            {title}
          </h3>

          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-taupe md:text-[16px]">
            {description}
          </p>

          {ctaTo && ctaLabel && (
            <div className="mt-6">
              <Link
                to={ctaTo}
                className="group inline-flex items-center gap-2 font-heading text-[13.5px] font-bold text-espresso underline decoration-sage decoration-2 underline-offset-4 transition-colors hover:text-terracotta-deep"
              >
                {ctaLabel}
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden
                />
              </Link>
            </div>
          )}

        </div>
      </ScrollReveal>

    </div>
  );
}
