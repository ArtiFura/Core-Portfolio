import React from 'react';
import type { BackgroundId } from '../../types';

interface MangaBackgroundProps {
  backgroundId: BackgroundId;
}

/**
 * Layer 1: Architectural vector manga environments (zero embedded text).
 * Designed in Artifura obsidian, charcoal ink, screentone, and warm gold light.
 */
export const MangaBackground: React.FC<MangaBackgroundProps> = ({ backgroundId }) => {
  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      style={{
        width: '100%',
        height: '100%',
        display: 'block',
        background: '#080808',
      }}
      aria-hidden="true"
    >
      {/* Common Ambient Floor & Architectural Grid */}
      <rect width="1600" height="900" fill="#080808" />

      {backgroundId === 'academic-lab' && (
        <g>
          {/* Vaulted university lab backdrop */}
          <rect width="1600" height="640" fill="#0C0C0E" />
          <rect width="1600" height="640" fill="url(#moto-halftone-fine)" opacity="0.45" />

          {/* Tall arched academic lab windows */}
          {[180, 520, 860, 1200].map((wx, idx) => (
            <g key={wx} transform={`translate(${wx}, 70)`}>
              <path
                d="M 0 430 L 0 90 Q 0 0 110 0 Q 220 0 220 90 L 220 430 Z"
                fill="#111113"
                stroke="#3A311B"
                strokeWidth="2.5"
              />
              {/* Window mullions */}
              <line x1="110" y1="4" x2="110" y2="430" stroke="#282215" strokeWidth="2" />
              <line x1="0" y1="180" x2="220" y2="180" stroke="#282215" strokeWidth="2" />
              <line x1="0" y1="300" x2="220" y2="300" stroke="#282215" strokeWidth="2" />
              {/* Subtle exterior moonlight/gold shaft */}
              <path
                d="M 10 430 L 210 430 L 180 60 Q 110 15 40 60 Z"
                fill="#D4AF37"
                fillOpacity={idx === 1 || idx === 2 ? 0.05 : 0.02}
              />
            </g>
          ))}

          {/* Wall Chalkboard / Blueprint Panels on Left & Right */}
          <rect x="60" y="180" width="260" height="170" fill="#0E0E10" stroke="#8C6A18" strokeWidth="1.5" opacity="0.7" />
          <path d="M 85 220 L 160 220 M 85 245 L 220 245 M 85 270 L 195 270" stroke="#D4AF37" strokeWidth="1.5" strokeOpacity="0.35" />
          <circle cx="265" cy="265" r="34" fill="none" stroke="#D4AF37" strokeWidth="1.2" strokeOpacity="0.3" strokeDasharray="4 4" />

          <rect x="1280" y="180" width="260" height="170" fill="#0E0E10" stroke="#8C6A18" strokeWidth="1.5" opacity="0.7" />
          <path d="M 1310 290 L 1360 240 L 1410 265 L 1475 210 L 1515 230" fill="none" stroke="#F5D76E" strokeWidth="2" strokeOpacity="0.4" />

          {/* Perspective Lab Floor */}
          <polygon points="0,630 1600,630 1600,900 0,900" fill="#0A0A0B" />
          <line x1="0" y1="630" x2="1600" y2="630" stroke="#D4AF37" strokeWidth="1.5" strokeOpacity="0.35" />
          {[-400, -150, 150, 450, 800, 1150, 1450, 1750, 2000].map((fx) => (
            <line
              key={fx}
              x1="800"
              y1="520"
              x2={fx}
              y2="900"
              stroke="#D4AF37"
              strokeWidth="1"
              strokeOpacity="0.12"
            />
          ))}
          <ellipse cx="800" cy="480" rx="520" ry="260" fill="url(#moto-gold-aura)" />
        </g>
      )}

      {backgroundId === 'faculty-studio' && (
        <g>
          <rect width="1600" height="900" fill="#09090B" />
          <rect width="1600" height="650" fill="url(#moto-crosshatch)" opacity="0.5" />

          {/* Curved seminar wall & glowing telemetry arcs */}
          <path d="M 0 120 Q 800 50 1600 120" fill="none" stroke="#D4AF37" strokeWidth="1.5" strokeOpacity="0.35" />
          <path d="M 0 560 Q 800 510 1600 560" fill="none" stroke="#8C6A18" strokeWidth="1.5" strokeOpacity="0.4" />

          {/* Architectural vertical pillars */}
          {[140, 420, 1180, 1460].map((px) => (
            <g key={px}>
              <rect x={px} y="0" width="38" height="630" fill="#121214" stroke="#2D2618" strokeWidth="1.5" />
              <line x1={px + 19} y1="0" x2={px + 19} y2="630" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.2" />
            </g>
          ))}

          {/* Large central glass projection frame */}
          <rect x="330" y="95" width="940" height="430" rx="4" fill="#0D0D0F" stroke="#D4AF37" strokeWidth="1.5" strokeOpacity="0.45" />
          <rect x="342" y="107" width="916" height="406" fill="url(#moto-halftone-fine)" opacity="0.3" />

          {/* Floor */}
          <rect x="0" y="625" width="1600" height="275" fill="#070708" />
          <ellipse cx="800" cy="460" rx="600" ry="280" fill="url(#moto-gold-aura)" />
        </g>
      )}

      {backgroundId === 'dean-office' && (
        <g>
          <rect width="1600" height="900" fill="#0A0908" />
          {/* Wood & obsidian architectural paneling */}
          {[0, 200, 400, 1200, 1400].map((x) => (
            <rect key={x} x={x} y="0" width="196" height="640" fill="#11100E" stroke="#2A2214" strokeWidth="1.5" />
          ))}

          {/* Panoramic Campus Window Center */}
          <rect x="460" y="60" width="680" height="460" fill="#0B0C10" stroke="#D4AF37" strokeWidth="2" strokeOpacity="0.5" />
          {/* Campus skyline silhouette outside window */}
          <path
            d="M 460 440 L 520 440 L 520 340 L 590 340 L 590 380 L 670 380 L 670 280 L 730 245 L 790 280 L 790 400 L 890 400 L 890 310 L 980 310 L 980 370 L 1060 370 L 1060 330 L 1140 330 L 1140 520 L 460 520 Z"
            fill="#171614"
          />
          {/* Window grid */}
          <line x1="800" y1="60" x2="800" y2="520" stroke="#3A301B" strokeWidth="3" />
          <line x1="460" y1="290" x2="1140" y2="290" stroke="#3A301B" strokeWidth="2" />

          {/* Floor */}
          <rect x="0" y="635" width="1600" height="265" fill="#070707" />
          <line x1="0" y1="635" x2="1600" y2="635" stroke="#D4AF37" strokeWidth="1.5" strokeOpacity="0.3" />
          <ellipse cx="800" cy="400" rx="500" ry="260" fill="url(#moto-gold-aura)" />
        </g>
      )}

      {backgroundId === 'campus-horizon' && (
        <g>
          <rect width="1600" height="900" fill="#080809" />
          {/* Rising golden horizon sun / emblem */}
          <circle cx="800" cy="420" r="240" fill="url(#moto-gold-aura)" />
          <circle cx="800" cy="420" r="140" fill="none" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.35" strokeDasharray="6 6" />
          <circle cx="800" cy="420" r="210" fill="none" stroke="#F5D76E" strokeWidth="0.8" strokeOpacity="0.22" />

          {/* Left: University Campus Towers; Right: Modern Tech Skyline */}
          <path
            d="M 0 640 L 0 430 L 95 430 L 95 360 L 160 320 L 225 360 L 225 460 L 340 460 L 340 390 L 450 390 L 450 510 L 580 510 L 580 640 Z"
            fill="#121215"
            stroke="#342C19"
            strokeWidth="1.5"
          />
          <path
            d="M 1020 640 L 1020 490 L 1110 490 L 1110 350 L 1220 350 L 1220 420 L 1310 420 L 1310 270 L 1430 270 L 1430 390 L 1520 390 L 1520 320 L 1600 320 L 1600 640 Z"
            fill="#121215"
            stroke="#342C19"
            strokeWidth="1.5"
          />

          {/* Connecting Bridge */}
          <path d="M 380 580 Q 800 470 1220 580" fill="none" stroke="#F5D76E" strokeWidth="2.5" strokeOpacity="0.65" />
          <path d="M 380 595 Q 800 488 1220 595" fill="none" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.35" />

          {/* Ground plane */}
          <rect x="0" y="635" width="1600" height="265" fill="#060607" />
          <rect x="0" y="635" width="1600" height="265" fill="url(#moto-halftone-fine)" opacity="0.25" />
        </g>
      )}

      {backgroundId === 'org-war-room' && (
        <g>
          <rect width="1600" height="900" fill="#07080A" />
          {/* High-rise floor-to-ceiling night glass skyline */}
          <rect x="80" y="50" width="1440" height="560" fill="#0B0C10" stroke="#2D2618" strokeWidth="2" />
          {/* City towers outside */}
          {[140, 260, 410, 560, 740, 920, 1080, 1230, 1360].map((bx, i) => {
            const h = 180 + ((i * 73) % 210);
            return (
              <g key={bx}>
                <rect x={bx} y={610 - h} width="85" height={h} fill="#121318" stroke="#1E1E24" strokeWidth="1" />
                <rect x={bx + 14} y={610 - h + 22} width="12" height="6" fill="#D4AF37" fillOpacity="0.3" />
                <rect x={bx + 42} y={610 - h + 44} width="18" height="6" fill="#F5D76E" fillOpacity="0.22" />
                <rect x={bx + 20} y={610 - h + 80} width="14" height="6" fill="#D4AF37" fillOpacity="0.25" />
              </g>
            );
          })}
          {/* Window structural ribs */}
          {[400, 800, 1200].map((mx) => (
            <line key={mx} x1={mx} y1="50" x2={mx} y2="610" stroke="#1E1B15" strokeWidth="5" />
          ))}
          <line x1="80" y1="340" x2="1520" y2="340" stroke="#1E1B15" strokeWidth="3" />

          {/* Sleek obsidian floor */}
          <rect x="0" y="610" width="1600" height="290" fill="#080809" />
          <line x1="0" y1="610" x2="1600" y2="610" stroke="#D4AF37" strokeWidth="1.5" strokeOpacity="0.3" />
          <ellipse cx="800" cy="430" rx="550" ry="260" fill="url(#moto-gold-aura)" />
        </g>
      )}

      {backgroundId === 'hiring-desk' && (
        <g>
          <rect width="1600" height="900" fill="#08080A" />
          <rect width="1600" height="630" fill="url(#moto-halftone-fine)" opacity="0.35" />

          {/* Split-screen architectural divider beam */}
          <line x1="800" y1="0" x2="800" y2="900" stroke="#D4AF37" strokeWidth="2" strokeOpacity="0.4" strokeDasharray="10 6" />
          {/* Left panel: dark slate office grid */}
          <rect x="60" y="80" width="680" height="460" fill="#0D0D0F" stroke="#2D281D" strokeWidth="1.5" />
          {/* Right panel: glowing builder terminal bay */}
          <rect x="860" y="80" width="680" height="460" fill="#0E0D0A" stroke="#D4AF37" strokeWidth="1.5" strokeOpacity="0.45" />

          {/* Floor */}
          <rect x="0" y="630" width="1600" height="270" fill="#060607" />
          <ellipse cx="1160" cy="360" rx="340" ry="240" fill="url(#moto-gold-aura)" />
        </g>
      )}

      {backgroundId === 'executive-boardroom' && (
        <g>
          <rect width="1600" height="900" fill="#09090A" />
          {/* Acoustic architectural wall slats */}
          {Array.from({ length: 24 }).map((_, i) => (
            <line
              key={i}
              x1={80 + i * 62}
              y1="40"
              x2={80 + i * 62}
              y2="620"
              stroke="#1B1914"
              strokeWidth="2"
            />
          ))}

          {/* Wide executive presentation wall */}
          <rect x="220" y="75" width="1160" height="460" fill="#0D0D0F" stroke="#D4AF37" strokeWidth="2" strokeOpacity="0.5" />
          <rect x="235" y="90" width="1130" height="430" fill="url(#moto-crosshatch)" opacity="0.35" />

          {/* Conference table silhouette in foreground */}
          <polygon points="180,760 1420,760 1560,900 40,900" fill="#111113" stroke="#D4AF37" strokeWidth="1.5" strokeOpacity="0.35" />
          <ellipse cx="800" cy="350" rx="520" ry="240" fill="url(#moto-gold-aura)" />
        </g>
      )}

      {backgroundId === 'connected-network' && (
        <g>
          <rect width="1600" height="900" fill="#070709" />
          <rect width="1600" height="900" fill="url(#moto-halftone-fine)" opacity="0.35" />

          {/* Panoramic architectural grid & golden orbital arcs */}
          <ellipse cx="800" cy="440" rx="640" ry="230" fill="none" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.25" />
          <ellipse cx="800" cy="440" rx="440" ry="155" fill="none" stroke="#F5D76E" strokeWidth="1.2" strokeOpacity="0.3" strokeDasharray="8 6" />
          <circle cx="800" cy="440" r="260" fill="url(#moto-gold-aura)" />

          {/* Network nodes */}
          {[
            [260, 320],
            [490, 220],
            [800, 180],
            [1110, 220],
            [1340, 320],
            [350, 560],
            [1250, 560],
          ].map(([cx, cy], idx) => (
            <g key={idx}>
              <line x1={cx} y1={cy} x2="800" y2="440" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.24" />
              <circle cx={cx} cy={cy} r="6" fill="#F5D76E" fillOpacity="0.7" />
              <circle cx={cx} cy={cy} r="14" fill="none" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.35" />
            </g>
          ))}

          {/* Horizon stage floor */}
          <rect x="0" y="640" width="1600" height="260" fill="#060607" />
          <line x1="0" y1="640" x2="1600" y2="640" stroke="#D4AF37" strokeWidth="1.5" strokeOpacity="0.4" />
        </g>
      )}
    </svg>
  );
};
