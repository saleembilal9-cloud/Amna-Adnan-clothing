import React from 'react';
import { REVIEWS } from '../data/products';
import { Star, Quote, CheckCircle2 } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-16 bg-[#F8F5FB] border-b border-[#E1D4E8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-[11px] font-mono font-bold tracking-[0.3em] uppercase text-[#C5A059]">
            VOICES OF ELEGANCE
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif text-[#3D1E4A] font-extrabold">
            Patron Reviews & Experiences
          </h2>
          <div className="w-16 h-0.5 bg-[#C5A059] mx-auto mt-2"></div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {REVIEWS.map((rev) => (
            <div
              key={rev.id}
              className="bg-white p-6 rounded-2xl border border-[#E1D4E8] shadow-md hover:border-[#3D1E4A] transition-all duration-300 flex flex-col justify-between space-y-4 relative"
            >
              <Quote className="w-8 h-8 text-[#C5A059]/20 absolute top-4 right-4" />

              <div className="space-y-3">
                {/* Star Rating */}
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-3.5 h-3.5 fill-[#C5A059] text-[#C5A059]"
                    />
                  ))}
                </div>

                {/* Review Comment */}
                <p className="text-xs text-[#594263] font-sans italic leading-relaxed">
                  "{rev.comment}"
                </p>
              </div>

              {/* Reviewer Details */}
              <div className="pt-4 border-t border-[#E1D4E8] flex items-center space-x-3">
                <img
                  src={rev.productImage}
                  alt={rev.productName}
                  className="w-10 h-10 object-cover rounded-full border border-[#C5A059]"
                  referrerPolicy="no-referrer"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-1">
                    <p className="font-serif font-bold text-sm text-[#3D1E4A] truncate">
                      {rev.customerName}
                    </p>
                    {rev.verifiedPurchase && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059] flex-shrink-0" />
                    )}
                  </div>
                  <p className="text-[10px] text-[#594263] font-mono">{rev.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
