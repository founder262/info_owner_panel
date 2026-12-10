import ScrollReveal from '@/components/ScrollReveal';
import ResponsiveImage from '@/components/ResponsiveImage';
import type { ImageAsset } from '@/images';

interface AudienceShowcaseProps {
  title: string;
  description: string;
  image: ImageAsset;
  eyebrow: string;
  reverse?: boolean;
}

export default function AudienceShowcase({
  title,
  description,
  image,
  eyebrow,
  reverse = false,
}: AudienceShowcaseProps) {
  return (
    <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14 lg:gap-20">
      <ScrollReveal className={reverse ? 'md:order-2' : ''}>
        <div className="rz-image-reveal is-visible rz-frame aspect-[4/3] overflow-hidden rounded-2xl md:aspect-[4/3.6]">
          <ResponsiveImage
            asset={image}
            aspect="4 / 3"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </ScrollReveal>

      <ScrollReveal
        delay={100}
        className={reverse ? 'md:order-1' : ''}
      >
        <p className="eyebrow">
          <span className="eyebrow-line" aria-hidden />
          {eyebrow}
        </p>

        <h3 className="mt-4 text-[clamp(1.375rem,2.8vw,1.875rem)] font-bold">
          {title}
        </h3>

        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-taupe md:text-[16px]">
          {description}
        </p>
      </ScrollReveal>
    </div>
  );
}