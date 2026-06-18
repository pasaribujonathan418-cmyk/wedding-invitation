import { useState, useEffect, FormEvent } from 'react';
import { Send, CheckCircle2, User, MessageSquare, RefreshCw } from 'lucide-react';
import { Wish } from '../types';

interface RsvpFormProps {
  initialGuestName: string;
  onAddWish: (wish: Wish) => void;
}

export default function RsvpForm({ initialGuestName, onAddWish }: RsvpFormProps) {
  const [name, setName] = useState(initialGuestName);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'Hadir' | 'Tidak Hadir'>('Hadir');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setName(initialGuestName);
  }, [initialGuestName]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    setIsSubmitting(true);

    // Simulate short server saving delay
    setTimeout(() => {
      const newWish: Wish = {
        id: Date.now().toString(),
        name: name.trim(),
        message: message.trim(),
        status,
        timestamp: new Date().toLocaleDateString('id-ID', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })
      };

      onAddWish(newWish);
      setIsSubmitting(false);
      setIsSubmitted(true);
      setMessage('');
      
      // Auto dismiss success screen after 3 seconds so they can submit another if needed
      setTimeout(() => {
        setIsSubmitted(false);
      }, 3500);
    }, 800);
  };

  return (
    <div id="rsvp-section" className="py-8 px-6 bg-white rounded-3xl border border-stone-100 shadow-xl my-8 relative">
      <div className="text-center mb-6">
        <span className="font-cursive text-3xl text-wedding-sage block">RSVP & Ucapan</span>
        <h2 className="font-serif text-2xl font-bold text-wedding-green mt-1">Konfirmasi Kehadiran</h2>
        <div className="w-12 h-1 bg-wedding-gold mx-auto mt-2 rounded-full" />
      </div>

      {isSubmitted ? (
        <div className="flex flex-col items-center justify-center py-8 text-center text-emerald-600 space-y-3 animate-fade-in">
          <CheckCircle2 className="w-14 h-14 text-emerald-500 animate-bounce" />
          <h3 className="font-serif text-lg font-bold">Terima Kasih Banyak!</h3>
          <p className="text-xs text-stone-500 max-w-xs px-4">
            Konfirmasi kehadiran dan untaian doa Anda telah berhasil kami kirimkan dan catat di buku tamu kami.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name Field */}
          <div className="space-y-1">
            <label className="text-[0.68rem] font-bold text-stone-500 tracking-wider uppercase flex items-center space-x-1">
              <User className="w-3.5 h-3.5 text-wedding-sage" />
              <span>Nama Lengkap</span>
            </label>
            <input
              id="rsvp-name-input"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Masukkan Nama Anda..."
              className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-stone-800 text-xs focus:ring-2 focus:ring-wedding-sage/30 focus:border-wedding-sage tracking-wide focus:outline-none transition-colors"
            />
          </div>

          {/* Wishes Field */}
          <div className="space-y-1">
            <label className="text-[0.68rem] font-bold text-stone-500 tracking-wider uppercase flex items-center space-x-1">
              <MessageSquare className="w-3.5 h-3.5 text-wedding-sage" />
              <span>Ucapan & Doa Restu</span>
            </label>
            <textarea
              id="rsvp-message-input"
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tuliskan ucapan selamat dan doa tulus Anda untuk kedua mempelai..."
              className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-stone-800 text-xs focus:ring-2 focus:ring-wedding-sage/30 focus:border-wedding-sage leading-relaxed focus:outline-none transition-colors resize-none"
            />
          </div>

          {/* Attendance Status */}
          <div className="space-y-2 pt-1">
            <span className="text-[0.68rem] font-bold text-stone-500 tracking-wider uppercase block">
              Konfirmasi Kehadiran
            </span>
            <div className="grid grid-cols-2 gap-2">
              {[
                { val: 'Hadir', label: 'Hadir', color: 'bg-emerald-50 border-emerald-100 text-emerald-700 active:bg-emerald-600 active:text-white' },
                { val: 'Tidak Hadir', label: 'Tidak Hadir', color: 'bg-rose-50 border-rose-100 text-rose-700 active:bg-rose-600 active:text-white' }
              ].map((item) => {
                const isActive = status === item.val;
                return (
                  <button
                    key={item.val}
                    type="button"
                    onClick={() => setStatus(item.val as any)}
                    className={`flex flex-col items-center justify-center p-2.5 rounded-xl border text-xs font-semibold cursor-pointer transition-all ${
                      isActive
                        ? 'bg-wedding-green border-wedding-green text-wedding-neutral scale-102 shadow-sm'
                        : `${item.color} opacity-80 hover:opacity-100`
                    }`}
                  >
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Submit Button */}
          <button
            id="rsvp-submit-btn"
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 bg-wedding-green text-wedding-neutral font-bold rounded-xl text-xs uppercase tracking-wider shadow-lg shadow-wedding-green/15 hover:bg-wedding-green/90 transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Memproses Doa...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Kirim Ucapan</span>
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
