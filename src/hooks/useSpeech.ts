import { useEffect, useState, useCallback, useRef } from 'react';

interface SpeechOptions {
  rate?: number;
  pitch?: number;
  voice?: SpeechSynthesisVoice | null;
}

export function useSpeech() {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<SpeechSynthesisVoice | null>(null);
  const [speaking, setSpeaking] = useState(false);
  const [supported] = useState(
    typeof window !== 'undefined' && 'speechSynthesis' in window
  );
  const currentUtterance = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    if (!supported) return;
    const loadVoices = () => {
      const v = window.speechSynthesis.getVoices();
      setVoices(v);
      if (v.length > 0 && !selectedVoice) {
        const preferred =
          v.find((vc) => vc.name.includes('Google')) ||
          v.find((vc) => vc.lang.startsWith('en')) ||
          v[0];
        setSelectedVoice(preferred || null);
      }
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, [supported, selectedVoice]);

  const speak = useCallback(
    (text: string, opts: SpeechOptions = {}) => {
      if (!supported || !text) return;
      window.speechSynthesis.cancel();

      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = opts.rate ?? 0.9;
      utter.pitch = opts.pitch ?? 1.0;
      const voice = opts.voice ?? selectedVoice;
      if (voice) utter.voice = voice;
      utter.onstart = () => setSpeaking(true);
      utter.onend = () => setSpeaking(false);
      utter.onerror = () => setSpeaking(false);
      currentUtterance.current = utter;
      window.speechSynthesis.speak(utter);
    },
    [supported, selectedVoice]
  );

  const stop = useCallback(() => {
    if (!supported) return;
    window.speechSynthesis.cancel();
    setSpeaking(false);
  }, [supported]);

  return {
    voices,
    selectedVoice,
    setSelectedVoice,
    speak,
    stop,
    speaking,
    supported,
  };
}
