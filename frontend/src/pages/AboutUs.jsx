import React from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/common/SEO';
import { 
  ShieldCheck, 
  Heart, 
  Microscope, 
  Award, 
  Calendar, 
  CheckCircle2, 
  Building2, 
  Users,
  GraduationCap
} from 'lucide-react';
import { DOCTORS, CLINIC_INFO } from '../utils/clinicData';
import { DoctorCertifications } from '../components/common/DoctorCertifications';

export const AboutUs = () => {
  return (
    <>
      <SEO 
        title="About Us"
        description="Learn about Fatima Clinic's medical philosophy, doctor qualifications, modern laser facilities, and patient-first approach to dermatology and skincare."
      />

      {/* Hero Header */}
      <section className="bg-gradient-to-b from-[#F3FAFA] to-white py-16 lg:py-24 border-b border-[#E4E7EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#A7E7DD] text-[#0FA58C] text-xs font-semibold uppercase tracking-wider mb-4 font-ui">
            About Fatima Clinic
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-[#0B2D58] tracking-tight">
            Our Medical Philosophy &amp; Patient Commitment
          </h1>
          <p className="mt-4 text-[#667085] text-base sm:text-lg leading-relaxed">
            Founded with a vision to make evidence-based dermatology, laser safety, and compassionate care accessible under direct doctor supervision.
          </p>
        </div>
      </section>

      {/* Philosophy & Approach */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            
            <div className="space-y-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0FA58C] font-ui">
                The Fatima Clinic Standard
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#0B2D58]">
                Dermatology Built on Clinical Integrity
              </h2>
              <p className="text-[#667085] leading-relaxed">
                In an era dominated by cosmetic trends and aggressive marketing, Fatima Clinic stands apart by rooting every procedure in dermatological science. We do not promote unnecessary treatments or promise overnight miracles.
              </p>
              <p className="text-[#667085] leading-relaxed">
                Whether diagnosing persistent acne, clearing stubborn pigmentation, or performing follicular extraction for hair restoration, our medical team takes the time to explain the physiological mechanisms, expected recovery, and long-term barrier protection.
              </p>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#F3FAFA] border border-[#A7E7DD]/50">
                  <Heart className="w-6 h-6 text-[#0FA58C] mb-2" />
                  <h4 className="font-bold text-[#0B2D58] text-sm">Empathetic Care</h4>
                  <p className="text-xs text-[#667085] mt-1">We listen to your skin struggles with compassion and confidentiality.</p>
                </div>
                <div className="p-4 rounded-xl bg-[#F3FAFA] border border-[#A7E7DD]/50">
                  <Microscope className="w-6 h-6 text-[#0FA58C] mb-2" />
                  <h4 className="font-bold text-[#0B2D58] text-sm">Evidence-Based</h4>
                  <p className="text-xs text-[#667085] mt-1">Only FDA-cleared devices and medically backed pharmacology.</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-xl border border-[#A7E7DD] aspect-[4/3]">
                <img 
                  src="/images/dr-parvez-treatment-room.jpg" 
                  alt="Dr. Parvez Shaikh in clinical laser &amp; skincare procedure room at Fatima Clinic" 
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Meet the Doctors */}
      <section className="py-20 bg-[#F3FAFA] border-y border-[#E4E7EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0FA58C] font-ui">
              Our Medical Leadership
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#0B2D58] tracking-tight mt-1">
              Meet Dr. Parvez Shaikh (MBBS)
            </h2>
            <p className="text-[#667085] mt-3 text-base">
              Consult with a distinguished clinician specializing in General Medicine, Diabetes &amp; Thyroid Care, and advanced Clinical Skin &amp; Hair treatments.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            {DOCTORS.map((doc) => (
              <div key={doc.id} className="clinical-card p-6 sm:p-10 bg-white rounded-3xl border border-[#A7E7DD] shadow-lg space-y-6">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-teal-50 text-[#0FA58C] text-xs font-bold uppercase tracking-wider mb-2">
                    {doc.role}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#0B2D58]">{doc.name}</h3>
                  <p className="text-base text-[#0FA58C] font-semibold mt-1">{doc.qualifications}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F3FAFA] border border-[#A7E7DD] text-xs sm:text-sm font-semibold text-[#0B2D58]">
                    <GraduationCap className="w-4 h-4 text-[#0FA58C]" />
                    GMC JJ Hospital, Mumbai
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-50 border border-teal-200 text-xs sm:text-sm font-semibold text-teal-800">
                    <Award className="w-4 h-4 text-[#0FA58C]" />
                    {doc.experience}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#0FA58C] text-xs sm:text-sm font-bold text-[#0FA58C] shadow-xs">
                    <ShieldCheck className="w-4 h-4 text-[#0FA58C]" />
                    MMC Reg: 2002/09/3343
                  </span>
                </div>

                <p className="text-sm font-semibold text-[#0FA58C]">
                  Specialist in General Medicine, Diabetes Care, Thyroid Management, Skin &amp; Hair Treatments.
                </p>

                <p className="text-sm sm:text-base text-[#667085] leading-relaxed">
                  {doc.bio}
                </p>

                <div className="pt-2">
                  <span className="text-xs font-bold text-[#0B2D58] block mb-2">Clinical Focus:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {doc.specialties.map((spec, i) => (
                      <span key={i} className="text-[11px] px-2.5 py-1 rounded-md bg-teal-50 text-teal-800 border border-teal-200">
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 flex items-center gap-3">
                  <Link to="/book-appointment" className="btn-teal text-xs py-2.5 px-5">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Book Consultation</span>
                  </Link>
                  <a href="tel:8082569045" className="btn-outline-navy text-xs py-2.5 px-4">
                    <span>Call: 8082569045</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Verified Certifications & Documents Section */}
          <DoctorCertifications variant="full" />

          {/* Consultation Centres Grid */}
          <div className="mt-16 pt-12 border-t border-[#A7E7DD]/50">
            <h3 className="text-center font-serif font-bold text-2xl text-[#0B2D58] mb-8">
              Consultation Centres in Jogeshwari West, Mumbai
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              
              {/* Centre 1 */}
              <div className="p-6 rounded-2xl bg-white border-2 border-[#A7E7DD] shadow-sm space-y-3">
                <span className="inline-block px-3 py-1 rounded-full bg-teal-50 text-[#0FA58C] text-xs font-bold uppercase tracking-wider">
                  Main Consultation Centre
                </span>
                <h4 className="font-serif font-bold text-lg text-[#0B2D58]">
                  Fatima's General &amp; Laser Skin Hair Clinic
                </h4>
                <p className="text-xs text-[#667085] leading-relaxed">
                  Our primary consultation centre for General Medicine, Skin Care, Hair Treatments, Hair Transplant, PRP Therapy, Chemical Peels, Laser Hair Removal and Family Healthcare.
                </p>
                <div className="text-xs text-[#344054] pt-2 border-t border-slate-100 space-y-1">
                  <p><strong>Address:</strong> Shop No. 1, Meadows Park CHS, Aqsa Masjid Road, Shastri Nagar, Jogeshwari West, Mumbai – 400102</p>
                  <p><strong>Phone:</strong> <a href="tel:8082569045" className="text-[#0FA58C] font-bold">8082569045</a> | <a href="tel:9892326765" className="text-[#0FA58C] font-bold">9892326765</a></p>
                  <p className="text-[#0FA58C] font-bold"><strong>Timings:</strong> Morning: 11:30 - 15:00 | Evening: 19:30 - 23:30</p>
                </div>
              </div>

              {/* Centre 2 */}
              <div className="p-6 rounded-2xl bg-white/90 border border-slate-200 shadow-xs space-y-3 flex flex-col justify-center">
                <span className="inline-block w-fit px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wider">
                  Also Consulting At
                </span>
                <h4 className="font-serif font-bold text-lg text-[#0B2D58]">
                  ASHMJ Diagnostic &amp; Daycare
                </h4>
                <div className="text-xs text-[#344054] pt-2 border-t border-slate-100">
                  <p><strong>Address:</strong> Shop No 2, Sunmeet Trade Point, SV Road, Amboli Naka, Andheri (w), Mumbai 400058.</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Facilities & Sterilization Standards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0FA58C] font-ui">
              Clinic Sanctuary
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#0B2D58] tracking-tight mt-1">
              Modern Facilities &amp; Hospital-Grade Hygiene
            </h2>
            <p className="text-[#667085] mt-3 text-base">
              Every room is sanitized between patient appointments in strict compliance with infection control protocols.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-[#F3FAFA] border border-[#A7E7DD]/50">
              <Building2 className="w-8 h-8 text-[#0FA58C] mb-4" />
              <h3 className="text-lg font-serif font-bold text-[#0B2D58] mb-2">Private Consultation Suites</h3>
              <p className="text-xs text-[#667085] leading-relaxed">
                Discreet rooms designed for relaxed discussions where your medical history and concerns are assessed confidentially.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#F3FAFA] border border-[#A7E7DD]/50">
              <ShieldCheck className="w-8 h-8 text-[#0FA58C] mb-4" />
              <h3 className="text-lg font-serif font-bold text-[#0B2D58] mb-2">Sterilization &amp; Autoclaving</h3>
              <p className="text-xs text-[#667085] leading-relaxed">
                Hospital-grade autoclave sterilization for all surgical and micro-needling instruments, ensuring absolute peace of mind.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#F3FAFA] border border-[#A7E7DD]/50">
              <Award className="w-8 h-8 text-[#0FA58C] mb-4" />
              <h3 className="text-lg font-serif font-bold text-[#0B2D58] mb-2">Cooling Laser Safety</h3>
              <p className="text-xs text-[#667085] leading-relaxed">
                Equipped with protective eyewear, dedicated optical filters, and sapphire tip chillers that protect the epidermis.
              </p>
            </div>
          </div>

          <div className="mt-16 text-center">
            <Link to="/book-appointment" className="btn-teal text-base py-3.5 px-8">
              <Calendar className="w-4 h-4" />
              <span>Book Your Consultation Today</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
