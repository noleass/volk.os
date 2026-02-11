
import React from 'react';

export const MobileBlocker: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-black text-[#00FF66] font-mono flex flex-col items-center justify-center p-10 z-[10001] text-center uppercase tracking-widest select-none">
      <div className="mb-10 text-red-500 text-6xl md:text-8xl animate-pulse font-black">!</div>
      <h1 className="text-xl md:text-2xl font-bold mb-6 border-b border-[#00FF66]/30 pb-4 neon-text">
        INCOMPATIBLE_HARDWARE
      </h1>
      <div className="space-y-4 max-w-md">
        <p className="text-xs md:text-sm leading-relaxed opacity-80">
          The VOLK_OS interface requires a physical keyboard link and high-resolution neural bridge.
        </p>
        <p className="text-[10px] opacity-40 font-bold italic">
          Detected: HANDHELD_MOBILE_DEVICE
        </p>
        <div className="pt-8 text-[9px] font-black tracking-[0.4em] text-[#00FF66]/30">
          PLEASE_USE_WORKSTATION_TO_PROCEED
        </div>
      </div>
      
      {/* Background decoration */}
      <div className="absolute top-10 left-10 text-[8px] opacity-20">GATE_AUTH_FAILED</div>
      <div className="absolute bottom-10 right-10 text-[8px] opacity-20">VOLK_SECURITY_v1.2.1</div>
      
      <style>{`
        .neon-text {
          text-shadow: 0 0 10px rgba(0, 255, 102, 0.5);
        }
      `}</style>
    </div>
  );
};
