import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { SEO } from '../components/common/SEO';
import { 
  Clock, 
  ShieldCheck, 
  Calendar, 
  CheckCircle2, 
  ChevronDown, 
  ArrowLeft,
  Sparkles,
  AlertCircle
} from 'lucide-react';
import { TREATMENTS, CLINIC_INFO } from '../utils/clinicData';

export const TreatmentDetailPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState(0);

  const treatment = TREATMENTS.find(t => t.slug === slug || t.id === slug) || TREATMENTS[0];

  const formatTreatmentImage = (img) => {
    if (!img) return '/images/treatment-laser.svg';
    if (img.startsWith('./')) return img.replace(/^\./, '');
    if (!img.startsWith('/') && !img.startsWith('http')) return `/${img}`;
    return img;
  };

  const handleBookNow = () => {
    navigate('/book-appointment', { state: { preselectedTreatment: treatment.name } });
  };

  return (
    <>
      <SEO 
        title={treatment.name}
        description={treatment.shortDesc}
      />

      {/* Breadcrumb Navigation */}
      <div className="bg-white border-b border-[#E4E7EC] py-3 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 text-[#667085]">
          <Link to="/" className="hover:text-[#0FA58C]">Home</Link>
          <span>/</span>
          <Link to="/treatments" className="hover:text-[#0FA58C]">Treatments</Link>
          <span>/</span>
          <span className="text-[#0B2D58] font-semibold">{treatment.name}</span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-[#F3FAFA] to-white py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#A7E7DD] text-[#0FA58C] text-xs font-semibold uppercase tracking-wider font-ui">
                {treatment.category}
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#0B2D58] tracking-tight">
                {treatment.name}
              </h1>

              <p className="text-base sm:text-lg text-[#667085] leading-relaxed">
                {treatment.shortDesc}
              </p>

              {/* Quick Specs Pill Grid */}
              {/* <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-white border border-[#A7E7DD]">
                  <span className="text-[11px] text-[#667085] block font-medium">Session Duration</span>
                  <span className="text-xs sm:text-sm font-bold text-[#0B2D58] flex items-center gap-1.5 mt-0.5">
                    <Clock className="w-3.5 h-3.5 text-[#0FA58C]" /> {treatment.duration}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-white border border-[#A7E7DD]">
                  <span className="text-[11px] text-[#667085] block font-medium">Expected Downtime</span>
                  <span className="text-xs sm:text-sm font-bold text-[#0B2D58] flex items-center gap-1.5 mt-0.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#0FA58C]" /> {treatment.downtime}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-white border border-[#A7E7DD] col-span-2 sm:col-span-1">
                  <span className="text-[11px] text-[#667085] block font-medium">Sessions Recommended</span>
                  <span className="text-xs sm:text-sm font-bold text-[#0B2D58] flex items-center gap-1.5 mt-0.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#0FA58C]" /> {treatment.sessionsRecommended.split(' ')[0]} Sessions
                  </span>
                </div>
              </div> */}

              <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <button
                  onClick={handleBookNow}
                  className="btn-teal text-base py-3.5 px-8 shadow-md"
                >
                  <Calendar className="w-5 h-5" />
                  <span>Book Consultation for This Treatment</span>
                </button>
                <Link to="/treatments" className="btn-outline-navy text-sm py-3.5 px-5 justify-center">
                  <ArrowLeft className="w-4 h-4" />
                  <span>All Treatments</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden shadow-2xl border-2 border-white bg-white aspect-[4/3]">
                <img 
                  src={formatTreatmentImage(treatment.heroImage)} 
                  alt={treatment.name} 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = '/images/treatment-laser.svg';
                  }}
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Detailed Description & Medical Breakdown */}
      <section className="py-16 bg-white border-y border-[#E4E7EC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* What Treatment Involves */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0B2D58] mb-4">
              What the Treatment Involves
            </h2>
            <p className="text-[#667085] text-base leading-relaxed">
              {treatment.fullDesc}
            </p>
          </div>

          {/* Potential Benefits */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0B2D58] mb-6">
              Potential Clinical Benefits
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {treatment.benefits.map((benefit, i) => (
                <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-[#F3FAFA] border border-[#A7E7DD]/50">
                  <CheckCircle2 className="w-5 h-5 text-[#0FA58C] flex-shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm font-medium text-[#344054]">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Who May Be Suitable */}
          <div className="p-6 rounded-2xl bg-white border border-[#A7E7DD] shadow-sm">
            <h3 className="text-lg font-serif font-bold text-[#0B2D58] mb-2 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-[#0FA58C]" />
              Who May Be Suitable
            </h3>
            <p className="text-sm text-[#667085] leading-relaxed">
              {treatment.suitability}
            </p>
            <p className="text-xs text-slate-400 mt-3 italic">
              * Note: A doctor consultation is mandatory prior to receiving any clinical laser or chemical procedure. Contraindications such as active infections, pregnancy, or photosensitizing medications will be evaluated during your visit.
            </p>
          </div>

          {/* FAQs Accordion */}
          {treatment.faqs && treatment.faqs.length > 0 && (
            <div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0B2D58] mb-6">
                Frequently Asked Questions
              </h2>
              <div className="space-y-3">
                {treatment.faqs.map((faq, i) => (
                  <div key={i} className="border border-slate-200 rounded-xl overflow-hidden bg-white">
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                      className="w-full text-left p-5 flex justify-between items-center font-bold text-[#0B2D58] text-sm hover:text-[#0FA58C]"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${openFaq === i ? 'rotate-180 text-[#0FA58C]' : 'text-slate-400'}`} />
                    </button>
                    {openFaq === i && (
                      <div className="px-5 pb-5 text-xs sm:text-sm text-[#667085] border-t border-slate-100 pt-3 leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Bottom Consultation Box */}
          <div className="p-8 rounded-2xl bg-[#0B2D58] text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
            <div>
              <h3 className="text-xl font-serif font-bold">Ready to consult Dr. Parvez Shaikh?</h3>
              <p className="text-xs text-slate-300 mt-1">Confirmed advance booking.</p>
            </div>
            <button
              onClick={handleBookNow}
              className="btn-teal text-sm py-3 px-6 shadow-md flex-shrink-0"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment Now</span>
            </button>
          </div>

        </div>
      </section>
    </>
  );
};
