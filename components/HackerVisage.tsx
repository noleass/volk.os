
import React, { useEffect, useState } from 'react';
import { HACKER_FACE } from '../constants';

export const HackerVisage: React.FC = () => {
  const [glitchIntensity, setGlitchIntensity] = useState(0);
  const [randomOffset, setRandomOffset] = useState({ x: 0, y: 0 });
  const [isFlickering, setIsFlickering] = useState(false);
  const [coords, setCoords] = useState({ lat: '0.000', lng: '0.000' });

  useEffect(() => {
    const glitchInterval = setInterval(() => {
      const active = Math.random() > 0.85;
      setGlitchIntensity(active ? Math.random() : 0);
      setRandomOffset({
        x: active ? (Math.random() - 0.5) * 30 : 0,
        y: active ? (Math.random() - 0.5) * 15 : 0,
      });
      setIsFlickering(Math.random() > 0.95);
      setCoords({
        lat: (Math.random() * 180 - 90).toFixed(4),
        lng: (Math.random() * 360 - 180).toFixed(4),
      });
    }, 100);

    return () => clearInterval(glitchInterval);
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center p-20 bg-black overflow-hidden select-none w-full h-full">
      {/* Dynamic Data Stream Background */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none flex flex-wrap gap-10 p-10 overflow-hidden font-mono text-[8px] sm:text-[10px]">
        {Array.from({ length: 40 }).map((_, i) => (
          <div key={i} className="flex flex-col gap-1">
            {Array.from({ length: 10 }).map((_, j) => (
              <span key={j} className="text-[#00FF66]">{Math.random().toString(16).substring(2, 10).toUpperCase()}</span>
            ))}
          </div>
        ))}
      </div>

      <div 
        className={`relative font-mono transition-all duration-100 ${isFlickering ? 'opacity-30' : 'opacity-100'}`}
        style={{ 
          transform: `translate(${randomOffset.x}px, ${randomOffset.y}px)`,
          filter: `hue-rotate(${glitchIntensity * 20}deg) contrast(${1 + glitchIntensity * 2}) brightness(${1 + glitchIntensity})`
        }}
      >
        <pre 
          className="text-[4px] sm:text-[6px] md:text-[8px] lg:text-[11px] leading-[1.0] neon-text-intense text-[#00FF66] whitespace-pre transition-opacity duration-100"
        >
          {HACKER_FACE}
        </pre>
        
        {/* Chromatic Aberration Layers */}
        {glitchIntensity > 0.4 && (
          <>
            <pre 
              className="absolute top-0 left-[-3px] text-[4px] sm:text-[11px] leading-[1.0] text-[#ff0033] opacity-40 whitespace-pre pointer-events-none"
              style={{ transform: `translate(${-glitchIntensity * 10}px, 0)` }}
            >
              {HACKER_FACE}
            </pre>
            <pre 
              className="absolute top-0 left-[3px] text-[4px] sm:text-[11px] leading-[1.0] text-[#00fff9] opacity-40 whitespace-pre pointer-events-none"
              style={{ transform: `translate(${glitchIntensity * 10}px, 0)` }}
            >
              {HACKER_FACE}
            </pre>
          </>
        )}
      </div>
      
      <div className="mt-20 space-y-8 text-center z-10">
        <div className="flex flex-col items-center gap-4">
          <div className="text-[12px] sm:text-[16px] font-black tracking-[1.5em] text-[#00FF66] animate-pulse uppercase italic neon-text">
            NEURAL_BIOMETRIC_SYNC
          </div>
          <div className="h-[2px] w-64 bg-gradient-to-r from-transparent via-[#00FF66]/60 to-transparent shadow-[0_0_10px_#00FF66]" />
        </div>
        
        <div className="grid grid-cols-2 gap-12 max-w-md mx-auto">
          <div className="text-right space-y-2 border-r border-[#00FF66]/10 pr-12">
            <div className="text-[9px] opacity-30 uppercase font-black tracking-widest">Neural_Match</div>
            <div className="text-sm font-bold text-[#00FF66] tabular-nums tracking-widest">{(99.98 + Math.random() * 0.02).toFixed(4)}%</div>
          </div>
          <div className="text-left space-y-2">
            <div className="text-[9px] opacity-30 uppercase font-black tracking-widest">Location_Uplink</div>
            <div className="text-[10px] font-bold text-[#00FF66] tabular-nums tracking-wider uppercase">LAT: {coords.lat} // LNG: {coords.lng}</div>
          </div>
        </div>

        <div className="text-[10px] font-bold text-[#00FF66]/30 uppercase tracking-[0.6em] animate-bounce mt-8 italic">
          DECRYPTING_SECURE_TUNNEL_0x1A4F...
        </div>
      </div>

      {/* Decorative scanning line */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="w-full h-[4px] bg-[#00FF66] opacity-30 blur-sm absolute animate-[scanline-identity_3s_linear_infinite]" />
      </div>

      <style>{`
        @keyframes scanline-identity {
          0% { top: -10px; opacity: 0; }
          10% { opacity: 0.5; }
          90% { opacity: 0.5; }
          100% { top: 100%; opacity: 0; }
        }
      `}</style>

      {/* Frame Accents */}
      <div className="absolute top-12 left-12 w-32 h-32 border-t-4 border-l-4 border-[#00FF66]/10" />
      <div className="absolute bottom-12 right-12 w-32 h-32 border-b-4 border-r-4 border-[#00FF66]/10" />
      <div className="absolute top-12 right-12 text-[10px] font-black opacity-20 tracking-widest">SEC_V7</div>
      <div className="absolute bottom-12 left-12 text-[10px] font-black opacity-20 tracking-widest">NODE_GHOST</div>
    </div>
  );
};
