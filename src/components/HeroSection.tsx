import { ArrowDown } from 'lucide-react';
import { COURSE_IMAGES, COURSE_PRICE } from '../data/courseData';
import { CheckoutButton } from './CheckoutButton';
import { CourseImage } from './CourseImage';

export function HeroSection() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[680px] lg:min-h-[84svh] max-h-[960px] items-center bg-navy-950 text-white overflow-hidden"
    >
      <CourseImage
        src={COURSE_IMAGES.heroDurban}
        alt="Gantry cranes and stacked shipping containers at the Port of Durban at golden hour"
        fallbackLabel="Port of Durban Container Terminal"
        loading="eager"
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/95 via-navy-950/82 to-navy-950/35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950/70 via-transparent to-navy-950/40"
      />

      <div className="mx-auto w-full max-w-[1200px] px-6 lg:px-8 pt-28 pb-16 lg:py-28">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-[13px] font-semibold tracking-wide text-amber-400">
            <span>100% Online Training</span>
            <span aria-hidden="true" className="text-white/40">
              ·
            </span>
            <span>South Africa</span>
          </div>

          <h1
            id="hero-title"
            className="mt-4 font-display font-black tracking-tight text-white leading-[1.04] [text-wrap:balance]"
            style={{ fontSize: 'clamp(2.35rem, 4.7vw, 4.15rem)' }}
          >
            Master <span className="text-amber-500">Logistics &amp; Procurement</span> Skills
            from Zero
          </h1>

          <p className="mt-6 max-w-[58ch] text-base sm:text-lg leading-relaxed text-white/85">
            Learn the essential skills of logistics, procurement, inventory management,
            warehousing and supply chain operations through flexible online training.
          </p>

          <div className="mt-7 flex items-baseline gap-3">
            <span className="text-sm font-medium text-white/75">Special offer</span>
            <span className="font-display text-3xl font-extrabold tracking-tight text-amber-400 tabular-nums">
              {COURSE_PRICE}
            </span>
            <span className="text-xs text-white/65">once-off payment</span>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
            <CheckoutButton sourceLocation="hero" variant="gold">
              Enrol Now — {COURSE_PRICE}
            </CheckoutButton>

            <a
              href="#curriculum"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white/90 hover:text-amber-400 transition-colors duration-150 whitespace-nowrap shrink-0 py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500"
            >
              <span>Explore the course</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-14 lg:mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5 text-xs sm:text-[13px] text-white/75">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="tabular-nums font-medium text-white">
              10 Practical Modules
            </span>
            <span aria-hidden="true" className="text-white/35">
              ·
            </span>
            <span>Recorded Video Lessons</span>
            <span aria-hidden="true" className="text-white/35">
              ·
            </span>
            <span>Self-Paced Study</span>
          </div>
          <div className="text-white/70">
            Port of Durban{' '}
            <span aria-hidden="true" className="text-amber-500 mx-1">
              ·
            </span>{' '}
            South Africa
          </div>
        </div>
      </div>
    </section>
  );
}
