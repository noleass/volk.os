
import React, { useState, useRef, useEffect } from 'react';
import { useSound } from '../hooks/useSound';
import { validateAccessKey } from '../services/authService';
import { SystemStatus } from '../types';
import { LOCALES } from '../constants';

interface LoginScreenProps {
  status: SystemStatus;
  onSuccess: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ status, onSuccess }) => {
  const [input, setInput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const { playKey, playEnter, playError, playSystem } = useSound();
  const t = LOCALES[status.language];

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    let interval: any;
    if (loading) {
      setProgress(0);
      interval = setInterval(() => {
        setProgress(prev => (prev < 99 ? prev + Math.random() * 4 : prev));
      }, 100);
    } else {
      setProgress(0);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input || loading) return;

    setLoading(true);
    setError(null);
    playEnter();

    const result = await validateAccessKey(input);

    if (result.success) {
      setProgress(100);
      setTimeout(() => {
        playSystem();
        onSuccess();
      }, 600);
    } else {
      playError();
      setError(status.language === 'en' ? result.message : t.auth_denied);
      setInput('');
      setLoading(false);
      setProgress(0);
      
      document.body.classList.add('neon-error-shake');
      setTimeout(() => document.body.classList.remove('neon-error-shake'), 600);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-full p-4 sm:p-10 bg-black font-mono text-[#00FF66] relative overflow-hidden">
      {/* Container with a slightly larger max-width and adjusted padding to accommodate wide text */}
      <div className="w-full max-w-xl relative z-10 p-[1px] bg-[#00FF66]/10 shadow-[0_0_100px_rgba(0,0,0,1)]">
        <div className="bg-[#050505] p-6 sm:p-10 md:p-14 border border-[#00FF66]/20 shadow-[inset_0_0_40px_rgba(0,255,102,0.05)]">
          <div className="mb-10 sm:mb-14 text-center border-b border-[#00FF66]/20 pb-8 sm:pb-10">
            {/* Reduced tracking to ensure it fits within the max-w-xl container across devices */}
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-[0.3em] sm:tracking-[0.5em] text-[#00FF66] uppercase italic mb-3 neon-text whitespace-nowrap overflow-hidden">
              ACCESS_OVERRIDE
            </h1>
            <div className="text-[8px] sm:text-[10px] opacity-40 tracking-[0.3em] sm:tracking-[0.5em] font-bold uppercase">
              Volk_Security_Systems_v1.2
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-10 sm:space-y-14">
            <div className="space-y-4 sm:space-y-6">
              <label className="text-[9px] sm:text-[11px] uppercase tracking-[0.4em] sm:tracking-[0.8em] opacity-40 font-bold block text-center">
                Identity_Sequence:
              </label>
              <div className="relative border-b-2 border-[#00FF66]/30 py-2 sm:py-3 focus-within:border-[#00FF66] transition-all px-4">
                <input
                  ref={inputRef}
                  type="password"
                  value={input}
                  disabled={loading}
                  onChange={(e) => {
                    setInput(e.target.value);
                    playKey();
                  }}
                  className="bg-transparent border-none outline-none w-full text-2xl sm:text-3xl md:text-5xl tracking-[0.8em] sm:tracking-[1.2em] caret-[#00FF66] font-bold placeholder:opacity-5 text-center"
                  placeholder="****"
                />
              </div>
            </div>
            
            <div className="h-16 flex flex-col justify-center">
              {loading ? (
                <div className="space-y-4">
                  <div className="flex justify-between text-[9px] sm:text-[10px] uppercase tracking-[0.5em] font-bold opacity-60 neon-text">
                    <span>{status.language === 'en' ? 'SYNCHRONIZING' : 'SINCRONIZANDO'}...</span>
                    <span className="tabular-nums">{Math.floor(progress)}%</span>
                  </div>
                  <div className="w-full h-1 bg-[#00FF66]/10 overflow-hidden">
                    <div className="h-full bg-[#00FF66] transition-all duration-300 shadow-[0_0_15px_#00FF66]" style={{ width: `${progress}%` }} />
                  </div>
                </div>
              ) : error ? (
                <div className="text-red-500 text-[8px] sm:text-[10px] uppercase font-bold tracking-[0.2em] sm:tracking-[0.5em] text-center bg-red-500/10 p-3 sm:p-4 border border-red-500/30 animate-pulse">
                  [!] {error}
                </div>
              ) : (
                <div className="text-[8px] sm:text-[9px] opacity-20 uppercase tracking-[0.5em] sm:tracking-[1em] text-center font-bold italic">
                  Waiting_for_Key_Injection
                </div>
              )}
            </div>
            
            <button type="submit" className="hidden">SUBMIT</button>
          </form>
        </div>
      </div>
      
      {/* Decorative Corner Accents */}
      <div className="absolute top-6 left-6 sm:top-12 sm:left-12 text-[8px] sm:text-[10px] font-bold opacity-20 uppercase tracking-[0.4em] sm:tracking-[0.6em] italic">Gate_ID: VOLK_GHOST_1</div>
      <div className="absolute bottom-6 right-6 sm:bottom-12 sm:right-12 text-[8px] sm:text-[10px] font-bold opacity-20 uppercase tracking-[0.4em] sm:tracking-[0.6em] italic">SYNC_MODE: {status.language.toUpperCase()}</div>
    </div>
  );
};
