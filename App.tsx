
import React, { useState, useEffect } from 'react';
import Terminal from './components/Terminal';
import { LoginScreen } from './components/LoginScreen';
import { SecurityHub } from './components/SecurityHub';
import { HackerVisage } from './components/HackerVisage';
import { MusicPlayer } from './components/MusicPlayer';
import { MobileBlocker } from './components/MobileBlocker';
import { SystemStatus, Language, Timezone } from './types';
import { LOCALES, BIOS_LOGS, TIMEZONES } from './constants';
import { useSound } from './hooks/useSound';

type AppStage = 'BIOS' | 'IDENTITY' | 'LOGIN' | 'BOOTING' | 'READY';
type ViewMode = 'TERMINAL' | 'HUB';

const App: React.FC = () => {
  const [isMobile, setIsMobile] = useState<boolean | null>(null);
  const [stage, setStage] = useState<AppStage>('BIOS');
  const [viewMode, setViewMode] = useState<ViewMode>('TERMINAL');
  const [logs, setLogs] = useState<{text: string, color: string}[]>([]);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [status, setStatus] = useState<SystemStatus>({
    booted: false,
    chaosMode: false,
    authenticated: false,
    language: 'en',
    timezone: 'UTC'
  });
  
  const { playSystem, toggleMute, isMuted, initAudio } = useSound();

  // Mobile Detection
  useEffect(() => {
    const checkDevice = () => {
      const isMobileDevice = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth < 1024;
      setIsMobile(isMobileDevice);
    };
    checkDevice();
    window.addEventListener('resize', checkDevice);
    return () => window.removeEventListener('resize', checkDevice);
  }, []);

  // Time Sync
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (stage === 'BIOS' && isMobile === false) {
      let isMounted = true;
      const runBios = async () => {
        for (let i = 0; i < BIOS_LOGS.length; i++) {
          if (!isMounted) return;
          setLogs(prev => [...prev, BIOS_LOGS[i]]);
          playSystem();
          await new Promise(r => setTimeout(r, 60 + Math.random() * 100));
        }
        await new Promise(r => setTimeout(r, 800));
        if (isMounted) setStage('IDENTITY');
      };
      runBios();
      return () => { isMounted = false; };
    }
  }, [stage, isMobile]);

  useEffect(() => {
    if (stage === 'IDENTITY') {
      const timer = setTimeout(() => setStage('LOGIN'), 2500);
      return () => clearTimeout(timer);
    }
  }, [stage]);

  const startKernelBoot = async () => {
    setStage('BOOTING');
    const sequence = LOCALES[status.language].boot || [];
    const newLogs = [];
    for (const msg of sequence) {
      newLogs.push({ text: msg, color: "text-[#00FF66]" });
      setLogs([...newLogs]);
      playSystem();
      await new Promise(r => setTimeout(r, 150));
    }
    setStatus(prev => ({ ...prev, booted: true, authenticated: true, user: 'VOLK_ADMIN' }));
    setStage('READY');
  };

  const formattedTime = currentTime.toLocaleTimeString('en-GB', {
    timeZone: TIMEZONES[status.timezone],
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });

  if (isMobile === null) return <div className="bg-black h-screen w-screen" />;
  if (isMobile) return <MobileBlocker />;

  return (
    <div 
      className="relative h-screen w-screen bg-black overflow-hidden font-mono text-[#00FF66] select-none"
      onClick={initAudio}
    >
      {stage === 'BIOS' && (
        <div className="h-full p-6 md:p-20 z-10 bg-black flex flex-col">
          <div className="mb-8 border-b border-[#00FF66]/20 pb-4">
            <h1 className="text-xl md:text-2xl font-bold neon-text uppercase tracking-widest">VOLK_GATE // FIRMWARE_POST</h1>
          </div>
          <div className="flex-1 overflow-y-auto space-y-1 custom-scrollbar">
            {logs.map((log, i) => (
              <div key={i} className={`text-[10px] md:text-xs ${log.color} opacity-80 flex gap-4`}>
                <span className="opacity-30">[{i.toString().padStart(3, '0')}]</span>
                <span className="uppercase tracking-widest font-bold">{log.text}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {stage === 'IDENTITY' && <HackerVisage />}
      {stage === 'LOGIN' && <LoginScreen status={status} onSuccess={startKernelBoot} />}
      
      {stage === 'BOOTING' && (
        <div className="h-full p-8 md:p-20 bg-black flex flex-col justify-center items-center gap-10">
          <div className="text-xl md:text-3xl font-bold animate-pulse tracking-[0.5em] neon-text uppercase">INITIALIZING_UPLINK</div>
          <div className="w-64 h-1 bg-[#00FF66]/10 relative overflow-hidden">
            <div className="absolute inset-y-0 left-0 bg-[#00FF66] w-1/3 animate-[scanline_1s_linear_infinite]" />
          </div>
        </div>
      )}

      {stage === 'READY' && (
        <div className="h-full w-full flex flex-col bg-black hex-pattern">
          <main className="flex-1 overflow-hidden">
            {viewMode === 'TERMINAL' ? (
              <Terminal 
                status={status} 
                onAuth={(u) => u === null && setStage('BIOS')}
                onOpenHub={() => setViewMode('HUB')}
                onLangChange={(l) => setStatus(s => ({...s, language: l}))}
                onTzChange={(t) => setStatus(s => ({...s, timezone: t}))}
              />
            ) : (
              <SecurityHub 
                status={status} 
                onBackToTerminal={() => setViewMode('TERMINAL')} 
              />
            )}
          </main>
          
          <footer className="h-16 border-t border-[#00FF66]/20 bg-black/95 flex items-center justify-between px-6 shrink-0 z-20">
             <div className="flex gap-4">
               <button onClick={() => setViewMode('TERMINAL')} className={`text-[10px] font-black tracking-widest px-4 py-1.5 border border-transparent transition-all ${viewMode === 'TERMINAL' ? 'bg-[#00FF66] text-black shadow-[0_0_10px_#00FF66]' : 'text-[#00FF66]/40 hover:border-[#00FF66]/20'}`}>TERMINAL</button>
               <button onClick={() => setViewMode('HUB')} className={`text-[10px] font-black tracking-widest px-4 py-1.5 border border-transparent transition-all ${viewMode === 'HUB' ? 'bg-[#00FF66] text-black shadow-[0_0_10px_#00FF66]' : 'text-[#00FF66]/40 hover:border-[#00FF66]/20'}`}>HUB</button>
             </div>

             <div className="flex items-center gap-8">
               <div className="hidden sm:flex flex-col items-end">
                  <span className="text-[8px] opacity-30 font-black uppercase tracking-[0.4em]">system_clock</span>
                  <div className="text-xl font-bold tabular-nums neon-text leading-none">{formattedTime}</div>
               </div>
               
               <div className="h-8 w-[1px] bg-[#00FF66]/10 hidden sm:block" />

               <div className="flex items-center gap-4">
                 <div className="text-[10px] opacity-30 font-bold uppercase tracking-widest hidden lg:block">node_v1.2.1 // verified</div>
                 <button onClick={toggleMute} className={`w-3.5 h-3.5 rounded-full transition-all duration-300 ${isMuted ? 'bg-red-500' : 'bg-[#00FF66] shadow-[0_0_15px_#00FF66]'}`} />
               </div>
             </div>
          </footer>
        </div>
      )}
      
      <style>{`
        @keyframes scanline {
          0% { left: -100%; }
          100% { left: 100%; }
        }
      `}</style>
    </div>
  );
};

export default App;
