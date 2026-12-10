/*
 * Central image asset mapping for REZ1.
 * Every major image slot has its own unique local file in /public — no
 * remote URLs, no duplicates. To replace a photo, overwrite the file at
 * the listed path (keep the name, keep lowercase, keep .webp).
 */

export interface ImageAsset {
  /** Root-relative path to the file in /public (works in dev + build) */
  src: string;
  alt: string;
}

export const images = {
  homeHero: {
    src: '/images/hero/home-hero.webp',
    alt: 'Elegant hair salon interior with round mirrors and warm lighting',
  },
  homeIntroMain: {
    src: '/images/hero/home-intro-main.webp',
    alt: 'Warm salon reception counter with flowers and product shelves',
  },
  homeIntroOverlay: {
    src: '/images/hero/home-intro-overlay.webp',
    alt: 'Hairstylist styling a client’s hair',
  },
  homeCustomerPreview: {
    src: '/images/customers/home-customer-preview.webp',
    alt: 'A focused stylist straightening a client’s hair in a modern salon',
  },
  homeOwnerPreview: {
    src: '/images/salon-owners/home-owner-preview.webp',
    alt: 'Two people in conversation at a stylish salon reception area',
  },
  homeCapabilityDiscovery: {
    src: '/images/hero/capability-discovery.webp',
    alt: 'Sophisticated barber shop interior with stylish furniture',
  },
  homeCapabilityServices: {
    src: '/images/hero/capability-services.webp',
    alt: 'Close-up of a hairstylist cutting a client’s hair',
  },
  homeCapabilityAppointments: {
    src: '/images/hero/capability-appointments.webp',
    alt: 'A welcoming receptionist greeting a client at a salon front desk',
  },
  homeCapabilityBooking: {
    src: '/images/hero/capability-booking.webp',
    alt: 'Chic modern beauty salon with black and white decor',
  },
  customersHero: {
    src: '/images/customers/customers-hero.webp',
    alt: 'A warm welcome at a stylish salon reception desk',
  },
  customersProfilesMain: {
    src: '/images/customers/customers-profiles-main.webp',
    alt: 'A client receiving a colour treatment in a modern salon',
  },
  customersProfilesOverlay: {
    src: '/images/customers/customers-profiles-overlay.webp',
    alt: 'A stylist applying colour to a client’s hair in a bright salon',
  },
  ownersHero: {
    src: '/images/salon-owners/owners-hero.webp',
    alt: 'Sleek salon interior with contemporary furnishings and natural light',
  },
  ownersPresence: {
    src: '/images/salon-owners/owners-business-presence.webp',
    alt: 'Backwash chair near product shelves and a salon reception desk',
  },
  ownersServices: {
    src: '/images/salon-owners/owners-services.webp',
    alt: 'A hairdresser carefully cutting a client’s hair',
  },
  aboutHero: {
    src: '/images/about/about-hero.webp',
    alt: 'Sleek beauty salon interior with contemporary furniture and lighting',
  },
  aboutSupporting: {
    src: '/images/about/about-supporting.webp',
    alt: 'Backwash chair with sink in a modern stylish beauty salon',
  },
  aboutSecondOverlay: {
    src: '/images/about/about-second-overlay.webp',
    alt: 'Backwash chairs in a spacious modern beauty salon',
  },
  aboutReception: {
    src: '/images/about/about-reception.webp',
    alt: 'A friendly receptionist welcoming a customer in a bright salon',
  },
} satisfies Record<string, ImageAsset>;

export type ImageKey = keyof typeof images;
