import { useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Ellipse, Path, Rect } from 'react-native-svg';

import { useTheme } from '@/components/theme-provider';
import { fonts, type Palette } from '@/theme';
import { isFocusVisible } from '@/utils/is-focus-visible';
import { linkProps } from '@/utils/link-props';

const stroke = 1.8;
const platformPadding = 12;
const outOfTreePadding = 8;
// Parts we use in this course, though optional, get a long dash, such as the
// line to Expo Services. Optional parts the course does not cover use a CSS
// dashed border, which has shorter dashes.
export const dash = '12 6';
type Icon = (color: string) => ReactNode;

export const icons: Record<string, Icon> = {
  phone: (color) => (
    <>
      <Rect x={6.5} y={2.5} width={11} height={19} rx={2.5} stroke={color} strokeWidth={stroke} />
      <Path d="M10.5 18.5h3" stroke={color} strokeWidth={stroke} strokeLinecap="round" />
    </>
  ),
  browser: (color) => (
    <>
      <Rect x={2.5} y={4} width={19} height={16} rx={2.5} stroke={color} strokeWidth={stroke} />
      <Path d="M2.5 8.5h19" stroke={color} strokeWidth={stroke} />
    </>
  ),
  atom: (color) => (
    <>
      <Ellipse cx={12} cy={12} rx={10} ry={4} stroke={color} strokeWidth={stroke} />
      <Ellipse
        cx={12}
        cy={12}
        rx={10}
        ry={4}
        stroke={color}
        strokeWidth={stroke}
        transform="rotate(60 12 12)"
      />
      <Ellipse
        cx={12}
        cy={12}
        rx={10}
        ry={4}
        stroke={color}
        strokeWidth={stroke}
        transform="rotate(120 12 12)"
      />
      <Circle cx={12} cy={12} r={1.5} fill={color} />
    </>
  ),
  cube: (color) => (
    <Path
      d="M12 3L20.5 7.5V16.5L12 21L3.5 16.5V7.5Z M3.5 7.5L12 12L20.5 7.5 M12 12V21"
      stroke={color}
      strokeWidth={stroke}
      strokeLinejoin="round"
    />
  ),
  cloud: (color) => (
    <Path
      d="M7 18.5h10.5a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.6 9.6 4.5 4.5 0 0 0 7 18.5Z"
      stroke={color}
      strokeWidth={stroke}
      strokeLinejoin="round"
    />
  ),
  desktop: (color) => (
    <>
      <Rect x={2.5} y={4} width={19} height={13} rx={2} stroke={color} strokeWidth={stroke} />
      <Path d="M9 21h6 M12 17v4" stroke={color} strokeWidth={stroke} strokeLinecap="round" />
    </>
  ),
  spark: (color) => (
    <Path
      d="M12 3C12 8 16 12 21 12C16 12 12 16 12 21C12 16 8 12 3 12C8 12 12 8 12 3Z"
      stroke={color}
      strokeWidth={stroke}
      strokeLinejoin="round"
    />
  ),
  target: (color) => (
    <>
      <Circle cx={12} cy={12} r={8.5} stroke={color} strokeWidth={stroke} />
      <Circle cx={12} cy={12} r={4} stroke={color} strokeWidth={stroke} />
      <Circle cx={12} cy={12} r={1.2} fill={color} />
    </>
  ),
  question: (color) => (
    <>
      <Path
        d="M9 9.2a3 3 0 1 1 4.2 2.8c-.8.4-1.2 1-1.2 1.9V15"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
      />
      <Circle cx={12} cy={18.5} r={1.1} fill={color} />
    </>
  ),
  blocks: (color) => (
    <>
      <Rect x={3.5} y={3.5} width={7} height={7} rx={1.5} stroke={color} strokeWidth={stroke} />
      <Rect x={13.5} y={3.5} width={7} height={7} rx={1.5} stroke={color} strokeWidth={stroke} />
      <Rect x={3.5} y={13.5} width={7} height={7} rx={1.5} stroke={color} strokeWidth={stroke} />
      <Rect x={13.5} y={13.5} width={7} height={7} rx={1.5} stroke={color} strokeWidth={stroke} />
    </>
  ),
  tv: (color) => (
    <>
      <Rect x={2.5} y={5} width={19} height={12} rx={2} stroke={color} strokeWidth={stroke} />
      <Path d="M8 21l2-4 M16 21l-2-4" stroke={color} strokeWidth={stroke} strokeLinecap="round" />
    </>
  ),
  laptop: (color) => (
    <>
      <Rect x={4.5} y={5} width={15} height={10} rx={1.5} stroke={color} strokeWidth={stroke} />
      <Path d="M2.5 19h19" stroke={color} strokeWidth={stroke} strokeLinecap="round" />
    </>
  ),
  window: (color) => (
    <>
      <Rect x={2.5} y={4} width={19} height={16} rx={2} stroke={color} strokeWidth={stroke} />
      <Path d="M12 4v16 M2.5 12h19" stroke={color} strokeWidth={stroke} />
    </>
  ),
  devices: (color) => (
    <>
      <Rect x={2.5} y={4.5} width={13} height={16} rx={2} stroke={color} strokeWidth={stroke} />
      <Rect x={15.5} y={9.5} width={6} height={11} rx={1.5} stroke={color} strokeWidth={stroke} />
    </>
  ),
};

// An out of tree platform is maintained outside React Native itself. Web is one.
// Only the in tree platforms have a line down to React Native.
export const platforms = [
  {
    label: 'iOS',
    detail: 'Swift',
    tint: 't1',
    icon: 'phone',
    outOfTree: false,
  },
  {
    label: 'Android',
    detail: 'Kotlin',
    tint: 't2',
    icon: 'phone',
    outOfTree: false,
  },
  {
    label: 'Web',
    detail: 'The browser',
    tint: 't0',
    icon: 'browser',
    outOfTree: true,
  },
] as const;

// The out of tree platforms after Web, shown only in this diagram.
const morePlatforms = [
  { label: 'TV', tint: 't3', icon: 'tv' },
  { label: 'macOS', tint: 't5', icon: 'laptop' },
  { label: 'Windows', tint: 't1', icon: 'window' },
  { label: 'HarmonyOS', tint: 't2', icon: 'devices' },
] as const;

const outOfTreeCount = platforms.filter((platform) => platform.outOfTree).length + morePlatforms.length;

// Each box links to its docs. "More" links to a list of the rest.
type Item = { name: string; href: string };
type Group = { items: Item[]; more?: Item };

const expoSdk = 'https://docs.expo.dev/versions/latest/sdk';

const outOfTreePlatforms: Group = {
  items: [
    { name: 'React Native Web', href: 'https://github.com/necolas/react-native-web' },
    { name: 'React Native tvOS', href: 'https://github.com/react-native-tvos/react-native-tvos' },
    { name: 'React Native macOS', href: 'https://github.com/microsoft/react-native-macos' },
    { name: 'React Native Windows', href: 'https://github.com/microsoft/react-native-windows' },
    // HarmonyOS has no official GitHub repo. GitCode is where it lives.
    {
      name: 'React Native HarmonyOS',
      href: 'https://gitcode.com/openharmony-sig/ohos_react_native',
    },
  ],
};
const coreParts: Group = {
  items: ['View', 'Text', 'Image', 'TextInput', 'ScrollView', 'Pressable'].map((name) => ({
    name,
    href: `https://reactnative.dev/docs/${name.toLowerCase()}`,
  })),
};
const communityLibraries: Group = {
  items: [
    { name: 'Reanimated', href: 'https://docs.swmansion.com/react-native-reanimated/' },
    { name: 'Gesture Handler', href: 'https://docs.swmansion.com/react-native-gesture-handler/' },
    { name: 'FlashList', href: 'https://shopify.github.io/flash-list/' },
    { name: 'SVG', href: 'https://github.com/software-mansion/react-native-svg' },
  ],
  more: { name: 'and more', href: 'https://reactnative.directory/' },
};
const expoLibraries: Group = {
  items: [
    { name: 'Navigation', href: 'https://docs.expo.dev/router/introduction/' },
    { name: 'Push notifications', href: 'https://docs.expo.dev/push-notifications/overview/' },
    { name: 'Calendar', href: `${expoSdk}/calendar/` },
    { name: 'UI components', href: `${expoSdk}/ui/` },
    { name: 'Camera', href: `${expoSdk}/camera/` },
    { name: 'Image', href: `${expoSdk}/image/` },
    { name: 'Video', href: `${expoSdk}/video/` },
    { name: 'Audio', href: `${expoSdk}/audio/` },
    { name: 'Location', href: `${expoSdk}/location/` },
    { name: 'Haptics', href: `${expoSdk}/haptics/` },
    { name: 'File system', href: `${expoSdk}/filesystem/` },
    { name: 'Secure storage', href: `${expoSdk}/securestore/` },
  ],
  more: { name: 'and many more', href: 'https://docs.expo.dev/versions/latest/' },
};
const expoDesktop: Group = {
  items: [
    { name: 'macOS', href: 'https://microsoft.github.io/react-native-macos/' },
    { name: 'Windows', href: 'https://microsoft.github.io/react-native-windows/' },
  ],
};
const expoServices: Group = {
  items: [
    { name: 'Build', href: 'https://docs.expo.dev/build/introduction/' },
    { name: 'Submit', href: 'https://docs.expo.dev/submit/introduction/' },
    { name: 'Update', href: 'https://docs.expo.dev/eas-update/introduction/' },
    { name: 'Observe', href: 'https://docs.expo.dev/eas/observe/introduction/' },
    { name: 'CI/CD', href: 'https://docs.expo.dev/eas/workflows/introduction/' },
    { name: 'Simulators', href: 'https://docs.expo.dev/eas/simulators/introduction/' },
  ],
};

// What sits under an app: the platforms at the top, React Native and its shared
// API under them, Expo extending React Native, and the optional Expo Services.
export function ExpoStack() {
  const { c, isDesktop } = useTheme();
  const tile = isDesktop ? 48 : 40;
  const column = isDesktop ? 96 : 76;
  // The out of tree tiles are smaller, so they read as secondary.
  const small = { tile: isDesktop ? 36 : 32, column: isDesktop ? 84 : 72 };

  return (
    <View
      role="list"
      aria-label="What a React Native and Expo app is built on"
      style={styles.diagram}
    >
      <PlatformRow tile={tile} column={column} small={small} />
      <Fan tile={tile} column={column} small={small} />
      <Layer
        tile={tile}
        tint="t4"
        icon="atom"
        label="React Native"
        href="https://reactnative.dev/"
        title="One shared API"
        description="The fundamentals that work on every platform"
        beside={<OutOfTree />}
        next
      >
        <Boxes group={coreParts} />
        <Aside
          icon="blocks"
          title="Open source libraries"
          description="Thousands more from the community"
          group={communityLibraries}
        />
      </Layer>
      <Join tile={tile} label="extended by" />
      <Layer
        tile={tile}
        tint="t6"
        icon="cube"
        label="Expo"
        href="https://docs.expo.dev/"
        title="Everything you need to build the app"
        next
      >
        <Boxes group={expoLibraries} />
        <View style={styles.community}>
          <Text style={[styles.detail, { color: c.muted }]}>
            Desktop, from the community. Not maintained by Expo.
          </Text>
          <View style={[styles.asides, isDesktop && styles.asidesRow]}>
            <Aside
              icon="desktop"
              title="Expo Desktop"
              href="https://github.com/shirakaba/expo-desktop"
              description="One Expo app for iOS, Android, macOS and Windows, built on react-native-macos and react-native-windows"
              group={expoDesktop}
            />
            <Aside
              icon="spark"
              title="Legend Spark"
              href="https://legend.so/spark/"
              description="Builds on Expo Desktop to give Mac apps real windows, menus, dialogs and files. Experimental."
            />
          </View>
        </View>
      </Layer>
      <Join tile={tile} label="optional" dashed />
      <Layer
        tile={tile}
        tint="t5"
        icon="cloud"
        label="Expo Services"
        href="https://docs.expo.dev/eas/"
        title="In the cloud"
      >
        <Boxes group={expoServices} />
      </Layer>
    </View>
  );
}

// iOS and Android on the left, and a dashed box with the out of tree platforms
// on the right, above the out of tree list next to React Native. The box's
// padding matches the space around iOS and Android, so the tiles line up.
type Size = { tile: number; column: number };

function PlatformRow({ tile, column, small }: Size & { small: Size }) {
  const { c } = useTheme();
  const inTree = platforms.filter((platform) => !platform.outOfTree);
  const outOfTree = [...platforms.filter((platform) => platform.outOfTree), ...morePlatforms];
  return (
    <View role="listitem" style={styles.platformRow}>
      <View role="list" style={[styles.platformTiles, { paddingVertical: platformPadding }]}>
        {inTree.map((item) => (
          <View key={item.label} role="listitem" style={[styles.platform, { width: column }]}>
            <Tile tile={tile} tint={item.tint} icon={item.icon} name={item.label} />
            <Text style={[styles.label, { color: c.accent }]}>{item.label}</Text>
            <Text style={[styles.detail, { color: c.muted }]}>{item.detail}</Text>
          </View>
        ))}
      </View>
      <View
        role="list"
        aria-label="Out of tree platforms"
        style={[
          styles.platformTiles,
          styles.others,
          styles.outOfTreeTiles,
          {
            borderColor: c.edge,
            paddingVertical: platformPadding - 1.2,
            paddingHorizontal: outOfTreePadding,
          },
        ]}
      >
        {outOfTree.map((item) => (
          <View key={item.label} role="listitem" style={[styles.platform, { width: small.column }]}>
            <Tile tile={small.tile} tint={item.tint} icon={item.icon} name={item.label} />
            <Text style={[styles.smallLabel, { color: c.accent }]}>{item.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

// React Native for the platforms that live outside its own repo.
function OutOfTree() {
  const { c, isDesktop } = useTheme();
  return (
    <View style={[styles.others, { borderColor: c.edge, padding: isDesktop ? 14 : 12 }]}>
      <Text style={[styles.detail, { color: c.muted }]}>
        Out of tree platforms, maintained separately
      </Text>
      <Boxes group={outOfTreePlatforms} muted />
    </View>
  );
}

// The curves from each platform down into React Native.
function Fan({ tile, column, small }: Size & { small: Size }) {
  const { c, isDesktop } = useTheme();
  const height = 40;
  const end = tile / 2;
  // The out of tree box is right aligned, so its line runs down from its middle.
  const outOfTreeWidth = outOfTreeCount * small.column + 2 * outOfTreePadding + 2.4;
  return (
    <View aria-hidden style={styles.fan}>
      <Svg width={column * platforms.length} height={height}>
        {platforms.map((platform, index) => {
          if (platform.outOfTree) return null;
          const start = column * index + column / 2;
          return (
            <Path
              key={platform.label}
              d={`M ${start} 0 C ${start} ${height * 0.6} ${end} ${height * 0.4} ${end} ${height}`}
              fill="none"
              stroke={c.edge}
              strokeWidth={1.2}
            />
          );
        })}
      </Svg>
      {/* On a phone, the out of tree list sits under the React Native title, so it has no line. */}
      {isDesktop ? (
        <Svg
          width={2}
          height={height}
          style={[styles.outOfTreeLine, { right: outOfTreeWidth / 2 - 1 }]}
        >
          <Path d={`M 1 0 V ${height}`} stroke={c.edge} strokeWidth={1.2} />
        </Svg>
      ) : null}
    </View>
  );
}

// The line between two layers, with a short note beside it.
function Join({ tile, label, dashed }: { tile: number; label: string; dashed?: boolean }) {
  const { c } = useTheme();
  const height = 36;
  return (
    <View aria-hidden style={[styles.join, { height }]}>
      <Svg width={tile} height={height}>
        <Path
          d={`M ${tile / 2} 0 V ${height}`}
          stroke={c.edge}
          strokeWidth={1.2}
          strokeDasharray={dashed ? dash : undefined}
        />
      </Svg>
      <Text style={[styles.joinLabel, { color: c.muted }]}>{label}</Text>
    </View>
  );
}

type LayerProps = {
  tile: number;
  tint: keyof Palette;
  icon: string;
  label: string;
  title: string;
  description?: string;
  href: string;
  // True when another layer follows, so the line runs on to the bottom of this one.
  next?: boolean;
  // Shown next to the title on a wide screen, and under it on a phone.
  beside?: ReactNode;
  children: ReactNode;
};

function Layer({
  tile,
  tint,
  icon,
  label,
  title,
  description,
  href,
  next,
  beside,
  children,
}: LayerProps) {
  const { c, isDesktop } = useTheme();
  return (
    <View role="listitem" style={[styles.layer, { gap: isDesktop ? 16 : 12 }]}>
      {next ? (
        <View
          aria-hidden
          style={[styles.spine, { left: tile / 2 - 0.6, top: tile, backgroundColor: c.edge }]}
        />
      ) : null}
      <Tile tile={tile} tint={tint} icon={icon} href={href} name={label} />
      <View style={styles.layerText}>
        <View style={[styles.heading, isDesktop && styles.headingRow]}>
          <View style={[styles.headingText, isDesktop && styles.headingTextRow]}>
            <Text style={[styles.label, { color: c.accent }]}>{label}</Text>
            <Text
              style={[
                styles.title,
                { fontSize: isDesktop ? 22 : 19, lineHeight: isDesktop ? 26 : 23, color: c.text },
              ]}
            >
              {title}
            </Text>
            {description ? (
              <Text style={[styles.description, { color: c.muted }]}>{description}</Text>
            ) : null}
          </View>
          {beside ? <View style={isDesktop && styles.besideRow}>{beside}</View> : null}
        </View>
        <View style={styles.children}>{children}</View>
      </View>
    </View>
  );
}

// A colored square that links to the docs of what it stands for.
export function Tile({
  tile,
  tint,
  icon,
  dashed,
  href,
  name,
}: {
  tile: number;
  tint: keyof Palette;
  icon: string;
  dashed?: boolean;
  // With no href, the tile is not a link.
  href?: string;
  name: string;
}) {
  const { c } = useTheme();
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  return (
    <Pressable
      disabled={!href}
      {...(href ? linkProps(href) : {})}
      {...({ hrefAttrs: { target: '_blank', rel: 'noopener' } } as {})}
      aria-label={href ? `${name} docs` : name}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      onFocus={(event) => setFocused(isFocusVisible(event))}
      onBlur={() => setFocused(false)}
      style={[
        styles.tile,
        {
          width: tile,
          height: tile,
          borderRadius: tile * 0.3,
          backgroundColor: c[tint],
          borderColor: hovered && href ? c.accent : c.edge,
          borderWidth: dashed ? 0 : 1.2,
        },
        focused && { outlineWidth: 2, outlineStyle: 'solid', outlineColor: c.accent },
      ]}
    >
      {dashed ? (
        // A CSS border cannot set the dash length, so a long dash is drawn here.
        <Svg width={tile} height={tile} style={styles.tileBorder} aria-hidden>
          <Rect
            x={0.6}
            y={0.6}
            width={tile - 1.2}
            height={tile - 1.2}
            rx={tile * 0.3 - 0.6}
            fill="none"
            stroke={hovered && href ? c.accent : c.edge}
            strokeWidth={1.2}
            strokeDasharray={dash}
          />
        </Svg>
      ) : null}
      <Svg width={tile * 0.48} height={tile * 0.48} viewBox="0 0 24 24" fill="none">
        {icons[icon](c.text)}
      </Svg>
    </Pressable>
  );
}

// Small boxes, one per library or service, to show how many there are.
function Boxes({ group, muted }: { group: Group; muted?: boolean }) {
  return (
    <View role="list" style={styles.boxes}>
      {group.items.map((item) => (
        <View key={item.name} role="listitem">
          <Box item={item} muted={muted} />
        </View>
      ))}
      {group.more ? <Box item={group.more} plain /> : null}
    </View>
  );
}

// One box, as a link to its docs in a new tab. A plain box is text with no fill.
function Box({ item, muted, plain }: { item: Item; muted?: boolean; plain?: boolean }) {
  const { c } = useTheme();
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const color = hovered || focused ? c.accent : muted || plain ? c.muted : c.text;

  return (
    <Pressable
      {...linkProps(item.href)}
      {...({ hrefAttrs: { target: '_blank', rel: 'noopener' } } as {})}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      onFocus={(event) => setFocused(isFocusVisible(event))}
      onBlur={() => setFocused(false)}
      style={[
        plain ? styles.moreLink : styles.box,
        !plain && { backgroundColor: c.surface },
        focused && { outlineWidth: 2, outlineStyle: 'solid', outlineColor: c.accent },
      ]}
    >
      <Text
        style={[
          styles.boxText,
          { color, textDecorationLine: plain && hovered ? 'underline' : 'none' },
        ]}
      >
        {item.name}
      </Text>
    </Pressable>
  );
}

// A group that sits beside a layer but is not part of it.
function Aside({
  icon,
  title,
  href,
  description,
  group,
}: {
  icon: string;
  title: string;
  href?: string;
  description: string;
  group?: Group;
}) {
  const { c } = useTheme();
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const titleText = (
    <Text
      style={[
        styles.asideTitle,
        {
          color: hovered || focused ? c.accent : c.text,
          textDecorationLine: href ? 'underline' : 'none',
        },
      ]}
    >
      {title}
    </Text>
  );

  return (
    <View style={[styles.aside, { borderColor: c.edge }]}>
      <View style={styles.asideHeader}>
        <Svg width={18} height={18} viewBox="0 0 24 24" fill="none" aria-hidden>
          {icons[icon](c.text)}
        </Svg>
        {href ? (
          <Pressable
            {...linkProps(href)}
            {...({ hrefAttrs: { target: '_blank', rel: 'noopener' } } as {})}
            onHoverIn={() => setHovered(true)}
            onHoverOut={() => setHovered(false)}
            onFocus={(event) => setFocused(isFocusVisible(event))}
            onBlur={() => setFocused(false)}
            style={[
              styles.asideLink,
              focused && { outlineWidth: 2, outlineStyle: 'solid', outlineColor: c.accent },
            ]}
          >
            {titleText}
          </Pressable>
        ) : (
          titleText
        )}
      </View>
      <Text style={[styles.description, { color: c.muted }]}>{description}</Text>
      {group ? <Boxes group={group} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  diagram: {
    width: '100%',
    marginTop: 8,
  },
  platformRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
  },
  platformTiles: {
    flexDirection: 'row',
  },
  fan: {
    width: '100%',
  },
  outOfTreeLine: {
    position: 'absolute',
    top: 0,
  },
  // On a narrow screen, the out of tree tiles wrap inside their box.
  outOfTreeTiles: {
    // The bottom of the box meets the line down to the out of tree list.
    alignSelf: 'flex-end',
    flexShrink: 1,
    flexWrap: 'wrap',
    columnGap: 0,
    rowGap: 12,
  },
  platform: {
    alignItems: 'center',
    gap: 2,
  },
  others: {
    gap: 8,
    borderWidth: 1.2,
    borderStyle: 'dashed',
    borderRadius: 16,
  },
  join: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  joinLabel: {
    fontFamily: fonts.body,
    fontSize: 13,
    fontStyle: 'italic',
  },
  layer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  spine: {
    position: 'absolute',
    bottom: 0,
    width: 1.2,
  },
  tile: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.2,
    outlineOffset: 2,
    transitionProperty: 'border-color',
    transitionDuration: '150ms',
  },
  tileBorder: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  layerText: {
    flex: 1,
    gap: 2,
  },
  heading: {
    gap: 12,
  },
  headingRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 24,
  },
  headingText: {
    gap: 2,
  },
  // The title keeps its width, and the boxes beside it wrap.
  headingTextRow: {
    width: 240,
    flexShrink: 0,
  },
  besideRow: {
    flex: 1,
    minWidth: 0,
  },
  smallLabel: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    marginTop: 6,
    textAlign: 'center',
  },
  label: {
    fontFamily: fonts.bodyMedium,
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginTop: 6,
  },
  title: {
    fontFamily: fonts.display,
  },
  description: {
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 20,
  },
  detail: {
    fontFamily: fonts.body,
    fontSize: 13,
  },
  children: {
    gap: 12,
    marginTop: 10,
  },
  boxes: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 6,
  },
  box: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    outlineOffset: 2,
  },
  moreLink: {
    paddingHorizontal: 4,
    paddingVertical: 5,
    borderRadius: 4,
    outlineOffset: 2,
  },
  boxText: {
    fontFamily: fonts.body,
    fontSize: 13,
    lineHeight: 18,
    transitionProperty: 'color',
    transitionDuration: '150ms',
  },
  aside: {
    borderStyle: 'dashed',
    flex: 1,
    gap: 6,
    padding: 14,
    borderWidth: 1.2,
    borderRadius: 16,
  },
  asideHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  asideTitle: {
    fontFamily: fonts.bodyMedium,
    fontSize: 15,
  },
  asideLink: {
    borderRadius: 4,
    outlineOffset: 2,
  },
  community: {
    gap: 8,
  },
  asides: {
    gap: 12,
  },
  asidesRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
});
