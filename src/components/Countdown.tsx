import { useState, useEffect } from 'react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function Countdown() {
  const targetDate = new Date('2026-06-23T08:00:00+07:00').getTime(); // Jun 23, 2026

  const calculateTimeLeft = (): TimeLeft => {
    const now = new Date().getTime();
    const difference = targetDate - now;

    let timeLeft: TimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const timeBlocks = [
    { label: "Hari", value: timeLeft.days },
    { label: "Jam", value: timeLeft.hours },
    { label: "Menit", value: timeLeft.minutes },
    { label: "Detik", value: timeLeft.seconds }
  ];

  return (
    <div id="countdown-section" className="py-8 px-4 bg-wedding-green/95 text-wedding-neutral rounded-3xl text-center shadow-lg my-8 relative overflow-hidden">
      {/* Botanical backdrop accent */}
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent scale-150" />
      
      <span className="font-cursive text-3xl text-wedding-accent block mb-2">Save the Date</span>
      <h3 className="font-serif text-lg tracking-widest font-semibold uppercase text-wedding-gold/90 mb-6">
        Menuju Hari Bahagia
      </h3>

      <div className="grid grid-cols-4 gap-2 max-w-sm mx-auto">
        {timeBlocks.map((block, idx) => (
          <div key={idx} className="flex flex-col items-center bg-white/10 backdrop-blur-sm rounded-2xl py-3 px-1 border border-white/10 shadow-sm">
            <span className="text-2xl md:text-3xl font-serif font-bold text-white tracking-tight">
              {String(block.value).padStart(2, '0')}
            </span>
            <span className="text-[0.62rem] text-wedding-accent uppercase tracking-wider mt-1 font-sans">
              {block.label}
            </span>
          </div>
        ))}
      </div>

      <p className="text-[0.72rem] text-wedding-neutral/60 font-sans italic mt-6 leading-relaxed">
        "Tiada yang lebih indah selain janji suci pernikahan, dibasuh doa tulus para sahabat tercinta."
      </p>
    </div>
  );
}
