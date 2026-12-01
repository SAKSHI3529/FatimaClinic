import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/common/SEO';
import { Search, Clock, Shield, ArrowRight, Sparkles } from 'lucide-react';
import { TREATMENTS } from '../utils/clinicData';

export const TreatmentsPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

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

  const filtered = TREATMENTS.filter(t => {
    const matchesCategory = selectedCategory === 'All' || t.category === selectedCategory;
    const query = searchQuery.trim().toLowerCase();
    if (!query) return matchesCategory;

    const matchesSearch = 
      t.name.toLowerCase().includes(query) ||
      t.shortDesc.toLowerCase().includes(query) ||
      (t.fullDesc && t.fullDesc.toLowerCase().includes(query)) ||
      t.category.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  const formatTreatmentImage = (img) => {
    if (!img) return '/images/treatment-laser.svg';
    if (img.startsWith('./')) return img.replace(/^\./, '');
    if (!img.startsWith('/') && !img.startsWith('http')) return `/${img}`;
    return img;
  };

  return (
    <>
      <SEO 
        title="Treatments & Services"
        description="Explore Fatima Clinic's comprehensive range of laser hair removal, acne treatments, chemical peels, PRP therapy, and hair transplant surgery."
      />

      {/* Header Banner */}
      <section className="bg-gradient-to-b from-[#F3FAFA] to-white py-16 lg:py-20 border-b border-[#E4E7EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#A7E7DD] text-[#0FA58C] text-xs font-semibold uppercase tracking-wider mb-4 font-ui">
            Clinical Procedures
          </div>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-[#0B2D58] tracking-tight">
            Specialized Treatments &amp; Services
          </h1>
          <p className="mt-4 text-[#667085] text-base sm:text-lg leading-relaxed">
            Every procedure at Fatima Clinic is performed or directly overseen by medical doctors utilizing certified equipment.
          </p>

          {/* Search Bar */}
          <div className="mt-8 max-w-xl mx-auto relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search treatments (e.g. Laser, Acne, PRP, Chemical Peel)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-full border border-[#A7E7DD] bg-white text-sm text-[#0B2D58] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0FA58C] shadow-sm"
            />
          </div>
        </div>
      </section>

      {/* Filter Tabs & Treatments Grid */}
      <section className="py-16 bg-[#F3FAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all font-ui flex items-center gap-2 ${
                  selectedCategory === cat
                    ? 'bg-[#0B2D58] text-white shadow-md'
                    : 'bg-white text-[#667085] hover:text-[#0B2D58] border border-[#E4E7EC] hover:border-[#0FA58C]'
                }`}
              >
                <span>{cat}</span>
                <span className={`text-[11px] px-2 py-0.5 rounded-full font-bold ${
                  selectedCategory === cat ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                }`}>
                  {getCategoryCount(cat)}
                </span>
              </button>
            ))}
          </div>

          {/* Grid */}
          {filtered.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
              <p className="text-base font-semibold text-[#0B2D58]">No treatments found matching "{searchQuery}".</p>
              <button 
                onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
                className="mt-4 text-xs font-bold text-[#0FA58C] underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((t) => (
                <Link
                  key={t.id}
                  to={`/treatments/${t.slug}`}
                  className="clinical-card group flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    <div className="aspect-[16/10] overflow-hidden relative bg-slate-100">
                      <img 
                        src={formatTreatmentImage(t.heroImage)} 
                        alt={t.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = '/images/treatment-laser.svg';
                        }}
                      />
                      <div className="absolute top-3 left-3 bg-[#0B2D58]/85 backdrop-blur-md text-white text-[11px] font-semibold px-2.5 py-1 rounded-full border border-[#A7E7DD]/30">
                        {t.category}
                      </div>
                    </div>

                    <div className="p-6">
                      {/* <div className="flex items-center gap-2 text-xs text-[#667085] mb-2 font-medium">
                        <Clock className="w-3.5 h-3.5 text-[#0FA58C]" />
                        <span>{t.duration}</span>
                        <span>&bull;</span>
                        <Shield className="w-3.5 h-3.5 text-[#0FA58C]" />
                        <span>{t.downtime}</span>
                      </div> */}

                      <h3 className="text-xl font-serif font-bold text-[#0B2D58] group-hover:text-[#0FA58C] transition-colors leading-snug">
                        {t.name}
                      </h3>

                      <p className="text-[#667085] text-xs sm:text-sm mt-2.5 line-clamp-3 leading-relaxed">
                        {t.shortDesc}
                      </p>

                      <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                        <span className="text-[#667085]">Sessions:</span>
                        <span className="font-semibold text-[#0B2D58]">{t.sessionsRecommended.split(' ')[0]} sessions</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 pt-0 flex items-center justify-between text-xs font-semibold text-[#0FA58C] border-t border-slate-100 mt-2">
                    <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      View Treatment Protocol <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-[11px] text-slate-400 font-normal">
                      Learn More
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}

        </div>
      </section>
    </>
  );
};
