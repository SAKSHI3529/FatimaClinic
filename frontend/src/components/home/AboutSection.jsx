import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { CLINIC_INFO } from '../../utils/clinicData';

export const AboutSection = () => {
  return (
    <section className="py-20 bg-white border-y border-[#E4E7EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image Composition */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl border border-[#A7E7DD] bg-[#F3FAFA]">
                <img 
                  src="/images/dr-parvez-shaikh.jpg" 
                  alt="Dr. Parvez Shaikh (MBBS) - Fatima Clinic" 
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Copy */}
          <div className="lg:col-span-6 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F3FAFA] border border-[#A7E7DD] text-[#0FA58C] text-xs font-semibold uppercase tracking-wider">
              About Fatima Clinic
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#0B2D58] tracking-tight">
              Care That Puts You First
            </h2>

            <p className="text-[#667085] text-base sm:text-lg leading-relaxed">
              Led by <strong className="text-[#0B2D58]">Dr. Parvez Shaikh (MBBS, GMC JJ Hospital)</strong>, Fatima's General &amp; Laser Skin Hair Clinic delivers compassionate, evidence-backed medical and aesthetic healthcare in Jogeshwari West, Mumbai. With over a decade of clinical excellence—including service at Ministry Hospital (KSA)—we offer comprehensive solutions from General Medicine, Diabetes &amp; Thyroid management to advanced Laser, PRP, and Hair Transplantation.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#0FA58C] flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-[#0B2D58]">Doctor-Led Diagnosis &amp; Consultation</h4>
                  <p className="text-xs text-[#667085]">Personalized clinical evaluations conducted directly by Dr. Parvez Shaikh.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#0FA58C] flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-[#0B2D58]">Two Convenient Consultation Centres</h4>
                  <p className="text-xs text-[#667085]">Consult at Meadows Park CHS (Shastri Nagar, Jogeshwari West) and ASHMJ Diagnostic &amp; Daycare (Andheri West).</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#0FA58C] flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-[#0B2D58]">Convenient Morning &amp; Evening Shifts</h4>
                  <p className="text-xs text-[#667085]">Morning: 11:30 AM – 3:00 PM | Evening: 7:30 PM – 11:30 PM for effortless patient scheduling.</p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <Link to="/about" className="btn-outline-navy text-sm py-3 px-6">
                <span>Learn More About Us</span>
                <ArrowRight className="w-4 h-4 text-[#0FA58C]" />
              </Link>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
