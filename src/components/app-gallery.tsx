import { useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/components/theme-provider';
import { fonts } from '@/theme';

type App = {
  name: string;
  description: string;
  // The file names in public/apps. An app with one screenshot shows it in both modes.
  light: string;
  dark: string;
};

const apps: App[] = [
  {
    name: 'Gym',
    description: 'Weight training with an AI coach',
    light: 'gym-light',
    dark: 'gym-dark',
  },
  {
    name: 'Wiggle Room',
    description: 'Calming puzzle game',
    light: 'wiggle-room-light',
    dark: 'wiggle-room-dark',
  },
  {
    name: 'Tidepool Tiles',
    description: 'Like mahjong but oceanic',
    light: 'tidepool-dark',
    dark: 'tidepool-dark',
  },
  {
    name: 'Cadence',
    description: 'Track recurring tasks',
    light: 'tasks-light',
    dark: 'tasks-dark',
  },
  {
    name: 'Globe',
    description: 'Gamifying learning geography',
    light: 'globe-light',
    dark: 'globe-dark',
  },
  {
    name: 'Align',
    description: 'Shared shopping list',
    light: 'shopping-light',
    dark: 'shopping-dark',
  },
];

// The screenshots are 920 by 2000 pixels.
const ratio = 2000 / 920;

// Screenshots of apps built this year, in the current color mode.
export function AppGallery() {
  const { scheme, isDesktop, c, l } = useTheme();
  const [width, setWidth] = useState(0);
  const gap = isDesktop ? 16 : 12;
  const columns = isDesktop ? 3 : 2;
  const itemWidth = (width - gap * (columns - 1)) / columns;

  return (
    <View
      role="list"
      aria-label="Apps I built for myself this year"
      onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
      style={[styles.gallery, { gap, rowGap: gap * 2 }]}
    >
      {width > 0
        ? apps.map((app) => (
            <View key={app.name} role="listitem" style={[styles.item, { width: itemWidth }]}>
              <Image
                source={{ uri: `/apps/${scheme === 'dark' ? app.dark : app.light}.webp` }}
                alt={`A screenshot of ${app.name}`}
                style={[
                  styles.shot,
                  {
                    width: itemWidth,
                    height: itemWidth * ratio,
                    borderRadius: itemWidth * 0.12,
                    borderColor: c.edge,
                    backgroundColor: c.surface,
                  },
                ]}
              />
              <View style={styles.caption}>
                <Text style={[styles.name, { fontSize: l.body, color: c.text }]}>{app.name}</Text>
                <Text
                  style={[
                    styles.description,
                    { fontSize: l.foot, lineHeight: l.foot * 1.4, color: c.muted },
                  ]}
                >
                  {app.description}
                </Text>
              </View>
            </View>
          ))
        : null}
    </View>
  );
}

const styles = StyleSheet.create({
  gallery: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
  },
  item: {
    gap: 10,
    alignItems: 'center',
  },
  shot: {
    borderWidth: 1.2,
  },
  caption: {
    gap: 2,
  },
  name: {
    fontFamily: fonts.bodyMedium,
    textAlign: 'center',
  },
  description: {
    fontFamily: fonts.body,
    textAlign: 'center',
  },
});
