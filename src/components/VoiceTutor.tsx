import { useState } from 'react';
import { Volume2, X } from 'lucide-react';
import GlassCard from './GlassCard';
import GlassButton from './GlassButton';
import { useSpeech } from '@/hooks/useSpeech';
import type { VoiceProfile } from '@/types';

interface VoiceTutorProps {
  voiceProfile: VoiceProfile;
  onClose: () => void;
}

export default function VoiceTutor({ voiceProfile, onClose }: VoiceTutorProps) {
  const { speak, stop, speaking, voices, selectedVoice, setSelectedVoice, supported } = useSpeech();
  const [rate, setRate] = useState(0.9);
  const [pitch, setPitch] = useState(1.0);

  const sampleText = `Hey there! I'm ${voiceProfile.seniorName} 👋 Think of recursion as a Russian doll — each call opens a smaller version of itself until you hit the base case. Check your notes page 3, I drew the stack diagram there! 💫`;

  return (
    <div className="voice-tutor-overlay" onClick={onClose}>
      <GlassCard className="voice-tutor-modal" >
        <div onClick={(e) => e.stopPropagation()} className="w-full">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Volume2 size={20} className="text-[#00ffd1]" />
              <h3 className="text-white font-semibold">Voice Clone Preview</h3>
            </div>
            <button onClick={onClose} className="text-white/60 hover:text-white">
              <X size={20} />
            </button>
          </div>

          <div className="mb-4">
            <p className="text-white/60 text-xs mb-2">Voice Selection</p>
            <select
              value={selectedVoice?.name || ''}
              onChange={(e) => {
                const v = voices.find((vc) => vc.name === e.target.value);
                if (v) setSelectedVoice(v);
              }}
              className="voice-select w-full"
            >
              {voices.map((v) => (
                <option key={v.name} value={v.name}>
                  {v.name} ({v.lang})
                </option>
              ))}
            </select>
          </div>

          <div className="mb-4">
            <label className="text-white/60 text-xs flex justify-between mb-1">
              <span>Speed</span>
              <span className="text-[#00ffd1]">{rate.toFixed(1)}x</span>
            </label>
            <input
              type="range"
              min="0.5"
              max="1.5"
              step="0.1"
              value={rate}
              onChange={(e) => setRate(parseFloat(e.target.value))}
              className="voice-slider w-full"
            />
          </div>

          <div className="mb-4">
            <label className="text-white/60 text-xs flex justify-between mb-1">
              <span>Pitch</span>
              <span className="text-[#00ffd1]">{pitch.toFixed(1)}</span>
            </label>
            <input
              type="range"
              min="0.5"
              max="1.5"
              step="0.1"
              value={pitch}
              onChange={(e) => setPitch(parseFloat(e.target.value))}
              className="voice-slider w-full"
            />
          </div>

          <div className="mb-4 p-3 rounded-xl bg-white/5 border border-white/10">
            <p className="text-white/70 text-sm italic">"{sampleText}"</p>
          </div>

          {!supported && (
            <p className="text-[#ffcc00] text-xs mb-4">
              Speech synthesis not supported in this browser.
            </p>
          )}

          <div className="flex gap-3">
            <GlassButton
              onClick={() => speak(sampleText, { rate, pitch, voice: selectedVoice })}
              variant="gradient"
              className="flex-1"
              disabled={!supported}
            >
              <Volume2 size={16} />
              {speaking ? 'Playing...' : 'Preview Voice'}
            </GlassButton>
            <GlassButton onClick={stop} variant="ghost" disabled={!speaking}>
              Stop
            </GlassButton>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
