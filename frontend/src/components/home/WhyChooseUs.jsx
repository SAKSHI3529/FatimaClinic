import React from 'react';
import { Stethoscope, ShieldCheck, Sparkles, HeartHandshake } from 'lucide-react';
import { WHY_CHOOSE_US } from '../../utils/clinicData';

const iconMap = {
  Stethoscope: Stethoscope,
  ShieldCheck: ShieldCheck,
  Sparkles: Sparkles,
  HeartHandshake: HeartHandshake
};

export const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F3FAFA] border border-[#A7E7DD] text-[#0FA58C] text-xs font-semibold uppercase tracking-wider mb-3">
            Our Clinical Standard
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#0B2D58] tracking-tight">
            Why Choose Fatima Clinic
          </h2>
          <p className="text-[#667085] mt-3 text-base">
            We prioritize medical diligence, patient comfort, and lasting dermatological results over high-volume sales.
          </p>
        </div>

        {/* 4 Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {WHY_CHOOSE_US.map((item) => {
            const Icon = iconMap[item.icon] || ShieldCheck;
            return (
              <div 
                key={item.id} 
                className="p-8 rounded-2xl bg-[#F3FAFA] border border-[#A7E7DD]/50 hover:border-[#0FA58C] transition-all hover:-translate-y-1 hover:shadow-lg flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-white text-[#0FA58C] shadow-sm border border-[#A7E7DD] flex items-center justify-center mb-6">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-serif font-bold text-[#0B2D58] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#667085] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-200/60 flex items-center gap-1.5 text-xs font-semibold text-[#0FA58C]">
                  <span>Verified Care Protocol</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
