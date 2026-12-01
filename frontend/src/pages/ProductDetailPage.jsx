import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { SEO } from '../components/common/SEO';
import { 
  MessageCircle, 
  ArrowLeft, 
  ShieldCheck, 
  Sparkles, 
  CheckCircle2, 
  PackageCheck 
} from 'lucide-react';
import { PRODUCTS, CLINIC_INFO } from '../utils/clinicData';

export const ProductDetailPage = () => {
  const { slug } = useParams();

  const product = PRODUCTS.find(p => p.slug === slug || p.id === slug) || PRODUCTS[0];

  const whatsappMsg = encodeURIComponent(
    `Hello Fatima Clinic, I want to purchase: ${product.name} (Size: ${product.size}, Price: ₹${product.price}). Please share delivery/payment details.`
  );

  return (
    <>
      <SEO 
        title={product.name}
        description={product.shortDesc}
      />

      {/* Breadcrumb */}
      <div className="bg-white border-b border-[#E4E7EC] py-3 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 text-[#667085]">
          <Link to="/" className="hover:text-[#0FA58C]">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-[#0FA58C]">Products</Link>
          <span>/</span>
          <span className="text-[#0B2D58] font-semibold">{product.name}</span>
        </div>
      </div>

      <section className="py-12 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Image Box */}
            <div className="lg:col-span-5 bg-[#F3FAFA] p-4 sm:p-6 rounded-3xl border border-[#A7E7DD] flex items-center justify-center aspect-square">
              <img 
                src={product.image} 
                alt={product.name} 
                className="max-h-full max-w-full w-full h-full object-contain"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = '/logo.png';
                }}
              />
            </div>

            {/* Details */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#F3FAFA] border border-[#A7E7DD] text-[#0FA58C] text-xs font-semibold uppercase tracking-wider font-ui">
                  {product.category}
                </span>
                <span className="text-xs font-bold text-[#0B2D58] bg-slate-100 px-2.5 py-1 rounded">
                  {product.size}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#0B2D58] tracking-tight">
                {product.name}
              </h1>

              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-bold font-serif text-[#0B2D58]">
                  ₹{product.price}
                </span>
                <span className="text-xs text-slate-500 font-medium">Inclusive of all taxes &bull; Doctor Prescribed</span>
              </div>

              <p className="text-[#667085] text-base leading-relaxed">
                {product.description}
              </p>

              {/* Key Ingredients */}
              <div className="p-5 rounded-2xl bg-[#F3FAFA] border border-[#A7E7DD]/50">
                <h3 className="text-sm font-bold text-[#0B2D58] uppercase tracking-wider mb-3 font-ui">
                  Active Clinical Ingredients
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {product.keyIngredients.map((ing, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs font-medium text-[#344054]">
                      <CheckCircle2 className="w-4 h-4 text-[#0FA58C] flex-shrink-0" />
                      <span>{ing}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* How to use */}
              <div>
                <h3 className="text-sm font-bold text-[#0B2D58] uppercase tracking-wider mb-2 font-ui">
                  Recommended Dermatological Usage
                </h3>
                <p className="text-xs sm:text-sm text-[#667085] leading-relaxed">
                  {product.howToUse}
                </p>
              </div>

              {/* WhatsApp Enquiry & Action Button */}
              <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <a
                  href={`https://wa.me/${CLINIC_INFO.whatsapp.replace(/[^0-9]/g, '')}?text=${whatsappMsg}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-teal text-base py-3.5 px-8 shadow-md justify-center"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Enquire &amp; Order on WhatsApp</span>
                </a>
                
                <Link to="/products" className="btn-outline-navy text-sm py-3.5 px-6 justify-center">
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Catalogue</span>
                </Link>
              </div>

              <p className="text-[11px] text-slate-400 flex items-center gap-1.5 pt-2">
                <PackageCheck className="w-4 h-4 text-[#0FA58C]" /> Clinic pickup and direct postal delivery available across India.
              </p>

            </div>

          </div>

        </div>
      </section>
    </>
  );
};
