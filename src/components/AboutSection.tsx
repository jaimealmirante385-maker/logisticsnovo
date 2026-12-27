import { ArrowRight, Boxes } from 'lucide-react';
import { COURSE_IMAGES } from '../data/courseData';
import { CourseImage } from './CourseImage';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="bg-white py-20 lg:py-28 border-b border-line"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-wide text-amber-600">
              About the course
            </p>
            <h2
              id="about-title"
              className="mt-3 font-display text-3xl sm:text-[34px] font-extrabold tracking-tight text-navy-950 leading-[1.15] [text-wrap:balance]"
            >
              What are logistics and procurement — and why do they matter?
            </h2>

            <div className="mt-6 space-y-4 text-[15px] sm:text-base leading-relaxed text-slate-600 max-w-[60ch]">
              <p>
                <strong className="font-semibold text-navy-950">Procurement</strong> is
                about sourcing what an organisation needs: finding suppliers, comparing
                options, agreeing on terms and following purchases through.
              </p>
              <p>
                <strong className="font-semibold text-navy-950">Logistics</strong> is
                about how goods are received, stored, tracked, transported and delivered
                where they are needed.
              </p>
              <p>
                Together, these activities keep shops, manufacturers, service providers
                and public organisations supplied and operating smoothly every day.
              </p>
            </div>

            <div className="mt-9 pt-7 border-t border-line">
              <div
                aria-label="Supply chain stages: procurement, warehouse, delivery"
                className="flex flex-wrap items-center gap-3 text-sm font-display font-bold tracking-tight text-navy-950"
              >
                <span>Procurement</span>
                <ArrowRight
                  className="h-4 w-4 text-amber-600 shrink-0"
                  aria-hidden="true"
                />
                <span>Warehouse</span>
                <ArrowRight
                  className="h-4 w-4 text-amber-600 shrink-0"
                  aria-hidden="true"
                />
                <span>Delivery</span>
              </div>
              <p className="mt-2 text-xs text-slate-500">
                Learn how each stage connects and supports the next across a working
                supply chain.
              </p>
            </div>
          </div>

          <figure className="lg:col-span-6 flex flex-col overflow-hidden rounded-lg bg-navy-950">
            <div className="relative flex-1 min-h-[280px] sm:min-h-[340px]">
              <CourseImage
                src={COURSE_IMAGES.capeTownPort}
                alt="Aerial view of container quay facilities at the Port of Cape Town with Table Mountain in the background"
                fallbackLabel="Port of Cape Town Container Terminal"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="flex items-center justify-between gap-4 px-5 py-3.5 text-xs text-white/80 bg-navy-950 border-t border-white/10">
              <span>The supply network</span>
              <span className="font-semibold text-white">Port of Cape Town</span>
            </figcaption>
          </figure>
        </div>

        <div className="mt-14 pt-8 border-t border-line flex items-start gap-4">
          <Boxes
            className="h-5 w-5 text-amber-600 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 max-w-[78ch]">
            From the Port of Durban and Port of Cape Town to Richards Bay Harbour, Port
            of Ngqura and Gqeberha Harbour, South Africa’s supply chains connect people,
            goods and businesses every day.
          </p>
        </div>
      </div>
    </section>
  );
}
