import { Wish } from '../types';
import { MailCheck, Heart, User, CheckCircle2, Clock } from 'lucide-react';

interface GuestbookProps {
  wishes: Wish[];
}

export default function Guestbook({ wishes }: GuestbookProps) {
  // Utility to generate dynamic initial letters for avatar placeholder
  const getInitials = (name: string) => {
    if (!name) return '??';
    const cleanName = name.replace(/[^a-zA-Z0-9\s]/g, '').trim();
    const parts = cleanName.split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return parts[0].slice(0, 2).toUpperCase();
  };

  const getStatusBadge = (status: 'Hadir' | 'Tidak Hadir') => {
    switch (status) {
      case 'Hadir':
        return (
          <span className="flex items-center space-x-1 px-2.5 py-0.5 bg-emerald-50 border border-emerald-100 text-emerald-700 text-[0.62rem] font-bold rounded-full">
            <CheckCircle2 className="w-3 h-3 text-emerald-500" />
            <span>Hadir</span>
          </span>
        );
      case 'Tidak Hadir':
        return (
          <span className="flex items-center space-x-1 px-2.5 py-0.5 bg-rose-50 border border-rose-100 text-rose-700 text-[0.62rem] font-bold rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
            <span>Tidak Hadir</span>
          </span>
        );
    }
  };

  return (
    <div id="guest-wishes-list" className="py-6 px-4 bg-stone-50 border border-stone-200/50 rounded-3xl mt-4">
      <div className="flex items-center justify-between mb-4 px-2">
        <div className="flex items-center space-x-2">
          <MailCheck className="w-4 h-4 text-wedding-sage" />
          <h4 className="font-serif text-sm font-bold text-wedding-green">
            Doa & Restu Tamu ({wishes.length})
          </h4>
        </div>
        <Heart className="w-4 h-4 text-wedding-accent animate-pulse" />
      </div>

      <div className="space-y-4 max-h-[480px] overflow-y-auto pr-1 no-scrollbar">
        {wishes.length === 0 ? (
          <div className="text-center py-10 bg-white rounded-2xl border border-stone-100 text-stone-400 text-xs">
            Belum ada ucapan. Jadilah yang pertama memberikan doa!
          </div>
        ) : (
          wishes.map((wish) => (
            <div
              key={wish.id}
              className="bg-white rounded-2xl p-4 border border-stone-100 shadow-sm hover:shadow-md transition-shadow flex items-start space-x-3"
            >
              {/* Avatar Initial Circle */}
              <div className="flex-shrink-0 w-9 h-9 rounded-full bg-gradient-to-tr from-wedding-sage/30 to-wedding-accent/40 text-wedding-green text-xs font-bold font-serif flex items-center justify-center border border-white shadow-inner">
                {getInitials(wish.name)}
              </div>

              {/* Message Body */}
              <div className="flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <h5 className="text-[0.78rem] font-bold text-stone-800 capitalize leading-snug">
                    {wish.name}
                  </h5>
                  {getStatusBadge(wish.status)}
                </div>

                <p className="text-xs text-stone-600 leading-relaxed font-sans font-light whitespace-pre-line">
                  {wish.message}
                </p>

                <div className="flex items-center space-x-1 text-[0.62rem] text-stone-400">
                  <Clock className="w-3 h-3 text-stone-300" />
                  <span>{wish.timestamp}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
