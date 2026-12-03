import { useId, type CSSProperties } from 'react';
import { useReducedMotion } from 'react-native-reanimated';

import { motion } from '@/theme';

type Props = {
  // Shows the sun when true, and the moon when false.
  sun: boolean;
  color: string;
  // The color behind the icon, which fills the bite that makes the crescent.
  background: string;
};

const stroke = 1.8;
const sunRadius = 4.5;
const moonRadius = 8;
const rays =
  'M12 2.5V5 M12 19V21.5 M2.5 12H5 M19 12H21.5 M5.3 5.3L7 7 M17 17L18.7 18.7 M5.3 18.7L7 17 M17 7L18.7 5.3';

// One drawing for both icons, so the change can morph. The body circle grows
// into the moon while a second circle slides in to bite out the crescent, and
// the rays turn and fade away. The bite is clipped to the body, so its outline
// draws the inner edge of the crescent.
export function ModeIcon({ sun, color, background }: Props) {
  const clipId = useId();
  const reducedMotion = useReducedMotion();
  const duration = reducedMotion ? 0 : motion.modeChange;
  const transition = (properties: string[]) =>
    properties.map((property) => `${property} ${duration}ms ease-in-out`).join(', ');

  const radius = sun ? sunRadius : moonRadius;
  const bite = sun ? { cx: 26, cy: -2 } : { cx: 18, cy: 7 };

  // Geometry is set as attributes, and again as CSS so browsers that animate
  // SVG geometry in CSS can transition it. Others change at once.
  const radiusStyle = { r: radius, transition: transition(['r']) } as CSSProperties;
  const clipStyle = { r: radius + stroke / 2, transition: transition(['r']) } as CSSProperties;
  const biteStyle = {
    cx: bite.cx,
    cy: bite.cy,
    transition: transition(['cx', 'cy']),
  } as CSSProperties;

  return (
    <svg width={18} height={18} viewBox="0 0 24 24" aria-hidden>
      <defs>
        <clipPath id={clipId}>
          <circle cx={12} cy={12} r={radius + stroke / 2} style={clipStyle} />
        </clipPath>
      </defs>
      <g
        style={{
          opacity: sun ? 1 : 0,
          transform: sun ? 'rotate(0deg) scale(1)' : 'rotate(-90deg) scale(0.5)',
          transformOrigin: '12px 12px',
          transformBox: 'view-box',
          transition: transition(['opacity', 'transform']),
        }}
      >
        <path d={rays} stroke={color} strokeWidth={stroke} strokeLinecap="round" />
      </g>
      <circle
        cx={12}
        cy={12}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={stroke}
        style={radiusStyle}
      />
      <circle
        cx={bite.cx}
        cy={bite.cy}
        r={6.5}
        fill={background}
        stroke={color}
        strokeWidth={stroke}
        clipPath={`url(#${clipId})`}
        style={biteStyle}
      />
    </svg>
  );
}
