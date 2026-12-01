import React, { useState, useEffect } from 'react';
import { ShieldCheck, X, ZoomIn } from 'lucide-react';
import { CERTIFICATES } from '../../utils/clinicData';

export const DoctorCertifications = ({ variant = 'full' }) => {
  const [activeCert, setActiveCert] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveCert(null);
    };
    if (activeCert) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeCert]);

  if (variant === 'compact') {
    return (
      <div className="mt-6 pt-5 border-t border-[#A7E7DD]/60">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#0FA58C]" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#0B2D58]">
              Certifications &amp; Documents
            </span>
          </div>
          <span className="text-[11px] text-[#0FA58C] font-semibold">
            Click to view
          </span>
        </div>

        <div className={CERTIFICATES.length === 1 ? 'max-w-[200px]' : 'grid grid-cols-3 gap-2.5'}>
          {CERTIFICATES.map((cert) => (
            <button
              key={cert.id}
              type="button"
              onClick={() => setActiveCert(cert)}
              className="group relative aspect-[4/3] rounded-xl border border-[#A7E7DD] bg-slate-50 hover:border-[#0FA58C] hover:shadow-md transition-all overflow-hidden cursor-pointer p-1"
            >
              <img 
                src={cert.image} 
                alt={cert.alt} 
                className="w-full h-full object-cover object-center rounded-lg group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-[#0B2D58]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white rounded-xl">
                <ZoomIn className="w-4 h-4" />
              </div>
            </button>
          ))}
        </div>

        {/* Modal Lightbox */}
        {activeCert && (
          <CertificateModal cert={activeCert} onClose={() => setActiveCert(null)} />
        )}
      </div>
    );
  }

  // Full section for About Us page - Pure Image Cards without text clutter
  return (
    <div id="certifications" className="mt-16 pt-12 border-t border-[#A7E7DD]/50">
      <div className="text-center max-w-3xl mx-auto mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#A7E7DD] text-[#0FA58C] text-xs font-semibold uppercase tracking-wider mb-2 shadow-xs">
          <ShieldCheck className="w-3.5 h-3.5" />
          Certifications &amp; Documents
        </div>
        <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#0B2D58] tracking-tight">
          Verified Medical Accreditations
        </h3>
      </div>

      <div className={CERTIFICATES.length === 1 ? 'max-w-lg mx-auto' : 'grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto'}>
        {CERTIFICATES.map((cert) => (
          <div 
            key={cert.id} 
            onClick={() => setActiveCert(cert)}
            className="group relative bg-white rounded-2xl sm:rounded-3xl border-2 border-[#A7E7DD] hover:border-[#0FA58C] shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer p-2 flex items-center justify-center"
          >
            <div className={`relative w-full ${CERTIFICATES.length === 1 ? 'aspect-[4/3]' : 'aspect-[4/3] sm:aspect-[3/4]'} bg-slate-100 rounded-xl sm:rounded-2xl overflow-hidden flex items-center justify-center`}>
              <img 
                src={cert.image} 
                alt={cert.alt} 
                className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-[#0B2D58]/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#0B2D58] text-xs font-bold shadow-lg">
                  <ZoomIn className="w-4 h-4 text-[#0FA58C]" />
                  Click to View Full
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Lightbox */}
      {activeCert && (
        <CertificateModal cert={activeCert} onClose={() => setActiveCert(null)} />
      )}
    </div>
  );
};

const CertificateModal = ({ cert, onClose }) => {
  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#0B2D58]/85 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="relative max-w-4xl max-h-[92vh] bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-[#A7E7DD] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          type="button" 
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/90 hover:bg-white text-[#0B2D58] shadow-md transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="p-2 sm:p-4 bg-slate-900 flex items-center justify-center overflow-auto max-h-[90vh]">
          <img 
            src={cert.image} 
            alt={cert.alt} 
            className="max-h-[84vh] w-auto max-w-full object-contain rounded-lg"
          />
        </div>
      </div>
    </div>
  );
};

export default DoctorCertifications;
