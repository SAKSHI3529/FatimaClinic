import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Shield, Sparkles } from 'lucide-react';
import { TREATMENTS } from '../../utils/clinicData';

export const TreatmentsSection = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = [
    'All',
    'Laser Treatments',
    'Skin Treatments',
    'Hair Treatments',
    'PRP Treatments',
    'General Healthcare',
    'Specialized Therapies'
  ];

  const getCategoryCount = (cat) => {
    if (cat === 'All') return TREATMENTS.length;
    return TREATMENTS.filter(t => t.category === cat).length;
  };

  const filteredTreatments = activeCategory === 'All'
    ? TREATMENTS
    : TREATMENTS.filter(t => t.category === activeCategory);

  const formatTreatmentImage = (img) => {
    if (!img) return '/images/treatment-laser.svg';
    if (img.startsWith('./')) return img.replace(/^\./, '');
    if (!img.startsWith('/') && !img.startsWith('http')) return `/${img}`;
    return img;
  };

  return (
    <section className="py-20 bg-[#F3FAFA] border-b border-[#E4E7EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#A7E7DD] text-[#0FA58C] text-xs font-semibold uppercase tracking-wider mb-3">
              Doctor-Led Clinical Services
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#0B2D58] tracking-tight">
              Explore Our Treatments
            </h2>
            <p className="text-[#667085] mt-3 text-base max-w-xl">
              From advanced laser hair removal to medical chemical peels and follicular restoration, every service is tailored to your unique anatomical goals.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 sm:px-4 py-2 rounded-full text-xs font-semibold transition-all font-ui flex items-center gap-1.5 ${
                  activeCategory === cat
                    ? 'bg-[#0B2D58] text-white shadow-md'
                    : 'bg-white text-[#667085] hover:text-[#0B2D58] border border-[#E4E7EC] hover:border-[#0FA58C]'
                }`}
              >
                <span>{cat}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                  activeCategory === cat ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                }`}>
                  {getCategoryCount(cat)}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Treatment Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTreatments.map((treatment) => (
            <Link
              key={treatment.id}
              to={`/treatments/${treatment.slug}`}
              className="clinical-card group flex flex-col justify-between overflow-hidden"
            >
              <div>
                {/* Image Container with Zoom Effect */}
                <div className="aspect-[16/10] overflow-hidden relative bg-slate-100">
                  <img
                    src={formatTreatmentImage(treatment.heroImage)}
                    alt={treatment.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = '/images/treatment-laser.svg';
                    }}
                  />
                  <div className="absolute top-3 left-3 bg-[#0B2D58]/85 backdrop-blur-md text-white text-[11px] font-semibold px-2.5 py-1 rounded-full border border-[#A7E7DD]/30">
                    {treatment.category}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6">
                  {/* <div className="flex items-center gap-2 text-xs text-[#667085] mb-2 font-medium">
                    <Clock className="w-3.5 h-3.5 text-[#0FA58C]" />
                    <span>{treatment.duration}</span>
                    <span>&bull;</span>
                    <Shield className="w-3.5 h-3.5 text-[#0FA58C]" />
                    <span>{treatment.downtime}</span>
                  </div> */}

                  <h3 className="text-xl font-serif font-bold text-[#0B2D58] group-hover:text-[#0FA58C] transition-colors leading-snug">
                    {treatment.name}
                  </h3>

                  <p className="text-[#667085] text-xs sm:text-sm mt-2.5 line-clamp-3 leading-relaxed">
                    {treatment.shortDesc}
                  </p>
                </div>
              </div>

              {/* Bottom Card Action */}
              <div className="p-6 pt-0 flex items-center justify-between text-xs font-semibold text-[#0FA58C] border-t border-slate-100 mt-4">
                <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Explore Treatment <ArrowRight className="w-3.5 h-3.5" />
                </span>
                <span className="text-[11px] text-slate-400 font-normal">
                  View Protocol
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Treatments CTA */}
        <div className="mt-12 text-center">
          <Link to="/treatments" className="btn-outline-navy text-sm py-3 px-8">
            <span>View All Clinical Protocols &amp; FAQs</span>
            <ArrowRight className="w-4 h-4 text-[#0FA58C]" />
          </Link>
        </div>

      </div>
    </section>
  );
};
