import React from 'react';
import type { CharacterId, CharacterPose } from '../../types';

interface CharacterProps {
  id: CharacterId;
  pose: CharacterPose;
  facing?: 'left' | 'right';
  highlight?: boolean;
  isSpeaking?: boolean;
}

interface CharacterPalette {
  skinFill: string;
  skinShadow: string;
  skinHighlight: string;
  hairFill: string;
  hairShadow: string;
  hairHighlight: string;
  irisColor: string;
  jacketFill: string;
  jacketShadow: string;
  shirtFill: string;
  shirtShadow: string;
  tieOrTrim: string;
  pantsFill: string;
  pantsShadow: string;
  shoeFill: string;
  lineColor: string;
  accentColor: string;
  hasGlasses?: boolean;
  hasBeard?: boolean;
  hasBindi?: boolean;
  hairStyle: 'spiky-youth' | 'academic-parted' | 'silver-swept' | 'bob-layer' | 'styled-crop' | 'exec-part';
}

const CHARACTER_PALETTES: Record<CharacterId, CharacterPalette> = {
  // Aarav — Student Builder: warm honey-tan skin, dark brown messy manga hair, navy hoodie/varsity jacket over cream tee, dark denim, gold pin
  aarav: {
    skinFill: 'url(#moto-skin-warm)',
    skinShadow: '#BA7E5A',
    skinHighlight: '#F7D2B8',
    hairFill: 'url(#moto-hair-darkbrown)',
    hairShadow: '#1E1410',
    hairHighlight: '#7A5440',
    irisColor: '#4A3121',
    jacketFill: 'url(#moto-cloth-navy)',
    jacketShadow: '#162438',
    shirtFill: 'url(#moto-cloth-cream)',
    shirtShadow: '#D6CCBC',
    tieOrTrim: '#E2BC4B',
    pantsFill: 'url(#moto-cloth-denim)',
    pantsShadow: '#141B29',
    shoeFill: '#242934',
    lineColor: '#121216',
    accentColor: '#E8C55A',
    hairStyle: 'spiky-youth',
  },
  // Prof. Sen — Faculty Mentor: medium-warm skin, peppered charcoal hair, warm olive-slate blazer, crisp off-white shirt, burgundy tie
  'prof-sen': {
    skinFill: 'url(#moto-skin-tan)',
    skinShadow: '#9B6546',
    skinHighlight: '#E7B594',
    hairFill: 'url(#moto-hair-inkblack)',
    hairShadow: '#111216',
    hairHighlight: '#626875',
    irisColor: '#2E231D',
    jacketFill: 'url(#moto-cloth-olive)',
    jacketShadow: '#1C2922',
    shirtFill: 'url(#moto-cloth-cream)',
    shirtShadow: '#D1C8B8',
    tieOrTrim: '#7D2938',
    pantsFill: 'url(#moto-cloth-charcoal)',
    pantsShadow: '#14151A',
    shoeFill: '#1B1615',
    lineColor: '#111115',
    accentColor: '#D4AF37',
    hasGlasses: true,
    hasBeard: true,
    hairStyle: 'academic-parted',
  },
  // Dean Rao — Institution Leader: rich warm-tan skin, silver-streaked swept hair, burgundy/gold executive suit, ivory shirt
  'dean-rao': {
    skinFill: 'url(#moto-skin-tan)',
    skinShadow: '#986143',
    skinHighlight: '#E9B99A',
    hairFill: 'url(#moto-hair-silver)',
    hairShadow: '#494E59',
    hairHighlight: '#D4D9E2',
    irisColor: '#2F2620',
    jacketFill: 'url(#moto-cloth-burgundy)',
    jacketShadow: '#2F111A',
    shirtFill: 'url(#moto-cloth-cream)',
    shirtShadow: '#D4CAB8',
    tieOrTrim: '#D4AF37',
    pantsFill: 'url(#moto-cloth-charcoal)',
    pantsShadow: '#121318',
    shoeFill: '#181414',
    lineColor: '#121014',
    accentColor: '#F5D76E',
    hasGlasses: true,
    hairStyle: 'silver-swept',
  },
  // Maya — Operations Lead: fair-warm skin, layered chestnut-dark bob, emerald blazer over cream silk top, charcoal tailored trousers
  maya: {
    skinFill: 'url(#moto-skin-light)',
    skinShadow: '#C89274',
    skinHighlight: '#FBE0CF',
    hairFill: 'url(#moto-hair-darkbrown)',
    hairShadow: '#191212',
    hairHighlight: '#855745',
    irisColor: '#3B2C24',
    jacketFill: 'url(#moto-cloth-emerald)',
    jacketShadow: '#122923',
    shirtFill: 'url(#moto-cloth-cream)',
    shirtShadow: '#DDD3C4',
    tieOrTrim: '#D4AF37',
    pantsFill: 'url(#moto-cloth-charcoal)',
    pantsShadow: '#14161D',
    shoeFill: '#22181B',
    lineColor: '#141216',
    accentColor: '#E6C256',
    hasBindi: true,
    hairStyle: 'bob-layer',
  },
  // Karan — Systems Admin: warm-tan skin, ink-black styled crop, slate-blue utility blazer over slate tee, dark denim trousers
  karan: {
    skinFill: 'url(#moto-skin-warm)',
    skinShadow: '#B47956',
    skinHighlight: '#F2CCB3',
    hairFill: 'url(#moto-hair-inkblack)',
    hairShadow: '#0D0E12',
    hairHighlight: '#505B72',
    irisColor: '#2A2420',
    jacketFill: 'url(#moto-cloth-slate)',
    jacketShadow: '#192233',
    shirtFill: '#2C3442',
    shirtShadow: '#1A2029',
    tieOrTrim: '#63D4A2',
    pantsFill: 'url(#moto-cloth-denim)',
    pantsShadow: '#131924',
    shoeFill: '#1E222B',
    lineColor: '#101218',
    accentColor: '#D4AF37',
    hasGlasses: true,
    hairStyle: 'styled-crop',
  },
  // Rohan — Program Director: medium-warm skin, crisp side-parted dark hair, tailored charcoal executive coat, cream shirt, gold tie
  rohan: {
    skinFill: 'url(#moto-skin-warm)',
    skinShadow: '#AF724F',
    skinHighlight: '#EFC6AA',
    hairFill: 'url(#moto-hair-inkblack)',
    hairShadow: '#101116',
    hairHighlight: '#575B66',
    irisColor: '#2B221D',
    jacketFill: 'url(#moto-cloth-charcoal)',
    jacketShadow: '#121318',
    shirtFill: 'url(#moto-cloth-cream)',
    shirtShadow: '#D5CBB8',
    tieOrTrim: '#C99B32',
    pantsFill: '#1C1E26',
    pantsShadow: '#0F1016',
    shoeFill: '#171313',
    lineColor: '#101014',
    accentColor: '#F2CF66',
    hairStyle: 'exec-part',
  },
};

export const MangaCharacter: React.FC<CharacterProps> = ({
  id,
  pose,
  facing = 'right',
  highlight = false,
  isSpeaking = false,
}) => {
  const palette = CHARACTER_PALETTES[id];
  const flip = facing === 'left' ? 'translate(220, 0) scale(-1, 1)' : undefined;

  const isFrustrated = pose === 'frustrated';
  const isHappy = pose === 'inspired' || pose === 'approving' || pose === 'confident' || pose === 'handshake';
  const isFocused = pose === 'typing' || pose === 'observing' || pose === 'thinking';

  const browTilt = isFrustrated ? 3.5 : isHappy ? -2 : isFocused ? 1.5 : 0;

  const renderMouth = () => {
    if (isSpeaking) {
      // Open expressive speaking mouth with subtle tongue/inner shade
      return (
        <g>
          <path
            d="M 103 77 Q 112 75 120 77 Q 119 85 111.5 85.5 Q 104 85 103 77 Z"
            fill="#4A1F23"
            stroke={palette.lineColor}
            strokeWidth="1.4"
          />
          <path d="M 106 83 Q 111.5 80.5 117 83 Q 111.5 85 106 83 Z" fill="#C46A6E" />
          <path d="M 105 77.6 Q 111.5 78.6 118 77.6" stroke="#F6EFEA" strokeWidth="1.5" fill="none" />
        </g>
      );
    }
    if (isFrustrated) {
      return (
        <path
          d="M 103 82 Q 111 76 119 82"
          fill="none"
          stroke={palette.lineColor}
          strokeWidth="2"
          strokeLinecap="round"
        />
      );
    }
    if (isHappy) {
      return (
        <g>
          <path
            d="M 102 77 Q 111 85 121 77"
            fill="#5C272B"
            stroke={palette.lineColor}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path d="M 104 77.5 Q 111 81 119 77.5" fill="#F8F3EC" />
        </g>
      );
    }
    if (isFocused) {
      return (
        <path
          d="M 105 79 Q 111 79.8 117 78.8"
          fill="none"
          stroke={palette.lineColor}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      );
    }
    return (
      <path
        d="M 104 78 Q 111.5 81.5 119 78"
        fill="none"
        stroke={palette.lineColor}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    );
  };

  const renderHairBack = () => {
    switch (palette.hairStyle) {
      case 'bob-layer':
        return (
          <g>
            <path
              d="M 73 42 C 67 62, 69 92, 82 104 L 140 104 C 151 90, 152 60, 145 42 C 138 20, 82 20, 73 42 Z"
              fill={palette.hairShadow}
              stroke={palette.lineColor}
              strokeWidth="2.1"
            />
          </g>
        );
      case 'silver-swept':
        return (
          <path
            d="M 75 44 C 74 20, 142 18, 144 45 C 145 58, 141 68, 138 72 L 82 72 C 77 65, 75 55, 75 44 Z"
            fill={palette.hairShadow}
            stroke={palette.lineColor}
            strokeWidth="2"
          />
        );
      default:
        return (
          <path
            d="M 76 44 C 74 20, 142 20, 142 46 L 138 66 L 80 66 Z"
            fill={palette.hairShadow}
            stroke={palette.lineColor}
            strokeWidth="1.8"
          />
        );
    }
  };

  const renderHairFront = () => {
    switch (palette.hairStyle) {
      case 'spiky-youth':
        return (
          <g>
            <path
              d="M 76 54 C 72 34, 83 18, 108 16 C 128 15, 144 26, 144 48 L 141 58 L 134 44 L 128 53 L 122 39 L 111 54 L 104 39 L 94 52 L 89 41 L 78 56 Z"
              fill={palette.hairFill}
              stroke={palette.lineColor}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            {/* Manga hair sheen & strand highlights */}
            <path
              d="M 88 28 Q 108 21 128 29"
              fill="none"
              stroke={palette.hairHighlight}
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.72"
            />
            <path d="M 96 32 L 99 42 M 115 29 L 113 43 M 129 33 L 131 43" stroke={palette.hairShadow} strokeWidth="1.4" opacity="0.65" />
          </g>
        );
      case 'academic-parted':
        return (
          <g>
            <path
              d="M 76 54 C 75 30, 90 17, 112 18 C 134 19, 144 34, 143 53 L 138 44 C 127 36, 114 35, 102 42 L 88 37 L 80 54 Z"
              fill={palette.hairFill}
              stroke={palette.lineColor}
              strokeWidth="2.1"
            />
            {/* Subtle silver temple streak */}
            <path d="M 78 50 Q 81 40 86 35" stroke="#9EA6B5" strokeWidth="2.4" strokeLinecap="round" fill="none" />
            <path d="M 95 27 Q 114 23 130 30" stroke={palette.hairHighlight} strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.6" />
          </g>
        );
      case 'silver-swept':
        return (
          <g>
            <path
              d="M 76 54 C 74 28, 92 16, 113 17 C 135 18, 145 33, 143 54 L 137 41 C 126 32, 106 31, 90 38 L 81 53 Z"
              fill={palette.hairFill}
              stroke={palette.lineColor}
              strokeWidth="2.1"
            />
            <path d="M 88 28 Q 112 21 132 30" stroke={palette.hairHighlight} strokeWidth="2.8" strokeLinecap="round" fill="none" opacity="0.85" />
            <path d="M 96 34 Q 114 29 128 35" stroke={palette.hairShadow} strokeWidth="1.3" fill="none" opacity="0.55" />
          </g>
        );
      case 'bob-layer':
        return (
          <g>
            <path
              d="M 73 56 C 72 25, 92 16, 112 16 C 134 16, 148 30, 146 60 C 145 78, 141 94, 134 102 L 134 62 C 131 44, 121 37, 109 37 C 96 37, 86 45, 83 62 L 82 100 C 75 90, 73 73, 73 56 Z"
              fill={palette.hairFill}
              stroke={palette.lineColor}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            {/* Side-swept bangs */}
            <path
              d="M 83 41 Q 103 31 125 41 Q 111 47 93 47 Z"
              fill={palette.hairFill}
              stroke={palette.lineColor}
              strokeWidth="1.6"
            />
            <path d="M 88 26 Q 112 20 132 28" stroke={palette.hairHighlight} strokeWidth="3.2" strokeLinecap="round" fill="none" opacity="0.72" />
            <path d="M 77 70 Q 76 84 80 94" stroke={palette.hairHighlight} strokeWidth="1.8" strokeLinecap="round" fill="none" opacity="0.45" />
          </g>
        );
      case 'styled-crop':
        return (
          <g>
            <path
              d="M 76 52 C 74 30, 88 18, 111 17 C 132 16, 144 29, 143 52 L 137 42 L 128 45 L 121 34 L 107 43 L 96 35 L 84 44 Z"
              fill={palette.hairFill}
              stroke={palette.lineColor}
              strokeWidth="2.1"
              strokeLinejoin="round"
            />
            <path d="M 90 26 Q 110 20 128 28" stroke={palette.hairHighlight} strokeWidth="2.6" strokeLinecap="round" fill="none" opacity="0.65" />
          </g>
        );
      case 'exec-part':
      default:
        return (
          <g>
            <path
              d="M 76 53 C 75 28, 92 17, 112 17 C 134 17, 144 32, 143 53 L 138 41 C 127 33, 107 32, 92 40 L 82 46 Z"
              fill={palette.hairFill}
              stroke={palette.lineColor}
              strokeWidth="2.1"
            />
            <path d="M 89 27 Q 112 21 131 29" stroke={palette.hairHighlight} strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.65" />
          </g>
        );
    }
  };

  const renderArmPose = (side: 'left' | 'right') => {
    const baseX = side === 'left' ? 66 : 154;
    const baseY = 122;

    if (pose === 'typing') {
      const handX = side === 'left' ? 88 : 132;
      return (
        <g>
          <path
            d={`M ${baseX} ${baseY} Q ${side === 'left' ? 48 : 170} 152 ${handX} 166`}
            fill="none"
            stroke={palette.jacketFill}
            strokeWidth="19"
            strokeLinecap="round"
          />
          <path
            d={`M ${baseX} ${baseY} Q ${side === 'left' ? 48 : 170} 152 ${handX} 166`}
            fill="none"
            stroke={palette.lineColor}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* Cuff */}
          <circle cx={handX} cy={166} r="6.5" fill={palette.skinFill} stroke={palette.lineColor} strokeWidth="1.8" />
        </g>
      );
    }

    if (pose === 'frustrated' && side === 'right') {
      return (
        <g>
          <path
            d={`M ${baseX} ${baseY} Q 176 98 143 72`}
            fill="none"
            stroke={palette.jacketFill}
            strokeWidth="18"
            strokeLinecap="round"
          />
          <path
            d={`M ${baseX} ${baseY} Q 176 98 143 72`}
            fill="none"
            stroke={palette.lineColor}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="141" cy="70" r="6.5" fill={palette.skinFill} stroke={palette.lineColor} strokeWidth="1.8" />
        </g>
      );
    }

    if (pose === 'thinking' && side === 'right') {
      return (
        <g>
          <path
            d={`M ${baseX} ${baseY} Q 172 132 126 88`}
            fill="none"
            stroke={palette.jacketFill}
            strokeWidth="18"
            strokeLinecap="round"
          />
          <path
            d={`M ${baseX} ${baseY} Q 172 132 126 88`}
            fill="none"
            stroke={palette.lineColor}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="123" cy="87" r="6.5" fill={palette.skinFill} stroke={palette.lineColor} strokeWidth="1.8" />
        </g>
      );
    }

    if ((pose === 'presenting' || pose === 'pointing' || isSpeaking) && side === 'right') {
      const tipX = pose === 'pointing' ? 196 : isSpeaking ? 184 : 188;
      const tipY = pose === 'pointing' ? 108 : isSpeaking ? 116 : 102;
      return (
        <g>
          <path
            d={`M ${baseX} ${baseY} Q 174 128 ${tipX} ${tipY}`}
            fill="none"
            stroke={palette.jacketFill}
            strokeWidth="18"
            strokeLinecap="round"
          />
          <path
            d={`M ${baseX} ${baseY} Q 174 128 ${tipX} ${tipY}`}
            fill="none"
            stroke={palette.lineColor}
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* White shirt cuff edge */}
          <circle cx={tipX - 5} cy={tipY + 2} r="4.5" fill={palette.shirtFill} stroke={palette.lineColor} strokeWidth="1.3" />
          {/* Expressive open/pointing hand */}
          <ellipse cx={tipX} cy={tipY} rx="7.5" ry="6" fill={palette.skinFill} stroke={palette.lineColor} strokeWidth="1.8" />
          {pose === 'pointing' && (
            <line
              x1={tipX + 4}
              y1={tipY - 1}
              x2={tipX + 14}
              y2={tipY - 3}
              stroke={palette.skinFill}
              strokeWidth="4.2"
              strokeLinecap="round"
            />
          )}
        </g>
      );
    }

    if (pose === 'inspired' && side === 'right') {
      return (
        <g>
          <path
            d={`M ${baseX} ${baseY} Q 178 96 168 62`}
            fill="none"
            stroke={palette.jacketFill}
            strokeWidth="18"
            strokeLinecap="round"
          />
          <path
            d={`M ${baseX} ${baseY} Q 178 96 168 62`}
            fill="none"
            stroke={palette.lineColor}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="168" cy="59" r="6.8" fill={palette.skinFill} stroke={palette.lineColor} strokeWidth="1.8" />
        </g>
      );
    }

    if (pose === 'handshake' && side === 'right') {
      return (
        <g>
          <path
            d={`M ${baseX} ${baseY} Q 172 140 194 134`}
            fill="none"
            stroke={palette.jacketFill}
            strokeWidth="18"
            strokeLinecap="round"
          />
          <path
            d={`M ${baseX} ${baseY} Q 172 140 194 134`}
            fill="none"
            stroke={palette.lineColor}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <ellipse cx="196" cy="134" rx="7.5" ry="5.5" fill={palette.skinFill} stroke={palette.lineColor} strokeWidth="1.8" />
        </g>
      );
    }

    // Natural relaxed arm with subtle bend and articulated hand
    const outX = side === 'left' ? 50 : 170;
    return (
      <g>
        <path
          d={`M ${baseX} ${baseY} Q ${side === 'left' ? 49 : 171} 150 ${outX} 182`}
          fill="none"
          stroke={palette.jacketFill}
          strokeWidth="18"
          strokeLinecap="round"
        />
        <path
          d={`M ${baseX} ${baseY} Q ${side === 'left' ? 49 : 171} 150 ${outX} 182`}
          fill="none"
          stroke={palette.lineColor}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx={outX} cy={185} r="6.5" fill={palette.skinFill} stroke={palette.lineColor} strokeWidth="1.8" />
      </g>
    );
  };

  return (
    <svg
      viewBox="0 0 220 340"
      width="100%"
      height="100%"
      style={{ overflow: 'visible', display: 'block' }}
      aria-label={id}
    >
      <g transform={flip}>
        {/* Ground contact shadow + subtle active speaker aura */}
        <ellipse
          cx="110"
          cy="327"
          rx={isSpeaking || highlight ? 58 : 48}
          ry="8.5"
          fill={isSpeaking || highlight ? 'rgba(212, 175, 55, 0.24)' : 'rgba(0, 0, 0, 0.5)'}
        />
        {(highlight || isSpeaking) && (
          <ellipse
            cx="110"
            cy="150"
            rx="84"
            ry="132"
            fill="url(#moto-gold-aura)"
            opacity={isSpeaking ? 0.42 : 0.26}
          />
        )}

        {/* Legs, trousers & shoes */}
        <g>
          {/* Left leg */}
          <path
            d="M 80 218 L 76 312 L 99 312 L 106 232 Z"
            fill={palette.pantsFill}
            stroke={palette.lineColor}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path d="M 84 226 L 83 305" stroke={palette.pantsShadow} strokeWidth="3" opacity="0.65" />
          {/* Right leg */}
          <path
            d="M 114 232 L 121 312 L 144 312 L 140 218 Z"
            fill={palette.pantsFill}
            stroke={palette.lineColor}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path d="M 135 226 L 137 305" stroke={palette.pantsShadow} strokeWidth="3" opacity="0.65" />
          {/* Belt */}
          <rect x="77" y="213" width="66" height="8" rx="2" fill="#18171B" stroke={palette.lineColor} strokeWidth="1.6" />
          <rect x="105" y="212" width="11" height="10" rx="1.5" fill={palette.accentColor} stroke={palette.lineColor} strokeWidth="1.2" />
          {/* Shoes */}
          <path
            d="M 73 311 Q 87 308 100 311 L 101 323 Q 85 326 68 323 Q 66 315 73 311 Z"
            fill={palette.shoeFill}
            stroke={palette.lineColor}
            strokeWidth="2"
          />
          <path
            d="M 120 311 Q 134 308 147 311 Q 154 315 152 323 Q 135 326 119 323 Z"
            fill={palette.shoeFill}
            stroke={palette.lineColor}
            strokeWidth="2"
          />
        </g>

        {/* Arms behind/beside torso */}
        {renderArmPose('left')}
        {renderArmPose('right')}

        {/* Torso / Blazer / Jacket with collar, lapels, tie/trim & fabric folds */}
        <g>
          {/* Inner shirt V */}
          <path
            d="M 82 110 L 138 110 L 141 215 L 79 215 Z"
            fill={palette.shirtFill}
            stroke={palette.lineColor}
            strokeWidth="2"
          />
          {/* Shirt chest shadow fold */}
          <path d="M 96 122 Q 110 132 124 122 L 122 184 L 98 184 Z" fill={palette.shirtShadow} opacity="0.45" />

          {/* Tie or scarf/lanyard accent */}
          {id !== 'aarav' && (
            <path
              d="M 106 113 L 114 113 L 116 123 L 113 176 L 110 183 L 107 176 L 104 123 Z"
              fill={palette.tieOrTrim}
              stroke={palette.lineColor}
              strokeWidth="1.4"
            />
          )}

          {/* Outer Jacket / Coat Left & Right panels */}
          <path
            d="M 64 118 Q 74 108 94 108 L 104 162 L 103 218 L 72 218 Q 66 170 64 118 Z"
            fill={palette.jacketFill}
            stroke={palette.lineColor}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path
            d="M 156 118 Q 146 108 126 108 L 116 162 L 117 218 L 148 218 Q 154 170 156 118 Z"
            fill={palette.jacketFill}
            stroke={palette.lineColor}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />

          {/* Jacket cel-shading & fabric folds */}
          <path d="M 69 128 Q 74 168 78 212" stroke={palette.jacketShadow} strokeWidth="5" opacity="0.55" fill="none" />
          <path d="M 151 128 Q 146 168 142 212" stroke={palette.jacketShadow} strokeWidth="5" opacity="0.55" fill="none" />
          <path d="M 88 112 L 102 158 M 132 112 L 118 158" stroke={palette.lineColor} strokeWidth="1.8" />
          {/* Lapels */}
          <path d="M 87 109 L 103 139 L 94 147 L 80 124 Z" fill={palette.jacketShadow} stroke={palette.lineColor} strokeWidth="1.5" />
          <path d="M 133 109 L 117 139 L 126 147 L 140 124 Z" fill={palette.jacketShadow} stroke={palette.lineColor} strokeWidth="1.5" />

          {/* Gold MOTO lapel pin / crest badge */}
          <circle cx="131" cy="141" r="4" fill={palette.accentColor} stroke={palette.lineColor} strokeWidth="1.2" />
          <circle cx="131" cy="141" r="1.4" fill="#FFF4C2" />

          {/* Pocket & button details */}
          <line x1="125" y1="184" x2="141" y2="184" stroke={palette.lineColor} strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="109" cy="188" r="2.2" fill={palette.accentColor} />
          <circle cx="109" cy="202" r="2.2" fill={palette.accentColor} />
        </g>

        {/* Neck & Shirt Collar */}
        <g>
          <path d="M 97 86 L 123 86 L 125 113 L 95 113 Z" fill={palette.skinFill} stroke={palette.lineColor} strokeWidth="2" />
          {/* Jawline cast shadow on neck */}
          <path d="M 97 88 Q 110 100 123 88 L 123 99 Q 110 104 97 99 Z" fill={palette.skinShadow} opacity="0.65" />
          {/* Crisp Shirt Collar */}
          <path d="M 92 106 L 108 119 L 97 125 L 87 111 Z" fill={palette.shirtFill} stroke={palette.lineColor} strokeWidth="1.6" />
          <path d="M 128 106 L 112 119 L 123 125 L 133 111 Z" fill={palette.shirtFill} stroke={palette.lineColor} strokeWidth="1.6" />
        </g>

        {/* Hair back layer */}
        {renderHairBack()}

        {/* Ears */}
        <g>
          <ellipse cx="78" cy="63" rx="5.5" ry="9" fill={palette.skinFill} stroke={palette.lineColor} strokeWidth="1.9" />
          <path d="M 77 59 Q 79 63 77 67" stroke={palette.skinShadow} strokeWidth="1.5" fill="none" />
          <ellipse cx="142" cy="63" rx="5.5" ry="9" fill={palette.skinFill} stroke={palette.lineColor} strokeWidth="1.9" />
          <path d="M 143 59 Q 141 63 143 67" stroke={palette.skinShadow} strokeWidth="1.5" fill="none" />
        </g>

        {/* Head / Manga Facial Structure */}
        <g>
          <path
            d="M 80 42 C 80 24, 140 24, 140 42 L 140 67 C 139 81, 123 93, 110 94 C 97 93, 81 81, 80 67 Z"
            fill={palette.skinFill}
            stroke={palette.lineColor}
            strokeWidth="2.2"
          />
          {/* Subtle cheekbone & jaw cel shadow */}
          <path
            d="M 82 68 C 85 80, 97 90, 110 92 C 98 86, 89 78, 85 65 Z"
            fill={palette.skinShadow}
            opacity="0.32"
          />
          <path
            d="M 138 67 C 135 80, 123 90, 111 92 C 122 86, 131 78, 135 64 Z"
            fill={palette.skinShadow}
            opacity="0.28"
          />
          {/* Warm blush / skin life */}
          <ellipse cx="92" cy="68" rx="6" ry="3" fill="#E68A73" opacity="0.22" />
          <ellipse cx="129" cy="68" rx="6" ry="3" fill="#E68A73" opacity="0.22" />

          {/* Detailed Manga Eyes: white sclera, coloured iris, dark pupil, dual catchlights */}
          <g>
            {/* Left eye */}
            <path d="M 90 57 Q 98 52 105 56 Q 99 63 90 59 Z" fill="#FAFAFA" stroke={palette.lineColor} strokeWidth="1.6" />
            <circle cx="98" cy="57.5" r="3.6" fill={palette.irisColor} />
            <circle cx="98.3" cy="57.8" r="1.9" fill="#0B0B0E" />
            <circle cx="96.8" cy="56" r="1.15" fill="#FFFFFF" />
            <circle cx="99.6" cy="59" r="0.6" fill="#FFFFFF" />
            <path d="M 89 56 Q 97.5 51 106 55.5" fill="none" stroke={palette.lineColor} strokeWidth="2.2" strokeLinecap="round" />

            {/* Right eye */}
            <path d="M 115 56 Q 123 52 131 57 Q 124 63 115 59 Z" fill="#FAFAFA" stroke={palette.lineColor} strokeWidth="1.6" />
            <circle cx="122.5" cy="57.5" r="3.6" fill={palette.irisColor} />
            <circle cx="122.8" cy="57.8" r="1.9" fill="#0B0B0E" />
            <circle cx="121.2" cy="56" r="1.15" fill="#FFFFFF" />
            <circle cx="124" cy="59" r="0.6" fill="#FFFFFF" />
            <path d="M 114 55.5 Q 122.5 51 131.5 56" fill="none" stroke={palette.lineColor} strokeWidth="2.2" strokeLinecap="round" />
          </g>

          {/* Eyebrows with expression tilt */}
          <path
            d={`M 89 ${50 - browTilt * 0.4} Q 97 ${47 + browTilt} 106 ${49.5 + browTilt * 0.5}`}
            fill="none"
            stroke={palette.hairShadow}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d={`M 115 ${49.5 + browTilt * 0.5} Q 123 ${47 + browTilt} 132 ${50 - browTilt * 0.4}`}
            fill="none"
            stroke={palette.hairShadow}
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          {/* Optional Bindi (Maya) */}
          {palette.hasBindi && <circle cx="110" cy="48.5" r="1.7" fill="#9E2A3B" />}

          {/* Nose with subtle cel shadow */}
          <path d="M 111 59 L 113 68 L 109.5 69.5" fill="none" stroke={palette.lineColor} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 109 69 L 112.5 69.5" stroke={palette.skinShadow} strokeWidth="1.6" strokeLinecap="round" />

          {/* Mouth */}
          {renderMouth()}

          {/* Neat Beard for Prof. Sen */}
          {palette.hasBeard && (
            <path
              d="M 85 74 Q 90 93 110 95 Q 130 93 135 74 Q 128 86 110 87 Q 92 86 85 74 Z"
              fill={palette.hairFill}
              opacity="0.88"
              stroke={palette.lineColor}
              strokeWidth="1.2"
            />
          )}

          {/* Crisp Glasses */}
          {palette.hasGlasses && (
            <g stroke={palette.accentColor} strokeWidth="1.9" fill="rgba(255,255,255,0.06)">
              <rect x="86" y="51" width="21" height="12.5" rx="3" />
              <rect x="113.5" y="51" width="21" height="12.5" rx="3" />
              <line x1="107" y1="56.5" x2="113.5" y2="56.5" />
              {/* Lens glare */}
              <line x1="89" y1="60" x2="94" y2="54" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" />
              <line x1="116" y1="60" x2="121" y2="54" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" />
            </g>
          )}
        </g>

        {/* Hair front layer */}
        {renderHairFront()}

        {/* Frustration sweat drop */}
        {isFrustrated && (
          <path
            d="M 135 42 Q 139 48 135 53 Q 131 48 135 42 Z"
            fill="#8ED4FF"
            stroke={palette.lineColor}
            strokeWidth="1.2"
          />
        )}
      </g>
    </svg>
  );
};
