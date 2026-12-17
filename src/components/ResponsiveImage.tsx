import { useState } from 'react';
import type { ImageAsset } from '@/images';

interface ResponsiveImageProps {
  asset: ImageAsset;
  className?: string;
  /** aspect-ratio CSS value, e.g. "4 / 3" */
  aspect?: string;
  eager?: boolean;
  sizes?: string;
  objectPosition?: string;
  objectFit?: 'cover' | 'contain';
}

/*
 * Renders a local image asset from /public with a visible, logged error
 * state if the file is missing — never hides the image at any breakpoint.
 */
export default function ResponsiveImage({
  asset,
  className = '',
  aspect,
  eager = false,
  sizes = '100vw',
  objectPosition = 'center',
  objectFit = 'cover',
}: ResponsiveImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    if (import.meta.env.DEV) {
      console.error(`[REZ1] Failed to load image: ${asset.src}`);
    }
    return (
      <div
        className={`flex w-full max-w-full items-center justify-center bg-espresso-soft ${className}`}
        style={{ aspectRatio: aspect }}
        role="img"
        aria-label={`Image unavailable: ${asset.alt}`}
      >
        <span className="px-4 text-center font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-ivory/60">
          Missing image: {asset.src}
        </span>
      </div>
    );
  }

  return (
    <img
      src={asset.src}
      alt={asset.alt}
      width={asset.width}
      height={asset.height}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      sizes={sizes}
      onError={() => setFailed(true)}
      style={{ aspectRatio: aspect, objectPosition }}
      className={`w-full max-w-full ${objectFit === 'contain' ? 'object-contain' : 'object-cover'} ${className}`}
    />
  );
}
