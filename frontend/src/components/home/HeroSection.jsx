import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ArrowRight, Sparkles, Zap, Scissors, Stethoscope, Users, Heart } from 'lucide-react';

export const HeroSection = () => {
  return (
    <section 
      id="hero"
      className="relative overflow-hidden w-full min-h-[500px] lg:min-h-[560px] xl:min-h-[600px] flex items-center bg-[#E2F2F4] bg-cover bg-center bg-no-repeat border-b border-[#E4E7EC]"
      style={{
        backgroundImage: `url('/hero-bg.webp')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Subtle Soft Gradient on Mobile/Tablet so text has maximum contrast without darkening the model */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#E2F2F4]/95 via-[#E2F2F4]/75 to-transparent sm:from-[#E2F2F4]/80 sm:via-[#E2F2F4]/30 sm:to-transparent lg:from-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-14 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Official Content & High-Conversion CTAs */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6 max-w-xl">
            
            {/* Small Label */}
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#0FA58C]">
              <span className="flex h-2 w-2 rounded-full bg-[#0FA58C]"></span>
              <span>WELCOME TO FATIMA CLINIC</span>
            </div>

            {/* Official Main Heading */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#0B2D58] leading-[1.15] tracking-tight">
              Your Skin. <br />
              Your Confidence. <br />
              <span className="text-[#0FA58C]">Our Care.</span>
            </h1>

            {/* Official Supporting Text */}
            <p className="text-sm sm:text-base text-[#344054] font-medium max-w-lg leading-relaxed">
              Discover personalized skin, hair and laser treatments designed around your needs, with professional consultation and compassionate care.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <Link 
                to="/book-appointment" 
                className="btn-teal text-sm sm:text-base py-3 px-7 shadow-lg flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Book an Appointment</span>
                <ArrowRight className="w-4 h-4 ml-0.5" />
              </Link>
              <Link 
                to="/treatments" 
                className="btn-outline-navy bg-white/90 backdrop-blur-sm text-sm sm:text-base py-3 px-6 shadow-xs flex items-center justify-center"
              >
                <span>Explore Treatments</span>
              </Link>
            </div>

            {/* 3 Trust Badges Matching Reference */}
            <div className="pt-5 border-t border-[#0B2D58]/15 flex flex-wrap items-center gap-5 text-[#0B2D58]">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-[#0FA58C]/15 text-[#0FA58C] flex items-center justify-center">
                  <Users className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs sm:text-sm font-semibold">Expert Consultation</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-[#0FA58C]/15 text-[#0FA58C] flex items-center justify-center">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs sm:text-sm font-semibold">Advanced Treatments</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-[#0FA58C]/15 text-[#0FA58C] flex items-center justify-center">
                  <Heart className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs sm:text-sm font-semibold">Personalized Care</span>
              </div>
            </div>

          </div>

          {/* Right Column: Floating Quick Services Card Matching Reference */}
          <div className="hidden lg:flex lg:col-span-5 justify-end">
            <div className="bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-[#A7E7DD]/60 w-64 space-y-2.5">
              <Link to="/treatments" className="flex items-center gap-3 p-2 rounded-xl hover:bg-[#E2F2F4]/60 transition-colors group">
                <div className="w-9 h-9 rounded-xl bg-[#0FA58C]/10 text-[#0FA58C] flex items-center justify-center group-hover:bg-[#0FA58C] group-hover:text-white transition-colors">
                  <Sparkles className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-[#0B2D58] group-hover:text-[#0FA58C]">Skin Care Treatments</span>
              </Link>
              <Link to="/treatments" className="flex items-center gap-3 p-2 rounded-xl hover:bg-[#E2F2F4]/60 transition-colors group">
                <div className="w-9 h-9 rounded-xl bg-[#0FA58C]/10 text-[#0FA58C] flex items-center justify-center group-hover:bg-[#0FA58C] group-hover:text-white transition-colors">
                  <Zap className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-[#0B2D58] group-hover:text-[#0FA58C]">Laser Procedures</span>
              </Link>
              <Link to="/treatments" className="flex items-center gap-3 p-2 rounded-xl hover:bg-[#E2F2F4]/60 transition-colors group">
                <div className="w-9 h-9 rounded-xl bg-[#0FA58C]/10 text-[#0FA58C] flex items-center justify-center group-hover:bg-[#0FA58C] group-hover:text-white transition-colors">
                  <Scissors className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-[#0B2D58] group-hover:text-[#0FA58C]">Hair Care Solutions</span>
              </Link>
              <Link to="/treatments" className="flex items-center gap-3 p-2 rounded-xl hover:bg-[#E2F2F4]/60 transition-colors group">
                <div className="w-9 h-9 rounded-xl bg-[#0FA58C]/10 text-[#0FA58C] flex items-center justify-center group-hover:bg-[#0FA58C] group-hover:text-white transition-colors">
                  <Stethoscope className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-[#0B2D58] group-hover:text-[#0FA58C]">General Consultation</span>
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
