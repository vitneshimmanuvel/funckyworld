
import React from 'react';

interface LogoProps {
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ className = "h-16" }) => {
  return (
    <div className={`${className} flex items-center justify-center select-none`}>
      <svg viewBox="0 0 400 300" className="h-full w-auto drop-shadow-[0_0_15px_rgba(236,72,153,0.5)]">
        {/* Outer Stars */}
        <path 
          d="M200 10 L240 100 L340 100 L260 160 L290 260 L200 200 L110 260 L140 160 L60 100 L160 100 Z" 
          fill="none" 
          stroke="#00AEEF" 
          strokeWidth="8"
          strokeLinejoin="round"
        />
        <path 
          d="M200 30 L230 110 L320 110 L250 165 L275 250 L200 205 L125 250 L150 165 L80 110 L170 110 Z" 
          fill="#FFD700" 
          opacity="0.9"
        />
        
        {/* Afro Character */}
        <circle cx="200" cy="120" r="45" fill="#FFD700" />
        <path 
          d="M165 95 Q155 105 160 115 Q150 125 160 135 Q155 145 165 150 Q175 160 185 155 Q195 165 205 155 Q215 165 225 155 Q235 150 240 140 Q250 130 240 120 Q245 110 235 100 Q230 90 220 95 Q210 85 200 90 Q190 85 180 95 Z" 
          fill="#FFD700" 
        />
        
        {/* Shades */}
        <rect x="165" y="115" width="70" height="25" rx="12" fill="#000" />
        <rect x="168" y="118" width="30" height="19" rx="8" fill="url(#glassGradient)" />
        <rect x="202" y="118" width="30" height="19" rx="8" fill="url(#glassGradient)" />
        <rect x="168" y="125" width="30" height="2" fill="rgba(255,255,255,0.3)" />
        <rect x="202" y="125" width="30" height="2" fill="rgba(255,255,255,0.3)" />

        {/* FUNKY Text */}
        <text 
          x="200" 
          y="210" 
          textAnchor="middle" 
          className="font-bangers" 
          style={{ 
            fontSize: '90px', 
            fontWeight: 'bold',
            fill: '#FFD700',
            stroke: '#00AEEF',
            strokeWidth: '3px',
            paintOrder: 'stroke fill'
          }}
        >
          FUNKY
        </text>

        <defs>
          <linearGradient id="glassGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#FF7700' }} />
            <stop offset="50%" style={{ stopColor: '#FF00FF' }} />
            <stop offset="100%" style={{ stopColor: '#7700FF' }} />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

export default Logo;
