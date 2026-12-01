import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Calendar, 
  Phone, 
  MessageCircle, 
  Sparkles
} from 'lucide-react';
import { CLINIC_INFO } from '../../utils/clinicData';

export const HydraFacialSection = () => {
  const navigate = useNavigate();

  const handleBookNow = () => {
    navigate('/book-appointment', { 
      state: { preselectedTreatment: '14-Step Hydra Facial' } 
    });
  };

  const whatsappMessage = encodeURIComponent(
    "Hello Fatima Clinic, I would like to book the 14-Step Hydra Facial treatment. Please share available slots."
  );

  const benefitsLeft = [
    "Deep cleansing & exfoliation",
    "Hydration boost",
    "Smoother-looking skin",
    "Brighter, refreshed glow"
  ];

  const benefitsRight = [
    "Helps unclog pores",
    "Supports a clearer-looking complexion",
    "Improves skin texture & tone",
    "Non-invasive, with no downtime"
  ];

  const steps = [
    { num: 1, name: "Girl Line" },
    { num: 2, name: "Abrasion" },
    { num: 3, name: "Ultra Sound" },
    { num: 4, name: "Cold Hammer" },
    { num: 5, name: "Shovel" },
    { num: 6, name: "Ultra Sound Eye" },
    { num: 7, name: "RF" },
    { num: 8, name: "Spray Gun" },
    { num: 9, name: "Magic Ball" },
    { num: 10, name: "Bubble Pen" },
    { num: 11, name: "HF" },
    { num: 12, name: "LED Mask" },
    { num: 13, name: "Oxygeno Handle" },
    { num: 14, name: "Diamond Derma Abrasion" }
  ];

  return (
    <section className="py-8 lg:py-10 bg-[#F3FAFA]/60 relative overflow-hidden border-b border-[#E4E7EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Poster Image Card (Contained height so it fits within a single screen) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-[#A7E7DD] bg-white group max-w-sm lg:max-w-none">
              {/* Badge */}
              <div className="absolute top-3 left-3 z-10 bg-amber-600 text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-md flex items-center gap-1 font-ui">
                <Sparkles className="w-3 h-3" />
                <span>New Treatment</span>
              </div>

              <img 
                src="/treatments/hydra-facial.jpg" 
                alt="14-Step Hydra Facial Poster"
                className="max-h-[380px] sm:max-h-[440px] lg:max-h-[490px] w-auto object-contain block mx-auto transition-transform duration-500 group-hover:scale-[1.01]"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = '/images/hydra-facial-poster.jpg';
                }}
              />
            </div>
          </div>

          {/* Right Column: Content matching the reference layout */}
          <div className="lg:col-span-7 space-y-4 lg:space-y-5">
            
            {/* Header */}
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#0B2D58] tracking-tight">
                14-Step Hydra Facial
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-[#0FA58C] tracking-wide mt-1">
                Deep Cleanse &bull; Hydrate &bull; Rejuvenate
              </p>
              <p className="text-xs sm:text-sm text-[#667085] leading-relaxed mt-2 max-w-2xl">
                Advanced skincare for healthier, glowing skin. Our 14-step Hydra Facial combines cleansing, exfoliation, hydration and LED light therapy in a single comfortable session.
              </p>
            </div>

            {/* Key Benefits (Compact 2-column bulleted list) */}
            <div className="pt-1">
              <h3 className="text-xs sm:text-sm font-bold text-[#0B2D58] uppercase tracking-wider mb-2 font-ui">
                Key Benefits
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs sm:text-sm text-[#344054]">
                <div className="space-y-1.5">
                  {benefitsLeft.map((b, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="text-[#0FA58C] text-xs font-bold">✦</span>
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
                <div className="space-y-1.5">
                  {benefitsRight.map((b, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="text-[#0FA58C] text-xs font-bold">✦</span>
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* The 14 Steps (Compact horizontal numbered pills) */}
            <div className="pt-1">
              <h3 className="text-xs sm:text-sm font-bold text-[#0B2D58] uppercase tracking-wider mb-2 font-ui">
                The 14 Steps
              </h3>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {steps.map((s) => (
                  <span
                    key={s.num}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-slate-200 text-[11px] sm:text-xs font-medium text-slate-700 shadow-2xs hover:border-[#0FA58C] transition-colors"
                  >
                    <span className="font-bold text-amber-700">{s.num}</span>
                    <span>{s.name}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Actions / CTA Buttons */}
            <div className="pt-3 flex flex-wrap items-center gap-3">
              <a
                href="tel:8082569045"
                className="bg-[#0B2D58] hover:bg-[#071d38] text-white px-5 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold shadow-sm flex items-center gap-2 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#A7E7DD]" />
                <span>Call to Book</span>
              </a>

              <a
                href={`https://wa.me/${CLINIC_INFO.whatsapp.replace(/[^0-9]/g, '')}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] hover:bg-[#1ebd5a] text-white px-5 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold shadow-sm flex items-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Us</span>
              </a>

              <button
                onClick={handleBookNow}
                className="bg-[#0FA58C] hover:bg-[#0c8a75] text-white px-5 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold shadow-sm flex items-center gap-2 transition-colors"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book Online</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
