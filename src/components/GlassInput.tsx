import { useState } from 'react';

interface GlassInputProps {
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (val: string) => void;
  icon?: React.ReactNode;
  className?: string;
}

export default function GlassInput({
  type = 'text',
  placeholder,
  value,
  onChange,
  icon,
  className = '',
}: GlassInputProps) {
  const [focused, setFocused] = useState(false);

  return (
    <div
      className={`glass-input-wrapper ${focused ? 'glass-input-focused' : ''} ${className}`}
    >
      {icon && <span className="glass-input-icon">{icon}</span>}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="glass-input"
      />
    </div>
  );
}
