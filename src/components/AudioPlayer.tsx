import { useState, useEffect, useRef, MouseEvent } from 'react';
import { Music, Music4, Volume2, VolumeX } from 'lucide-react';
import weddingSong from '../assets/images/live-forever.mp3';

interface AudioPlayerProps {
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
}

export default function AudioPlayer({ isPlaying, setIsPlaying }: AudioPlayerProps) {
  // Reliable royalty-free soft background piano/acoustic track
  const audioUrl = weddingSong; 
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Lazy creation
    if (!audioRef.current) {
      audioRef.current = new Audio(audioUrl);
      audioRef.current.loop = true;
    }

    if (isPlaying) {
      audioRef.current.play().catch(err => {
        console.log("Autoplay was prevented by browser, waiting for user focus:", err);
        setIsPlaying(false);
      });
    } else {
      audioRef.current.pause();
    }

    return () => {
      // pause on unmount
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, [isPlaying, setIsPlaying]);

  const togglePlay = (e: MouseEvent) => {
    e.stopPropagation();
    setIsPlaying(!isPlaying);
  };

  return (
    <button
      id="music-control-btn"
      onClick={togglePlay}
      className={`fixed bottom-6 right-6 z-50 flex items-center justify-center w-12 h-12 rounded-full shadow-lg border border-wedding-sage/30 cursor-pointer backdrop-blur-md transition-all duration-300 ${
        isPlaying 
          ? 'bg-wedding-green text-wedding-neutral bg-opacity-90 scale-105 animate-pulse' 
          : 'bg-white text-wedding-green scale-95'
      }`}
      title={isPlaying ? "Mute Music" : "Play Music"}
    >
      <div className={`relative flex items-center justify-center ${isPlaying ? 'animate-spin-slow' : ''}`}>
        {isPlaying ? (
          <Volume2 className="w-5 h-5 absolute" />
        ) : (
          <VolumeX className="w-5 h-5 absolute" />
        )}
        <Music className={`w-9 h-9 opacity-10 ${isPlaying ? 'animate-pulse' : ''}`} />
      </div>
    </button>
  );
}
