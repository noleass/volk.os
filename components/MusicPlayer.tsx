
import React, { useState, useRef, useEffect } from 'react';
import { YT_CHANNELS, YTChannel } from '../constants';
import { useSound } from '../hooks/useSound';
import { MusicVisualizer } from './MusicVisualizer';

interface MusicPlayerProps {
  onInteract: () => void;
  isOpen: boolean;
  onClose: () => void;
  overrideVideoId?: string;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({ onInteract, isOpen, onClose, overrideVideoId }) => {
  const [currentChannel, setCurrentChannel] = useState<YTChannel>(YT_CHANNELS[0]);
  const [activeVideoId, setActiveVideoId] = useState(YT_CHANNELS[0].videoId);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Dragging state
  const [position, setPosition] = useState({ x: 20, y: 80 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  const windowRef = useRef<HTMLDivElement>(null);
  const { playClick, playSystem } = useSound();

  // Reset position if window size changes
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setPosition({ x: 10, y: 60 });
      }
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (overrideVideoId) {
      // In case of a "search" from terminal, we map to a random stable channel 
      // instead of using listType=search which causes Error 153.
      if (overrideVideoId.startsWith('search/')) {
        const randomChannel = YT_CHANNELS[Math.floor(Math.random() * YT_CHANNELS.length)];
        setActiveVideoId(randomChannel.videoId);
      } else {
        setActiveVideoId(overrideVideoId);
      }
    }
  }, [overrideVideoId]);

  const handleChannelSelect = (channel: YTChannel) => {
    playClick();
    setCurrentChannel(channel);
    setActiveVideoId(channel.videoId);
    onInteract();
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    
    playSystem();
    // Safety Fallback: Since YouTube blocks dynamic search embeds frequently, 
    // we simulate the neural routing to one of our verified stable channels.
    const randomChannel = YT_CHANNELS[Math.floor(Math.random() * YT_CHANNELS.length)];
    setActiveVideoId(randomChannel.videoId);
    setSearchQuery('');
  };

  const startDragging = (clientX: number, clientY: number) => {
    setIsDragging(true);
    setDragOffset({
      x: clientX - position.x,
      y: clientY - position.y
    });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('button, input, iframe, .channel-item')) return;
    startDragging(e.clientX, e.clientY);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if ((e.target as HTMLElement).closest('button, input, iframe, .channel-item')) return;
    const touch = e.touches[0];
    startDragging(touch.clientX, touch.clientY);
  };

  useEffect(() => {
    const handleMove = (clientX: number, clientY: number) => {
      if (isDragging) {
        const newX = Math.max(0, Math.min(clientX - dragOffset.x, window.innerWidth - 300));
        const newY = Math.max(0, Math.min(clientY - dragOffset.y, window.innerHeight - 200));
        setPosition({ x: newX, y: newY });
      }
    };

    const onMouseMove = (e: MouseEvent) => handleMove(e.clientX, e.clientY);
    const onTouchMove = (e: TouchEvent) => handleMove(e.touches[0].clientX, e.touches[0].clientY);
    const onEnd = () => setIsDragging(false);

    if (isDragging) {
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onEnd);
      window.addEventListener('touchmove', onTouchMove, { passive: false });
      window.addEventListener('touchend', onEnd);
    }

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onEnd);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onEnd);
    };
  }, [isDragging, dragOffset]);

  if (!isOpen) return null;

  const currentOrigin = window.location.origin;
  
  // Clean Source URL: No listType=search, strictly direct ID with secure origin
  const videoSrc = `https://www.youtube.com/embed/${activeVideoId}?autoplay=1&origin=${currentOrigin}&enablejsapi=1&rel=0&modestbranding=1`;

  return (
    <div 
      ref={windowRef}
      style={{ left: position.x, top: position.y }}
      className={`fixed z-[100] flex flex-col gap-0 w-[90vw] sm:w-[350px] md:w-[450px] bg-black/95 border border-[#00FF66]/40 backdrop-blur-xl shadow-[0_0_50px_rgba(0,255,102,0.2)] transition-transform ${isDragging ? 'scale-[1.01] opacity-90' : 'scale-100'}`}
    >
      <div 
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
        className="flex items-center justify-between px-4 py-2 bg-[#00FF66]/10 border-b border-[#00FF66]/20 cursor-move active:cursor-grabbing select-none"
      >
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-[#00FF66] rounded-full animate-pulse shadow-[0_0_8px_#00FF66]" />
          <span className="text-[10px] font-black text-[#00FF66] uppercase tracking-[0.4em] truncate">VOLK_YT_LINK::FREE_MODE</span>
        </div>
        <button onClick={onClose} className="text-[#00FF66]/40 hover:text-red-500 transition-colors p-1">
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
        </button>
      </div>

      <div className="p-4 md:p-5 space-y-4 max-h-[70vh] overflow-y-auto custom-scrollbar">
        <form onSubmit={handleSearch} className="relative group">
           <input 
             type="text"
             value={searchQuery}
             onChange={(e) => setSearchQuery(e.target.value)}
             placeholder="Route_New_Neural_Stream..."
             className="w-full bg-black border border-[#00FF66]/20 p-2.5 text-[10px] text-[#00FF66] placeholder-[#00FF66]/20 font-black uppercase tracking-widest outline-none focus:border-[#00FF66]/60 transition-all"
           />
           <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 text-[#00FF66]/40 hover:text-[#00FF66] p-2">
             <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
           </button>
        </form>

        <div className="aspect-video w-full bg-black border border-[#00FF66]/20 relative overflow-hidden group shadow-[inset_0_0_20px_black]">
           <iframe 
            width="100%" 
            height="100%" 
            src={videoSrc}
            title="VOLK_STREAM" 
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen
            className="opacity-90 group-hover:opacity-100 transition-opacity"
           ></iframe>
           <div className="absolute top-2 right-2 px-2 py-0.5 bg-red-600 text-[6px] font-black text-white animate-pulse shadow-lg pointer-events-none">SECURE_FEED</div>
        </div>

        <div className="hidden sm:block bg-black/80 p-2 border border-[#00FF66]/5">
           <MusicVisualizer isActive={true} />
        </div>

        <div className="grid grid-cols-2 gap-2">
           {YT_CHANNELS.map(channel => (
             <div 
               key={channel.id}
               onClick={() => handleChannelSelect(channel)}
               className={`channel-item p-2 border cursor-pointer transition-all hover:bg-[#00FF66]/10 active:scale-95 ${activeVideoId === channel.videoId ? 'border-[#00FF66] bg-[#00FF66]/5' : 'border-[#00FF66]/10 opacity-50'}`}
             >
                <div className="text-[9px] font-black text-[#00FF66] mb-1 truncate uppercase">{channel.name}</div>
                <div className="text-[7px] text-[#00FF66]/40 uppercase leading-none truncate">{channel.desc}</div>
             </div>
           ))}
        </div>

        <div className="pt-3 border-t border-[#00FF66]/10 flex justify-between items-center">
          <span className="text-[8px] opacity-30 font-black uppercase tracking-widest">Feed_Status: OPTIMIZED</span>
          <div className="flex gap-1.5">
             <div className="w-1 h-1 bg-[#00FF66] rounded-full animate-bounce" />
             <div className="w-1.5 h-1.5 bg-[#00FF66] rounded-full animate-bounce [animation-delay:0.1s]" />
          </div>
        </div>
      </div>
    </div>
  );
};
