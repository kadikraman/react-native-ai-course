import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

import { useTheme } from '@/components/theme-provider';
import { fonts, type Palette } from '@/theme';

const stroke = 1.8;

type Role = {
  model: string;
  title: string;
  description: string;
  tint: keyof Palette;
  icon: (color: string) => ReactNode;
};

const main: Role = {
  model: 'Claude Opus',
  title: 'The main session',
  description:
    'Where I talk to the agent. It plans, hands out the work, checks it and puts it together.',
  tint: 't4',
  icon: (color) => (
    <Path
      d="M4 5.5h16a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5H10l-4.5 3.5V17.5H4A1.5 1.5 0 0 1 2.5 16V7A1.5 1.5 0 0 1 4 5.5Z"
      stroke={color}
      strokeWidth={stroke}
      strokeLinejoin="round"
    />
  ),
};

// The models the main session hands work to, from the delegation table in my setup.
const helpers: Role[] = [
  {
    model: 'Claude Haiku',
    title: 'Search',
    description: 'Quick, read-only searches across my repos',
    tint: 't1',
    icon: (color) => (
      <>
        <Circle cx={10.5} cy={10.5} r={6} stroke={color} strokeWidth={stroke} />
        <Path d="M15 15l5.5 5.5" stroke={color} strokeWidth={stroke} strokeLinecap="round" />
      </>
    ),
  },
  {
    model: 'Claude Sonnet',
    title: 'Edit',
    description: 'Routine edits from a clear plan, like a known fix or a rename',
    tint: 't2',
    icon: (color) => (
      <Path
        d="M4 20l1-4.5L15.5 5a2.1 2.1 0 0 1 3 3L8 18.5 4 20Z M13.5 7l3.5 3.5"
        stroke={color}
        strokeWidth={stroke}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    ),
  },
  {
    model: 'Claude Fable',
    title: 'Advise',
    description:
      "The hard stuff, like a tricky design or a bug with an unknown cause. It doesn't edit the code",
    tint: 't5',
    icon: (color) => (
      <Path
        d="M9 18h6 M10 21h4 M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.9V16h5v-.2c0-.8.4-1.5 1-1.9A6 6 0 0 0 12 3Z"
        stroke={color}
        strokeWidth={stroke}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    ),
  },
  {
    model: 'Codex, GPT-6.2 Astra',
    title: 'Review',
    description: 'Reviews a change or a plan, so a second model family checks the work',
    tint: 't6',
    icon: (color) => (
      <>
        <Path
          d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"
          stroke={color}
          strokeWidth={stroke}
          strokeLinejoin="round"
        />
        <Circle cx={12} cy={12} r={3} stroke={color} strokeWidth={stroke} />
      </>
    ),
  },
  {
    model: 'Codex, GPT-6.2 Sol',
    title: 'Work in parallel',
    description: "Runs a separate task in its own copy of the repo, next to Claude's work",
    tint: 't6',
    icon: (color) => (
      <>
        <Rect x={3} y={4} width={7.5} height={16} rx={2} stroke={color} strokeWidth={stroke} />
        <Rect x={13.5} y={4} width={7.5} height={16} rx={2} stroke={color} strokeWidth={stroke} />
      </>
    ),
  },
];

// The main session at the top, with a branch to each model it hands work to.
export function ModelRoles() {
  const { c, isDesktop } = useTheme();
  const tile = isDesktop ? 56 : 48;
  const small = isDesktop ? 44 : 40;
  const spine = tile / 2;
  const indent = tile + (isDesktop ? 24 : 16);
  const rowPad = isDesktop ? 10 : 8;
  const line = { backgroundColor: c.edge };

  return (
    <View style={styles.diagram}>
      <View style={[styles.row, { gap: isDesktop ? 16 : 12, paddingBottom: rowPad }]}>
        <View
          aria-hidden
          style={[styles.vertical, line, { left: spine - 0.6, top: tile, bottom: 0 }]}
        />
        <Tile role={main} size={tile} />
        <Copy role={main} />
      </View>

      <View role="list" aria-label="The models the main session hands work to">
        {helpers.map((role, index) => {
          const center = rowPad + small / 2;
          const last = index === helpers.length - 1;
          return (
            <View
              key={role.title}
              role="listitem"
              style={[
                styles.row,
                { paddingLeft: indent, paddingVertical: rowPad, gap: isDesktop ? 16 : 12 },
              ]}
            >
              <View
                aria-hidden
                style={[
                  styles.vertical,
                  line,
                  last ? { height: center } : { bottom: 0 },
                  { left: spine - 0.6, top: 0 },
                ]}
              />
              <View
                aria-hidden
                style={[
                  styles.branch,
                  line,
                  { left: spine, top: center - 0.6, width: indent - spine },
                ]}
              />
              <Tile role={role} size={small} />
              <Copy role={role} small />
            </View>
          );
        })}
      </View>
    </View>
  );
}

function Tile({ role, size }: { role: Role; size: number }) {
  const { c } = useTheme();
  return (
    <View
      style={[
        styles.tile,
        {
          width: size,
          height: size,
          borderRadius: size * 0.3,
          backgroundColor: c[role.tint],
          borderColor: c.edge,
        },
      ]}
    >
      <Svg width={size * 0.48} height={size * 0.48} viewBox="0 0 24 24" fill="none">
        {role.icon(c.text)}
      </Svg>
    </View>
  );
}

function Copy({ role, small }: { role: Role; small?: boolean }) {
  const { c, isDesktop } = useTheme();
  const size = small ? (isDesktop ? 20 : 18) : isDesktop ? 24 : 20;
  return (
    <View style={styles.copy}>
      <Text style={[styles.model, { color: c.accent }]}>{role.model}</Text>
      <Text style={[styles.title, { fontSize: size, lineHeight: size * 1.15, color: c.text }]}>
        {role.title}
      </Text>
      <Text style={[styles.description, { color: c.muted }]}>{role.description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  diagram: {
    width: '100%',
    marginTop: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  vertical: {
    position: 'absolute',
    width: 1.2,
  },
  branch: {
    position: 'absolute',
    height: 1.2,
  },
  tile: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.2,
  },
  copy: {
    flex: 1,
    gap: 2,
  },
  model: {
    fontFamily: fonts.bodyMedium,
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
  title: {
    fontFamily: fonts.display,
  },
  description: {
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 20,
  },
});
