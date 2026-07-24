import React from 'react';
import { Logo } from './Logo';
import { MapPin, Phone, Mail, Instagram, Facebook, Youtube, ShieldCheck } from 'lucide-react';
import { Category } from '../types';

interface FooterProps {
  onSelectCategory: (category: Category) => void;
  onOpenSizeGuide: () => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenAdmin?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectCategory,
  onOpenSizeGuide,
  onNavigateSection,
  onOpenAdmin,
}) => {
  return (
    <footer className="bg-[#3D1E4A] text-[#F8F5FB] pt-16 pb-12 border-t-2 border-[#C5A059]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Col 1: Brand Info & Logo */}
          <div className="lg:col-span-2 space-y-4">
            <Logo variant="horizontal" theme="gold" showTagline />
            <p className="text-xs text-[#F8F5FB]/80 font-sans font-light max-w-sm leading-relaxed">
              <strong>Amna Adnan</strong> is a premier Pakistani haute lawn & women's couture label specializing in unstitched & stitched lawn ensembles, chikankari embroidery, and bespoke tailoring.
            </p>
            <div className="flex space-x-3 text-[#C5A059]">
              <a href="#" className="p-2 border border-[#C5A059]/40 hover:bg-[#C5A059] hover:text-[#3D1E4A] transition-colors rounded-full">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 border border-[#C5A059]/40 hover:bg-[#C5A059] hover:text-[#3D1E4A] transition-colors rounded-full">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 border border-[#C5A059]/40 hover:bg-[#C5A059] hover:text-[#3D1E4A] transition-colors rounded-full">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Collections */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-sm text-[#C5A059] uppercase tracking-widest">
              Lawn Collections
            </h4>
            <ul className="space-y-2 text-xs font-sans text-[#F8F5FB]/80">
              <li>
                <button
                  onClick={() => {
                    onSelectCategory('Lawn 3 Piece');
                    onNavigateSection('shop-section');
                  }}
                  className="hover:text-[#C5A059] transition-colors"
                >
                  Lawn 3 Piece Suits
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectCategory('Lawn 2 Piece');
                    onNavigateSection('shop-section');
                  }}
                  className="hover:text-[#C5A059] transition-colors"
                >
                  Stitched 2 Piece Kurta Sets
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectCategory('Embroidered Kurta');
                    onNavigateSection('shop-section');
                  }}
                  className="hover:text-[#C5A059] transition-colors"
                >
                  Lucknowi Chikankari
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectCategory('Festive Edit');
                    onNavigateSection('shop-section');
                  }}
                  className="hover:text-[#C5A059] transition-colors"
                >
                  Festive Edit '26
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Customer Care */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-sm text-[#C5A059] uppercase tracking-widest">
              Client Care
            </h4>
            <ul className="space-y-2 text-xs font-sans text-[#F8F5FB]/80">
              <li>
                <button onClick={onOpenSizeGuide} className="hover:text-[#C5A059] transition-colors">
                  Pakistani Size Guide
                </button>
              </li>
              {onOpenAdmin && (
                <li>
                  <button
                    onClick={onOpenAdmin}
                    className="hover:text-[#E5C687] text-[#C5A059] font-bold transition-colors flex items-center space-x-1"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Atelier Admin Login</span>
                  </button>
                </li>
              )}
              <li>
                <button
                  onClick={() => onNavigateSection('brand-story')}
                  className="hover:text-[#C5A059] transition-colors"
                >
                  Boutique Craftsmanship
                </button>
              </li>
              <li>
                <a href="#lookbook" className="hover:text-[#C5A059] transition-colors">
                  Style Lookbook
                </a>
              </li>
              <li>
                <span className="text-gray-300">Worldwide Express Shipping</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Flagship Stores */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-sm text-[#C5A059] uppercase tracking-widest">
              Boutique Stores
            </h4>
            <div className="space-y-2 text-xs text-[#F8F5FB]/80 font-sans">
              <p className="flex items-start space-x-2">
                <MapPin className="w-3.5 h-3.5 text-[#C5A059] mt-0.5 flex-shrink-0" />
                <span><strong>Lahore:</strong> MM Alam Road, Gulberg III</span>
              </p>
              <p className="flex items-start space-x-2">
                <MapPin className="w-3.5 h-3.5 text-[#C5A059] mt-0.5 flex-shrink-0" />
                <span><strong>Karachi:</strong> Zamzama Boulevard, DHA Phase V</span>
              </p>
              <p className="flex items-start space-x-2">
                <Phone className="w-3.5 h-3.5 text-[#C5A059] mt-0.5 flex-shrink-0" />
                <span>+92 300 8492026</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Payment Options & Copyright */}
        <div className="pt-8 border-t border-[#F8F5FB]/10 flex flex-col sm:flex-row items-center justify-between text-xs text-[#F8F5FB]/70 font-sans gap-4">
          <p>© 2026 Amna Adnan Haute Lawn Atelier. All Rights Reserved.</p>

          {/* Payment Badges */}
          <div className="flex items-center space-x-3 text-[10px] uppercase font-bold text-[#C5A059]">
            <span className="px-2.5 py-1 bg-[#2D1438] border border-[#C5A059]/30 rounded">Cash on Delivery</span>
            <span className="px-2.5 py-1 bg-[#2D1438] border border-[#C5A059]/30 rounded">Visa / Mastercard</span>
            <span className="px-2.5 py-1 bg-[#2D1438] border border-[#C5A059]/30 rounded">JazzCash / EasyPaisa</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
