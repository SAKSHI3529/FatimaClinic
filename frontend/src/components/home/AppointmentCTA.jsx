import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ShieldCheck, Clock, ArrowRight } from 'lucide-react';
import { CLINIC_INFO } from '../../utils/clinicData';

export const AppointmentCTA = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-[#0B2D58] via-[#071C38] to-[#0B2D58] text-white relative overflow-hidden">
      {/* Decorative Subtle Ambient Teal Glow */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#0FA58C]/20 blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#A7E7DD]/10 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#A7E7DD] text-xs font-semibold uppercase tracking-wider font-ui">
            <ShieldCheck className="w-4 h-4 text-[#0FA58C]" />
            Advance Confirmed Booking
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight">
            Ready to Begin Your Care Journey?
          </h2>

          <p className="text-slate-300 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            Book your consultation with Fatima Clinic today. Select your preferred date, pick an available time slot, and lock your doctor consultation.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              to="/book-appointment" 
              className="btn-teal text-base py-3.5 px-8 shadow-xl w-full sm:w-auto"
            >
              <Calendar className="w-5 h-5" />
              <span>Book Your Appointment</span>
            </Link>

            <Link 
              to="/contact" 
              className="btn-outline-navy bg-white/10 text-white border-white/30 hover:bg-white hover:text-[#0B2D58] text-base py-3.5 px-7 w-full sm:w-auto"
            >
              <span>Contact Clinic</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-300">
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#A7E7DD]" /> Quick 2-Minute Booking
            </span>
            <span>&bull;</span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#A7E7DD]" /> Mandatory Advance Fee Eliminates No-Shows
            </span>
          </div>

        </div>
      </div>
    </section>
  );
};
