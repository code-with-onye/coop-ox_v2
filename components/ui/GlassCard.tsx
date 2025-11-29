import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, className = '', hoverEffect = false }) => {
  return (
    <div 
      className={`
        glass-panel rounded-2xl p-6 relative overflow-hidden transition-all duration-300
        shadow-[0_8px_32px_0_rgba(31,38,135,0.07)]
        ${hoverEffect ? 'hover:shadow-[0_8px_32px_0_rgba(13,110,253,0.15)] hover:border-civic-500/30 group' : ''}
        ${className}
      `}
    >
      {/* Light Reflection effect on hover */}
      {hoverEffect && (
        <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/40 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      )}
      {children}
    </div>
  );
};