import React, { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export const Soundscape: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const noiseNodeRef = useRef<AudioNode | null>(null);

  const startSoundscape = () => {
    try {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;

      // Synthesize gentle mountain rain & wind using brown noise
      const bufferSize = ctx.sampleRate * 2;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let lastOut = 0.0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        // Brownian noise filter for deep, soft rain texture
        output[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = output[i];
        output[i] *= 3.5; // Gain boost
      }

      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      // Filter to simulate sound of rain through pine needles
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(650, ctx.currentTime);
      filter.Q.setValueAtTime(1.2, ctx.currentTime);

      // Master gentle gain
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      // Gentle fade in
      gain.gain.exponentialRampToValueAtTime(0.06, ctx.currentTime + 1.5);

      whiteNoise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      whiteNoise.start(0);

      noiseNodeRef.current = whiteNoise;
      gainNodeRef.current = gain;
      setIsPlaying(true);
    } catch (e) {
      console.warn('Web Audio Soundscape not supported or blocked:', e);
    }
  };

  const stopSoundscape = () => {
    if (gainNodeRef.current && audioCtxRef.current) {
      const ctx = audioCtxRef.current;
      const gain = gainNodeRef.current;
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.8);
      setTimeout(() => {
        try {
          if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
            audioCtxRef.current.close();
          }
        } catch {
          // ignore
        }
        audioCtxRef.current = null;
        setIsPlaying(false);
      }, 900);
    } else {
      setIsPlaying(false);
    }
  };

  const toggle = () => {
    if (isPlaying) {
      stopSoundscape();
    } else {
      startSoundscape();
    }
  };

  // Clean up on unmount
  useEffect(() => {
    return () => {
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        try {
          audioCtxRef.current.close();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  return (
    <button
      onClick={toggle}
      type="button"
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 focus:outline-none ${
        isPlaying
          ? 'bg-[#C89A3D] text-[#071912] shadow-md ring-2 ring-[#C89A3D]/40'
          : 'bg-[#F7F4EC]/10 hover:bg-[#F7F4EC]/20 text-[#F7F4EC] border border-[#F7F4EC]/20'
      }`}
      aria-label={isPlaying ? 'Mute Shillong Mountain Rain soundscape' : 'Play peaceful Shillong Pine Rain soundscape'}
      title={isPlaying ? 'Soundscape Active: Gentle Shillong Pine Rain' : 'Experience Shillong Pine Rain soundscape'}
    >
      {isPlaying ? (
        <>
          <Volume2 className="w-3.5 h-3.5 animate-pulse" />
          <span className="hidden sm:inline">Pine Rain</span>
          {/* Animated Audio Equalizer Bars */}
          <span className="flex items-end gap-0.5 h-3 ml-0.5">
            <span className="w-0.5 bg-[#071912] h-full animate-bounce" style={{ animationDelay: '0ms' }} />
            <span className="w-0.5 bg-[#071912] h-2/3 animate-bounce" style={{ animationDelay: '150ms' }} />
            <span className="w-0.5 bg-[#071912] h-4/5 animate-bounce" style={{ animationDelay: '300ms' }} />
          </span>
        </>
      ) : (
        <>
          <VolumeX className="w-3.5 h-3.5 opacity-80" />
          <span className="hidden sm:inline">Soundscape</span>
        </>
      )}
    </button>
  );
};
