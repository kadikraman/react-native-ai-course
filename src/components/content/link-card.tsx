import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { useReducedMotion } from 'react-native-reanimated';

import { ArrowIcon, BookIcon } from '@/components/icons';
import { useTheme } from '@/components/theme-provider';
import { fonts, motion } from '@/theme';
import { isFocusVisible } from '@/utils/is-focus-visible';
import { linkProps } from '@/utils/link-props';

type Props = {
  href: string;
  title: string;
  description?: string;
  // True when the link follows another link, so the two share one rule.
  joined?: boolean;
  // A compact link is smaller, for use inside a task step.
  compact?: boolean;
};

// A full width link to docs or another resource: an open row between two thin
// rules, with a book tile. The arrow moves like the arrows on the home page.
export function LinkCard({ href, title, description, joined, compact }: Props) {
  const { c, isDesktop } = useTheme();
  const reducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const active = hovered || focused;
  const host = new URL(href).host.replace(/^www\./, '');
  const tile = isDesktop && !compact ? 60 : 48;
  const titleSize = compact ? (isDesktop ? 22 : 20) : isDesktop ? 28 : 22;

  return (
    <Pressable
      {...linkProps(href)}
      // Opens in a new tab, so the course page stays open.
      {...({ hrefAttrs: { target: '_blank', rel: 'noopener' } } as {})}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      onFocus={(event) => setFocused(isFocusVisible(event))}
      onBlur={() => setFocused(false)}
      style={[
        styles.row,
        {
          gap: isDesktop ? 20 : 14,
          borderColor: c.rule,
          borderTopWidth: joined ? 0 : 1,
          marginTop: joined ? -16 : 0,
        },
        focused && { outlineWidth: 2, outlineStyle: 'solid', outlineColor: c.accent },
      ]}
    >
      <View
        style={[
          styles.tile,
          {
            width: tile,
            height: tile,
            borderRadius: tile === 60 ? 16 : 13,
            backgroundColor: c.softBlue,
          },
        ]}
      >
        <BookIcon c={c} size={tile === 60 ? 28 : 24} />
      </View>
      <View style={styles.text}>
        <Text
          style={[
            styles.title,
            {
              fontSize: titleSize,
              lineHeight: titleSize * 1.15,
              color: c.text,
            },
          ]}
        >
          {title}
        </Text>
        {description ? (
          <Text style={[styles.description, { fontSize: isDesktop ? 17 : 15, color: c.muted }]}>
            {description}
          </Text>
        ) : null}
        <Text style={[styles.host, { color: c.accent }]}>{host}</Text>
      </View>
      <Animated.View
        style={{
          transform: [{ translateX: active ? 8 : 0 }],
          transitionProperty: 'transform',
          transitionDuration: reducedMotion ? 0 : motion.hover,
        }}
      >
        <ArrowIcon color={active ? c.accent : c.text} width={isDesktop ? 32 : 26} />
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 22,
    paddingRight: 8,
    borderBottomWidth: 1,
    outlineOffset: 2,
  },
  tile: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    flex: 1,
    gap: 4,
  },
  title: {
    fontFamily: fonts.display,
  },
  description: {
    fontFamily: fonts.body,
  },
  host: {
    fontFamily: fonts.mono,
    fontSize: 13,
  },
});
