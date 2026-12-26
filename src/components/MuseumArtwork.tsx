import React from 'react';
import type { ArtworkTheme } from '../types/museum';

interface MuseumArtworkProps {
  theme: ArtworkTheme;
  accentColor?: string;
  label?: string;
  sublabel?: string;
  catalogNumber?: string;
  height?: number;
  variant?: 'card' | 'banner';
}

const THEME_PALETTES: Record<ArtworkTheme, { bg1: string; bg2: string; stroke: string; glow: string }> = {
  oscilloscope: { bg1: '#07130f', bg2: '#0b1e19', stroke: '#3de0a1', glow: '#1ea874' },
  'arcade-neon': { bg1: '#0b0c1e', bg2: '#1b1132', stroke: '#4f8bff', glow: '#c855ff' },
  'pixel-famicom': { bg1: '#180d12', bg2: '#111626', stroke: '#e85d52', glow: '#d9a45b' },
  'sixteen-bit': { bg1: '#0d1428', bg2: '#191432', stroke: '#5aa2ff', glow: '#9b7bff' },
  'lowpoly-3d': { bg1: '#0b101d', bg2: '#16203a', stroke: '#6aa4ff', glow: '#8b6cff' },
  'western-frontier': { bg1: '#1b0d0c', bg2: '#2d1510', stroke: '#d45b47', glow: '#e2a354' },
  'metropolis-noir': { bg1: '#0b0e15', bg2: '#181e2c', stroke: '#9aa8c7', glow: '#d45b47' },
  'vice-sunset': { bg1: '#1c0f24', bg2: '#29142b', stroke: '#f071a8', glow: '#f5a65b' },
  'gothic-souls': { bg1: '#110f12', bg2: '#1e1918', stroke: '#d9a45b', glow: '#8e6c45' },
  'cyber-dystopia': { bg1: '#0a121b', bg2: '#1c1224', stroke: '#44d7e8', glow: '#d94d7a' },
  'scifi-citadel': { bg1: '#09121e', bg2: '#112238', stroke: '#4f8bff', glow: '#53d6c9' },
  'fantasy-realm': { bg1: '#0d1522', bg2: '#162436', stroke: '#7ec4a8', glow: '#d9a45b' },
  'indie-poetic': { bg1: '#161124', bg2: '#251a2e', stroke: '#e59a72', glow: '#9b7bff' },
  'hardware-blueprint': { bg1: '#08101c', bg2: '#101d32', stroke: '#4f8bff', glow: '#7898c8' },
  'museum-classic': { bg1: '#0d1018', bg2: '#171d2c', stroke: '#d9a45b', glow: '#4f8bff' },
};

export const MuseumArtwork: React.FC<MuseumArtworkProps> = ({
  theme,
  accentColor,
  label,
  sublabel,
  catalogNumber,
  height = 148,
  variant = 'card',
}) => {
  const palette = THEME_PALETTES[theme] ?? THEME_PALETTES['museum-classic'];
  const stroke = accentColor || palette.stroke;
  const uid = React.useId().replace(/:/g, '');

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: `${height}px`,
        overflow: 'hidden',
        background: `linear-gradient(135deg, ${palette.bg1} 0%, ${palette.bg2} 100%)`,
        borderBottom: variant === 'card' ? '1px solid rgba(255,255,255,0.06)' : undefined,
        borderRadius: variant === 'banner' ? '16px' : undefined,
        border: variant === 'banner' ? '1px solid rgba(255,255,255,0.09)' : undefined,
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 640 240"
        preserveAspectRatio="xMidYMid slice"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      >
        <defs>
          <radialGradient id={`g-${uid}`} cx="78%" cy="32%" r="65%">
            <stop offset="0%" stopColor={palette.glow} stopOpacity="0.34" />
            <stop offset="60%" stopColor={stroke} stopOpacity="0.08" />
            <stop offset="100%" stopColor={palette.bg1} stopOpacity="0" />
          </radialGradient>
          <pattern id={`grid-${uid}`} width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
          </pattern>
        </defs>

        <rect width="640" height="240" fill={`url(#grid-${uid})`} />
        <rect width="640" height="240" fill={`url(#g-${uid})`} />

        {/* Theme-specific curatorial geometric plate */}
        {theme === 'oscilloscope' && (
          <g fill="none" stroke={stroke} strokeOpacity="0.55">
            <circle cx="480" cy="120" r="78" strokeWidth="1.2" strokeDasharray="4 4" />
            <path d="M 40 130 Q 160 40 280 130 T 520 110 T 620 120" strokeWidth="2" />
            <line x1="20" y1="120" x2="620" y2="120" strokeOpacity="0.2" />
          </g>
        )}

        {(theme === 'arcade-neon' || theme === 'vice-sunset') && (
          <g fill="none" stroke={stroke} strokeOpacity="0.5">
            <circle cx="490" cy="96" r="56" strokeWidth="1.5" />
            <line x1="420" y1="110" x2="560" y2="110" strokeWidth="2" />
            <line x1="430" y1="126" x2="550" y2="126" strokeWidth="2" />
            <path d="M 0 220 L 240 140 L 640 140" strokeOpacity="0.32" />
            <path d="M 120 240 L 310 140 M 280 240 L 400 140 M 440 240 L 490 140" strokeOpacity="0.24" />
          </g>
        )}

        {(theme === 'pixel-famicom' || theme === 'sixteen-bit') && (
          <g fill={stroke} fillOpacity="0.16" stroke={stroke} strokeOpacity="0.45">
            <rect x="430" y="44" width="32" height="32" />
            <rect x="462" y="44" width="32" height="32" fillOpacity="0.3" />
            <rect x="494" y="44" width="32" height="32" />
            <rect x="462" y="76" width="32" height="32" />
            <rect x="494" y="76" width="32" height="32" fillOpacity="0.26" />
            <rect x="526" y="76" width="32" height="32" />
            <rect x="430" y="108" width="128" height="16" fillOpacity="0.1" />
          </g>
        )}

        {(theme === 'lowpoly-3d' || theme === 'scifi-citadel' || theme === 'hardware-blueprint') && (
          <g fill="none" stroke={stroke} strokeOpacity="0.5" strokeWidth="1.2">
            <polygon points="485,36 565,86 535,176 435,176 405,86" />
            <polygon points="485,36 485,126 565,86" strokeOpacity="0.35" />
            <polygon points="485,36 485,126 405,86" strokeOpacity="0.35" />
            <line x1="485" y1="126" x2="535" y2="176" strokeOpacity="0.35" />
            <line x1="485" y1="126" x2="435" y2="176" strokeOpacity="0.35" />
          </g>
        )}

        {(theme === 'western-frontier' || theme === 'metropolis-noir') && (
          <g>
            <circle cx="500" cy="96" r="52" fill={palette.glow} fillOpacity="0.22" />
            <path
              d="M 0 185 L 90 150 L 170 172 L 260 132 L 350 165 L 440 120 L 540 156 L 640 138 L 640 240 L 0 240 Z"
              fill={palette.bg1}
              fillOpacity="0.72"
            />
            <line x1="0" y1="185" x2="640" y2="185" stroke={stroke} strokeOpacity="0.32" />
          </g>
        )}

        {(theme === 'gothic-souls' || theme === 'fantasy-realm' || theme === 'indie-poetic' || theme === 'museum-classic' || theme === 'cyber-dystopia') && (
          <g fill="none" stroke={stroke} strokeOpacity="0.45">
            <circle cx="495" cy="118" r="70" strokeWidth="1.2" />
            <circle cx="495" cy="118" r="46" strokeWidth="1" strokeDasharray="3 5" />
            <circle cx="465" cy="118" r="46" strokeWidth="0.9" strokeOpacity="0.28" />
            <line x1="495" y1="28" x2="495" y2="208" strokeOpacity="0.22" />
          </g>
        )}
      </svg>

      {/* Archival Plate Metadata Overlay */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: variant === 'banner' ? '18px 22px' : '12px 14px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          {catalogNumber ? (
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.68rem',
                letterSpacing: '0.12em',
                color: '#e8edf7',
                background: 'rgba(8, 10, 16, 0.72)',
                border: '1px solid rgba(255,255,255,0.12)',
                padding: '3px 8px',
                borderRadius: '6px',
              }}
            >
              {catalogNumber}
            </span>
          ) : (
            <span />
          )}
          {sublabel && (
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.68rem',
                color: 'rgba(236, 239, 247, 0.78)',
                background: 'rgba(8, 10, 16, 0.62)',
                padding: '3px 8px',
                borderRadius: '6px',
              }}
            >
              {sublabel}
            </span>
          )}
        </div>

        {label && (
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: variant === 'banner' ? '1.35rem' : '1.05rem',
              fontWeight: 600,
              color: '#f2f5fc',
              textShadow: '0 2px 14px rgba(0,0,0,0.65)',
              maxWidth: '78%',
            }}
          >
            {label}
          </div>
        )}
      </div>
    </div>
  );
};
