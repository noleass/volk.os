
import React from 'react';
import { LOCALES } from '../constants';
import { useSound } from '../hooks/useSound';
import { SystemStatus, Language, Timezone } from '../types';

interface SecurityHubProps {
  status: SystemStatus;
  onBackToTerminal: () => void;
  onLangChange?: (lang: Language) => void;
  onTzChange?: (tz: Timezone) => void;
}

export const SecurityHub: React.FC<SecurityHubProps> = ({ status, onBackToTerminal, onLangChange, onTzChange }) => {
  const { playSystem, playClick } = useSound();
  const t = LOCALES[status.language];

  return (
    <div className="h-full flex flex-col p-6 md:p-16 lg:p-24 overflow-y-auto custom-scrollbar relative bg-black/40">
      <div className="absolute inset-0 hex-pattern opacity-[0.03] pointer-events-none" />
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 border-b-2 border-[#00FF66]/20 pb-12 relative z-10 gap-10">
        <div className="space-y-5">
          <div className="flex items-center gap-4 text-[#00FF66]/40 text-[10px] font-bold uppercase tracking-[0.6em] mb-2">
            <span className="w-10 h-[1px] bg-[#00FF66]/20" />
            AUTHORIZED_ACCESS_ONLY
          </div>
          <h2 className="text-4xl md:text-7xl font-bold italic neon-text-intense tracking-tighter text-[#00FF66] uppercase leading-none">{t.hub_title}</h2>
          <div className="flex flex-wrap items-center gap-6">
            <span className="px-4 py-2 bg-[#00FF66]/10 border border-[#00FF66]/30 text-[#00FF66] text-[11px] font-bold uppercase tracking-[0.6em] shadow-[0_0_15px_rgba(0,255,102,0.1)]">encrypted_hub</span>
            <p className="text-xs opacity-40 uppercase tracking-[0.4em] font-bold italic">{t.hub_subtitle}</p>
          </div>
        </div>
        <button 
          onClick={onBackToTerminal}
          onMouseEnter={() => playSystem()}
          className="w-full md:w-auto px-10 py-4 border-2 border-[#00FF66]/40 text-[#00FF66] text-[11px] font-bold uppercase tracking-[0.6em] hover:bg-[#00FF66] hover:text-black transition-all shadow-[0_0_30px_rgba(0,255,102,0.1)] active:scale-95 group"
        >
          <span className="group-hover:translate-x-[-4px] inline-block transition-transform">←</span> {status.language === 'en' ? 'RETURN_TO_SHELL' : 'VOLVER_AL_SHELL'}
        </button>
      </div>

      <div className="mb-20 p-8 bg-red-600/[0.03] border-l-4 border-red-600/40 relative group transition-all hover:bg-red-600/[0.06]">
         <div className="flex items-center gap-8">
            <div className="w-16 h-16 border-2 border-red-600/50 flex items-center justify-center text-red-600 font-bold text-3xl shrink-0 group-hover:scale-110 transition-transform">!</div>
            <div className="space-y-2">
              <span className="text-[10px] text-red-500/40 font-black uppercase tracking-[0.5em]">Legal_Shield_Active</span>
              <p className="text-xs md:text-sm text-red-500/80 font-bold uppercase tracking-[0.2em] leading-relaxed max-w-5xl">
                 {t.hub_disclaimer}
              </p>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 gap-24 relative z-10 mb-24">
        {t.tools.map((cat: any, idx: number) => (
          <div key={idx} className="space-y-12">
            <div className="flex items-center gap-8 pl-8 border-l-4 border-[#00FF66]/50">
              <div className="text-[10px] text-[#00FF66]/30 font-black tracking-[0.4em]">0{idx + 1}</div>
              <h3 className="text-sm md:text-lg font-bold text-[#00FF66] uppercase tracking-[0.8em] neon-text">
                {cat.category}
              </h3>
              <div className="h-[2px] flex-1 bg-gradient-to-r from-[#00FF66]/30 via-[#00FF66]/5 to-transparent" />
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
              {cat.items.map((tool: any, tIdx: number) => (
                <a 
                  key={tIdx}
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playClick()}
                  onMouseEnter={() => playSystem()}
                  className="group block bg-[#0a0a0a] border border-[#00FF66]/10 p-7 hover:border-[#00FF66]/80 transition-all hover:bg-[#00FF66]/[0.03] relative active:scale-[0.98] overflow-hidden shadow-2xl"
                >
                  <div className="absolute right-[-10px] top-[-10px] text-[60px] opacity-[0.02] group-hover:opacity-[0.05] transition-opacity font-black select-none pointer-events-none tracking-tighter">
                    {tIdx + 1}
                  </div>
                  <div className="text-[#00FF66] font-bold text-lg group-hover:neon-text tracking-tighter uppercase mb-3 transition-all flex items-center justify-between">
                    {tool.name}
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity text-xs">↗</span>
                  </div>
                  <p className="text-[10px] text-[#00FF66]/40 uppercase tracking-[0.2em] font-medium leading-relaxed group-hover:text-[#00FF66]/80 transition-colors">
                    {tool.desc}
                  </p>
                  <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#00FF66] group-hover:w-full transition-all duration-300 shadow-[0_0_10px_#00FF66]" />
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-auto p-12 bg-[#00FF66]/[0.03] border-2 border-[#00FF66]/10 text-center max-w-5xl mx-auto mb-20 relative z-10 backdrop-blur-xl">
        <div className="w-20 h-[2px] bg-[#00FF66]/40 mx-auto mb-8" />
        <h4 className="text-[#00FF66] font-bold tracking-[1.2em] text-[12px] mb-6 uppercase italic opacity-40">{t.hub_footer_title || 'VOLK_SECURITY_COMMITMENT'}</h4>
        <p className="text-[10px] text-[#00FF66]/50 tracking-[0.4em] uppercase font-bold max-w-2xl mx-auto leading-loose">
          {t.hub_footer_text}
        </p>
      </div>
    </div>
  );
};
