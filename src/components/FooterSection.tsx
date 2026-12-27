import { COURSE_PRICE } from '../data/courseData';
import { CheckoutButton } from './CheckoutButton';

export function FooterSection() {
  return (
    <>
      <section
        aria-labelledby="final-cta-title"
        className="bg-navy-900 text-white py-16 lg:py-20 border-b border-white/10"
      >
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-amber-400">
              <span>Special offer</span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              <span className="tabular-nums">{COURSE_PRICE}</span>
            </div>
            <h2
              id="final-cta-title"
              className="mt-2.5 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-[1.15] [text-wrap:balance]"
            >
              Start learning logistics and procurement today.
            </h2>
          </div>

          <CheckoutButton sourceLocation="final_banner" variant="gold">
            Get Started Now — {COURSE_PRICE}
          </CheckoutButton>
        </div>
      </section>

      <footer className="bg-navy-950 text-white/70 py-10">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <a
            href="#top"
            className="font-display text-sm font-extrabold tracking-tight text-white whitespace-nowrap shrink-0"
          >
            Logistics <span className="text-amber-500">&amp;</span> Procurement
          </a>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-6 text-xs sm:text-sm"
          >
            <a
              href="#curriculum"
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              Course content
            </a>
            <a
              href="#audience"
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              Who it’s for
            </a>
            <a
              href="#faqs"
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              FAQs
            </a>
          </nav>

          <p className="text-xs text-white/55">
            © 2026 Logistics &amp; Procurement Training · South Africa
          </p>
        </div>
      </footer>
    </>
  );
}
