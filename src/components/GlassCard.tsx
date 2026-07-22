import type { ReactNode, CSSProperties } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  onClick?: () => void;
  float?: boolean;
}

export default function GlassCard({
  children,
  className = '',
  style,
  onClick,
  float = false,
}: GlassCardProps) {
  return (
    <div
      onClick={onClick}
      className={`glass-card ${float ? 'glass-float' : ''} ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}
