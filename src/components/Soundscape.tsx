import React, { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface SoundscapeProps {
  isScrolled?: boolean;
}

type SoundMode = 'pine' | 'mist' | 'monsoon';

interface SoundProfile {
  id: SoundMode;
  name: string;
  icon: string;
  frequency: number;
  gain: number;
  description: string;
}

const SOUND_PROFILES: SoundProfile[] = [
  {
    id: 'pine',
    name: 'Pine Rain',
    icon: '🌲',
    frequency: 650,
    gain: 0.06,
    description: 'Gentle raindrops falling through high-altitude pine needles',
  },
  {
    id: 'mist',
    name: 'Night Mist',
    icon: '🌫️',
    frequency: 380,
    gain: 0.045,
    description: 'Deep, muffled mountain fog and distant evening wind',
  },
  {
    id: 'monsoon',
    name: 'Monsoon',
    icon: '🌧️',
    frequency: 920,
    gain: 0.075,
    description: 'Crisp, invigorating Shillong mountain rainfall',
  },
];

function createBrownNoiseBuffer(ctx: AudioContext): AudioBuffer {
  const bufferSize = ctx.sampleRate * 2;
  const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const output = noiseBuffer.getChannelData(0);
  let lastOut = 0.0;
  for (let i = 0; i < bufferSize; i++) {
    const white = Math.random() * 2 - 1;
    // Brownian noise filter for deep, soft rain texture
    output[i] = (lastOut + 0.02 * white) / 1.02;
    lastOut = output[i];
    output[i] *= 3.5;
  }
  return noiseBuffer;
}

export const Soundscape: React.FC<SoundscapeProps> = ({ isScrolled = false }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentMode, setCurrentMode] = useState<SoundMode>('pine');
  const [showModes, setShowModes] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const filterNodeRef = useRef<BiquadFilterNode | null>(null);
  const noiseNodeRef = useRef<AudioNode | null>(null);

  const applyProfile = (profile: SoundProfile) => {
    if (filterNodeRef.current && audioCtxRef.current) {
      filterNodeRef.current.frequency.setTargetAtTime(profile.frequency, audioCtxRef.current.currentTime, 0.4);
    }
    if (gainNodeRef.current && audioCtxRef.current) {
      gainNodeRef.current.gain.setTargetAtTime(profile.gain, audioCtxRef.current.currentTime, 0.4);
    }
  };

  const startSoundscape = (mode: SoundMode = currentMode) => {
    try {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;

      const profile = SOUND_PROFILES.find((p) => p.id === mode) || SOUND_PROFILES[0];

      // Synthesize gentle mountain rain & wind using brown noise
      const noiseBuffer = createBrownNoiseBuffer(ctx);

      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      // Filter to simulate sound of rain through pine needles
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(profile.frequency, ctx.currentTime);
      filter.Q.setValueAtTime(1.2, ctx.currentTime);

      // Master gentle gain
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(profile.gain, ctx.currentTime + 1.5);

      whiteNoise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      whiteNoise.start(0);

      noiseNodeRef.current = whiteNoise;
      gainNodeRef.current = gain;
      filterNodeRef.current = filter;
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
        filterNodeRef.current = null;
        gainNodeRef.current = null;
        setIsPlaying(false);
        setShowModes(false);
      }, 900);
    } else {
      setIsPlaying(false);
      setShowModes(false);
    }
  };

  const toggle = () => {
    if (isPlaying) {
      stopSoundscape();
    } else {
      startSoundscape();
    }
  };

  const handleSelectMode = (mode: SoundMode) => {
    setCurrentMode(mode);
    const profile = SOUND_PROFILES.find((p) => p.id === mode) || SOUND_PROFILES[0];
    if (isPlaying) {
      applyProfile(profile);
    } else {
      startSoundscape(mode);
    }
    setShowModes(false);
  };

  // Global event listener for keyboard shortcut or external triggers
  useEffect(() => {
    const handleGlobalToggle = () => {
      toggle();
    };
    window.addEventListener('toggle-soundscape', handleGlobalToggle);
    return () => window.removeEventListener('toggle-soundscape', handleGlobalToggle);
  });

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

  const activeProfile = SOUND_PROFILES.find((p) => p.id === currentMode) || SOUND_PROFILES[0];

  return (
    <div className="relative inline-flex items-center">
      <div className="inline-flex items-center rounded-full shadow-sm">
        <button
          onClick={toggle}
          type="button"
          className={`inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 focus:outline-none ${
            isPlaying
              ? 'bg-[#C89A3D] text-[#071912] shadow-md ring-2 ring-[#C89A3D]/40'
              : isScrolled
              ? 'bg-[#123B2A]/5 hover:bg-[#123B2A]/10 text-[#123B2A] border border-[#123B2A]/15'
              : 'bg-[#F7F4EC]/10 hover:bg-[#F7F4EC]/20 text-[#F7F4EC] border border-[#F7F4EC]/20'
          }`}
          aria-label={isPlaying ? 'Mute Shillong Mountain Rain soundscape' : 'Play peaceful Shillong Pine Rain soundscape'}
          title={isPlaying ? `Soundscape Active: ${activeProfile.name}` : 'Experience Shillong Pine Rain soundscape (Press S)'}
        >
          {isPlaying ? (
            <>
              <Volume2 className="w-3.5 h-3.5 animate-pulse text-[#071912]" />
              <span className="hidden sm:inline font-bold">{activeProfile.name}</span>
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
              <span className="hidden sm:inline">Pine Rain</span>
            </>
          )}
        </button>

        {/* Ambient Mode Dropdown Toggle Button (visible when playing) */}
        {isPlaying && (
          <button
            onClick={() => setShowModes(!showModes)}
            type="button"
            className="ml-1 p-1 rounded-full bg-[#C89A3D]/80 hover:bg-[#C89A3D] text-[#071912] transition-colors focus:outline-none text-[11px]"
            title="Change Mountain Ambient Sound Mode"
            aria-label="Change Mountain Ambient Sound Mode"
          >
            {activeProfile.icon}
          </button>
        )}
      </div>

      {/* Ambiance Mode Selection Flyout */}
      {showModes && isPlaying && (
        <div className="absolute top-full mt-2 left-0 sm:right-0 sm:left-auto w-56 bg-[#071912] border border-[#C89A3D]/30 rounded-xl shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95 duration-200">
          <div className="px-2 py-1 text-[10px] uppercase font-mono tracking-widest text-[#C89A3D]">
            Mountain Ambiance
          </div>
          <div className="space-y-1 mt-1">
            {SOUND_PROFILES.map((prof) => (
              <button
                key={prof.id}
                onClick={() => handleSelectMode(prof.id)}
                type="button"
                className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between transition-colors ${
                  currentMode === prof.id
                    ? 'bg-[#123B2A] text-[#F7F4EC] font-semibold border border-[#C89A3D]/40'
                    : 'text-[#F7F4EC]/80 hover:bg-white/5'
                }`}
              >
                <span className="flex items-center gap-2">
                  <span>{prof.icon}</span>
                  <span>{prof.name}</span>
                </span>
                {currentMode === prof.id && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C89A3D]" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
