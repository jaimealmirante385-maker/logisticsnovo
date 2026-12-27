import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COURSE_PRICE, NAV_LINKS } from '../data/courseData';
import { CheckoutButton } from './CheckoutButton';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        scrolled || mobileMenuOpen
          ? 'bg-navy-950/95 backdrop-blur-sm border-b border-white/10'
          : 'bg-navy-950/35 border-b border-white/10'
      }`}
    >
      <div className="mx-auto flex h-[70px] max-w-[1200px] items-center justify-between gap-8 px-6 lg:px-8">
        <a
          href="#top"
          className="font-display text-[15px] sm:text-base font-extrabold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500"
        >
          Logistics <span className="text-amber-500">&amp;</span> Procurement
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-white/80"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-amber-500 hover:text-white transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:block">
            <CheckoutButton
              sourceLocation="header_desktop"
              variant="header"
              showArrow={false}
            >
              Enrol — {COURSE_PRICE}
            </CheckoutButton>
          </div>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-md text-white hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-amber-500"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-navy-950 px-6 pb-6 pt-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 text-base font-medium text-white/90 border-b border-white/10 hover:text-amber-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-5">
            <CheckoutButton
              sourceLocation="header_mobile"
              variant="gold"
              className="w-full"
            >
              Enrol Now — R147
            </CheckoutButton>
          </div>
        </div>
      )}
    </header>
  );
}
