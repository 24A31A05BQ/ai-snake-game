import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const TRACKS = [
  {
    id: 1,
    title: "Neon Nights",
    artist: "SynthWave AI",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://picsum.photos/seed/neon1/300/300"
  },
  {
    id: 2,
    title: "Cyber Slither",
    artist: "Digital Beats",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://picsum.photos/seed/neon2/300/300"
  },
  {
    id: 3,
    title: "Retro Future",
    artist: "AI Composer",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://picsum.photos/seed/neon3/300/300"
  }
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(() => setIsPlaying(false));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setProgress(0);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  return (
    <div className="w-full max-w-md bg-black glitch-border p-6 shadow-2xl">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleNext}
      />
      
      <div className="flex items-center gap-6">
        <div className="relative group">
          <motion.div
            key={currentTrack.id}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-24 h-24 overflow-hidden border-2 border-glitch-magenta shadow-[4px_4px_0_#00ffff]"
          >
            <img 
              src={currentTrack.cover} 
              alt={currentTrack.title} 
              className={`w-full h-full object-cover grayscale contrast-125 ${isPlaying ? 'animate-pulse' : ''}`}
              referrerPolicy="no-referrer"
            />
          </motion.div>
          {isPlaying && (
            <div className="absolute -bottom-2 -right-2 bg-glitch-cyan p-1 shadow-[2px_2px_0_#ff00ff]">
              <Music size={14} className="text-black animate-bounce" />
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <h3 
            className="text-lg font-pixel text-glitch-cyan truncate glitch-text mb-1"
            data-text={currentTrack.title}
          >
            {currentTrack.title}
          </h3>
          <p className="text-[10px] text-glitch-magenta truncate uppercase font-pixel opacity-70 mb-4">{currentTrack.artist}</p>
          
          <div className="space-y-4">
            <div className="h-2 w-full bg-glitch-cyan/10 border border-glitch-cyan/30 overflow-hidden">
              <motion.div 
                className="h-full bg-glitch-magenta shadow-[0_0_10px_#ff00ff]"
                animate={{ width: `${progress}%` }}
                transition={{ type: 'spring', bounce: 0, duration: 0.2 }}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button onClick={handlePrev} className="text-glitch-cyan hover:text-glitch-magenta transition-colors">
                  <SkipBack size={20} />
                </button>
                <button 
                  onClick={togglePlay}
                  className="w-10 h-10 flex items-center justify-center bg-glitch-cyan text-black hover:bg-glitch-magenta transition-colors shadow-[2px_2px_0_#ff00ff]"
                >
                  {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-1" />}
                </button>
                <button onClick={handleNext} className="text-glitch-cyan hover:text-glitch-magenta transition-colors">
                  <SkipForward size={20} />
                </button>
              </div>
              <Volume2 size={16} className="text-glitch-cyan/40" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
