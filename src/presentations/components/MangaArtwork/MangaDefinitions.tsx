import React from 'react';

/**
 * Shared SVG definitions for halftone screentones, ink crosshatching,
 * natural cel-shaded manga skin tones, hair tones, fabric tones, and gold rim lighting.
 * Uses consistent `#moto-*` IDs referenced across all character and prop layers.
 */
export const MangaDefinitions: React.FC = () => {
  return (
    <svg
      width="0"
      height="0"
      style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }}
      aria-hidden="true"
    >
      <defs>
        {/* Fine manga halftone dot screentone */}
        <pattern id="moto-halftone-fine" width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.05" fill="#F4EFE3" fillOpacity="0.12" />
          <circle cx="6" cy="6" r="0.8" fill="#D4AF37" fillOpacity="0.08" />
        </pattern>

        {/* Bold manga shadow halftone */}
        <pattern id="moto-halftone-shadow" width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.6" fill="#050505" fillOpacity="0.7" />
          <circle cx="8" cy="8" r="1.2" fill="#050505" fillOpacity="0.5" />
        </pattern>

        {/* Diagonal manga ink crosshatch */}
        <pattern
          id="moto-crosshatch"
          width="8"
          height="8"
          patternTransform="rotate(35 0 0)"
          patternUnits="userSpaceOnUse"
        >
          <line x1="0" y1="0" x2="0" y2="8" stroke="#F4EFE3" strokeWidth="0.6" strokeOpacity="0.14" />
          <line x1="4" y1="0" x2="4" y2="8" stroke="#D4AF37" strokeWidth="0.5" strokeOpacity="0.08" />
        </pattern>

        {/* Artifura Gold Gradient */}
        <linearGradient id="moto-gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF2B2" />
          <stop offset="35%" stopColor="#F5D76E" />
          <stop offset="70%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#8C6A18" />
        </linearGradient>

        {/* Soft Gold Glow Radial */}
        <radialGradient id="moto-gold-aura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F5D76E" stopOpacity="0.38" />
          <stop offset="50%" stopColor="#D4AF37" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#080808" stopOpacity="0" />
        </radialGradient>

        {/* Natural Warm Manga Skin Tones */}
        <linearGradient id="moto-skin-warm" x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#F6D5B8" />
          <stop offset="55%" stopColor="#E6B894" />
          <stop offset="100%" stopColor="#C88E67" />
        </linearGradient>

        <linearGradient id="moto-skin-light" x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#FCE3CE" />
          <stop offset="55%" stopColor="#EFC4A4" />
          <stop offset="100%" stopColor="#CF9A76" />
        </linearGradient>

        <linearGradient id="moto-skin-tan" x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#DFAD84" />
          <stop offset="58%" stopColor="#C68E64" />
          <stop offset="100%" stopColor="#9A6440" />
        </linearGradient>

        {/* Clothing Fabric Gradients */}
        <linearGradient id="moto-cloth-navy" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B5374" />
          <stop offset="55%" stopColor="#263852" />
          <stop offset="100%" stopColor="#162133" />
        </linearGradient>

        <linearGradient id="moto-cloth-slate" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#465C6E" />
          <stop offset="55%" stopColor="#2F404F" />
          <stop offset="100%" stopColor="#1D2833" />
        </linearGradient>

        <linearGradient id="moto-cloth-burgundy" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7C3440" />
          <stop offset="55%" stopColor="#59222B" />
          <stop offset="100%" stopColor="#381319" />
        </linearGradient>

        <linearGradient id="moto-cloth-emerald" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2E5B4F" />
          <stop offset="55%" stopColor="#1E4037" />
          <stop offset="100%" stopColor="#122722" />
        </linearGradient>

        <linearGradient id="moto-cloth-olive" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#56634A" />
          <stop offset="55%" stopColor="#3C4733" />
          <stop offset="100%" stopColor="#242C1F" />
        </linearGradient>

        <linearGradient id="moto-cloth-charcoal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#454750" />
          <stop offset="55%" stopColor="#2B2D34" />
          <stop offset="100%" stopColor="#1A1B20" />
        </linearGradient>

        <linearGradient id="moto-cloth-cream" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F4EFE3" />
          <stop offset="65%" stopColor="#DFD8C8" />
          <stop offset="100%" stopColor="#BEB5A2" />
        </linearGradient>

        <linearGradient id="moto-cloth-denim" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2C3C52" />
          <stop offset="60%" stopColor="#1F2B3B" />
          <stop offset="100%" stopColor="#131B26" />
        </linearGradient>

        {/* Hair Gradients */}
        <linearGradient id="moto-hair-darkbrown" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#463228" />
          <stop offset="55%" stopColor="#2A1D17" />
          <stop offset="100%" stopColor="#160F0C" />
        </linearGradient>

        <linearGradient id="moto-hair-silver" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8E929B" />
          <stop offset="45%" stopColor="#4A4E58" />
          <stop offset="100%" stopColor="#24262C" />
        </linearGradient>

        <linearGradient id="moto-hair-inkblack" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#353844" />
          <stop offset="55%" stopColor="#1D1F27" />
          <stop offset="100%" stopColor="#101116" />
        </linearGradient>

        {/* Screen / Hologram Glow */}
        <linearGradient id="moto-screen-glow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1D190E" />
          <stop offset="100%" stopColor="#0D0C0A" />
        </linearGradient>
      </defs>
    </svg>
  );
};
