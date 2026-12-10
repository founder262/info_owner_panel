import { useEffect, useRef, useState } from 'react';
import ResponsiveImage from './ResponsiveImage';
import type { ImageAsset } from '@/images';

interface ImageRevealProps {
  asset: ImageAsset;
  aspect: string;
  className?: string;
  rounded?: string;
  eager?: boolean;
  sizes?: string;
  objectPosition?: string;
  zoom?: boolean;
  objectFit?: 'cover' | 'contain';
}

export default function ImageReveal({
  asset,
  aspect,
  className = '',
  rounded = 'rounded-2xl',
  eager = false,
  sizes = '100vw',
  objectPosition = 'center',
  zoom = true,
  objectFit = 'cover',
}: ImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -30px 0px',
      }
    );

    observer.observe(element);

    // Prevent an image from remaining in its initial state.
    const fallback = window.setTimeout(() => {
      setVisible(true);
      observer.disconnect();
    }, 2500);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`
        rz-image-reveal
        rz-frame
        group
        relative
        overflow-hidden
        ${rounded}
        ${visible ? 'is-visible' : ''}
        ${className}
      `}
      style={{ aspectRatio: aspect }}
    >
      <div
        className={`
          h-full w-full
          transition-all
          duration-1000
          ease-[cubic-bezier(0.22,1,0.36,1)]
          ${visible ? 'scale-100 opacity-100' : 'scale-[1.04] opacity-60'}
        `}
      >
        <ResponsiveImage
          asset={asset}
          aspect={aspect}
          eager={eager}
          sizes={sizes}
          objectPosition={objectPosition}
          objectFit={objectFit}
          className={`
            h-full w-full
            transition-transform
            duration-700
            ease-out
            ${zoom ? 'group-hover:scale-[1.05]' : ''}
          `}
        />
      </div>
    </div>
  );
}