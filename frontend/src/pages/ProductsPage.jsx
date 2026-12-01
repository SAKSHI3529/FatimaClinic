import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/common/SEO';
import { Search, MessageCircle, Eye, Sparkles } from 'lucide-react';
import { PRODUCTS, CLINIC_INFO } from '../utils/clinicData';

export const ProductsPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = [
    'All',
    'Acne Care',
    'Cleansers',
    'Serums & Treatments',
    'Moisturizers',
    'Sunscreen & SPF',
    'Brightening',
    'Anti-Aging',
    'Hair & Scalp',
    'Oral Supplements'
  ];

  const matchesCategory = (p, cat) => {
    if (cat === 'All') return true;
    if (cat === 'Acne Care') {
      return p.category.includes('Acne') || p.slug.includes('acabenhydra');
    }
    if (cat === 'Cleansers') {
      return p.category.includes('Cleanser') || p.category.includes('Face Wash') || p.name.includes('Face Wash') || p.name.includes('Cleanser');
    }
    if (cat === 'Moisturizers') {
      return p.category.includes('Moisturiz') || p.category.includes('Hydration') || p.category.includes('Soothing') || p.category.includes('Foot') || p.category.includes('Body');
    }
    if (cat === 'Serums & Treatments') {
      return p.category.includes('Serum') || p.name.includes('Serum') || p.category.includes('Treatments') || p.category.includes('Eye Care') || p.category.includes('Scar');
    }
    if (cat === 'Sunscreen & SPF') {
      return p.category.includes('Sun') || p.name.includes('SPF') || p.name.includes('Sunscreen');
    }
    if (cat === 'Brightening') {
      return p.category.includes('Brightening') || p.category.includes('Pigmentation') || p.name.includes('Tranexamic') || p.name.includes('Glutathione') || p.name.includes('Ascorbic');
    }
    if (cat === 'Anti-Aging') {
      return p.category.includes('Anti-Aging') || p.name.includes('Retinol') || p.name.includes('Age-Defying') || p.name.includes('Hexapeptide');
    }
    if (cat === 'Hair & Scalp') {
      return p.category.includes('Hair Care') || p.category.includes('Scalp') || p.category.includes('Dandruff');
    }
    if (cat === 'Oral Supplements') {
      return p.category.includes('Supplement') || p.name.includes('Tablets');
    }
    return p.category.toLowerCase().includes(cat.toLowerCase());
  };

  const getCategoryCount = (cat) => {
    if (cat === 'All') return PRODUCTS.length;
    return PRODUCTS.filter(p => matchesCategory(p, cat)).length;
  };

  const filtered = PRODUCTS.filter(p => {
    const matchesCat = matchesCategory(p, selectedCategory);
    const query = searchQuery.trim().toLowerCase();
    if (!query) return matchesCat;

    const matchesSearch = 
      p.name.toLowerCase().includes(query) ||
      p.shortDesc.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query) ||
      (p.keyIngredients && p.keyIngredients.some(ing => ing.toLowerCase().includes(query)));

    return matchesCat && matchesSearch;
  });

  return (
    <>
      <SEO 
        title="Skincare Products"
        description="Explore Fatima Clinic's dermatologist-developed medical skincare products. Formulated for acne, pigmentation, barrier repair, and sun protection."
      />

      {/* Header */}
      <section className="bg-gradient-to-b from-[#F3FAFA] to-white py-16 lg:py-20 border-b border-[#E4E7EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#A7E7DD] text-[#0FA58C] text-xs font-semibold uppercase tracking-wider mb-4 font-ui">
            Medical Skincare Dispensary
          </div>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-[#0B2D58] tracking-tight">
            Clinical Skincare Formulations
          </h1>
          <p className="mt-4 text-[#667085] text-base sm:text-lg leading-relaxed">
            Dermatologist-formulated daily regimens designed to complement clinic procedures and maintain healthy skin barrier resilience.
          </p>

          {/* Search */}
          <div className="mt-8 max-w-xl mx-auto relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search products (e.g. Niacinamide, Sunscreen, Retinoid, Cleanser)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-full border border-[#A7E7DD] bg-white text-sm text-[#0B2D58] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0FA58C] shadow-sm"
            />
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 bg-[#F3FAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Category Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all font-ui flex items-center gap-1.5 ${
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

          {filtered.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
              <p className="text-base font-semibold text-[#0B2D58]">No products found matching "{searchQuery}".</p>
              <button 
                onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
                className="mt-4 text-xs font-bold text-[#0FA58C] underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((product) => {
                const whatsappMsg = encodeURIComponent(
                  `Hello Fatima Clinic, I would like to enquire about purchasing: ${product.name} (Price: ₹${product.price}). Is this in stock?`
                );

                return (
                  <div 
                    key={product.id}
                    className="clinical-card group flex flex-col justify-between overflow-hidden"
                  >
                    <div>
                      <div className="aspect-square overflow-hidden bg-white relative p-4 flex items-center justify-center border-b border-slate-100">
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = '/logo.png';
                          }}
                        />
                        <div className="absolute top-3 left-3 bg-[#F3FAFA] text-[#0FA58C] text-[11px] font-semibold px-2.5 py-1 rounded-full border border-[#A7E7DD]">
                          {product.category}
                        </div>
                        <div className="absolute top-3 right-3 bg-[#0B2D58] text-white text-[11px] font-bold px-2 py-0.5 rounded">
                          {product.size}
                        </div>
                      </div>

                      <div className="p-6">
                        <h3 className="text-lg font-serif font-bold text-[#0B2D58] group-hover:text-[#0FA58C] transition-colors leading-snug">
                          {product.name}
                        </h3>

                        <p className="text-xs text-[#667085] mt-2 line-clamp-2 leading-relaxed">
                          {product.shortDesc}
                        </p>

                        <div className="mt-4 flex items-baseline gap-2">
                          <span className="text-2xl font-bold font-serif text-[#0B2D58]">
                            ₹{product.price}
                          </span>
                          <span className="text-xs text-slate-400">incl. all taxes</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 pt-0 grid grid-cols-2 gap-3 border-t border-slate-100 mt-2">
                      <Link
                        to={`/products/${product.slug}`}
                        className="btn-outline-navy text-xs py-2 px-3 justify-center"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View Details</span>
                      </Link>

                      <a
                        href={`https://wa.me/${CLINIC_INFO.whatsapp.replace(/[^0-9]/g, '')}?text=${whatsappMsg}`}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-teal text-xs py-2 px-3 justify-center"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Enquire Now</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

        </div>
      </section>
    </>
  );
};
