import { motion } from 'motion/react';
import { MailOpen, Heart, Calendar } from 'lucide-react';
import coverBg from '../assets/images/wedding_cover_bg_1781670636667.jpg';

interface CoverScreenProps {
  onOpen: () => void;
  guestName: string;
}

export default function CoverScreen({ onOpen, guestName }: CoverScreenProps) {
  return (
    <motion.div
      id="cover-screen"
      initial={{ y: 0 }}
      exit={{ y: '-100%', opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1] }}
      className="absolute inset-0 z-40 flex flex-col justify-between items-center bg-wedding-neutral p-8 select-none overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(rgba(245, 239, 235, 0.45), rgba(245, 239, 235, 0.65)), url(${coverBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Decorative Top foliage glow */}
      <div className="w-full text-center pt-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="flex justify-center items-center space-x-1 text-wedding-green/70 text-xs tracking-[0.3em] uppercase"
        >
          <span>THE WEDDING OF</span>
        </motion.div>
      </div>

      {/* Main Couple Names Card */}
      <div className="flex flex-col items-center justify-center text-center my-auto space-y-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="font-cursive text-7xl md:text-8xl text-wedding-green py-2 font-normal"
        >
          Maria & Hilarius
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="flex items-center space-x-3 text-wedding-sage font-medium tracking-widest text-sm"
        >
          <Calendar className="w-4 h-4 text-wedding-gold" />
          <span className="font-subheading uppercase text-[0.85rem] font-bold">Selasa, 23 Juni 2026</span>
        </motion.div>
      </div>

      {/* Guest Invitation details */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="w-full max-w-sm bg-white/70 backdrop-blur-md rounded-2xl p-6 border border-white/50 text-center shadow-md space-y-4 mb-4"
      >
        <div className="space-y-1">
          <p className="text-xs text-stone-500 font-sans tracking-wide">Kepada Yth. Bapak/Ibu/Saudara/i:</p>
          <h3 className="font-serif text-[1.4rem] font-medium text-wedding-green capitalize tracking-normal mt-1 leading-snug">
            {guestName}
          </h3>
        </div>
        
        <p className="text-[0.68rem] text-stone-400 font-sans italic leading-relaxed">
          *Tanpa Mengurangi Rasa Hormat, Kami Mengundang Anda Untuk Hadir Di Hari Bahagia Kami.
        </p>

        <motion.button
          id="open-invitation-btn"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          onClick={onOpen}
          className="w-full py-3 bg-wedding-green text-wedding-neutral rounded-xl font-medium tracking-wider text-sm flex items-center justify-center space-x-2 shadow-lg shadow-wedding-green/20 hover:bg-wedding-green/90 transition-all cursor-pointer"
        >
          <MailOpen className="w-4 h-4 animate-bounce" />
          <span className="font-subheading font-bold uppercase text-xs tracking-wider">Buka Undangan</span>
        </motion.button>
      </motion.div>

      {/* Elegant footer indicator */}
      <div className="w-full text-center pb-2">
        <div className="flex items-center justify-center space-x-1 text-[0.65rem] text-stone-400 font-sans tracking-widest">
          <span>CREATED BY ANTO PASARIBU</span>
        </div>
      </div>
    </motion.div>
  );
}
