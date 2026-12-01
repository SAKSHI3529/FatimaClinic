import React from 'react';
import { Link } from 'react-router-dom';
import { 
  PhoneCall, 
  Mail, 
  MapPin, 
  Clock, 
  Calendar, 
  ArrowUpRight,
  ShieldCheck,
  MessageCircle
} from 'lucide-react';
import { CLINIC_INFO, TREATMENTS } from '../../utils/clinicData';

export const Footer = () => {
  return (
    <footer className="bg-[#0B2D58] text-slate-300 pt-16 pb-12 border-t border-[#16437E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#16437E]/70">
          
          {/* Col 1: Clinic Brand & Tagline */}
          <div className="space-y-4">
            <img src="/logo-white.png" alt="Fatima Clinic" className="h-16 w-auto object-contain" />
            <p className="text-xs uppercase tracking-widest text-[#A7E7DD] font-semibold">
              {CLINIC_INFO.tagline}
            </p>
            <p className="text-sm text-slate-300 leading-relaxed">
              Fatima Clinic provides comprehensive medical dermatology, laser cutaneous treatments, and trichology care under the guidance of certified doctors.
            </p>
            <div className="pt-2 flex items-center gap-3">
              <a 
                href={`https://wa.me/${CLINIC_INFO.whatsapp.replace(/[^0-9]/g, '')}`} 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0FA58C]/20 border border-[#0FA58C]/50 text-[#A7E7DD] text-xs font-semibold hover:bg-[#0FA58C] hover:text-white transition-all"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                WhatsApp Consultation
              </a>
            </div>
          </div>

          {/* Col 2: Treatments Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 font-ui">
              Treatments &amp; Services
            </h4>
            <ul className="space-y-2 text-sm">
              {TREATMENTS.slice(0, 6).map((t) => (
                <li key={t.id}>
                  <Link 
                    to={`/treatments/${t.slug}`} 
                    className="hover:text-[#A7E7DD] transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="text-[#0FA58C] text-xs group-hover:translate-x-0.5 transition-transform">&rsaquo;</span>
                    {t.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/treatments" className="text-[#A7E7DD] font-semibold text-xs inline-flex items-center gap-1 hover:underline pt-1">
                  View All Treatments <ArrowUpRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Quick Navigation */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 font-ui">
              Explore Clinic
            </h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-[#A7E7DD] transition-colors">About Fatima Clinic</Link></li>
              <li><Link to="/treatments" className="hover:text-[#A7E7DD] transition-colors">Treatment Protocols</Link></li>
              <li><Link to="/products" className="hover:text-[#A7E7DD] transition-colors">Skincare Products</Link></li>
              <li><Link to="/book-appointment" className="hover:text-[#A7E7DD] transition-colors">Book Online Appointment</Link></li>
              <li><Link to="/contact" className="hover:text-[#A7E7DD] transition-colors">Contact &amp; Clinic Hours</Link></li>
              <li><Link to="/admin/login" className="text-slate-400 hover:text-white transition-colors text-xs">Doctor / Staff Portal</Link></li>
            </ul>
          </div>

          {/* Col 4: Contact & Appointments */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 font-ui">
              Consultation Centres &amp; Hours
            </h4>
            <div className="space-y-2 text-xs text-slate-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#0FA58C] flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">Main Centre:</strong>
                  Shop No. 1, Meadows Park CHS, Aqsa Masjid Rd, Shastri Nagar, Jogeshwari West, Mumbai – 400102
                </div>
              </div>
              <div className="flex items-start gap-2 pt-1 border-t border-[#16437E]/50">
                <MapPin className="w-4 h-4 text-[#A7E7DD] flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">Also Consulting At:</strong>
                  ASHMJ Diagnostic &amp; Daycare, Shop No 2, Sunmeet Trade Point, SV Road, Amboli Naka, Andheri (w), Mumbai 400058.
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-2.5 text-sm text-slate-300 pt-1">
              <PhoneCall className="w-4 h-4 text-[#0FA58C] flex-shrink-0" />
              <div className="font-semibold text-white">
                <a href="tel:8082569045" className="hover:text-[#A7E7DD]">8082569045</a>
                <span className="text-[#A7E7DD] mx-1.5">|</span>
                <a href="tel:9892326765" className="hover:text-[#A7E7DD]">9892326765</a>
              </div>
            </div>

            <div className="flex items-start gap-2.5 text-xs text-[#A7E7DD] pt-1">
              <Clock className="w-4 h-4 text-[#0FA58C] flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">Morning: 11:30 AM - 3:00 PM</p>
                <p className="font-bold">Evening: 7:30 PM - 11:30 PM</p>
              </div>
            </div>

            <div className="pt-2">
              <Link to="/book-appointment" className="btn-teal text-xs w-full py-2.5 justify-center">
                <Calendar className="w-3.5 h-3.5" />
                <span>Book Appointment</span>
              </Link>
            </div>
          </div>

        </div>

        {/* Footer Bottom Strip */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-400 gap-4">
          <p>
            &copy; {new Date().getFullYear()} Fatima Clinic. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <span className="flex items-center gap-1 text-[#A7E7DD]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#0FA58C]" /> Verified Medical Clinic
            </span>
            <Link to="/contact" className="hover:text-white">Privacy Policy</Link>
            <Link to="/contact" className="hover:text-white">Appointment Terms</Link>
            <Link to="/contact" className="hover:text-white">Medical Disclaimer</Link>
          </div>
        </div>

      </div>
    </footer>
  );
};
