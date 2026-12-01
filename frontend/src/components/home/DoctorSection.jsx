import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Award, GraduationCap, CheckCircle2, MapPin, Phone, Clock, Building2, ShieldCheck } from 'lucide-react';
import { DOCTORS } from '../../utils/clinicData';

export const DoctorSection = () => {
  const leadDoctor = DOCTORS[0]; // Dr. Parvez Shaikh (MBBS)

  return (
    <section className="py-20 bg-[#F3FAFA] border-t border-[#E4E7EC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header / Intro */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#A7E7DD] text-[#0FA58C] text-xs font-bold uppercase tracking-wider mb-4 shadow-xs">
            Meet Our Doctor
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#0B2D58] tracking-tight">
            {leadDoctor.name}
          </h2>
          <p className="text-lg sm:text-xl font-semibold text-[#0FA58C] mt-2">
            {leadDoctor.qualifications}
          </p>

          {/* Experience & Affiliation Badges */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-4">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#A7E7DD] text-xs sm:text-sm font-semibold text-[#0B2D58] shadow-xs">
              <GraduationCap className="w-4 h-4 text-[#0FA58C]" />
              GMC JJ Hospital, Mumbai
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-xs sm:text-sm font-semibold text-teal-800 shadow-xs">
              <Award className="w-4 h-4 text-[#0FA58C]" />
              10+ Years Experience | Former Ministry Hospital – KSA
            </span>
            <Link 
              to="/about#certifications" 
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#0FA58C] text-xs sm:text-sm font-bold text-[#0FA58C] shadow-xs hover:bg-teal-50 transition-colors"
            >
              <ShieldCheck className="w-4 h-4 text-[#0FA58C]" />
              MMC Reg: 2002/09/3343
            </Link>
          </div>

          <p className="text-base sm:text-lg text-[#0B2D58] font-medium leading-relaxed mt-4">
            Specialist in General Medicine, Diabetes Care, Thyroid Management, Skin &amp; Hair Treatments.
          </p>
          <p className="text-[#667085] text-sm sm:text-base leading-relaxed mt-3">
            {leadDoctor.bio}
          </p>
        </div>

        {/* Clinical Specialties Grid */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#A7E7DD] shadow-sm mb-10 max-w-4xl mx-auto">
          <p className="text-xs uppercase font-bold text-[#0B2D58] tracking-wider mb-4 text-center">
            Key Areas of Clinical Focus &amp; Treatments:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {leadDoctor.specialties.map((spec, i) => (
              <div key={i} className="flex items-center gap-2 text-xs sm:text-sm text-[#344054] bg-[#F3FAFA] p-2.5 rounded-xl border border-slate-100">
                <CheckCircle2 className="w-4 h-4 text-[#0FA58C] flex-shrink-0" />
                <span className="font-medium">{spec}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Consultation Centres Cards (Side by Side Grid) */}
        <div className="max-w-5xl mx-auto mb-10">
          <p className="text-xs uppercase font-bold text-[#0B2D58] tracking-wider mb-4 text-center">
            Consultation Centres in Jogeshwari West
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Centre 1: Fatima Clinic */}
            <div className="p-6 sm:p-7 rounded-3xl bg-white border-2 border-[#A7E7DD] shadow-md flex flex-col justify-between space-y-4 hover:border-[#0FA58C] transition-colors">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-teal-50 text-[#0FA58C] text-[11px] font-bold uppercase tracking-wider mb-1">
                      Main Consultation Centre
                    </span>
                    <h3 className="text-lg font-serif font-bold text-[#0B2D58]">
                      Fatima's General &amp; Laser Skin Hair Clinic
                    </h3>
                  </div>
                  <Building2 className="w-6 h-6 text-[#0FA58C] flex-shrink-0 mt-1" />
                </div>
                <p className="text-xs sm:text-sm text-[#475467] leading-relaxed">
                  Our primary consultation centre for General Medicine, Skin Care, Hair Treatments, Hair Transplant, PRP Therapy, Chemical Peels, Laser Hair Removal and Family Healthcare.
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 space-y-2 text-xs text-[#344054]">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#0FA58C] flex-shrink-0 mt-0.5" />
                  <span>Shop No. 1, Meadows Park CHS, Aqsa Masjid Road, Shastri Nagar, Jogeshwari West, Mumbai – 400102</span>
                </div>
                <div className="flex items-center gap-2 font-semibold text-[#0B2D58]">
                  <Phone className="w-4 h-4 text-[#0FA58C] flex-shrink-0" />
                  <a href="tel:8082569045" className="hover:text-[#0FA58C]">8082569045</a>
                  <span>|</span>
                  <a href="tel:9892326765" className="hover:text-[#0FA58C]">9892326765</a>
                </div>
                <div className="flex items-center gap-2 text-[#0FA58C] font-bold">
                  <Clock className="w-4 h-4 flex-shrink-0" />
                  <span>Morning: 11:30 - 15:00 | Evening: 19:30 - 23:30</span>
                </div>
              </div>
            </div>

            {/* Centre 2: ASHMJ Diagnostic & Daycare */}
            <div className="p-6 sm:p-7 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col justify-center space-y-4 hover:border-[#A7E7DD] transition-colors">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-bold uppercase tracking-wider mb-1">
                    Also Consulting At
                  </span>
                  <h3 className="text-lg font-serif font-bold text-[#0B2D58]">
                    ASHMJ Diagnostic &amp; Daycare
                  </h3>
                </div>
                <Building2 className="w-6 h-6 text-slate-500 flex-shrink-0 mt-1" />
              </div>

              <div className="pt-3 border-t border-slate-100 text-xs sm:text-sm text-[#344054]">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#0FA58C] flex-shrink-0 mt-0.5" />
                  <span>Shop No 2, Sunmeet Trade Point, SV Road, Amboli Naka, Andheri (w), Mumbai 400058.</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/book-appointment" className="btn-teal text-sm py-3 px-8 shadow-md flex items-center justify-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>Book Consultation with Dr. Parvez Shaikh</span>
          </Link>
          <a href="tel:8082569045" className="btn-outline-navy text-sm py-3 px-8 flex items-center justify-center gap-2">
            <Phone className="w-4 h-4 text-[#0FA58C]" />
            <span>Call Clinic: 8082569045</span>
          </a>
        </div>

      </div>
    </section>
  );
};
