
import React, { useRef, useEffect } from 'react';

interface MusicVisualizerProps {
  isActive: boolean;
}

export const MusicVisualizer: React.FC<MusicVisualizerProps> = ({ isActive }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frame = 0;
    const draw = () => {
      animationRef.current = requestAnimationFrame(draw);
      
      if (canvas.width !== canvas.clientWidth || canvas.height !== canvas.clientHeight) {
        canvas.width = canvas.clientWidth;
        canvas.height = canvas.clientHeight;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      if (!isActive) return;

      const barCount = 40;
      const barWidth = canvas.width / barCount;
      
      for (let i = 0; i < barCount; i++) {
        // Create a rhythmic but simulated wave pattern
        const noise = Math.sin(frame * 0.1 + i * 0.3) * 0.5 + 0.5;
        const noise2 = Math.sin(frame * 0.05 + i * 0.1) * 0.5 + 0.5;
        const height = (noise * 0.6 + noise2 * 0.4) * canvas.height;
        
        ctx.fillStyle = `rgba(0, 255, 102, ${0.1 + (height / canvas.height) * 0.8})`;
        ctx.fillRect(i * barWidth, canvas.height - height, barWidth - 2, height);
        
        if (height > canvas.height * 0.8) {
          ctx.shadowBlur = 10;
          ctx.shadowColor = '#00FF66';
        } else {
          ctx.shadowBlur = 0;
        }
      }
      frame++;
    };

    draw();

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [isActive]);

  return (
    <div className={`w-full h-12 relative overflow-hidden transition-opacity duration-1000 ${isActive ? 'opacity-100' : 'opacity-20'}`}>
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
};
