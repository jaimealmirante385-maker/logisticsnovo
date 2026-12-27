import { COURSE_MODULES, COURSE_PRICE } from '../data/courseData';
import { CheckoutButton } from './CheckoutButton';

export function CurriculumSection() {
  return (
    <section
      id="curriculum"
      aria-labelledby="curriculum-title"
      className="bg-canvas py-20 lg:py-28 border-b border-line"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-amber-600">
            Course content
          </p>
          <h2
            id="curriculum-title"
            className="mt-3 font-display text-3xl sm:text-[34px] font-extrabold tracking-tight text-navy-950 leading-[1.15]"
          >
            What you’ll learn
          </h2>
          <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-slate-600">
            Ten practical topics covering the everyday foundations of logistics,
            procurement and supply chain operations.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 border-t border-line">
          {COURSE_MODULES.map((module) => (
            <article
              key={module.number}
              className="group flex items-start gap-5 border-b border-line py-7 md:odd:pr-10 md:even:pl-10 md:even:border-l transition-colors duration-150"
            >
              <span className="font-display text-sm font-bold text-amber-600 tabular-nums pt-0.5 shrink-0">
                {module.number}.
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-lg font-bold tracking-tight text-navy-950">
                  {module.title}
                </h3>
                <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-slate-600 max-w-[52ch]">
                  {module.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 rounded-lg bg-navy-950 px-7 py-8 sm:px-10 text-white">
          <div>
            <p className="text-xs font-semibold tracking-wide text-amber-400">
              Ready to get started?
            </p>
            <p className="mt-1.5 font-display text-xl sm:text-2xl font-bold tracking-tight text-white">
              Build your knowledge at your own pace.
            </p>
          </div>
          <CheckoutButton sourceLocation="curriculum_band" variant="gold">
            Get Started Now — {COURSE_PRICE}
          </CheckoutButton>
        </div>
      </div>
    </section>
  );
}
