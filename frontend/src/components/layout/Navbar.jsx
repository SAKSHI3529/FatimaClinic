import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  PhoneCall, 
  Clock, 
  MapPin, 
  Calendar, 
  Menu, 
  X, 
  ShieldCheck, 
  ChevronRight
} from 'lucide-react';
import { CLINIC_INFO } from '../../utils/clinicData';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Treatments", path: "/treatments" },
    { name: "Products", path: "/products" },
    { name: "Contact", path: "/contact" }
  ];

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Top Pre-header Clinical Announcement Bar */}
      <div className="bg-[#0B2D58] text-white text-xs border-b border-[#16437E] py-2 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-[#A7E7DD] font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-[#0FA58C]" />
              {CLINIC_INFO.tagline}
            </span>
            <span className="hidden md:flex items-center gap-1.5 text-slate-300">
              <Clock className="w-3.5 h-3.5 text-[#A7E7DD]" />
              {CLINIC_INFO.workingHours.weekdays}
            </span>
          </div>

          <div className="flex items-center gap-5">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-[#A7E7DD]" />
              Jogeshwari West, Mumbai
            </span>
            <div className="inline-flex items-center gap-2 text-white font-semibold">
              <PhoneCall className="w-3.5 h-3.5 text-[#0FA58C]" />
              <a href="tel:8082569045" className="hover:text-[#A7E7DD] transition-colors">8082569045</a>
              <span className="text-[#A7E7DD]">|</span>
              <a href="tel:9892326765" className="hover:text-[#A7E7DD] transition-colors">9892326765</a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-[#E4E7EC]' 
          : 'bg-white border-b border-[#F3FAFA]'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            
            {/* Official Clinic Logo */}
            <Link to="/" className="flex items-center gap-3 group focus:outline-none" aria-label="Fatima Clinic Home">
              <img 
                src="/logo.png" 
                alt="Fatima Clinic - Consultation • Treatment • Care" 
                className="h-14 sm:h-16 w-auto object-contain transition-transform group-hover:scale-[1.02]"
              />
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center space-x-8 text-sm font-medium font-ui" aria-label="Main Navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`py-2 relative transition-colors ${
                    isActive(link.path)
                      ? 'text-[#0FA58C] font-semibold'
                      : 'text-[#344054] hover:text-[#0FA58C]'
                  }`}
                >
                  {link.name}
                  {isActive(link.path) && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#0FA58C] rounded-full"></span>
                  )}
                </Link>
              ))}
            </nav>

            {/* Right Action CTA */}
            <div className="hidden sm:flex items-center gap-3">
              <Link
                to="/book-appointment"
                className="btn-teal text-sm py-2.5 px-5"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Appointment</span>
              </Link>
            </div>

            {/* Mobile Hamburger Toggle Button */}
            <div className="flex items-center gap-2 md:hidden">
              <Link
                to="/book-appointment"
                className="btn-teal text-xs py-2 px-3 sm:hidden"
              >
                Book
              </Link>
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="p-2 rounded-lg text-[#0B2D58] hover:bg-[#F3FAFA] focus:outline-none"
                aria-label="Open Mobile Menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile Slide-in Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div 
            className="fixed inset-0 bg-[#0B2D58]/60 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />
          
          <div className="relative ml-auto w-80 max-w-[85vw] h-full bg-white shadow-2xl flex flex-col justify-between p-6 z-10 animate-slide-left">
            <div>
              <div className="flex justify-between items-center pb-6 border-b border-slate-100">
                <img src="/logo.png" alt="Fatima Clinic" className="h-12 w-auto object-contain" />
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-slate-500 hover:text-[#0B2D58] rounded-lg"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex flex-col space-y-3 mt-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between py-3 px-3 rounded-lg text-base font-semibold transition-colors ${
                      isActive(link.path)
                        ? 'bg-[#F3FAFA] text-[#0FA58C]'
                        : 'text-[#344054] hover:bg-slate-50 hover:text-[#0FA58C]'
                    }`}
                  >
                    <span>{link.name}</span>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </Link>
                ))}
              </nav>
            </div>

            <div className="pt-6 border-t border-slate-100">
              <div className="mb-4">
                <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-1">Direct Clinic Line</p>
                <a href={`tel:${CLINIC_INFO.phone}`} className="text-base font-bold text-[#0B2D58] flex items-center gap-2">
                  <PhoneCall className="w-4 h-4 text-[#0FA58C]" />
                  {CLINIC_INFO.phone}
                </a>
              </div>
              <Link
                to="/book-appointment"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-teal w-full justify-center py-3"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Appointment</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
