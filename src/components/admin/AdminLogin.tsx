import React, { useState } from 'react';
import { Lock, Mail, Eye, EyeOff, ShieldCheck, ArrowRight, ArrowLeft, Sparkles, KeyRound } from 'lucide-react';
import { useDorm } from '../../context/useDorm';

interface AdminLoginProps {
  onBackToPublic: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onBackToPublic }) => {
  const { login } = useDorm();
  const [email, setEmail] = useState('theshastidormitory23@gmail.com');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    setTimeout(() => {
      const result = login(email, password);
      setIsLoading(false);
      if (!result.success) {
        setError(result.error || 'Authentication failed. Please check your email and password.');
      }
    }, 300);
  };

  const handleQuickFillDefaults = () => {
    setEmail('theshastidormitory23@gmail.com');
    setPassword('dormitory56');
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#071912] text-[#F7F4EC] flex flex-col justify-between selection:bg-[#C89A3D] selection:text-[#071912] relative overflow-hidden">
      {/* Subtle Mountain Glow & Film Grain */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[#123B2A]/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-[#C89A3D]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 film-grain opacity-20 pointer-events-none" />

      {/* Top Header */}
      <header className="relative z-10 p-6 flex items-center justify-between border-b border-white/10 max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#123B2A] border border-[#C89A3D]/40 flex items-center justify-center text-[#C89A3D] shadow-md">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <span className="font-serif text-lg sm:text-xl font-bold tracking-tight text-[#F7F4EC]">
              The Shasti&apos;s
            </span>
            <span className="block text-[10px] tracking-[0.2em] uppercase font-mono text-[#C89A3D]">
              Host Sanctuary &bull; Operations
            </span>
          </div>
        </div>

        <button
          onClick={onBackToPublic}
          type="button"
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium text-[#F7F4EC]/80 hover:text-[#F7F4EC] bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Public Website</span>
        </button>
      </header>

      {/* Main Login Card */}
      <main className="relative z-10 flex-1 flex items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-md bg-[#0A241A]/95 border border-[#C89A3D]/30 rounded-3xl p-6 sm:p-8 shadow-[0_30px_70px_rgba(0,0,0,0.7)] backdrop-blur-xl">
          <div className="text-center mb-8">
            <div className="w-12 h-12 rounded-2xl bg-[#123B2A] border border-[#C89A3D]/50 flex items-center justify-center mx-auto mb-4 text-[#C89A3D] shadow-lg">
              <Lock className="w-6 h-6" />
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#F7F4EC]">
              Host Management Portal
            </h1>
            <p className="text-xs text-[#F7F4EC]/70 mt-1.5 font-light">
              Thana Road, Police Bazar &bull; Live Operations Console
            </p>
          </div>

          {error && (
            <div className="mb-6 p-3.5 rounded-xl bg-red-950/60 border border-red-500/40 text-red-200 text-xs flex items-center gap-2.5 animate-in fade-in slide-in-from-top-2">
              <span className="w-2 h-2 rounded-full bg-red-400 shrink-0 animate-ping" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Field */}
            <div>
              <label className="block text-[11px] uppercase tracking-wider font-mono text-[#C89A3D] mb-1.5">
                Host Gmail / Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#F7F4EC]/40">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="theshastidormitory23@gmail.com"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#071912] border border-white/15 focus:border-[#C89A3D] focus:ring-1 focus:ring-[#C89A3D] text-sm text-[#F7F4EC] placeholder:text-white/20 transition-colors"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-[11px] uppercase tracking-wider font-mono text-[#C89A3D]">
                  Host Password
                </label>
                <button
                  type="button"
                  onClick={handleQuickFillDefaults}
                  className="text-[10px] text-[#C89A3D]/80 hover:text-[#C89A3D] underline underline-offset-2 transition-colors"
                  title="Auto-fill verified credentials"
                >
                  Quick Fill Defaults
                </button>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#F7F4EC]/40">
                  <KeyRound className="w-4 h-4" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-12 py-3 rounded-xl bg-[#071912] border border-white/15 focus:border-[#C89A3D] focus:ring-1 focus:ring-[#C89A3D] text-sm text-[#F7F4EC] placeholder:text-white/20 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[#F7F4EC]/50 hover:text-[#F7F4EC] transition-colors"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full mt-2 py-3.5 px-4 rounded-xl bg-[#C89A3D] hover:bg-[#D8AA4D] text-[#071912] font-semibold text-xs uppercase tracking-widest transition-all duration-200 shadow-lg hover:shadow-[#C89A3D]/20 active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <span>{isLoading ? 'Authenticating Host...' : 'Access Dashboard'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Helper Badge */}
          <div className="mt-6 pt-5 border-t border-white/10 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-[11px] text-[#F7F4EC]/70">
              <Sparkles className="w-3 h-3 text-[#C89A3D]" />
              <span>Default Pass: <strong className="font-mono text-[#C89A3D]">dormitory56</strong></span>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 p-6 text-center text-xs text-[#F7F4EC]/40 font-light border-t border-white/5">
        <span>The Shasti&apos;s Dormitory &bull; Thana Road, Near Sadar PS, Police Bazar, Shillong 793001</span>
      </footer>
    </div>
  );
};
