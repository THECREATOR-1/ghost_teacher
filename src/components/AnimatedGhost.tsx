interface AnimatedGhostProps {
  size?: number;
  floating?: boolean;
  className?: string;
}

export default function AnimatedGhost({
  size = 64,
  floating = true,
  className = '',
}: AnimatedGhostProps) {
  return (
    <div
      className={`animated-ghost ${floating ? 'ghost-float' : ''} ${className}`}
      style={{ fontSize: `${size}px` }}
    >
      <span className="ghost-emoji">👻</span>
      <span className="ghost-cap">🎓</span>
    </div>
  );
}
