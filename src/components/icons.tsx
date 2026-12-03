import Svg, { Circle, Path, Rect } from 'react-native-svg';

import type { Palette } from '@/theme';

export function ArrowIcon({ color, width = 32 }: { color: string; width?: number }) {
  return (
    <Svg width={width} height={width / 2} viewBox="0 0 32 16" aria-hidden>
      <Path
        d="M1 8 H29 M22 2 L29 8 L22 14"
        fill="none"
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function BackIcon({ color, width = 20 }: { color: string; width?: number }) {
  return (
    <Svg width={width} height={16} viewBox="0 0 32 16" aria-hidden>
      <Path
        d="M31 8 H3 M10 2 L3 8 L10 14"
        fill="none"
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function MoonIcon({ color }: { color: string }) {
  return (
    <Svg width={18} height={18} viewBox="0 0 24 24" aria-hidden>
      <Path
        d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"
        fill="none"
        stroke={color}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function SunIcon({ color }: { color: string }) {
  return (
    <Svg width={18} height={18} viewBox="0 0 24 24" aria-hidden>
      <Circle cx={12} cy={12} r={4.5} fill="none" stroke={color} strokeWidth={1.8} />
      <Path
        d="M12 2.5V5 M12 19V21.5 M2.5 12H5 M19 12H21.5 M5.3 5.3L7 7 M17 17L18.7 18.7 M5.3 18.7L7 17 M17 7L18.7 5.3"
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function FinishBadge({ c, size }: { c: Palette; size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120" aria-hidden>
      <Circle cx={60} cy={60} r={56} fill={c.t0} />
      <Circle cx={60} cy={60} r={34} fill={c.accent} />
      <Path
        d="M46 60 L56 70 L75 50"
        fill="none"
        stroke={c.obj}
        strokeWidth={5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function CopyIcon({ color, size = 16 }: { color: string; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <Rect
        x={8}
        y={8}
        width={12}
        height={12}
        rx={3}
        fill="none"
        stroke={color}
        strokeWidth={1.8}
      />
      <Path
        d="M16 8 V6 A2 2 0 0 0 14 4 H6 A2 2 0 0 0 4 6 V14 A2 2 0 0 0 6 16 H8"
        fill="none"
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function CheckIcon({ color, size = 16 }: { color: string; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <Path
        d="M5 12.5 L10 17.5 L19 7"
        fill="none"
        stroke={color}
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function RingIcon({ color, size = 20 }: { color: string; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <Circle cx={12} cy={12} r={9} fill="none" stroke={color} strokeWidth={1.8} />
    </Svg>
  );
}

export function CheckDisc({ c, size = 24 }: { c: Palette; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <Circle cx={12} cy={12} r={12} fill={c.accent} />
      <Path
        d="M7 12.5 L10.5 16 L17 8.5"
        fill="none"
        stroke={c.bg}
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function BookIcon({ c, size = 28 }: { c: Palette; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 28 28" aria-hidden>
      <Path
        d="M5 6 C9 4 12 5 14 7 C16 5 19 4 23 6 V22 C19 20 16 21 14 23 C12 21 9 20 5 22 Z"
        fill={c.obj}
        stroke={c.text}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
      <Path d="M14 7 V23" stroke={c.text} strokeWidth={1.6} />
    </Svg>
  );
}

export function FlagIcon({ c, size = 36 }: { c: Palette; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 28 28" aria-hidden>
      <Path d="M7 25 V4" stroke={c.text} strokeWidth={2} strokeLinecap="round" />
      <Path
        d="M7 5 H21 L17.5 10 L21 15 H7 Z"
        fill={c.accent}
        stroke={c.text}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function PencilIcon({ color, size = 16 }: { color: string; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <Path
        d="M4 20 L5 15 L15.5 4.5 A2.1 2.1 0 0 1 18.5 4.5 L19.5 5.5 A2.1 2.1 0 0 1 19.5 8.5 L9 19 Z"
        fill="none"
        stroke={color}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
      <Path d="M14 6 L18 10" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
    </Svg>
  );
}

export function CommitIcon({ color, size = 14 }: { color: string; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <Circle cx={12} cy={12} r={4} fill="none" stroke={color} strokeWidth={2} />
      <Path d="M2 12 H8 M16 12 H22" stroke={color} strokeWidth={2} strokeLinecap="round" />
    </Svg>
  );
}

export function ExternalIcon({ color, size = 10 }: { color: string; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 12 12" aria-hidden>
      <Path
        d="M3 9 L9 3 M4.5 3 H9 V7.5"
        fill="none"
        stroke={color}
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
