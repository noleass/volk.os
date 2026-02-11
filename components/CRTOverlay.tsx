
import React from 'react';

interface CRTOverlayProps {
  isChaos: boolean;
}

export const CRTOverlay: React.FC<CRTOverlayProps> = ({ isChaos }) => {
  return (
    <div className={`fixed inset-0 pointer-events-none z-50 ${isChaos ? 'chaos-mode' : ''}`}>
      {/* Scanline pattern */}
      <div className="absolute inset-0 scanline-effect opacity-30" />
      {/* Moving scanline */}
      <div className="absolute inset-0 scanline-anim" />
      {/* Static noise overlay (simulated with opacity) */}
      <div className="absolute inset-0 bg-[#ffffff] opacity-[0.015]" />
      {/* Vignette */}
      <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.8)]" />
    </div>
  );
};
