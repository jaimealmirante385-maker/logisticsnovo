import { useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import {
  COURSE_PRICE,
  FAQ_ITEMS,
  OFFER_INCLUDES,
} from '../data/courseData';
import { CheckoutButton } from './CheckoutButton';

export function OfferFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <>
      <section
        id="enrol"
        aria-labelledby="offer-title"
        className="bg-navy-950 text-white py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wide text-amber-400">
                Enrolments open
              </p>
              <h2
                id="offer-title"
                className="mt-3 font-display text-3xl sm:text-[38px] font-extrabold tracking-tight text-white leading-[1.12] [text-wrap:balance]"
              >
                Logistics &amp; Procurement Training
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/80 max-w-[54ch]">
                Get full access to online recorded training and develop practical
                knowledge in procurement, warehousing, inventory and supply chain
                operations.
              </p>

              <ul className="mt-8 space-y-3.5">
                {OFFER_INCLUDES.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-[15px] text-white/90"
                  >
                    <Check
                      className="h-4 w-4 text-amber-500 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-lg bg-navy-900 border border-white/12 p-8 sm:p-10">
                <p className="text-xs font-semibold tracking-wide text-amber-400">
                  Special offer
                </p>
                <div className="mt-3 flex items-baseline gap-2.5">
                  <span className="font-display text-5xl sm:text-[56px] font-black tracking-tight text-white tabular-nums leading-none">
                    {COURSE_PRICE}
                  </span>
                  <span className="text-sm text-white/65">once-off</span>
                </div>
                <p className="mt-4 text-sm text-white/75">
                  Logistics &amp; Procurement Training — 10 online modules
                </p>
                <div className="mt-8">
                  <CheckoutButton
                    sourceLocation="offer_card"
                    variant="gold"
                    className="w-full"
                  >
                    Get Started Now — {COURSE_PRICE}
                  </CheckoutButton>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-white/60 text-center">
                  Secure online checkout. Course access is sent after payment
                  confirmation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="faqs"
        aria-labelledby="faqs-title"
        className="bg-canvas py-20 lg:py-28 border-b border-line"
      >
        <div className="mx-auto max-w-[820px] px-6 lg:px-8">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-wide text-amber-600">
              Questions
            </p>
            <h2
              id="faqs-title"
              className="mt-3 font-display text-3xl sm:text-[34px] font-extrabold tracking-tight text-navy-950 leading-[1.15]"
            >
              Frequently asked questions
            </h2>
          </div>

          <div className="mt-10 divide-y divide-line border-t border-b border-line">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `faq-panel-${index}`;
              const buttonId = `faq-button-${index}`;

              return (
                <div key={item.question}>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(index)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left font-display text-base sm:text-[17px] font-bold tracking-tight text-navy-950 hover:text-amber-600 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-amber-600' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="pb-6 pr-8 text-[15px] leading-relaxed text-slate-600"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-10">
            <CheckoutButton sourceLocation="faq_cta" variant="navy">
              Enrol Now — {COURSE_PRICE}
            </CheckoutButton>
          </div>
        </div>
      </section>
    </>
  );
}
