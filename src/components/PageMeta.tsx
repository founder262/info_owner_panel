import { useEffect } from 'react';
import { trackPageView } from '@/utils/analytics';

export const SITE_URL = 'https://info.rez1.in';
export const SITE_NAME = 'Rez1 Info';
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;

interface PageMetaProps {
  title: string;
  description: string;
  path: string;
}

function buildCanonicalUrl(path: string): string {
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${normalized === '/' ? '/' : normalized.replace(/\/+$/, '')}`;
}

function setMeta(selector: string, attr: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    const [key, val] = selector
      .replace('meta[', '')
      .replace(']', '')
      .split('=');
    el.setAttribute(key, val.replace(/"/g, ''));
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

function setCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

/**
 * Synchronizes document title, description, canonical link, and social tags for each route.
 */
export default function PageMeta({ title, description, path }: PageMetaProps) {
  useEffect(() => {
    const canonicalUrl = buildCanonicalUrl(path);

    document.title = title;
    setCanonical(canonicalUrl);
    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:site_name"]', 'content', SITE_NAME);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', canonicalUrl);
    setMeta('meta[property="og:type"]', 'content', 'website');
    setMeta('meta[property="og:image"]', 'content', DEFAULT_OG_IMAGE);
    setMeta('meta[name="twitter:card"]', 'content', 'summary_large_image');
    setMeta('meta[name="twitter:title"]', 'content', title);
    setMeta('meta[name="twitter:description"]', 'content', description);
    setMeta('meta[name="twitter:image"]', 'content', DEFAULT_OG_IMAGE);

    trackPageView(canonicalUrl, title);
  }, [title, description, path]);

  return null;
}
