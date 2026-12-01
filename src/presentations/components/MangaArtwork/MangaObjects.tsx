import React from 'react';
import type { ObjectId } from '../../types';

interface MangaObjectProps {
  id: ObjectId;
  active?: boolean;
}

/**
 * Layer 3: Persistent, independently animatable manga props & furniture
 * (desks, dual monitors, laptops, paper resume chaos, hologram hubs, servers).
 */
export const MangaObject: React.FC<MangaObjectProps> = ({ id, active = false }) => {
  const strokeColor = active ? '#F5D76E' : '#8C6A18';

  return (
    <svg
      viewBox="-160 -120 320 240"
      style={{
        width: '100%',
        height: '100%',
        overflow: 'visible',
        filter: active
          ? 'drop-shadow(0 0 22px rgba(245, 215, 110, 0.35))'
          : 'drop-shadow(0 12px 24px rgba(0, 0, 0, 0.85))',
      }}
      aria-hidden="true"
    >
      {id === 'workstation-desk' && (
        <g>
          {/* Sleek architectural workstation desk */}
          <polygon points="-145,10 145,10 155,28 -155,28" fill="#18181A" stroke={strokeColor} strokeWidth="2" />
          <rect x="-135" y="28" width="16" height="82" fill="#101012" stroke="#2D2618" strokeWidth="1.5" />
          <rect x="119" y="28" width="16" height="82" fill="#101012" stroke="#2D2618" strokeWidth="1.5" />
          <line x1="-130" y1="18" x2="130" y2="18" stroke="#D4AF37" strokeWidth="1" strokeOpacity={active ? 0.8 : 0.3} />
        </g>
      )}

      {id === 'dual-monitor' && (
        <g>
          {/* Stand */}
          <rect x="-12" y="-10" width="24" height="30" fill="#141416" stroke="#443B27" strokeWidth="1.5" />
          <polygon points="-44,20 44,20 56,28 -56,28" fill="#18181B" stroke={strokeColor} strokeWidth="1.5" />

          {/* Left Monitor */}
          <g transform="translate(-58, -56) skewY(2)">
            <rect x="-56" y="-38" width="112" height="74" rx="3" fill="#0B0C0E" stroke={strokeColor} strokeWidth="2.2" />
            <rect x="-50" y="-32" width="100" height="62" fill={active ? '#17140B' : '#101012'} />
            {/* Animated screen lines */}
            <line x1="-42" y1="-20" x2="18" y2="-20" stroke={active ? '#F5D76E' : '#555'} strokeWidth="2.5" />
            <line x1="-42" y1="-8" x2="36" y2="-8" stroke={active ? '#4ade80' : '#444'} strokeWidth="2" />
            <line x1="-42" y1="4" x2="22" y2="4" stroke={active ? '#D4AF37' : '#444'} strokeWidth="2" />
            <line x1="-42" y1="16" x2="40" y2="16" stroke={active ? '#F5D76E' : '#333'} strokeWidth="2" />
          </g>

          {/* Right Monitor */}
          <g transform="translate(58, -56) skewY(-2)">
            <rect x="-56" y="-38" width="112" height="74" rx="3" fill="#0B0C0E" stroke={strokeColor} strokeWidth="2.2" />
            <rect x="-50" y="-32" width="100" height="62" fill={active ? '#17140B' : '#101012'} />
            <circle cx="0" cy="-2" r="18" fill="none" stroke={active ? '#F5D76E' : '#444'} strokeWidth="2" strokeDasharray="16 6" />
            <circle cx="0" cy="-2" r="7" fill={active ? '#F5D76E' : '#333'} fillOpacity="0.6" />
          </g>
        </g>
      )}

      {id === 'open-laptop' && (
        <g>
          {/* Laptop Screen */}
          <polygon
            points="-68,-64 68,-64 62,6 -62,6"
            fill="#0D0D0F"
            stroke={active ? '#F5D76E' : '#8C6A18'}
            strokeWidth="2.4"
          />
          <polygon
            points="-60,-56 60,-56 55,-1 -55,-1"
            fill={active ? '#18140A' : '#101012'}
          />
          {/* Glow projection cone */}
          {active && (
            <polygon
              points="-58,-54 58,-54 88,-105 -88,-105"
              fill="url(#moto-gold-aura)"
              opacity="0.4"
            />
          )}
          {/* Code lines on laptop */}
          <line x1="-48" y1="-44" x2="20" y2="-44" stroke={active ? '#F5D76E' : '#444'} strokeWidth="2.2" />
          <line x1="-48" y1="-32" x2="40" y2="-32" stroke={active ? '#4ade80' : '#333'} strokeWidth="2" />
          <line x1="-48" y1="-20" x2="10" y2="-20" stroke={active ? '#D4AF37' : '#333'} strokeWidth="2" />
          {/* Base keyboard deck */}
          <polygon points="-64,6 64,6 88,26 -88,26" fill="#1A1A1D" stroke={strokeColor} strokeWidth="2" />
          <line x1="-54" y1="15" x2="54" y2="15" stroke="#333" strokeWidth="3" strokeDasharray="6 4" />
        </g>
      )}

      {id === 'paper-chaos' && (
        <g>
          {/* Scattered resumes / tutorial printouts & red error flags */}
          {[
            { x: -72, y: -12, r: -14 },
            { x: -25, y: 4, r: 8 },
            { x: 24, y: -16, r: -6 },
            { x: 66, y: 2, r: 16 },
          ].map((p, i) => (
            <g key={i} transform={`translate(${p.x}, ${p.y}) rotate(${p.r})`}>
              <rect x="-26" y="-34" width="52" height="68" rx="2" fill="#1D1C1A" stroke="#666" strokeWidth="1.4" />
              <line x1="-18" y1="-22" x2="16" y2="-22" stroke="#D4AF37" strokeWidth="2" strokeOpacity="0.4" />
              <line x1="-18" y1="-10" x2="18" y2="-10" stroke="#777" strokeWidth="1.5" />
              <line x1="-18" y1="0" x2="12" y2="0" stroke="#777" strokeWidth="1.5" />
              <line x1="-18" y1="10" x2="16" y2="10" stroke="#777" strokeWidth="1.5" />
              {/* Red warning stamp */}
              <circle cx="10" cy="20" r="6" fill="none" stroke="#ef4444" strokeWidth="1.8" strokeOpacity="0.8" />
            </g>
          ))}
        </g>
      )}

      {id === 'hologram-hub' && (
        <g>
          {/* Pedestal */}
          <ellipse cx="0" cy="36" rx="68" ry="14" fill="#141416" stroke={strokeColor} strokeWidth="2" />
          <polygon points="-50,16 50,16 68,36 -68,36" fill="#101012" stroke="#3A301B" strokeWidth="1.5" />
          {/* Rising golden projection beams */}
          <polygon points="-46,14 46,14 78,-78 -78,-78" fill="url(#moto-gold-aura)" opacity={active ? 0.75 : 0.35} />
          {/* Floating geometric node rings */}
          <circle cx="0" cy="-34" r="34" fill="none" stroke="#F5D76E" strokeWidth="1.8" strokeDasharray="10 6" />
          <circle cx="0" cy="-34" r="20" fill="none" stroke="#D4AF37" strokeWidth="1.4" />
          <polygon points="0,-50 14,-26 -14,-26" fill="none" stroke="#FFF2B2" strokeWidth="2" />
        </g>
      )}

      {id === 'server-rack' && (
        <g>
          <rect x="-44" y="-96" width="88" height="186" rx="3" fill="#0F0F12" stroke={strokeColor} strokeWidth="2" />
          {[-76, -42, -8, 26, 60].map((sy, idx) => (
            <g key={sy}>
              <rect x="-36" y={sy} width="72" height="24" fill="#16161A" stroke="#2B2619" strokeWidth="1.2" />
              <circle cx="-24" cy={sy + 12} r="3" fill={active ? '#4ade80' : '#D4AF37'} />
              <circle cx="-12" cy={sy + 12} r="3" fill={active && idx % 2 === 0 ? '#F5D76E' : '#444'} />
              <line x1="2" y1={sy + 12} x2="26" y2={sy + 12} stroke="#444" strokeWidth="2" />
            </g>
          ))}
        </g>
      )}
    </svg>
  );
};
