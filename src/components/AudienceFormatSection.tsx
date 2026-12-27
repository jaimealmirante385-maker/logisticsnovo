import { Check } from 'lucide-react';
import {
  AUDIENCE_LIST,
  COURSE_IMAGES,
  FORMAT_FEATURES,
} from '../data/courseData';
import { CourseImage } from './CourseImage';

export function AudienceFormatSection() {
  return (
    <>
      <section
        id="audience"
        aria-labelledby="audience-title"
        className="bg-white py-20 lg:py-28 border-b border-line"
      >
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
            <figure className="lg:col-span-6 flex flex-col overflow-hidden rounded-lg bg-navy-950 order-2 lg:order-1">
              <div className="relative flex-1 min-h-[280px] sm:min-h-[340px]">
                <CourseImage
                  src={COURSE_IMAGES.procurementPractice}
                  alt="Logistics and procurement specialists reviewing inventory schedules in a warehouse office"
                  fallbackLabel="Procurement in Practice"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-4 px-5 py-3.5 text-xs text-white/80 bg-navy-950 border-t border-white/10">
                <span>Procurement in practice</span>
                <span className="font-semibold text-white">
                  Compare · Plan · Coordinate
                </span>
              </figcaption>
            </figure>

            <div className="lg:col-span-6 flex flex-col justify-center order-1 lg:order-2">
              <p className="text-xs font-semibold tracking-wide text-amber-600">
                Who is this course for?
              </p>
              <h2
                id="audience-title"
                className="mt-3 font-display text-3xl sm:text-[34px] font-extrabold tracking-tight text-navy-950 leading-[1.15] [text-wrap:balance]"
              >
                A useful place to start — or build on what you know.
              </h2>
              <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-slate-600 max-w-[58ch]">
                Designed for people who want to understand the day-to-day language,
                documents and workflows of logistics and procurement.
              </p>

              <ul className="mt-8 divide-y divide-line border-t border-b border-line">
                {AUDIENCE_LIST.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3.5 py-3.5 text-[15px] font-medium text-navy-950"
                  >
                    <Check
                      className="h-4 w-4 text-amber-600 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section
        id="format"
        aria-labelledby="format-title"
        className="bg-canvas py-20 lg:py-24 border-b border-line"
      >
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-amber-600">Format</p>
            <h2
              id="format-title"
              className="mt-3 font-display text-3xl sm:text-[34px] font-extrabold tracking-tight text-navy-950 leading-[1.15]"
            >
              Flexible online learning
            </h2>
            <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-slate-600">
              Study around your schedule, from home or wherever you have internet access.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 border-t border-line pt-10">
            {FORMAT_FEATURES.map((feature, index) => (
              <div key={feature.title} className="flex flex-col">
                <span className="font-display text-xs font-bold text-amber-600 tabular-nums">
                  0{index + 1}.
                </span>
                <h3 className="mt-2.5 font-display text-base font-bold tracking-tight text-navy-950">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
