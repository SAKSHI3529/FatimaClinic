import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Eye, Sparkles } from 'lucide-react';
import { PRODUCTS, CLINIC_INFO } from '../../utils/clinicData';

export const FeaturedProducts = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F3FAFA] border border-[#A7E7DD] text-[#0FA58C] text-xs font-semibold uppercase tracking-wider mb-3">
              Medical Skincare Dispensary
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#0B2D58] tracking-tight">
              Discover Our Skincare Collection
            </h2>
            <p className="text-[#667085] mt-3 text-base max-w-xl">
              Clinically formulated by dermatologists to nourish, clarify, and protect your skin barrier post-treatment.
            </p>
          </div>

          <Link to="/products" className="btn-outline-navy text-xs sm:text-sm py-2.5 px-5 self-start md:self-auto">
            <span>View All Products</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#0FA58C]" />
          </Link>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.slice(0, 3).map((product) => {
            const whatsappMsg = encodeURIComponent(
              `Hello Fatima Clinic, I would like to enquire about purchasing: ${product.name} (Price: ₹${product.price}). Is this in stock?`
            );

            return (
              <div 
                key={product.id}
                className="clinical-card group flex flex-col justify-between overflow-hidden"
              >
                <div>
                  {/* Image Container */}
                  <div className="aspect-square overflow-hidden bg-[#F3FAFA] relative p-4 flex items-center justify-center">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = '/logo.png';
                      }}
                    />
                    <div className="absolute top-3 left-3 bg-white text-[#0FA58C] text-[11px] font-semibold px-2.5 py-1 rounded-full border border-[#A7E7DD]">
                      {product.category}
                    </div>
                    <div className="absolute top-3 right-3 bg-[#0B2D58] text-white text-[11px] font-bold px-2 py-0.5 rounded">
                      {product.size}
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6">
                    <h3 className="text-lg font-serif font-bold text-[#0B2D58] group-hover:text-[#0FA58C] transition-colors leading-snug">
                      {product.name}
                    </h3>

                    <p className="text-xs text-[#667085] mt-2 line-clamp-2 leading-relaxed">
                      {product.shortDesc}
                    </p>

                    <div className="mt-4 flex items-baseline gap-2">
                      <span className="text-xl font-bold font-serif text-[#0B2D58]">
                        ₹{product.price}
                      </span>
                      <span className="text-xs text-slate-400">incl. all taxes</span>
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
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

      </div>
    </section>
  );
};
