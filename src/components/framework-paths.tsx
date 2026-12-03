import { useState, type ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";
import Svg, { Circle, Path, Rect } from "react-native-svg";

import { Tile, dash, icons, platforms } from "@/components/expo-stack";
import { useTheme } from "@/components/theme-provider";
import { fonts, type Palette } from "@/theme";

const lineWidth = 1.2;
const labelHeight = 22;
const labelWidth = 150;
// The diagram stays narrow on a wide page, so the lines stay short.
const maxWidth = 520;

type Node = {
  label: string;
  tint: keyof Palette;
  icon: string;
  href?: string;
  dashed?: boolean;
};

const services: Node = {
  label: "Expo Services",
  tint: "t5",
  icon: "cloud",
  href: "https://docs.expo.dev/eas/",
};
// One path per column, top to bottom. Only React Native has a second step.
const paths: Node[][] = [
  [
    {
      label: "React Native",
      tint: "t4",
      icon: "atom",
      href: "https://reactnative.dev/",
    },
    {
      label: "Expo SDK",
      tint: "t6",
      icon: "cube",
      href: "https://docs.expo.dev/versions/latest/",
    },
  ],
  [
    {
      label: "Exact",
      tint: "t1",
      icon: "target",
      href: "https://github.com/expo/exact",
    },
  ],
  [{ label: "Still to come", tint: "bg", icon: "question", dashed: true }],
];

function curve(x1: number, y1: number, x2: number, y2: number) {
  const middle = (y1 + y2) / 2;
  return `M ${x1} ${y1} C ${x1} ${middle} ${x2} ${middle} ${x2} ${y2}`;
}

// Three ways from the platforms to Expo Services: React Native with the Expo
// SDK, Exact, and frameworks still to come. Each part is a small tile.
export function FrameworkPaths() {
  const { c, isDesktop } = useTheme();
  const [width, setWidth] = useState(0);
  const tile = isDesktop ? 48 : 40;
  const gap = isDesktop ? 32 : 26;
  const node = tile + labelHeight;

  const rows = [0];
  rows.push(rows[0] + node + gap * 2);
  rows.push(rows[1] + node + gap);
  rows.push(rows[2] + node + gap);
  const height = rows[3] + node;

  const drawing = Math.min(width, maxWidth);
  const left = (width - drawing) / 2;
  const columns = [1, 3, 5].map((sixth) => left + (drawing * sixth) / 6);
  const middle = columns[1];
  const join = rows[0] + node + gap;

  const lines: { d: string; dashed?: boolean }[] = [];
  platforms.forEach((platform, index) => {
    lines.push({
      d: curve(columns[index], rows[0] + node, middle, join),
      dashed: platform.outOfTree,
    });
  });
  paths.forEach((path, index) => {
    const x = columns[index];
    const future = path[0].dashed;
    lines.push({ d: curve(middle, join, x, rows[1]), dashed: future });
    let bottom = rows[1] + node;
    path.slice(1).forEach((_, step) => {
      lines.push({ d: `M ${x} ${bottom} V ${rows[step + 2]}` });
      bottom = rows[step + 2] + node;
    });
    lines.push({ d: curve(x, bottom, middle, rows[3]), dashed: future });
  });

  const place = (x: number, y: number) => ({
    left: x - labelWidth / 2,
    top: y,
  });

  return (
    <View
      role="list"
      aria-label="Three paths from iOS, Android and the web to Expo Services: React Native with the Expo SDK, Exact, and frameworks still to come"
      style={[styles.diagram, { height }]}
      onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
    >
      {width > 0 ? (
        <>
          <Svg
            width={width}
            height={height}
            style={StyleSheet.absoluteFill}
            aria-hidden
          >
            {lines.map((line, index) => (
              <Path
                key={index}
                d={line.d}
                fill="none"
                stroke={c.edge}
                strokeWidth={lineWidth}
                strokeDasharray={line.dashed ? dash : undefined}
              />
            ))}
            <Circle cx={middle} cy={join} r={3} fill={c.edge} />
          </Svg>
          {platforms.map((platform, index) => (
            <Labelled
              key={platform.label}
              label={platform.label}
              style={place(columns[index], rows[0])}
            >
              <Tile
                tile={tile}
                tint={platform.tint}
                icon={platform.icon}
                dashed={platform.outOfTree}
                name={platform.label}
              />
            </Labelled>
          ))}
          {paths.map((path, index) =>
            path.map((item, step) => (
              <Labelled
                key={item.label}
                label={item.label}
                muted={item.dashed}
                style={place(columns[index], rows[step + 1])}
              >
                <NodeTile node={item} tile={tile} />
              </Labelled>
            )),
          )}
          <Labelled label={services.label} style={place(middle, rows[3])}>
            <NodeTile node={services} tile={tile} />
          </Labelled>
        </>
      ) : null}
    </View>
  );
}

function NodeTile({ node, tile }: { node: Node; tile: number }) {
  if (node.href) {
    return (
      <Tile
        tile={tile}
        tint={node.tint}
        icon={node.icon}
        dashed={node.dashed}
        href={node.href}
        name={node.label}
      />
    );
  }
  return <FutureTile tile={tile} />;
}

// The tile for frameworks still to come: a dashed square with no link.
function FutureTile({ tile }: { tile: number }) {
  const { c } = useTheme();
  return (
    <View style={[styles.future, { width: tile, height: tile }]}>
      <Svg
        width={tile}
        height={tile}
        style={StyleSheet.absoluteFill}
        aria-hidden
      >
        <Rect
          x={0.6}
          y={0.6}
          width={tile - 1.2}
          height={tile - 1.2}
          rx={tile * 0.3 - 0.6}
          fill={c.bg}
          stroke={c.edge}
          strokeWidth={lineWidth}
          strokeDasharray={dash}
        />
      </Svg>
      <Svg
        width={tile * 0.48}
        height={tile * 0.48}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden
      >
        {icons.question(c.muted)}
      </Svg>
    </View>
  );
}

function Labelled({
  label,
  muted,
  style,
  children,
}: {
  label: string;
  muted?: boolean;
  style: { left: number; top: number };
  children: ReactNode;
}) {
  const { c, isDesktop } = useTheme();
  return (
    <View role="listitem" style={[styles.node, style]}>
      {children}
      <Text
        style={[
          styles.label,
          { color: muted ? c.muted : c.accent },
          !isDesktop && { fontSize: 11, letterSpacing: 0.8 },
        ]}
        numberOfLines={1}
      >
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  diagram: {
    width: "100%",
    marginTop: 8,
  },
  future: {
    alignItems: "center",
    justifyContent: "center",
  },
  node: {
    position: "absolute",
    width: labelWidth,
    alignItems: "center",
    gap: 4,
  },
  label: {
    fontFamily: fonts.bodyMedium,
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: 1.5,
    lineHeight: 18,
  },
});
