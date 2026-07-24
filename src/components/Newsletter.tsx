import React, { useState } from 'react';
import { Mail, CheckCircle, Sparkles } from 'lucide-react';

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
    }
  };

  return (
    <section className="py-16 sm:py-20 bg-[#3D1E4A] text-[#F8F5FB] relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1 bg-[#C5A059]/20 border border-[#C5A059]/40 text-[#C5A059] text-[10px] font-sans font-bold uppercase tracking-[0.25em] rounded-full">
          <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
          <span>JOIN THE ATELIER CLUB</span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-serif text-[#F8F5FB]">
          Unlock 10% Off Your First Lawn Order
        </h2>

        <p className="text-xs sm:text-sm text-[#F8F5FB]/85 font-sans font-light max-w-xl mx-auto">
          Subscribe to receive VIP early access to new Lawn Collection launches, secret Eid sales, and couture styling previews.
        </p>

        {subscribed ? (
          <div className="bg-[#F8F5FB] text-[#3D1E4A] p-6 max-w-md mx-auto shadow-2xl space-y-2 rounded-2xl border border-[#C5A059]">
            <CheckCircle className="w-8 h-8 text-[#C5A059] mx-auto" />
            <h4 className="font-serif font-bold text-lg">Welcome to Amna Adnan Couture!</h4>
            <p className="text-xs font-sans">
              Your 10% discount promo code is: <strong className="text-[#3D1E4A] font-mono underline">WELCOME10</strong>
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row items-center justify-center max-w-md mx-auto gap-3"
          >
            <div className="relative w-full">
              <Mail className="w-4 h-4 text-[#3D1E4A]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address..."
                className="w-full bg-[#F8F5FB] text-[#3D1E4A] pl-10 pr-4 py-3.5 text-xs font-sans focus:outline-none border border-[#C5A059] rounded-xl font-medium"
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto px-8 py-3.5 bg-[#C5A059] text-[#3D1E4A] text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#E5C687] transition-colors whitespace-nowrap shadow-lg rounded-xl"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
};
