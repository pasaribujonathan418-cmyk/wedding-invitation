import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, Calendar, MapPin, Sparkles, 
  Instagram, ExternalLink, ArrowDown 
} from 'lucide-react';

import PhoneMockup from './components/PhoneMockup';
import CoverScreen from './components/CoverScreen';
import AudioPlayer from './components/AudioPlayer';
import Countdown from './components/Countdown';
import RsvpForm from './components/RsvpForm';
import Guestbook from './components/Guestbook';
import GiftSection from './components/GiftSection';

import { Wish } from './types';

// Importing our custom generated images
import coverBg from './assets/images/wedding_cover_bg_1781670636667.jpg';
import coupleImg from './assets/images/image_bg.jpeg';
import galleryImage1 from './assets/images/gallery_image_1.jpeg';
import galleryImage2 from './assets/images/gallery_image_2.jpeg';
import galleryImage3 from './assets/images/gallery_image_3.jpeg';
import galleryImage4 from './assets/images/gallery_image_4.jpeg';
import galleryImage5 from './assets/images/gallery_image_5.jpeg';
import galleryImage6 from './assets/images/gallery_image_6.jpeg';
import galleryImage7 from './assets/images/gallery_image_7.jpeg';
import galleryImage8 from './assets/images/gallery_image_8.jpeg';
import galleryImage9 from './assets/images/gallery_image_9.jpeg';

// Pre-seeded wishes to make the guestbook feel full and loving initially
const PRESET_WISHES: Wish[] = [];

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [guestName, setGuestName] = useState('Tamu Undangan');
  const [wishes, setWishes] = useState<Wish[]>([]);

  // Load guest name and wishes on mount
  useEffect(() => {
    // 1. Parse guest name from URL parameters (e.g. ?to=Budi%20Pratama)
    const params = new URLSearchParams(window.location.search);
    const toParam = params.get('to') || params.get('name') || params.get('guest');
    if (toParam) {
      // Decode and clean underscore separators
      const cleanName = decodeURIComponent(toParam).replace(/_/g, ' ');
      setGuestName(cleanName);
    }

    // 2. Load wishes from localStorage OR seed initial wishes
    const savedWishes = localStorage.getItem('wedding_wishes_v2');
    if (savedWishes) {
      try {
        setWishes(JSON.parse(savedWishes));
      } catch (e) {
        setWishes(PRESET_WISHES);
      }
    } else {
      setWishes(PRESET_WISHES);
      localStorage.setItem('wedding_wishes_v2', JSON.stringify(PRESET_WISHES));
    }
  }, []);

  // Sync added wishes to localStorage
  const handleAddWish = (newWish: Wish) => {
    const updatedWishes = [newWish, ...wishes];
    setWishes(updatedWishes);
    localStorage.setItem('wedding_wishes_v2', JSON.stringify(updatedWishes));
  };

  const handleOpenInvitation = () => {
    setIsOpened(true);
    setIsPlaying(true);
  };

  // Google Maps address links
  const PEMBERKATAN_MAPS_URL = "https://www.google.com/maps/place/GBI+SIATAS+BARITA+TARUTUNG/@2.014483697967375,98.98346297472617,17z/data=!4m6!3m5!1s0x302e6fa908ee216b:0xb5c79a58664cd96b!8m2!3d2.014483697967375!4d98.98346297472617";
  const RESEPSI_MAPS_URL = "https://www.google.com/maps/place/SD+Negeri+173103+Tarutung/@2.0069841979749214,98.96027687472613,17z/data=!4m6!3m5!1s0x302e6f0022a416c3:0x48c5637791a452bc!8m2!3d2.0069841979749214!4d98.96027687472613";

  return (
    <PhoneMockup>
      <div className="flex-1 w-full flex flex-col bg-wedding-neutral text-stone-800 relative">
        
        {/* Floating Background Music Player */}
        {isOpened && (
          <AudioPlayer isPlaying={isPlaying} setIsPlaying={setIsPlaying} />
        )}

        {/* AnimatePresence handles smooth transition of CoverScreen curtain sliding up */}
        <AnimatePresence>
          {!isOpened && (
            <CoverScreen 
              onOpen={handleOpenInvitation} 
              guestName={guestName} 
            />
          )}
        </AnimatePresence>

        {/* Primary Scrollable Content - Only rendered fully when envelope is opened */}
        {isOpened && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="flex-1 flex flex-col"
          >
            {/* 1. Hero Section */}
            <header 
              className="min-h-[90vh] flex flex-col justify-between items-center text-center p-8 relative overflow-hidden"
              style={{
                backgroundImage: `linear-gradient(rgba(245, 239, 235, 0.5), rgba(245, 239, 235, 0.7)), url(${coverBg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <div className="pt-10 flex flex-col items-center">
                <span className="font-serif text-[0.62rem] text-wedding-green tracking-[0.4em] uppercase">The Wedding of</span>
                <Heart className="w-4 h-4 text-wedding-accent mt-2 animate-pulse fill-wedding-accent" />
              </div>

              <div className="space-y-2">
                <h1 className="font-cursive text-7xl text-wedding-green leading-snug">
                  Maria & Hilarius
                </h1>
                <p className="font-subheading text-[0.88rem] uppercase text-wedding-gold tracking-[0.25em] font-semibold">
                  Selasa, 23 Juni 2026
                </p>
              </div>

              <div className="pb-8 animate-bounce flex flex-col items-center">
                <span className="text-[0.62rem] text-stone-500 tracking-widest uppercase">Scroll Down</span>
                <ArrowDown className="w-4 h-4 text-wedding-sage mt-1" />
              </div>
            </header>

            {/* 2. Opening Quote Section */}
            <section className="py-16 px-6 text-center bg-white space-y-6">
              <span className="font-cursive text-5xl text-wedding-sage block">Shalom, Salam Sejahtera</span>
              <p className="text-xs text-stone-600 leading-relaxed font-sans font-light px-2">
                Dengan memohon kasih, penyertaan, dan berkat Tuhan Yang Maha Kuasa untuk melangsungkan pernikahan kudus, kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk menghadiri hari bahagia kami:
              </p>

              {/* Decorative Bible Verse Frame */}
              <div className="p-6 bg-wedding-neutral/40 rounded-2xl border border-wedding-sage/10 relative space-y-3">
                <p className="font-serif text-sm italic text-wedding-green leading-relaxed">
                  "Aku senantiasa mengucap syukur kepada Allahku karena kamu atas kasih karunia Allah yang dianugerahkan-Nya kepada kamu dalam Kristus Yesus."
                </p>
                <div className="text-[0.68rem] font-bold text-wedding-gold tracking-wide uppercase font-sans">
                  — 1 Korintus 1:4
                </div>
              </div>
            </section>

            {/* 3. Profiles of the Couple (Mempelai) */}
            <section className="py-16 px-6 bg-wedding-neutral/20 text-center space-y-12">
              <div className="text-center">
                <span className="font-cursive text-4xl text-wedding-sage block">Mempelai</span>
                <h2 className="font-serif text-2xl font-bold text-wedding-green mt-1">Kedua Mempelai</h2>
                <div className="w-12 h-1 bg-wedding-gold mx-auto mt-3 rounded-full" />
              </div>

              {/* Gorgeous portrait frame */}
              <div className="relative w-full max-w-[280px] mx-auto rounded-full overflow-hidden border-4 border-white shadow-lg shadow-wedding-sage/20 aspect-[3/4]">
                <img 
                  src={coupleImg}
                  alt="Chelsea & Evan portrait"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Bride Details */}
              <div className="space-y-4">
                <div className="space-y-1">
                  <h3 className="font-cursive text-4.5xl text-wedding-green leading-none">Maria Sofina br. Pasaribu</h3>
                  <p className="text-xs font-serif text-wedding-gold font-bold uppercase tracking-wider">Mempelai Wanita</p>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed font-sans px-4">
                  Putri dari pasangan <br />
                  <span className="font-bold text-stone-800">Bapak Johannes Pasaribu</span> & <span className="font-bold text-stone-800">Ibu Netty H. br. Tobing</span>
                </p>
                <a 
                  href="https://instagram.com/mariapsrb"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1 text-xs text-stone-500 hover:text-pink-600 transition-colors uppercase tracking-wider font-bold"
                >
                  <Instagram className="w-4 h-4 text-pink-600" />
                  <span className="text-[0.68rem]">@mariapsrb</span>
                </a>
              </div>

              <div className="text-wedding-gold font-serif text-3xl italic font-light">&</div>

              {/* Groom Details */}
              <div className="space-y-4 pb-4">
                <div className="space-y-1">
                  <h3 className="font-cursive text-4.5xl text-wedding-green leading-none">Hilarius Wilmar Dea Sihotang</h3>
                  <p className="text-xs font-serif text-wedding-gold font-bold uppercase tracking-wider">Mempelai Pria</p>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed font-sans px-4">
                  Putra dari pasangan <br />
                  <span className="font-bold text-stone-800">Bapak W.M. Dea</span> & <span className="font-bold text-stone-800">Ibu M.G. Lero</span>
                </p>
                <a 
                  href="https://instagram.com/i_will1999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1 text-xs text-stone-500 hover:text-pink-600 transition-colors uppercase tracking-wider font-bold"
                >
                  <Instagram className="w-4 h-4 text-pink-600" />
                  <span className="text-[0.68rem]">@i_will1999</span>
                </a>
              </div>
            </section>

            {/* 5. Date & Detailed Agenda Location Section */}
            <section className="py-16 px-6 bg-wedding-neutral/10 text-center space-y-12">
              <div className="text-center">
                <span className="font-cursive text-4xl text-wedding-sage block">The Wedding Events</span>
                <h2 className="font-serif text-2xl font-bold text-wedding-green mt-1">Informasi Acara</h2>
                <div className="w-12 h-1 bg-wedding-gold mx-auto mt-3 rounded-full" />
              </div>

              {/* Event 1: Pemberkatan Pernikahan */}
              <div className="bg-white rounded-3xl p-6 border border-stone-100 shadow-md space-y-5 text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-2 h-full bg-wedding-gold" />
                <div className="space-y-1">
                  <span className="text-wedding-gold font-serif italic text-sm font-semibold tracking-wide">Sacred Matrimony</span>
                  <h3 className="font-serif text-xl font-bold text-wedding-green">Pemberkatan Pernikahan</h3>
                </div>

                <div className="text-xs text-stone-600 space-y-2">
                  <div className="flex items-center justify-center space-x-2 font-semibold text-stone-800">
                    <Calendar className="w-4 h-4 text-wedding-sage" />
                    <span>Selasa, 23 Juni 2026</span>
                  </div>
                  <div>Pukul 10.00 - 12.00 WIB</div>
                </div>

                <div className="space-y-1">
                  <div className="font-sans font-bold text-xs text-stone-800 flex items-center justify-center space-x-1.5">
                    <MapPin className="w-4 h-4 text-wedding-gold" />
                    <span>GBI Siatas Barita </span>
                  </div>
                  <p className="text-[0.7rem] text-stone-500 leading-normal px-2">
                    Seberang penginapan graha, kartini, Tarutung, North Tapanuli Regency, North Sumatra 22411
                  </p>
                </div>

                {/* Embedded Google Map */}
                <div className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-inner border border-stone-100">
                  <iframe
                    className="absolute top-0 left-0 w-full h-full"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3987.352504521668!2d98.98346297472617!3d2.014483697967375!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x302e6fa908ee216b%3A0xb5c79a58664cd96b!2sGBI%20SIATAS%20BARITA%20TARUTUNG!5e0!3m2!1sid!2sid!4v1781711277449!5m2!1sid!2sid"
                    title="Lokasi Pemberkatan Pernikahan - GBI Siatas Barita Tarutung"
                    frameBorder="0"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>

                <a 
                  id="acad-map-btn"
                  href={PEMBERKATAN_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1.5 px-4 py-2 bg-wedding-green text-wedding-neutral rounded-lg text-xs font-semibold uppercase tracking-wider shadow-sm hover:bg-wedding-green/95 cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Lihat Lokasi</span>
                </a>
              </div>

              {/* Event 2: Resepsi */}
              <div className="bg-white rounded-3xl p-6 border border-stone-100 shadow-md space-y-5 text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-2 h-full bg-wedding-sage" />
                <div className="space-y-1">
                  <span className="text-wedding-gold font-serif italic text-sm font-semibold tracking-wide">Celebration Party</span>
                  <h3 className="font-serif text-xl font-bold text-wedding-green">Resepsi Pernikahan</h3>
                </div>

                <div className="text-xs text-stone-600 space-y-2">
                  <div className="flex items-center justify-center space-x-2 font-semibold text-stone-800">
                    <Calendar className="w-4 h-4 text-wedding-sage" />
                    <span>Selasa, 23 Juni 2026</span>
                  </div>
                  <div>Pukul 13.00 WIB - Selesai</div>
                </div>

                <div className="space-y-1">
                  <div className="font-sans font-bold text-xs text-stone-800 flex items-center justify-center space-x-1.5">
                    <MapPin className="w-4 h-4 text-wedding-gold" />
                    <span>Hutatoruan III Tarutung</span>
                  </div>
                  <p className="text-[0.7rem] text-stone-500 leading-normal px-2">
                    Desa Lumban Jur-Jur, Hutatoruan III, Kec. Tarutung, Kabupaten Tapanuli Utara, Sumatera Utara 22411
                  </p>
                </div>

                {/* Embedded Google Map */}
                <div className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-inner border border-stone-100">
                  <iframe
                    className="absolute top-0 left-0 w-full h-full"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3987.3708279032276!2d98.96027687472613!3d2.0069841979749214!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x302e6f0022a416c3%3A0x48c5637791a452bc!2sSD%20Negeri%20173103%20Tarutung!5e0!3m2!1sid!2sid!4v1781712266018!5m2!1sid!2sid"
                    title="Lokasi Resepsi Pernikahan - SD Negeri 173103 Tarutung"
                    frameBorder="0"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>

                <a 
                  id="resepsi-map-btn"
                  href={RESEPSI_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1.5 px-4 py-2 bg-wedding-green text-wedding-neutral rounded-lg text-xs font-semibold uppercase tracking-wider shadow-sm hover:bg-wedding-green/95 cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Lihat Lokasi</span>
                </a>
              </div>

            </section>

            {/* 7. Countdown Section & Media Gallery Grid */}
            <section className="px-6 bg-white overflow-hidden pb-4">
              <Countdown />

              <div id="gallery-section" className="py-8 space-y-4">
                <div className="text-center mb-6">
                  <span className="font-cursive text-4xl text-wedding-sage block">Gallery</span>
                  <h2 className="font-serif text-2xl font-bold text-wedding-green">Momen Bahagia</h2>
                </div>

                {/* Elegant masonry-like grid */}
                {/* Gallery manual 2 columns */}
                <div className="grid grid-cols-2 gap-3 items-start">

                  {/* Kolom kiri */}
                  <div className="space-y-3">
                    <div className="rounded-2xl overflow-hidden border border-stone-100 shadow-sm aspect-square">
                      <img 
                        src={galleryImage1}
                        alt="Gallery 1" 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover hover:scale-105 transition-all duration-500"
                      />
                    </div>
                    <div className="rounded-2xl overflow-hidden border border-stone-100 shadow-sm aspect-[4/5]">
                      <img 
                        src={galleryImage2}
                        alt="Gallery 2" 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover hover:scale-105 transition-all duration-500"
                      />
                    </div>
                    <div className="rounded-2xl overflow-hidden border border-stone-100 shadow-sm aspect-square">
                      <img 
                        src={galleryImage6}
                        alt="Gallery 6" 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover hover:scale-105 transition-all duration-500"
                      />
                    </div>
                    <div className="rounded-2xl overflow-hidden border border-stone-100 shadow-sm aspect-[4/5]">
                      <img 
                        src={galleryImage8}
                        alt="Gallery 8" 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover hover:scale-105 transition-all duration-500"
                      />
                    </div>
                  </div>

                  {/* Kolom kanan */}
                  <div className="space-y-3">
                    <div className="rounded-2xl overflow-hidden border border-stone-100 shadow-sm aspect-[4/5]">
                      <img 
                        src={galleryImage3}
                        alt="Gallery 3" 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover hover:scale-105 transition-all duration-500"
                      />
                    </div>

                    {/* galleryImage5 akan pasti masuk di kanan sini */}
                    <div className="rounded-2xl overflow-hidden border border-stone-100 shadow-sm aspect-square">
                      <img 
                        src={galleryImage5}
                        alt="Gallery 5" 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover hover:scale-105 transition-all duration-500"
                      />
                    </div>
                    <div className="rounded-2xl overflow-hidden border border-stone-100 shadow-sm aspect-[4/5]">
                      <img 
                        src={galleryImage7}
                        alt="Gallery 7" 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover hover:scale-105 transition-all duration-500"
                      />
                    </div>
                    <div className="rounded-2xl overflow-hidden border border-stone-100 shadow-sm aspect-square">
                      <img 
                        src={galleryImage9}
                        alt="Gallery 9" 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover hover:scale-105 transition-all duration-500"
                      />
                    </div>
                  </div>

                  {/* Foto bawah full */}
                  <div className="col-span-2 rounded-2xl overflow-hidden border border-stone-100 shadow-sm aspect-[16/11]">
                    <img 
                      src={galleryImage4}
                      alt="Gallery 4" 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover hover:scale-105 transition-all duration-500"
                    />
                  </div>

                </div>
              </div>
            </section>

            {/* 8. Gift / Amplop Digital */}
            <section className="px-6 bg-white overflow-hidden pb-4">
              <GiftSection />
            </section>

            {/* 9. Interactive RSVP & Wishes Form Section */}
            <section className="px-6 bg-white overflow-hidden pb-8">
              <RsvpForm 
                initialGuestName={guestName === 'Tamu Undangan' ? '' : guestName} 
                onAddWish={handleAddWish} 
              />
              <Guestbook wishes={wishes} />
            </section>

            {/* 10. Close Out / Footer Screen */}
            <footer 
              className="min-h-[60vh] flex flex-col justify-between items-center text-center p-8 relative overflow-hidden pt-12"
              style={{
                backgroundImage: `linear-gradient(rgba(245, 239, 235, 0.65), rgba(245, 239, 235, 0.85)), url(${coverBg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <div className="my-auto space-y-6">
                <span className="font-cursive text-5xl text-wedding-sage block">Terima Kasih</span>
                
                <p className="text-[0.72rem] text-stone-600 leading-relaxed font-sans max-w-xs px-2 mx-auto">
                  Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu bagi kami sekeluarga di hari yang istimewa ini.
                </p>

                <div className="space-y-1">
                  <p className="text-[0.62rem] text-stone-500 uppercase tracking-widest">Kami yang berbahagia,</p>
                  <h4 className="font-serif text-xl font-bold text-wedding-green">Maria & Hilarius</h4>
                  <p className="text-[0.63rem] text-stone-400 tracking-wide font-sans mt-0.5">& Kedua Keluarga Besar</p>
                </div>
              </div>

              {/* Secondary Bottom Layer - Copyright */}
              <div className="w-full pt-12">
                <div className="text-[0.62rem] text-stone-400 font-sans tracking-widest uppercase">
                  © 2026 Maria & Hilarius. Crafted with ♥ by Anto Pasaribu.
                </div>
              </div>
            </footer>

          </motion.div>
        )}

      </div>
    </PhoneMockup>
  );
}
