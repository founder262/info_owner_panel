import { Link } from 'react-router-dom';

const links = [
  { to: '/', label: 'Home' },
  { to: '/customers', label: 'Customers' },
  { to: '/salon-owners', label: 'Salon Owners' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer className="bg-espresso text-ivory">
      <div className="shell py-14 md:py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr] md:gap-16">
          <div className="max-w-md">
            <span className="font-heading text-[24px] font-extrabold tracking-[0.08em]">
              REZ<span className="text-sage">1</span>
            </span>
            <p className="mt-4 text-[14px] leading-relaxed text-ivory/65">
              REZ1 is an online salon booking platform that connects customers
              with participating salons. Salons provide the beauty and grooming
              services; REZ1 provides the platform that brings them together.
            </p>
          </div>
          <nav aria-label="Footer">
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.22em] text-ivory/45">
              Explore
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-1">
              {links.map((link) => (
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
        <div className="mt-12 border-t border-ivory/10 pt-6">
          <p className="text-[12.5px] text-ivory/45">
            &copy; {new Date().getFullYear()} REZ1. All rights reserved. REZ1 is
            a booking platform, not a salon or beauty service provider.
          </p>
        </div>
      </div>
    </footer>
  );
}
