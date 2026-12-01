import React from 'react';
import type { MangaEffectConfig } from '../../types';

interface MangaEffectsProps {
  effects: MangaEffectConfig;
}

/**
 * Layer 5: Manga visual effects — radial speed lines, impact starbursts,
 * halftone overlays, golden data threads, and scene dimmers for product zoom.
 */
export const MangaEffects: React.FC<MangaEffectsProps> = ({ effects }) => {
  const intensity = effects.speedLinesIntensity ?? 0.32;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 5,
      }}
      aria-hidden="true"
    >
      {/* Subtle halftone overlay */}
      {effects.halftone !== false && (
        <div
          className="manga-halftone-dark"
          style={{
            position: 'absolute',
            inset: 0,
            opacity: 0.65,
          }}
        />
      )}

      {/* Radial Manga Speed Lines */}
      {effects.speedLines && (
        <svg
          viewBox="0 0 1600 900"
          preserveAspectRatio="xMidYMid slice"
          className="manga-speed-lines-layer"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            opacity: intensity,
          }}
        >
          <g transform="translate(800, 450)">
            {Array.from({ length: 48 }).map((_, i) => {
              const angle = (i * 360) / 48;
              const inner = 310 + (i % 4) * 55;
              const outer = 980;
              return (
                <line
                  key={i}
                  x1={Math.cos((angle * Math.PI) / 180) * inner}
                  y1={Math.sin((angle * Math.PI) / 180) * inner}
                  x2={Math.cos((angle * Math.PI) / 180) * outer}
                  y2={Math.sin((angle * Math.PI) / 180) * outer}
                  stroke={i % 3 === 0 ? '#F5D76E' : '#F4EFE3'}
                  strokeWidth={i % 4 === 0 ? 2.2 : 1.1}
                  strokeOpacity={i % 3 === 0 ? 0.5 : 0.25}
                />
              );
            })}
          </g>
        </svg>
      )}

      {/* Golden Data Threads */}
      {effects.goldThreads && (
        <svg
          viewBox="0 0 1600 900"
          preserveAspectRatio="xMidYMid slice"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.55 }}
        >
          <path
            d="M 80 720 Q 420 420 800 460 T 1520 260"
            fill="none"
            stroke="#F5D76E"
            strokeWidth="1.5"
            strokeDasharray="6 8"
          />
          <path
            d="M 120 240 Q 520 560 800 460 T 1480 680"
            fill="none"
            stroke="#D4AF37"
            strokeWidth="1.2"
            strokeDasharray="4 10"
          />
        </svg>
      )}

      {/* Impact Frame Burst Badge */}
      {effects.impactBurst && (
        <div
          style={{
            position: 'absolute',
            left: `${effects.impactBurst.x}%`,
            top: `${effects.impactBurst.y}%`,
            transform: 'translate(-50%, -50%)',
            zIndex: 8,
          }}
        >
          <div
            style={{
              background: 'rgba(12, 12, 12, 0.94)',
              border: '1.5px solid var(--gold-bright)',
              padding: '6px 14px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              fontWeight: 700,
              letterSpacing: '0.16em',
              color: 'var(--gold-bright)',
              boxShadow: '0 0 24px rgba(245, 215, 110, 0.35)',
              clipPath: 'var(--panel-bevel-sm)',
              whiteSpace: 'nowrap',
            }}
          >
            {effects.impactBurst.label || 'SIGNAL // VERIFIED'}
          </div>
        </div>
      )}

      {/* Scene Dimmer Overlay when zooming into Product UI */}
      {typeof effects.dimScene === 'number' && effects.dimScene > 0 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `rgba(6, 6, 8, ${effects.dimScene})`,
            transition: 'background 0.45s ease',
          }}
        />
      )}

      {/* Cinematic Vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at 50% 48%, transparent 48%, rgba(5, 5, 6, 0.78) 100%)',
        }}
      />
    </div>
  );
};
