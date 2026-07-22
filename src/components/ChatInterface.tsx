import { useEffect, useRef, useState } from 'react';
import { Send, Volume2, VolumeX, Settings2, Sparkles, X } from 'lucide-react';
import GlassCard from './GlassCard';
import AnimatedGhost from './AnimatedGhost';
import { useSpeech } from '@/hooks/useSpeech';
import type { ChatMessage, VoiceProfile } from '@/types';

interface ChatInterfaceProps {
  messages: ChatMessage[];
  onSendMessage: (content: string) => void;
  seniorName: string;
  voiceProfile: VoiceProfile;
  ghostMode: boolean;
}

function generateGhostResponse(
  userMsg: string,
  voiceProfile: VoiceProfile,
  ghostMode: boolean
): { content: string; score: number } {
  const msg = userMsg.toLowerCase();

  if (msg.includes('who are you')) {
    return {
      content: `I'm ${voiceProfile.seniorName} 👋 — graduated in ${voiceProfile.graduationYear}. I left my notes behind so I could keep helping you out! Think of me as your senior who never really left the building 😄`,
      score: 100,
    };
  }

  if (msg.includes('recursion')) {
    return {
      content: `Okay so like, think of recursion as a Russian doll 🪆 — each call opens a smaller version of itself until you hit the base case. → each doll = a function call → the tiniest doll = base case ∴ once you reach it, everything unwinds back up. eg. factorial(3) calls factorial(2) calls factorial(1) → boom, base case hit, now it all returns back up 💫${ghostMode ? " (btw remember: always check your base case FIRST or you'll get stack overflow lol)" : ''}`,
      score: ghostMode ? 96 : 92,
    };
  }

  if (msg.includes('tree') || msg.includes('trees')) {
    return {
      content: `Trees are basically family trees but for data 🌳 → root is the ancestor → children branch out from there ∴ every node has exactly one parent (except the root). Check your notes pg 3, I drew the whole thing out! eg. binary search tree: left child < parent < right child, super clean for searching 💫`,
      score: ghostMode ? 95 : 91,
    };
  }

  if (msg.includes('graph') || msg.includes('graphs')) {
    return {
      content: `Graphs are like maps 🕸️ — nodes are cities, edges are roads connecting them. → BFS = exploring level by level (like ripples in water) → DFS = going deep down one path before backtracking ∴ use BFS for shortest path, DFS for connectivity. eg. social networks are literally graphs! Your friends = nodes, friendships = edges 💫`,
      score: ghostMode ? 94 : 90,
    };
  }

  if (msg.includes('sort') || msg.includes('sorting')) {
    return {
      content: `Sorting is basically organizing your bookshelf 📚 → bubble sort = swapping adjacent books until sorted (slow but simple) → quicksort = pick a pivot, split into smaller/larger, repeat ∴ quicksort is way faster in practice. eg. [3,1,2] → pivot 2 → [1] + [2] + [3] = sorted! Check pg 7 I wrote the full trace there 💫`,
      score: ghostMode ? 93 : 89,
    };
  }

  if (msg.includes('hash') || msg.includes('hash table')) {
    return {
      content: `Hash tables are like a coat check at a party 🎉 → you give your coat (value), get a ticket (key), and the hash function tells you which rack to look at → O(1) lookup! ∴ collisions happen when two keys map to the same spot, we handle with chaining (linked lists). eg. {name: "Riya"} → hash("name") = bucket 42 → stored there 💫`,
      score: ghostMode ? 92 : 88,
    };
  }

  if (msg.includes('pointer') || msg.includes('memory')) {
    return {
      content: `Pointers are like addresses 🏠 → they don't hold the value, they tell you WHERE the value lives. → dereferencing = going to that address to get the actual thing ∴ null pointer = address to nowhere, always check before you go there! eg. int* p = &x means p knows where x lives in memory 💫`,
      score: ghostMode ? 91 : 87,
    };
  }

  return {
    content: `Hmm let me think about that... 🤔 Okay so based on what I know → break it down into smaller parts first ∴ understand the core concept before jumping into code. eg. if you're stuck, try drawing it out on paper — that always helped me! Check your uploaded notes, I probably covered something related there 💫${ghostMode ? ` (psst — ${voiceProfile.seniorName}'s tip: always start with the simplest example first)` : ''}`,
    score: ghostMode ? 88 : 85,
  };
}

export default function ChatInterface({
  messages,
  onSendMessage,
  seniorName,
  voiceProfile,
  ghostMode,
}: ChatInterfaceProps) {
  const [input, setInput] = useState('');
  const [voiceMode, setVoiceMode] = useState(false);
  const [showVoiceSettings, setShowVoiceSettings] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { speak, stop, speaking, voices, selectedVoice, setSelectedVoice, supported } = useSpeech();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, analyzing]);

  const handleSend = () => {
    if (!input.trim()) return;
    onSendMessage(input.trim());
    setInput('');

    setAnalyzing(true);
    const response = generateGhostResponse(input.trim(), voiceProfile, ghostMode);
    setTimeout(() => {
      setAnalyzing(false);
      onSendMessage('');
      if (voiceMode && supported) {
        speak(response.content, { voice: selectedVoice });
      }
    }, 3000);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <GlassCard className="chat-container flex flex-col h-full">
      <div className="chat-header flex items-center justify-between p-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <AnimatedGhost size={32} floating={false} />
          <div>
            <p className="text-white font-semibold text-sm">
              {seniorName}'s Ghost
            </p>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#00ffd1] online-dot" />
              <span className="text-[#00ffd1] text-xs">Online</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowVoiceSettings(!showVoiceSettings)}
            className="voice-settings-btn"
            title="Voice Settings"
          >
            <Settings2 size={18} />
          </button>
          <button
            onClick={() => {
              if (voiceMode) stop();
              setVoiceMode(!voiceMode);
            }}
            className={`voice-toggle-btn ${voiceMode ? 'voice-toggle-active' : ''}`}
            title={voiceMode ? 'Voice ON' : 'Voice OFF'}
          >
            {voiceMode ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>
        </div>
      </div>

      {showVoiceSettings && (
        <div className="p-3 border-b border-white/10 bg-white/5">
          <label className="text-white/60 text-xs mb-1 block">Voice Selection</label>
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
          {!supported && (
            <p className="text-[#ffcc00] text-xs mt-2">
              Speech synthesis not supported in this browser.
            </p>
          )}
        </div>
      )}

      <div className="messages-area flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`message-bubble ${msg.role === 'user' ? 'message-user' : 'message-ai'}`}
          >
            <p className="text-sm leading-relaxed">{msg.content}</p>
            {msg.styleMatchScore && (
              <div className="flex items-center gap-1.5 mt-2 opacity-70">
                <Sparkles size={12} className="text-[#00ffd1]" />
                <span className="text-xs text-[#00ffd1]">
                  {msg.styleMatchScore}% match with {seniorName}'s voice
                </span>
              </div>
            )}
          </div>
        ))}

        {analyzing && (
          <div className="flex items-center gap-3 message-ai">
            <AnimatedGhost size={28} />
            <div className="flex flex-col">
              <p className="text-white/80 text-sm">
                {seniorName} is reading your notes...
              </p>
              <div className="analyzing-bar mt-1">
                <div className="analyzing-bar-fill" />
              </div>
            </div>
          </div>
        )}

        {speaking && (
          <div className="flex items-center gap-2 pl-2">
            <div className="soundwave">
              <span /><span /><span />
            </div>
            <span className="text-[#00ffd1] text-xs">Speaking...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-area p-4 border-t border-white/10">
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={`Ask ${seniorName}'s ghost anything...`}
            className="chat-input flex-1"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || analyzing}
            className="send-btn"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </GlassCard>
  );
}
