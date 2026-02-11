
import { useCallback, useRef, useState } from 'react';

export const useSound = () => {
  const audioCtx = useRef<AudioContext | null>(null);
  const masterGain = useRef<GainNode | null>(null);
  
  const [isMuted, setIsMuted] = useState(() => {
    try {
      return localStorage.getItem('neon_os_muted') === 'true';
    } catch {
      return false;
    }
  });

  const createNatureNoise = (ctx: AudioContext) => {
    const bufferSize = 2 * ctx.sampleRate;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = (Math.random() * 2 - 1) * 0.02;
    }
    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = noiseBuffer;
    noiseSource.loop = true;
    return noiseSource;
  };

  const initAudio = useCallback(() => {
    if (!audioCtx.current) {
      try {
        const ContextClass = (window as any).AudioContext || (window as any).webkitAudioContext;
        if (!ContextClass) return;
        
        audioCtx.current = new ContextClass();
        masterGain.current = audioCtx.current.createGain();
        masterGain.current.connect(audioCtx.current.destination);
        masterGain.current.gain.setValueAtTime(isMuted ? 0.0001 : 0.3, audioCtx.current.currentTime);

        const ambienceSource = createNatureNoise(audioCtx.current);
        const ambienceGain = audioCtx.current.createGain();
        ambienceGain.gain.setValueAtTime(0.01, audioCtx.current.currentTime);
        ambienceSource.connect(ambienceGain);
        ambienceGain.connect(masterGain.current);
        ambienceSource.start();
      } catch (e) {
        console.warn("Audio init failed:", e);
      }
    }
    if (audioCtx.current?.state === 'suspended') {
      audioCtx.current.resume();
    }
  }, [isMuted]);

  const toggleMute = useCallback(() => {
    const newMuted = !isMuted;
    setIsMuted(newMuted);
    try {
      localStorage.setItem('neon_os_muted', String(newMuted));
    } catch {}
    if (masterGain.current && audioCtx.current) {
      masterGain.current.gain.exponentialRampToValueAtTime(newMuted ? 0.0001 : 0.3, audioCtx.current.currentTime + 0.1);
    }
  }, [isMuted]);

  const playOscillator = useCallback((freq: number, type: OscillatorType, duration: number, volume = 0.1) => {
    if (!audioCtx.current || !masterGain.current || isMuted) return;
    try {
      const osc = audioCtx.current.createOscillator();
      const gain = audioCtx.current.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.current.currentTime);
      gain.gain.setValueAtTime(volume, audioCtx.current.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.current.currentTime + duration);
      osc.connect(gain);
      gain.connect(masterGain.current);
      osc.start();
      osc.stop(audioCtx.current.currentTime + duration);
    } catch (e) {}
  }, [isMuted]);

  return { 
    playKey: () => playOscillator(440, 'sine', 0.02, 0.01),
    playClick: () => playOscillator(880, 'sine', 0.05, 0.02),
    playEnter: () => playOscillator(220, 'square', 0.1, 0.03),
    playError: () => playOscillator(110, 'sawtooth', 0.3, 0.05),
    playSystem: () => playOscillator(960, 'sine', 0.08, 0.02),
    isMuted, 
    toggleMute, 
    initAudio 
  };
};
