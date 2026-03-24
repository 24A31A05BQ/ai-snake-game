import React, { useState } from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Terminal, Database, Activity } from 'lucide-react';

export default function App() {
  const [highScore, setHighScore] = useState(0);

  const handleScoreChange = (score: number) => {
    if (score > highScore) {
      setHighScore(score);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center p-4 md:p-8 relative crt-flicker">
      <div className="scanline" />
      
      <header className="mb-12 text-center relative z-10 w-full max-w-4xl">
        <div className="flex justify-between items-center mb-8 border-b border-glitch-cyan/30 pb-2">
          <div className="flex items-center gap-2 text-[10px] font-pixel text-glitch-magenta">
            <Activity size={12} />
            <span>SYSTEM_STATUS: STABLE</span>
          </div>
          <div className="text-[10px] font-pixel text-glitch-cyan">
            MEM_LOAD: 42%
          </div>
        </div>

        <h1 
          className="text-5xl md:text-7xl font-pixel tracking-tighter text-glitch-cyan glitch-text mb-4"
          data-text="NEON_VOID"
        >
          NEON_VOID
        </h1>
        
        <div className="inline-block px-4 py-1 bg-glitch-magenta text-black font-pixel text-[10px] mb-6 tear">
          HIGH_SCORE_RECORDED: {highScore}
        </div>
      </header>

      <main className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-start relative z-10">
        {/* Left - System Logs */}
        <div className="hidden lg:flex lg:col-span-3 flex-col gap-4">
          <div className="p-4 glitch-border bg-black/80">
            <div className="flex items-center gap-2 mb-4 text-glitch-cyan">
              <Terminal size={16} />
              <h2 className="text-xs font-pixel uppercase">LOGS_0x1</h2>
            </div>
            <div className="space-y-2 text-[10px] font-mono-retro text-glitch-cyan/60 leading-tight">
              <p>{">"} INITIALIZING_SNAKE_PROTOCOL...</p>
              <p>{">"} FREQUENCY_SYNC_COMPLETE</p>
              <p>{">"} AWAITING_INPUT_STREAM</p>
              <p className="animate-pulse">{">"} _</p>
            </div>
          </div>
          
          <div className="p-4 glitch-border bg-black/80">
            <div className="flex items-center gap-2 mb-4 text-glitch-magenta">
              <Database size={16} />
              <h2 className="text-xs font-pixel uppercase">DATA_CORE</h2>
            </div>
            <p className="text-[10px] font-mono-retro text-glitch-magenta/60 leading-relaxed">
              OBJECTIVE: CONSUME_DATA_NODES. 
              WARNING: COLLISION_RESULT_IN_SYSTEM_FAILURE.
              SPEED_INCREMENT_ON_NODE_ACQUISITION.
            </p>
          </div>
        </div>

        {/* Center - Game Engine */}
        <div className="lg:col-span-6 flex flex-col items-center">
          <div className="relative p-1 bg-glitch-cyan/20 glitch-border">
            <SnakeGame onScoreChange={handleScoreChange} />
          </div>
        </div>

        {/* Right - Audio Processor */}
        <div className="lg:col-span-3 flex flex-col items-center lg:items-end">
          <MusicPlayer />
        </div>
      </main>

      <footer className="mt-16 text-[10px] font-pixel text-glitch-cyan/40 relative z-10 tracking-widest">
        [REDACTED] &bull; VERSION_2.0.26 &bull; NO_ESCAPE
      </footer>
    </div>
  );
}
