import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { useTheme } from '@/components/theme-provider';

import { ringCenter } from './step';

// How far down the gap each end keeps its vertical direction, as a share of the
// height. Higher values make a stronger S curve.
const bend = 0.6;

type Props = {
  // The number of the step above.
  from: number;
  // The number of the step below, or null for the finish badge.
  to: number | null;
  // True when the step above is done, which fills the dot.
  done: boolean;
};

// A gentle S curve from the number ring of one step to the number ring of the next.
export function JourneyNode({ from, to, done }: Props) {
  const { c, l, isDesktop } = useTheme();
  const [width, setWidth] = useState(0);
  const height = l.nodeHeight;
  const x1 = ringCenter(from, width, l, isDesktop);
  const x2 = to === null ? l.finishArt / 2 : ringCenter(to, width, l, isDesktop);

  return (
    <View
      onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
      style={{ height }}
      aria-hidden
    >
      {width > 0 ? (
        <>
          <Svg width={width} height={height} style={styles.lines}>
            <Path
              d={`M ${x1} 0 C ${x1} ${height * bend} ${x2} ${height * (1 - bend)} ${x2} ${height}`}
              fill="none"
              stroke={c.text}
              strokeWidth={1.2}
            />
          </Svg>
          <View
            style={[
              styles.dot,
              {
                left: (x1 + x2) / 2 - 5,
                top: height / 2 - 5,
                backgroundColor: done ? c.accent : c.bg,
                borderColor: c.accent,
              },
            ]}
          />
        </>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  lines: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  dot: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 1.5,
  },
});
