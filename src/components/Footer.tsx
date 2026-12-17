import { Link } from 'react-router-dom';

const customerLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Rez1' },
  { to: '/customers', label: 'For Customers' },
  { to: '/customers/spa', label: 'Spa & Wellness' },
  { to: '/customers/pets', label: 'Pet Grooming & Care' },
];

const ownerLinks = [
  { to: '/salon-owners', label: 'For Salon Owners' },
  { to: '/salon-owners/spa', label: 'Spa Owners' },
  { to: '/salon-owners/pets', label: 'Pet Care Owners' },
  { to: '/salon-promotion', label: 'Promote Your Salon' },
  { to: '/salon-visit-request', label: 'List Your Business' },
  { to: '/contact', label: 'Contact Rez1' },
];

export default function Footer() {
  return (
    <footer className="bg-espresso text-ivory">
      <div className="shell py-14 md:py-16">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr] md:gap-12">
          <div className="max-w-md">
            <div className="flex items-center gap-3">
              <img
                src="/rez1-logo.png"
                alt="Rez1 Info emblem"
                width={40}
                height={40}
                loading="lazy"
                className="h-9 w-9 rounded-full object-contain"
              />
              <div>
                <span className="font-heading text-[22px] font-extrabold tracking-[0.06em] text-ivory">
                  Rez<span className="text-sage">1</span> Info
                </span>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory/50">
                  Official REZ1 Informational Website
                </p>
              </div>
            </div>
            <p className="mt-4 text-[14px] leading-relaxed text-ivory/65">
              Rez1 Info explains how the REZ1 platform connects customers with
              men&apos;s, women&apos;s and unisex salons, spa and wellness
              centres, and pet grooming businesses. Participating businesses
              provide the services; REZ1 provides the discovery and booking
              platform that brings them together.
            </p>
          </div>

          <nav aria-label="Footer customer navigation">
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.22em] text-ivory/45">
              Discover Rez1
            </p>
            <ul className="mt-4 space-y-3">
              {customerLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="link-underline text-[14px] text-ivory/75 transition-colors hover:text-sage"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer business navigation">
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.22em] text-ivory/45">
              For Businesses
            </p>
            <ul className="mt-4 space-y-3">
              {ownerLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="link-underline text-[14px] text-ivory/75 transition-colors hover:text-sage"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-ivory/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12.5px] text-ivory/50">
            &copy; {new Date().getFullYear()} Rez1 Info (REZ1). All rights reserved.
            REZ1 is an online discovery and booking platform, not a salon or
            service provider.
          </p>
          <p className="text-[12.5px] text-ivory/45">
            info.rez1.in
          </p>
        </div>
      </div>
    </footer>
  );
}
