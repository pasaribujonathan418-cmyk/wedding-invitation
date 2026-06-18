import { ReactNode } from 'react';
import { Smartphone, Sparkles, Heart } from 'lucide-react';

interface PhoneMockupProps {
  children: ReactNode;
}

export default function PhoneMockup({ children }: PhoneMockupProps) {
  return (
    <div className="min-h-screen w-full bg-slate-900 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-800 via-slate-950 to-black flex items-center justify-center p-0 md:p-6 overflow-hidden relative">
      {/* Dynamic Botanical background accent for desktop view */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none hidden md:block bg-[url('https://images.unsplash.com/photo-1546842931-886c185b4c8c?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center blend-overlay" />
      
      {/* Decorative desktop ambient floating leaves */}
      <div className="absolute top-1/4 left-10 w-24 h-24 bg-wedding-sage/10 rounded-full blur-2xl hidden lg:block animate-pulse duration-[6000ms]" />
      <div className="absolute bottom-1/4 right-10 w-32 h-32 bg-wedding-accent/10 rounded-full blur-3xl hidden lg:block animate-pulse duration-[8000ms]" />

      <div className="hidden lg:flex flex-col absolute left-12 top-1/2 -translate-y-1/2 max-w-sm text-wedding-neutral/80 space-y-4">
        <div className="flex items-center space-y-0 space-x-2 text-wedding-gold">
          <Heart className="w-5 h-5 fill-wedding-gold animate-bounce" />
          <span className="font-serif text-lg tracking-wider font-semibold uppercase">The Wedding of</span>
        </div>
        <h1 className="font-serif text-4xl text-white tracking-wide font-bold leading-tight">
          Maria & Hilarius
        </h1>
        <p className="text-sm leading-relaxed text-wedding-neutral/60">
          Selamat datang di website undangan pernikahan digital premium Maria & Hilarius. 
          Gunakan frame mobile di sebelah kanan untuk melihat visualisasi dan berinteraksi dengan website secara penuh.
        </p>
        <div className="pt-2 flex items-center space-x-2 text-xs text-wedding-sage">
          <Sparkles className="w-4 h-4" />
          <span>Interactive Guestbook, Gift Panel, and RSVP ready.</span>
        </div>
      </div>

      {/* Main viewport Container: Fullscreen on mobile, Phone viewport frame on desktop */}
      <div className="relative w-full h-screen md:max-w-[440px] md:h-[880px] md:rounded-[40px] md:border-[10px] md:border-stone-800 md:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] md:ring-12 md:ring-stone-900/50 flex flex-col bg-white overflow-hidden transition-all duration-500">
        {/* Phone Speaker/Camera notch mock on desktop */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-6 bg-stone-900 rounded-b-2xl z-50 hidden md:flex items-center justify-center space-x-3">
          <div className="w-12 h-1 bg-stone-800 rounded-full" />
          <div className="w-2.5 h-2.5 bg-stone-800 rounded-full" />
        </div>

        {/* Content stream */}
        <div className="flex-1 flex flex-col overflow-y-auto no-scrollbar relative">
          {children}
        </div>
      </div>
    </div>
  );
}
