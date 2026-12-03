import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View, type GestureResponderEvent } from 'react-native';
import Animated, { useReducedMotion } from 'react-native-reanimated';

import { ArrowIcon, CheckDisc } from '@/components/icons';
import { Illustration } from '@/components/illustration';
import { useTheme } from '@/components/theme-provider';
import type { Section } from '@/sections';
import { fonts, motion, type Layout } from '@/theme';
import { isFocusVisible } from '@/utils/is-focus-visible';
import { isPlainClick } from '@/utils/is-plain-click';
import { linkProps } from '@/utils/link-props';

// The illustration and the text share a row. On desktop odd steps put the text
// on the right. On a phone the text is always on the left, at two thirds.
const artShare = 0.3;
const textShare = 0.64;
const phoneArtFlex = 1;
const phoneTextFlex = 2;
const cardBorder = 1.2;

// The x offset of a step's number ring centre, for a card of the given width.
export function ringCenter(number: number, width: number, l: Layout, isDesktop: boolean) {
  const inset = l.stepPad + cardBorder;
  const textOnRight = isDesktop && number % 2 === 1;
  const textStart = textOnRight ? inset + (width - inset * 2) * (1 - textShare) : inset;
  return textStart + l.numBox / 2;
}

type Props = {
  section: Section;
  done: boolean;
};

export function Step({ section, done }: Props) {
  const { number, slug } = section;
  const { c, l, isDesktop } = useTheme();
  const reducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pressed, setPressed] = useState(false);

  const active = hovered || focused || pressed;
  const hover = reducedMotion ? 0 : motion.hover;
  const direction = isDesktop && number % 2 === 1 ? 'row' : 'row-reverse';

  // Plain clicks open the section in the app. Modified clicks, such as opening
  // in a new tab, go to the link as usual.
  const onPress = (event: GestureResponderEvent) => {
    if (!isPlainClick(event)) {
      return;
    }
    event.preventDefault();
    router.push({ pathname: '/[slug]', params: { slug } });
  };

  return (
    <View nativeID={slug} style={{ paddingVertical: l.stepOuterPad }}>
      <Pressable
        {...linkProps(`/${slug}`)}
        onPress={onPress}
        aria-label={`${number}. ${section.title}${done ? ', done' : ''}`}
        onHoverIn={() => setHovered(true)}
        onHoverOut={() => setHovered(false)}
        onFocus={(event) => setFocused(isFocusVisible(event))}
        onBlur={() => setFocused(false)}
        onPressIn={() => setPressed(true)}
        onPressOut={() => setPressed(false)}
        style={[
          styles.link,
          focused && { outlineWidth: 2, outlineStyle: 'solid', outlineColor: c.accent },
        ]}
      >
        <View
          style={[
            styles.block,
            {
              flexDirection: direction,
              alignItems: 'center',
              gap: l.stepRowGap,
              padding: l.stepPad,
              borderColor: c.text,
            },
          ]}
        >
          <Animated.View
            aria-hidden
            style={[
              styles.hoverFill,
              {
                backgroundColor: c.surface,
                opacity: active ? 0.5 : 0,
                transitionProperty: 'opacity',
                transitionDuration: hover,
                transitionTimingFunction: 'ease',
              },
            ]}
          />
          <View
            style={[
              styles.art,
              isDesktop ? { width: `${artShare * 100}%` } : { flex: phoneArtFlex },
            ]}
          >
            <View style={styles.fill}>
              <Illustration name={section.illustration} label={section.illustrationLabel} c={c} />
            </View>
          </View>

          <View
            style={[
              styles.text,
              isDesktop ? { width: `${textShare * 100}%` } : { flex: phoneTextFlex },
            ]}
          >
            <View style={styles.ringBox}>
              {done ? (
                <>
                  <CheckDisc c={c} size={l.numBox} />
                  <Text style={[styles.done, { color: c.accent }]}>Done</Text>
                </>
              ) : (
                <View
                  style={[
                    styles.ring,
                    { width: l.numBox, height: l.numBox, borderColor: c.accent },
                  ]}
                >
                  <Text style={{ fontFamily: fonts.display, fontSize: l.numSize, color: c.accent }}>
                    {number}
                  </Text>
                </View>
              )}
            </View>
            <Text
              style={[
                styles.title,
                {
                  fontSize: l.stepTitle,
                  lineHeight: l.stepTitle * 1.1,
                  letterSpacing: l.stepTitle * -0.01,
                  color: c.text,
                },
              ]}
            >
              {section.title}
            </Text>
            <Text
              style={[styles.body, { fontSize: l.body, lineHeight: l.body * 1.6, color: c.muted }]}
            >
              {section.body}
            </Text>
            <View style={styles.arrow}>
              <ArrowIcon color={active ? c.accent : c.muted} />
            </View>
          </View>
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  link: {
    borderRadius: 28,
    outlineOffset: 4,
  },
  block: {
    justifyContent: 'space-between',
    borderRadius: 28,
    borderWidth: cardBorder,
  },
  hoverFill: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    borderRadius: 28,
  },
  art: {
    aspectRatio: 440 / 340,
  },
  fill: {
    flex: 1,
  },
  ringBox: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  done: {
    fontFamily: fonts.bodyMedium,
    fontSize: 15,
  },
  text: {
    gap: 10,
  },
  ring: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 999,
    borderWidth: 1.5,
  },
  title: {
    fontFamily: fonts.display,
  },
  body: {
    fontFamily: fonts.body,
  },
  arrow: {
    flexDirection: 'row',
    paddingTop: 4,
  },
});
