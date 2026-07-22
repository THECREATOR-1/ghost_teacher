import { useState } from 'react';
import { Mail, Lock, User, Eye, EyeOff } from 'lucide-react';
import GlassCard from '@/components/GlassCard';
import GlassButton from '@/components/GlassButton';
import GlassInput from '@/components/GlassInput';
import AnimatedGhost from '@/components/AnimatedGhost';
import ColorBends from '@/components/ColorBends';
import { useAuth } from '@/hooks/useAuth';
import type { AuthMode } from '@/types';

interface AuthPageProps {
  onSuccess: () => void;
  onBack: () => void;
}

export default function AuthPage({ onSuccess, onBack }: AuthPageProps) {
  const { signUp, signIn, signInGoogle, error, clearError } = useAuth();
  const [mode, setMode] = useState<AuthMode>('signup');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    clearError();
    try {
      if (mode === 'signup') {
        await signUp(name, email, password);
      } else {
        await signIn(email, password);
      }
      onSuccess();
    } catch {
      // error is set in context
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setLoading(true);
    clearError();
    try {
      await signInGoogle();
      onSuccess();
    } catch {
      // error is set in context
    } finally {
      setLoading(false);
    }
  };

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

      <div className="relative z-10 min-h-screen flex items-center justify-center px-4 py-8">
        <GlassCard className="auth-card w-full max-w-md p-8" float>
          <div className="text-center mb-6">
            <div className="flex justify-center mb-3">
              <AnimatedGhost size={48} />
            </div>
            <h2 className="text-2xl font-bold text-white">
              {mode === 'signup' ? 'Join Ghost Professor' : 'Welcome Back'}
            </h2>
            <p className="text-white/50 text-sm mt-1">
              {mode === 'signup'
                ? 'Keep a great teacher\'s voice alive'
                : 'Your senior\'s ghost is waiting'}
            </p>
          </div>

          <div className="auth-tabs mb-6">
            <button
              onClick={() => { setMode('signin'); clearError(); }}
              className={`auth-tab ${mode === 'signin' ? 'auth-tab-active' : ''}`}
            >
              Sign In
            </button>
            <button
              onClick={() => { setMode('signup'); clearError(); }}
              className={`auth-tab ${mode === 'signup' ? 'auth-tab-active' : ''}`}
            >
              Sign Up
            </button>
          </div>

          {error && (
            <div className="auth-error mb-4">
              <p className="text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <GlassInput
                placeholder="Full Name"
                value={name}
                onChange={setName}
                icon={<User size={18} />}
              />
            )}
            <GlassInput
              type="email"
              placeholder="Email"
              value={email}
              onChange={setEmail}
              icon={<Mail size={18} />}
            />
            <div className="relative">
              <GlassInput
                type={showPassword ? 'text' : 'password'}
                placeholder="Password"
                value={password}
                onChange={setPassword}
                icon={<Lock size={18} />}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="password-toggle"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {mode === 'signin' && (
              <div className="text-right">
                <button type="button" className="forgot-password-link">
                  Forgot Password?
                </button>
              </div>
            )}

            <GlassButton
              type="submit"
              variant="gradient"
              className="w-full"
              disabled={loading}
            >
              {loading ? 'Please wait...' : mode === 'signup' ? 'Create Account' : 'Sign In'}
            </GlassButton>
          </form>

          <div className="auth-divider my-5">
            <span>or</span>
          </div>

          <button
            onClick={handleGoogle}
            disabled={loading}
            className="google-btn w-full"
          >
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            <span>Continue with Google</span>
          </button>

          <button onClick={onBack} className="back-link mt-5">
            Back to home
          </button>
        </GlassCard>
      </div>
    </div>
  );
}
