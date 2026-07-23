import { useTheme } from '@mui/material/styles';

/**
 * A quiet, ambient botanical layer that sits behind all page content.
 * Uses soft blossoms + leaf sprigs, low opacity, gentle drift animation.
 * Palette and density change between light and dark mode.
 */
export default function FloralBackground() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const blossom = isDark ? '#7A3B57' : '#F8C8DC';
  const blossomAlt = isDark ? '#A9C09A' : '#D8CFE8';
  const leaf = isDark ? '#5E7654' : '#9CAF88';
  const bg = isDark ? '#241814' : '#FFF8F0';

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: -1,
        backgroundColor: bg,
        overflow: 'hidden',
        transition: 'background-color 0.4s ease',
      }}
    >
      <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <radialGradient id="vignette" cx="50%" cy="0%" r="80%">
            <stop offset="0%" stopColor={isDark ? '#3A241C' : '#FFFDFA'} stopOpacity="0.9" />
            <stop offset="100%" stopColor={bg} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#vignette)" />
      </svg>

      {/* Top-left spray */}
      <Sprig className="petal-drift-slow" style={{ top: '-40px', left: '-30px', opacity: isDark ? 0.22 : 0.5 }} blossom={blossom} leaf={leaf} scale={1.1} />
      {/* Top-right blossom cluster */}
      <BlossomCluster className="petal-drift" style={{ top: '4%', right: '-60px', opacity: isDark ? 0.18 : 0.4 }} blossom={blossomAlt} leaf={leaf} scale={1.3} />
      {/* Bottom-left cluster */}
      <BlossomCluster className="petal-drift-slow" style={{ bottom: '-50px', left: '6%', opacity: isDark ? 0.16 : 0.38 }} blossom={blossom} leaf={leaf} scale={1.2} />
      {/* Bottom-right sprig */}
      <Sprig className="petal-drift" style={{ bottom: '2%', right: '4%', opacity: isDark ? 0.16 : 0.35 }} blossom={blossomAlt} leaf={leaf} scale={0.9} />
      {/* Center-right faint single blossom, very subtle */}
      <SingleBlossom className="petal-drift-slow" style={{ top: '40%', right: '10%', opacity: isDark ? 0.08 : 0.18 }} blossom={blossom} scale={0.6} />
    </div>
  );
}

function Sprig({ style, blossom, leaf, scale = 1, className }) {
  return (
    <svg
      className={className}
      width={220 * scale}
      height={220 * scale}
      viewBox="0 0 220 220"
      style={{ position: 'absolute', ...style }}
    >
      <path d="M20 200 C 60 140, 60 90, 110 20" stroke={leaf} strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M45 160 C 30 150, 20 140, 15 125" stroke={leaf} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M70 120 C 90 112, 100 100, 100 85" stroke={leaf} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <ellipse cx="15" cy="122" rx="14" ry="7" fill={leaf} transform="rotate(-30 15 122)" />
      <ellipse cx="102" cy="83" rx="14" ry="7" fill={leaf} transform="rotate(35 102 83)" />
      <g transform="translate(108 18)">
        <Blossom fill={blossom} />
      </g>
    </svg>
  );
}

function BlossomCluster({ style, blossom, leaf, scale = 1, className }) {
  return (
    <svg
      className={className}
      width={260 * scale}
      height={260 * scale}
      viewBox="0 0 260 260"
      style={{ position: 'absolute', ...style }}
    >
      <path d="M30 230 C 70 190, 90 150, 80 100" stroke={leaf} strokeWidth="3" fill="none" strokeLinecap="round" />
      <ellipse cx="85" cy="150" rx="16" ry="8" fill={leaf} transform="rotate(-20 85 150)" />
      <g transform="translate(75 90)"><Blossom fill={blossom} /></g>
      <g transform="translate(140 60) scale(0.7)"><Blossom fill={blossom} /></g>
      <g transform="translate(30 60) scale(0.55)"><Blossom fill={blossom} /></g>
    </svg>
  );
}

function SingleBlossom({ style, blossom, scale = 1, className }) {
  return (
    <svg className={className} width={90 * scale} height={90 * scale} viewBox="0 0 90 90" style={{ position: 'absolute', ...style }}>
      <g transform="translate(10 10)"><Blossom fill={blossom} /></g>
    </svg>
  );
}

function Blossom({ fill }) {
  return (
    <g>
      <ellipse cx="0" cy="-13" rx="9" ry="13" fill={fill} transform="rotate(0)" />
      <ellipse cx="0" cy="-13" rx="9" ry="13" fill={fill} transform="rotate(72)" />
      <ellipse cx="0" cy="-13" rx="9" ry="13" fill={fill} transform="rotate(144)" />
      <ellipse cx="0" cy="-13" rx="9" ry="13" fill={fill} transform="rotate(216)" />
      <ellipse cx="0" cy="-13" rx="9" ry="13" fill={fill} transform="rotate(288)" />
      <circle cx="0" cy="0" r="5" fill="#D4AF37" opacity="0.85" />
    </g>
  );
}
