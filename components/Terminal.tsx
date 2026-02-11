
import React, { useState, useRef, useEffect } from 'react';
import { TerminalLine, SystemStatus, Language, Timezone } from '../types';
import { LOCALES, TIMEZONES, COUNTRY_TO_TZ } from '../constants';
import { useSound } from '../hooks/useSound';
import { queryNeuralCore } from '../services/geminiService';

interface TerminalProps {
  status: SystemStatus;
  onAuth: (user: string | null) => void;
  onOpenHub: () => void;
  onLangChange: (lang: Language) => void;
  onTzChange: (tz: Timezone) => void;
  onMusicSearch?: (query: string) => void;
}

const Terminal: React.FC<TerminalProps> = ({ status, onAuth, onOpenHub, onLangChange, onTzChange, onMusicSearch }) => {
  const [history, setHistory] = useState<TerminalLine[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { playKey, playEnter, playError, playSystem } = useSound();
  const t = LOCALES[status.language];

  const addLine = (type: TerminalLine['type'], content: string) => {
    const newLine: TerminalLine = {
      id: Math.random().toString(36).substring(7),
      type,
      content,
      timestamp: new Date(),
    };
    setHistory(prev => [...prev, newLine]);
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = async (cmd: string) => {
    const args = cmd.trim().toLowerCase().split(' ');
    const primary = args[0];
    if (!primary) return;
    
    addLine('input', `${status.user || 'guest'}@volk_os:~$ ${cmd}`);
    playEnter();

    if (primary === 'core' || primary === 'hub' || primary === 'config') {
      addLine('system', "DEEPLINK_BRIDGE: Synchronizing neural data flow...");
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        onOpenHub();
      }, 600);
      return;
    }

    if (primary === 'help') {
      addLine('output', t.help);
      return;
    }

    if (primary === 'music') {
      const query = args.slice(1).join(' ');
      if (!query) {
        addLine('error', status.language === 'en' ? "Usage: music <search_term>" : "Uso: music <termino_busqueda>");
        return;
      }
      addLine('system', `EXT_UPLINK: Redirecting neural stream to YouTube...`);
      window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`, '_blank');
      return;
    }

    if (primary === 'lang') {
      const target = args[1] as Language;
      if (target === 'en' || target === 'es') {
        onLangChange(target);
        addLine('system', `ENCODING_SYNC: Switched to ${target.toUpperCase()}`);
      } else {
        addLine('error', "Format: lang <en|es>");
      }
      return;
    }

    if (primary === 'time') {
      const country = args.slice(1).join(' ');
      const matchedTz = country ? COUNTRY_TO_TZ[country.toLowerCase()] : null;
      if (matchedTz) {
        onTzChange(matchedTz);
        addLine('system', `TEMPORAL_LOCATOR: Locked on ${country.toUpperCase()}`);
      } else {
        addLine('error', "Usage: time <country>");
      }
      return;
    }

    if (primary === 'status') {
      addLine('output', `UPLINK: ACTIVE\nSESSION: ${status.user}\nMODULES: LOCAL_NEURAL_CORE_v1.2, OSINT_CORE_v5\nENCRYPTION: QUANTUM_SAFE_AES_P521`);
      return;
    }

    if (primary === 'clear') {
      setHistory([]);
      return;
    }

    if (primary === 'ai') {
      const prompt = cmd.substring(3).trim();
      if (!prompt) {
        addLine('output', t.ai_desc);
        return;
      }
      setLoading(true);
      const aiResponse = await queryNeuralCore(prompt);
      setLoading(false);
      addLine('output', `[NEURAL_CORE]: ${aiResponse}`);
      return;
    }

    if (primary === 'logout') {
      onAuth(null);
      return;
    }

    if (primary === 'whoami') {
      addLine('output', `OPERATOR_ID: ${status.user}\nCLEARANCE: LEVEL_7_ROOT\nNODE: 0x${Math.random().toString(16).substr(2, 6).toUpperCase()}`);
      return;
    }

    playError();
    addLine('error', `PARSING_ERROR: Command '${primary}' not found in secure library.`);
  };

  return (
    <div className="flex flex-col h-full relative overflow-hidden" onClick={() => inputRef.current?.focus()}>
      <div className="absolute inset-0 hex-pattern opacity-10 pointer-events-none" />
      
      <div ref={scrollRef} className="flex-1 overflow-y-auto font-mono p-4 sm:p-10 md:p-16 pb-40 custom-scrollbar relative z-10">
        {history.length === 0 && (
          <div className="mb-16 mt-4 opacity-90 border-l-4 border-[#00FF66]/30 pl-8 py-8 space-y-6 animate-[fadeIn_0.6s_ease-out]">
            <div className="text-[#00FF66] text-3xl sm:text-5xl font-bold italic tracking-tighter uppercase neon-text-intense leading-none">VOLK_OS // SHELL</div>
            <div className="flex flex-col gap-2">
              <p className="text-[11px] sm:text-xs max-w-xl leading-relaxed text-[#00FF66]/60 uppercase tracking-[0.3em] font-medium">
                {status.language === 'en' 
                  ? "Mainframe operational. Local Intelligence Active. Use 'help' to list protocols."
                  : "Servidor operativo. Inteligencia Local Activa. Usa 'help' para listar protocolos."}
              </p>
              <div className="h-0.5 w-32 bg-[#00FF66]/20 mt-2" />
            </div>
          </div>
        )}
        
        <div className="space-y-6">
          {history.map(line => (
            <div key={line.id} className="animate-[fadeIn_0.2s_ease-out]">
              {line.type === 'input' && (
                <div className="flex gap-4 items-center">
                  <span className="font-bold text-[#00FF66]/40 text-[10px] sm:text-[12px] tracking-[0.2em] uppercase">usr_req:</span>
                  <span className="font-bold text-[#00FF66] tracking-wide text-sm sm:text-base">{line.content.replace(/.*~\$ /, '')}</span>
                </div>
              )}
              {line.type === 'output' && (
                <div className="pl-6 sm:pl-12 border-l border-[#00FF66]/10 text-[#00FF66]/90 py-3 font-medium whitespace-pre-wrap uppercase text-[11px] sm:text-[13px] tracking-wide leading-relaxed bg-[#00FF66]/[0.02]">
                  {line.content}
                </div>
              )}
              {line.type === 'error' && (
                <div className="pl-6 sm:pl-12 border-l-2 border-red-500/60 text-red-500 font-bold uppercase text-[10px] sm:text-[12px] py-3 bg-red-500/10 tracking-[0.1em] neon-text">
                  <span className="opacity-60 mr-2">FAULT:</span> {line.content}
                </div>
              )}
              {line.type === 'system' && (
                <div className="pl-6 sm:pl-12 border-l-2 border-cyan-500/50 text-cyan-400 py-3 text-[10px] sm:text-[12px] font-bold uppercase tracking-[0.3em] bg-cyan-500/5 italic">
                  <span className="opacity-60 mr-2">SYS_MSG:</span> {line.content}
                </div>
              )}
            </div>
          ))}
        </div>
        
        {loading && (
          <div className="text-[#00FF66] animate-pulse text-[10px] sm:text-[12px] mt-10 flex items-center gap-5 font-bold tracking-[0.5em] uppercase bg-[#00FF66]/5 p-4 w-fit border border-[#00FF66]/20 neon-text">
            <div className="w-2 h-2 bg-[#00FF66] rounded-full" />
            SYNCHRONIZING_DATA...
          </div>
        )}
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-10 md:p-16 z-20 pointer-events-none">
        <div className="flex items-center gap-5 bg-black/90 border-2 border-[#00FF66]/20 px-8 py-6 sm:py-7 focus-within:border-[#00FF66]/70 backdrop-blur-3xl transition-all pointer-events-auto shadow-[0_0_60px_rgba(0,0,0,0.9)] group">
          <span className="text-[#00FF66] font-bold opacity-30 text-[11px] uppercase tracking-[0.4em] shrink-0 group-focus-within:opacity-80 transition-opacity">COMMAND_INPUT:</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleCommand(input);
                setInput('');
              }
            }}
            className="bg-transparent border-none outline-none flex-1 text-[#00FF66] text-base sm:text-lg font-bold caret-[#00FF66] tracking-[0.1em] uppercase placeholder:opacity-5"
            placeholder="AWAITING_INSTRUCTION..."
            spellCheck={false}
            autoComplete="off"
          />
          <button 
            onClick={() => { handleCommand(input); setInput(''); }}
            className="hidden md:block text-[#00FF66] font-black text-[11px] border border-[#00FF66]/30 px-6 py-2 bg-[#00FF66]/10 hover:bg-[#00FF66]/20 transition-all tracking-widest uppercase"
          >
            EXECUTE
          </button>
        </div>
      </div>
    </div>
  );
};

export default Terminal;
