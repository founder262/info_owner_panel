import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/customers', label: 'Customers' },
  { to: '/salon-owners', label: 'Owners' },
  { to: '/salon-promotion', label: 'Promote Your Salon' },
];

function Logo() {
  return (
    <Link
      to="/"
      aria-label="Rez1 Info home"
      className="flex shrink-0 items-center gap-2.5"
    >
      <img
        src="/images/rez1-logo.png"
        alt="Rez1 Info logo"
        width={203}
        height={179}
        className="
          h-12 w-auto max-w-[100px]
          object-contain
          transition-transform duration-300
          hover:scale-105
          sm:h-14
          md:h-[60px]
        "
      />
    </Link>
  );
}

export default function Navbar() {
  const { pathname } = useLocation();

  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const isActive = (path: string) => {
    if (path === '/') {
      return pathname === '/';
    }

    return pathname === path || pathname.startsWith(`${path}/`);
  };

  // Track scrolling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Close menu whenever the route changes
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Prevent background scrolling while the menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  // Close menu using Escape key
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <header
      className={`
        fixed inset-x-0 top-0 z-[100]
        bg-espresso
        transition-shadow duration-500 ease-soft
        ${
          scrolled || open
            ? 'shadow-[0_1px_0_rgba(247,243,236,0.12)]'
            : ''
        }
      `}
    >
      {/* Main Navbar */}
      <nav
        className="
          shell flex h-16 items-center justify-between
          md:h-[72px]
        "
        aria-label="Main navigation"
      >
        <Logo />

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((link) => {
            const active = isActive(link.to);

            return (
              <li key={link.to}>
                <Link
                  to={link.to}
                  aria-current={active ? 'page' : undefined}
                  className={`
                    group relative inline-flex py-2
                    font-heading text-[14px] font-semibold
                    transition-colors duration-300
                    ${
                      active
                        ? 'text-sage'
                        : 'text-ivory/75 hover:text-ivory'
                    }
                  `}
                >
                  {link.label}

                  <span
                    className={`
                      absolute bottom-0 left-0 h-[1.5px]
                      bg-sage transition-all duration-300 ease-out
                      ${
                        active
                          ? 'w-full opacity-100'
                          : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-100'
                      }
                    `}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Desktop Contact Button */}
        <div className="hidden lg:block">
          <Link
            to="/contact"
            aria-current={
              pathname === '/contact' ? 'page' : undefined
            }
            className={`
              inline-flex items-center rounded-full px-5 py-2.5
              font-heading text-[13px] font-bold uppercase
              tracking-[0.12em] transition-all duration-300 ease-soft
              ${
                pathname === '/contact'
                  ? 'bg-sage text-espresso ring-1 ring-sage'
                  : 'bg-ivory/10 text-ivory ring-1 ring-inset ring-ivory/40 hover:bg-sage hover:text-espresso hover:ring-sage'
              }
            `}
          >
            Contact Us
          </Link>
        </div>

        {/* Mobile and Tablet Menu Toggle */}
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="
            flex h-10 w-10 items-center justify-center
            rounded-full text-ivory
            ring-1 ring-inset ring-ivory/25
            transition-colors hover:ring-ivory/50
            lg:hidden
          "
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          <span className="relative block h-3.5 w-5">
            {/* Top Line */}
            <span
              className={`
                absolute left-0 top-0 h-[1.5px] w-full bg-current
                transition-all duration-300 ease-soft
                ${
                  open
                    ? 'top-1/2 -translate-y-1/2 rotate-45'
                    : ''
                }
              `}
            />

            {/* Middle Line */}
            <span
              className={`
                absolute left-0 top-1/2 h-[1.5px] w-full
                -translate-y-1/2 bg-current
                transition-all duration-300
                ${open ? 'opacity-0' : 'opacity-100'}
              `}
            />

            {/* Bottom Line */}
            <span
              className={`
                absolute bottom-0 left-0 h-[1.5px] w-full bg-current
                transition-all duration-300 ease-soft
                ${
                  open
                    ? 'bottom-1/2 translate-y-1/2 -rotate-45'
                    : ''
                }
              `}
            />
          </span>
        </button>
      </nav>

      {/* Mobile and Tablet Menu */}
      <div
        id="mobile-navigation"
        aria-hidden={!open}
        className={`
          overflow-hidden bg-espresso
          transition-[max-height,opacity] duration-300 ease-soft
          lg:hidden
          ${
            open
              ? 'visible max-h-[520px] opacity-100'
              : 'invisible max-h-0 opacity-0'
          }
        `}
      >
        <ul className="shell flex flex-col gap-1 pb-6 pt-2">
          {links.map((link, index) => {
            const active = isActive(link.to);

            return (
              <li key={link.to}>
                <Link
                  to={link.to}
                  tabIndex={open ? 0 : -1}
                  aria-current={active ? 'page' : undefined}
                  className={`
                    flex items-center justify-between
                    rounded-xl border-l-2 px-4 py-3
                    font-heading text-[16px] font-semibold
                    transition-all duration-300
                    ${
                      active
                        ? 'border-sage bg-ivory/10 text-sage'
                        : 'border-transparent text-ivory/80 hover:bg-ivory/5 hover:text-ivory'
                    }
                  `}
                  style={{
                    transitionDelay: open
                      ? `${index * 40}ms`
                      : '0ms',
                  }}
                >
                  {link.label}

                  {active && (
                    <span
                      className="h-[2px] w-6 rounded-full bg-sage"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              </li>
            );
          })}

          {/* Mobile Contact Button */}
          <li>
            <Link
              to="/contact"
              tabIndex={open ? 0 : -1}
              aria-current={
                pathname === '/contact' ? 'page' : undefined
              }
              className={`
                mt-2 block rounded-xl px-4 py-3 text-center
                font-heading text-[14px] font-bold uppercase
                tracking-[0.12em] transition-colors duration-300
                ${
                  pathname === '/contact'
                    ? 'bg-ivory text-espresso'
                    : 'bg-sage text-espresso hover:bg-sage-deep'
                }
              `}
            >
              Contact Us
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}