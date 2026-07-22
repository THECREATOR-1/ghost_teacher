import { ChevronDown, Sparkles, Mic, Brain } from 'lucide-react';
import GlassCard from '@/components/GlassCard';
import GlassButton from '@/components/GlassButton';
import AnimatedGhost from '@/components/AnimatedGhost';
import ColorBends from '@/components/ColorBends';

interface LandingPageProps {
  onGetStarted: () => void;
  onWatchDemo: () => void;
}

const TRUST_BADGES = [
  { icon: '📝', label: 'Notes Analyzed' },
  { icon: '🎙️', label: 'Voice Cloned' },
  { icon: '🧠', label: 'Style Learned' },
];

export default function LandingPage({ onGetStarted, onWatchDemo }: LandingPageProps) {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <ColorBends
        colors={['#ff5c7a', '#8a5cff', '#00ffd1']}
        rotation={90}
        speed={0.2}
        scale={1}
        frequency={1}
        warpStrength={1}
        mouseInfluence={1}
        noise={0.15}
        parallax={0.5}
        intensity={1.5}
        bandWidth={6}
      />

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4">
        <div className="floating-badges-container">
          {TRUST_BADGES.map((badge, i) => (
            <div
              key={badge.label}
              className={`trust-badge trust-badge-${i}`}
            >
              <span className="text-lg">{badge.icon}</span>
              <span className="text-xs font-medium">{badge.label}</span>
            </div>
          ))}
        </div>

        <GlassCard className="hero-card relative z-10 max-w-2xl w-full p-8 md:p-12 text-center" float>
          <div className="flex justify-center mb-6">
            <AnimatedGhost size={72} />
          </div>

          <h1 className="hero-title text-5xl md:text-6xl font-bold text-white mb-4">
            Ghost Professor
          </h1>

          <p className="hero-tagline text-base md:text-lg text-white/80 leading-relaxed mb-8 max-w-xl mx-auto">
            We're not building an AI tutor. We're building a way to keep a great
            teacher's voice alive after they've left the room.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <GlassButton onClick={onGetStarted} variant="gradient" className="rounded-full px-8 py-3.5">
              <Sparkles size={18} />
              Get Started
            </GlassButton>
            <GlassButton onClick={onWatchDemo} variant="glass" className="rounded-full px-8 py-3.5">
              Watch Demo
            </GlassButton>
          </div>

          <div className="flex items-center justify-center gap-6 mt-8 text-white/50 text-xs">
            <div className="flex items-center gap-1.5">
              <Brain size={14} />
              <span>AI Style Learning</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Mic size={14} />
              <span>Voice Tutor</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Sparkles size={14} />
              <span>Note Analysis</span>
            </div>
          </div>
        </GlassCard>

        <div className="scroll-indicator mt-12">
          <ChevronDown size={24} className="text-white/50 scroll-chevron" />
        </div>
      </div>
    </div>
  );
}
