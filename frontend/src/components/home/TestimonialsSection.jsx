import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote, ShieldCheck } from 'lucide-react';
import { TESTIMONIALS } from '../../utils/clinicData';

export const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section className="py-20 bg-[#F3FAFA] border-y border-[#E4E7EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#A7E7DD] text-[#0FA58C] text-xs font-semibold uppercase tracking-wider mb-3 font-ui">
            Patient Stories
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#0B2D58] tracking-tight">
            Patient Experiences at Fatima Clinic
          </h2>
          <p className="text-[#667085] mt-3 text-base">
            Verified patient feedback shared with permission following completed treatment protocols.
          </p>
        </div>

        {/* Carousel Showcase */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-[#A7E7DD]/60 relative">
          
          <div className="absolute top-6 right-8 text-[#A7E7DD]/40">
            <Quote className="w-16 h-16" />
          </div>

          <div className="flex text-amber-400 mb-6 gap-1">
            {[...Array(current.rating)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-amber-400" />
            ))}
          </div>

          <p className="text-lg sm:text-xl text-[#344054] font-serif italic leading-relaxed mb-8">
            &ldquo;{current.comment}&rdquo;
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-6 border-t border-slate-100 gap-4">
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-bold text-base text-[#0B2D58]">{current.name}</h4>
                {current.verified && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0FA58C] bg-[#F3FAFA] px-2 py-0.5 rounded-full border border-[#A7E7DD]">
                    <ShieldCheck className="w-3 h-3" /> Verified Patient
                  </span>
                )}
              </div>
              <p className="text-xs text-[#667085] mt-0.5">
                Treatment: {current.treatment} &bull; {current.date}
              </p>
            </div>

            {/* Slider Controls */}
            <div className="flex items-center gap-3">
              <button
                onClick={prevSlide}
                className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-[#0B2D58] hover:bg-[#F3FAFA] hover:border-[#0FA58C] transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="text-xs font-semibold text-[#667085]">
                {currentIndex + 1} / {TESTIMONIALS.length}
              </span>
              <button
                onClick={nextSlide}
                className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-[#0B2D58] hover:bg-[#F3FAFA] hover:border-[#0FA58C] transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
