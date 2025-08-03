import { useEffect, useState } from "react";

interface FloatingMetalProps {
  type: 'gold' | 'copper' | 'silver' | 'charcoal' | 'bronze';
  size?: 'sm' | 'md' | 'lg';
  position?: { top?: string; left?: string; right?: string; bottom?: string };
  delay?: number;
}

export function FloatingMetal({ type, size = 'md', position = {}, delay = 0 }: FloatingMetalProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  const getMetalStyles = () => {
    const baseStyles = {
      borderRadius: '4px',
      filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.2))',
      transition: 'all 0.3s ease-in-out'
    };

    const sizeMap = {
      sm: { width: '8px', height: '4px' },
      md: { width: '12px', height: '6px' },
      lg: { width: '16px', height: '8px' }
    };

    const colorMap = {
      gold: {
        background: 'var(--gradient-gold)',
        boxShadow: '0 0 10px var(--metal-gold)'
      },
      copper: {
        background: 'var(--gradient-copper)',
        boxShadow: '0 0 10px var(--metal-copper)'
      },
      silver: {
        background: 'var(--gradient-silver)',
        boxShadow: '0 0 10px var(--metal-silver)'
      },
      charcoal: {
        background: 'var(--gradient-charcoal)',
        boxShadow: '0 0 10px var(--metal-charcoal)'
      },
      bronze: {
        background: 'var(--gradient-bronze)',
        boxShadow: '0 0 10px var(--metal-bronze)'
      }
    };

    return {
      ...baseStyles,
      ...sizeMap[size],
      ...colorMap[type],
      ...position,
      opacity: isVisible ? 0.7 : 0,
      transform: isVisible ? 'scale(1)' : 'scale(0)'
    };
  };

  return (
    <div 
      className="absolute pointer-events-none"
      style={{
        ...getMetalStyles(),
        zIndex: 1
      }}
    />
  );
}

interface MetalGradientBorderProps {
  children: React.ReactNode;
  metalType: 'gold' | 'copper' | 'silver' | 'charcoal' | 'bronze';
  className?: string;
}

export function MetalGradientBorder({ children, metalType, className = "" }: MetalGradientBorderProps) {
  const gradientMap = {
    gold: 'var(--gradient-gold)',
    copper: 'var(--gradient-copper)',
    silver: 'var(--gradient-silver)',
    charcoal: 'var(--gradient-charcoal)',
    bronze: 'var(--gradient-bronze)'
  };

  return (
    <div 
      className={`relative p-[2px] rounded-lg ${className}`}
      style={{ background: gradientMap[metalType] }}
    >
      <div className="bg-background rounded-md h-full w-full">
        {children}
      </div>
    </div>
  );
}

interface MetalButtonProps {
  children: React.ReactNode;
  metalType: 'gold' | 'copper' | 'silver' | 'charcoal' | 'bronze';
  onClick?: () => void;
  className?: string;
}

export function MetalButton({ children, metalType, onClick, className = "" }: MetalButtonProps) {
  const [isHovered, setIsHovered] = useState(false);

  const getButtonStyles = () => {
    const colorMap = {
      gold: {
        background: 'var(--gradient-gold)',
        color: '#000000',
        textShadow: '0 1px 3px rgba(255,255,255,0.8), 0 0 1px rgba(255,255,255,0.9)',
        boxShadow: isHovered 
          ? '0 8px 25px rgba(184, 134, 11, 0.4), inset 0 1px 0 rgba(255,255,255,0.3)' 
          : '0 4px 15px rgba(184, 134, 11, 0.2), inset 0 1px 0 rgba(255,255,255,0.2)'
      },
      copper: {
        background: 'var(--gradient-copper)',
        color: '#000000',
        textShadow: '0 1px 3px rgba(255,255,255,0.7), 0 0 1px rgba(255,255,255,0.8)',
        boxShadow: isHovered 
          ? '0 8px 25px rgba(184, 115, 51, 0.4), inset 0 1px 0 rgba(255,255,255,0.2)' 
          : '0 4px 15px rgba(184, 115, 51, 0.2), inset 0 1px 0 rgba(255,255,255,0.1)'
      },
      silver: {
        background: 'var(--gradient-silver)',
        color: '#000000',
        textShadow: '0 1px 3px rgba(255,255,255,0.9), 0 0 1px rgba(255,255,255,1)',
        boxShadow: isHovered 
          ? '0 8px 25px rgba(192, 192, 192, 0.4), inset 0 1px 0 rgba(255,255,255,0.4)' 
          : '0 4px 15px rgba(192, 192, 192, 0.2), inset 0 1px 0 rgba(255,255,255,0.3)'
      },
      charcoal: {
        background: 'var(--gradient-charcoal)',
        color: '#FFFFFF',
        textShadow: '0 1px 3px rgba(0,0,0,0.9), 0 0 1px rgba(0,0,0,1)',
        boxShadow: isHovered 
          ? '0 8px 25px rgba(54, 69, 79, 0.6), inset 0 1px 0 rgba(255,255,255,0.1)' 
          : '0 4px 15px rgba(54, 69, 79, 0.4), inset 0 1px 0 rgba(255,255,255,0.05)'
      },
      bronze: {
        background: 'var(--gradient-bronze)',
        color: '#000000',
        textShadow: '0 1px 3px rgba(255,255,255,0.7), 0 0 1px rgba(255,255,255,0.8)',
        boxShadow: isHovered 
          ? '0 8px 25px rgba(205, 127, 50, 0.4), inset 0 1px 0 rgba(255,255,255,0.2)' 
          : '0 4px 15px rgba(205, 127, 50, 0.2), inset 0 1px 0 rgba(255,255,255,0.1)'
      }
    };

    return {
      ...colorMap[metalType],
      border: 'none',
      borderRadius: '8px',
      padding: '12px 24px',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      transform: isHovered ? 'translateY(-2px) scale(1.02)' : 'translateY(0) scale(1)',
      position: 'relative' as const,
      overflow: 'hidden' as const,
      fontWeight: 500
    };
  };

  return (
    <button
      className={`relative overflow-hidden ${className}`}
      style={getButtonStyles()}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      {/* Metallic shimmer effect */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          background: 'linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.5) 50%, transparent 70%)',
          transform: isHovered ? 'translateX(100%)' : 'translateX(-100%)',
          transition: 'transform 0.6s ease'
        }}
      />
      <span 
        className={`relative z-10 block select-none metal-button-text metal-button-text-${metalType}`}
        style={{ 
          color: 'inherit',
          textShadow: 'inherit',
          fontWeight: 'inherit',
          fontSize: 'inherit',
          lineHeight: '1.2',
          position: 'relative',
          zIndex: 10
        }}
      >
        {children}
      </span>
    </button>
  );
}