import React, { useState } from 'react';
import { Lock, Key, ShieldCheck, Eye, EyeOff, X, Sparkles } from 'lucide-react';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: () => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
}) => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Default master admin password is 'admin' or 'amna2026'
    setTimeout(() => {
      const cleanPassword = password.trim().toLowerCase();
      if (cleanPassword === 'admin' || cleanPassword === 'amna2026' || cleanPassword === 'amna') {
        setIsLoading(false);
        setPassword('');
        onLoginSuccess();
      } else {
        setIsLoading(false);
        setError('Incorrect password. Default access is: admin');
      }
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-md bg-[#FAF5EE] border-2 border-[#C89E3B] rounded-3xl shadow-2xl overflow-hidden p-6 sm:p-8 text-[#3A0C3E]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#8A641E] hover:text-[#3A0C3E] bg-[#E8DCCB] hover:bg-[#D8C7B0] p-2 rounded-full transition-colors"
          aria-label="Close Admin Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Branding */}
        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-14 h-14 bg-gradient-to-br from-[#3A0C3E] to-[#210626] rounded-2xl border-2 border-[#C89E3B] flex items-center justify-center shadow-lg mb-3">
            <ShieldCheck className="w-7 h-7 text-[#E5C687]" />
          </div>
          <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#C89E3B] font-bold">
            Atelier Management Portal
          </span>
          <h2 className="text-2xl font-serif font-extrabold tracking-wide text-[#3A0C3E] mt-1">
            Admin Authentication
          </h2>
          <p className="text-xs text-[#6B526E] mt-1 max-w-xs">
            Log in to upload new articles, set catalog collections, and update prices.
          </p>
        </div>

        {/* Quick Helper Badge */}
        <div className="bg-[#EFE5D5] border border-[#C89E3B]/40 rounded-xl p-3 mb-6 flex items-start space-x-2.5 text-xs text-[#523A1E]">
          <Sparkles className="w-4 h-4 text-[#C89E3B] flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">Default Password:</span>{' '}
            <code className="bg-[#FAF5EE] px-2 py-0.5 rounded border border-[#C89E3B]/40 font-mono font-bold text-[#3A0C3E]">
              admin
            </code>{' '}
            <span className="text-[11px] block text-[#6B526E] mt-0.5">
              (or <code className="font-mono font-bold">amna2026</code>)
            </span>
          </div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-serif font-bold uppercase tracking-wider text-[#3A0C3E] mb-1.5">
              Admin Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#C89E3B]">
                <Key className="w-4 h-4" />
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password..."
                className="w-full pl-10 pr-10 py-3 bg-white border border-[#D8BF93] focus:border-[#3A0C3E] focus:ring-2 focus:ring-[#3A0C3E]/20 rounded-xl text-sm font-medium text-[#210626] outline-none transition-all"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[#8A641E] hover:text-[#3A0C3E]"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {error && (
            <div className="text-xs font-semibold text-rose-700 bg-rose-100/80 border border-rose-300 rounded-lg p-2.5 text-center">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 px-6 bg-gradient-to-r from-[#3A0C3E] via-[#2A082E] to-[#3A0C3E] text-[#FAF0FC] hover:text-[#E5C687] font-serif font-bold text-xs tracking-[0.2em] uppercase rounded-xl border border-[#C89E3B] shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2"
          >
            {isLoading ? (
              <span className="inline-block w-4 h-4 border-2 border-[#E5C687] border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <Lock className="w-4 h-4 text-[#E5C687]" />
                <span>Access Admin Catalog Studio</span>
              </>
            )}
          </button>
        </form>

        <div className="mt-6 text-center text-[10px] text-[#8A641E] font-serif tracking-widest uppercase">
          Amna Adnan Clothing • Secure Atelier System
        </div>
      </div>
    </div>
  );
};
