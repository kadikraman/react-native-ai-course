import Svg, { G, Path, Rect, Text } from 'react-native-svg';

import { fonts, type Palette } from '@/theme';

import {
  Api,
  Automate,
  Build,
  Database,
  Design,
  Eyes,
  Future,
  Launch,
  Loop,
  Marketing,
  Platforms,
  Polish,
  Review,
  Share,
  Ship,
  Submit,
  Toolkit,
} from './illustration-drawings';

export type IllustrationName =
  | 'future'
  | 'toolkit'
  | 'build'
  | 'eyes'
  | 'api'
  | 'database'
  | 'platforms'
  | 'loop'
  | 'design'
  | 'share'
  | 'polish'
  | 'launch'
  | 'automate'
  | 'marketing'
  | 'review'
  | 'ship'
  | 'submit'
  | 'placeholder';

const drawings = {
  future: Future,
  toolkit: Toolkit,
  build: Build,
  eyes: Eyes,
  api: Api,
  database: Database,
  platforms: Platforms,
  loop: Loop,
  design: Design,
  share: Share,
  polish: Polish,
  launch: Launch,
  automate: Automate,
  marketing: Marketing,
  review: Review,
  ship: Ship,
  submit: Submit,
  placeholder: Placeholder,
};

type Props = {
  name: IllustrationName;
  label: string;
  c: Palette;
};

export function Illustration({ name, label, c }: Props) {
  const Drawing = drawings[name];
  return (
    <Svg viewBox="0 0 440 340" width="100%" height="100%" role="img" aria-label={label}>
      <Drawing c={c} />
    </Svg>
  );
}

// Stands in for a section illustration that is not drawn yet.
function Placeholder({ c }: { c: Palette }) {
  return (
    <G>
      <Rect
        x={60}
        y={50}
        width={320}
        height={240}
        rx={24}
        fill={c.surface}
        stroke={c.muted}
        strokeWidth={2}
        strokeDasharray="10 8"
      />
      <Path
        d="M84 74 L356 266 M356 74 L84 266"
        stroke={c.muted}
        strokeWidth={1.2}
        strokeDasharray="4 6"
      />
      <Rect x={130} y={148} width={180} height={44} rx={22} fill={c.bg} stroke={c.muted} />
      <Text
        x={220}
        y={176}
        textAnchor="middle"
        fontFamily={fonts.bodyMedium}
        fontSize={16}
        fill={c.muted}
      >
        Illustration to come
      </Text>
    </G>
  );
}
