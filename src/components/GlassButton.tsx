import type { ReactNode } from 'react';

interface GlassButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'glass' | 'gradient' | 'ghost';
  type?: 'button' | 'submit';
  disabled?: boolean;
}

export default function GlassButton({
  children,
  onClick,
  className = '',
  variant = 'glass',
  type = 'button',
  disabled = false,
}: GlassButtonProps) {
  const base =
    'relative overflow-hidden transition-all duration-300 font-medium rounded-xl px-6 py-3 text-white disabled:opacity-50 disabled:cursor-not-allowed';

  const variants: Record<string, string> = {
    glass:
      'glass-button border border-white/15 hover:border-white/25 hover:shadow-lg',
    gradient:
      'bg-gradient-to-r from-[#ff5c7a] to-[#8a5cff] hover:shadow-[0_8px_32px_rgba(138,92,255,0.4)] hover:-translate-y-0.5',
    ghost:
      'bg-transparent border border-white/10 hover:bg-white/5 hover:border-white/20',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${className}`}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
      {variant === 'glass' && (
        <span className="absolute inset-0 shimmer-bg pointer-events-none" />
      )}
    </button>
  );
}
