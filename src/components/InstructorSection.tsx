import { COURSE_IMAGES, COURSE_PRICE } from '../data/courseData';
import { CourseImage } from './CourseImage';

export function InstructorSection() {
  return (
    <section
      id="instructor"
      aria-labelledby="instructor-title"
      className="bg-white py-20 lg:py-28 border-b border-line"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-[380px] overflow-hidden rounded-lg bg-navy-950 aspect-[3/4]">
              <CourseImage
                src={COURSE_IMAGES.instructorThabo}
                alt="Portrait of course instructor Thabo Mokoena"
                fallbackLabel="Thabo Mokoena — Course Instructor"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wide text-amber-600">
              Your course instructor
            </p>
            <h2
              id="instructor-title"
              className="mt-3 font-display text-3xl sm:text-[38px] font-extrabold tracking-tight text-navy-950 leading-[1.12]"
            >
              Thabo Mokoena
            </h2>
            <p className="mt-5 text-base sm:text-[17px] leading-relaxed text-slate-600 max-w-[56ch]">
              Thabo Mokoena guides learners through each subject with clear, practical
              video lessons — breaking down procurement workflows, stock controls,
              warehouse routines and supply chain fundamentals so they are
              straightforward to understand and apply.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-line pt-8 max-w-lg">
              <div>
                <p className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-navy-950 tabular-nums">
                  10
                </p>
                <p className="mt-1 text-xs sm:text-[13px] text-slate-500">
                  Course topics
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-navy-950 tabular-nums">
                  100%
                </p>
                <p className="mt-1 text-xs sm:text-[13px] text-slate-500">
                  Online access
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-navy-950 tabular-nums">
                  {COURSE_PRICE}
                </p>
                <p className="mt-1 text-xs sm:text-[13px] text-slate-500">
                  Special offer
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
