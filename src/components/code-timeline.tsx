import { useState, type ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

import { useTheme } from '@/components/theme-provider';
import { fonts, type Palette } from '@/theme';

type Stage = {
  when: string;
  title: string;
  tint: keyof Palette;
  icon: (color: string) => ReactNode;
};

const stroke = 1.8;

const stages: Stage[] = [
  {
    when: 'Always',
    title: 'Hand coding',
    tint: 't1',
    icon: (color) => (
      <>
        <Rect x={3} y={6} width={18} height={12} rx={2.5} stroke={color} strokeWidth={stroke} />
        <Path
          d="M7 10h.01 M10.3 10h.01 M13.7 10h.01 M17 10h.01 M8 14h8"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
        />
      </>
    ),
  },
  {
    when: '~2021',
    title: 'Autocomplete',
    tint: 't3',
    icon: (color) => (
      <Path
        d="M12 3C12 8 16 12 21 12C16 12 12 16 12 21C12 16 8 12 3 12C8 12 12 8 12 3Z"
        stroke={color}
        strokeWidth={stroke}
        strokeLinejoin="round"
      />
    ),
  },
  {
    when: '2025',
    title: 'One careful agent',
    tint: 't2',
    icon: (color) => (
      <>
        <Rect x={4} y={8} width={16} height={11} rx={3} stroke={color} strokeWidth={stroke} />
        <Path
          d="M12 8V4.5 M9 12.5v1.5 M15 12.5v1.5 M2 12.5v2.5 M22 12.5v2.5"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
        />
      </>
    ),
  },
  {
    when: 'Early 2026',
    title: 'Many agents, locally',
    tint: 't4',
    icon: (color) => (
      <>
        <Circle cx={9} cy={8} r={3.5} stroke={color} strokeWidth={stroke} />
        <Path
          d="M2.5 20c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5 M16 4.8a3.5 3.5 0 0 1 0 6.4 M18 14c2.1.7 3.5 3 3.5 6"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
        />
      </>
    ),
  },
  {
    when: 'The future',
    title: 'Agentic infrastructure',
    tint: 't0',
    icon: (color) => (
      <>
        <Path
          d="M12 7.5L6.5 16 M12 7.5L17.5 16 M7.5 18.5h9"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
        />
        <Circle cx={12} cy={5} r={2.5} stroke={color} strokeWidth={stroke} />
        <Circle cx={5} cy={18.5} r={2.5} stroke={color} strokeWidth={stroke} />
        <Circle cx={19} cy={18.5} r={2.5} stroke={color} strokeWidth={stroke} />
      </>
    ),
  },
];

// How we write code, from hand coding to agentic infrastructure. The stages run
// straight down, joined by one line through the middle of the tiles.
export function CodeTimeline() {
  const { c, isDesktop } = useTheme();
  const [width, setWidth] = useState(0);

  const tile = isDesktop ? 64 : 52;
  const gap = isDesktop ? 36 : 28;
  const rowHeight = tile + gap;
  const height = stages.length * rowHeight - gap;
  const x = tile / 2;
  const lines = `M ${x} ${tile} V ${height - tile}`;

  return (
    <View
      role="list"
      aria-label="How we write code now"
      onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
      style={[styles.timeline, { height }]}
    >
      {width > 0 ? (
        <>
          <Svg width={width} height={height} style={styles.lines} aria-hidden>
            <Path d={lines} fill="none" stroke={c.edge} strokeWidth={1.2} />
          </Svg>
          {stages.map((stage, index) => (
            <View
              key={stage.title}
              role="listitem"
              style={[styles.row, { top: index * rowHeight, left: 0, right: 0, height: tile }]}
            >
              <View
                style={[
                  styles.tile,
                  {
                    width: tile,
                    height: tile,
                    borderRadius: tile * 0.3,
                    backgroundColor: c[stage.tint],
                    borderColor: c.edge,
                  },
                ]}
              >
                <Svg width={tile * 0.45} height={tile * 0.45} viewBox="0 0 24 24" fill="none">
                  {stage.icon(c.text)}
                </Svg>
              </View>
              <View style={styles.text}>
                <Text style={[styles.when, { fontSize: isDesktop ? 13 : 12, color: c.accent }]}>
                  {stage.when}
                </Text>
                <Text
                  style={[
                    styles.title,
                    {
                      fontSize: isDesktop ? 24 : 20,
                      lineHeight: isDesktop ? 28 : 24,
                      color: c.text,
                    },
                  ]}
                >
                  {stage.title}
                </Text>
              </View>
            </View>
          ))}
        </>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  timeline: {
    width: '100%',
    marginTop: 8,
  },
  lines: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  row: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  tile: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.2,
  },
  text: {
    flex: 1,
    gap: 2,
  },
  when: {
    fontFamily: fonts.bodyMedium,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
  title: {
    fontFamily: fonts.display,
  },
});
