import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View, type GestureResponderEvent } from 'react-native';
import Animated, { useReducedMotion } from 'react-native-reanimated';

import { ArrowIcon, BackIcon, CheckIcon, RingIcon } from '@/components/icons';
import { useTheme } from '@/components/theme-provider';
import { sections, type Section } from '@/sections';
import { fonts, motion } from '@/theme';
import { isFocusVisible } from '@/utils/is-focus-visible';
import { isPlainClick } from '@/utils/is-plain-click';
import { linkProps } from '@/utils/link-props';
import { setSectionDone, useSectionDone } from '@/utils/section-progress';

// The footer of a section page: the previous link, the toggle that marks the
// section as done, and the next link. On a phone the toggle comes first, and
// the two links share a row under it.
export function SectionNav({ section }: { section: Section }) {
  const { c, isDesktop } = useTheme();
  const done = useSectionDone(section.slug);
  const index = sections.findIndex((item) => item.slug === section.slug);
  const previous = sections[index - 1];
  const next = sections[index + 1];
  // The hint explains the toggle once, on the first section.
  const showHint = index === 0;

  const links = (
    <>
      <View style={styles.slot}>
        {previous ? <NavLink section={previous} direction="previous" /> : null}
      </View>
      {isDesktop ? (
        <DoneToggle
          done={done}
          hint={showHint}
          onPress={() => setSectionDone(section.slug, !done)}
        />
      ) : null}
      <View style={styles.slot}>
        {next ? <NavLink section={next} direction="next" highlight={done} /> : null}
      </View>
    </>
  );

  return (
    <View
      role="navigation"
      aria-label="Sections"
      style={[styles.nav, isDesktop ? styles.navDesktop : styles.navPhone, { borderColor: c.rule }]}
    >
      {isDesktop ? (
        links
      ) : (
        <>
          <DoneToggle
          done={done}
          hint={showHint}
          onPress={() => setSectionDone(section.slug, !done)}
        />
          <View style={styles.phoneLinks}>{links}</View>
        </>
      )}
    </View>
  );
}

function DoneToggle({
  done,
  hint,
  onPress,
}: {
  done: boolean;
  hint: boolean;
  onPress: () => void;
}) {
  const { c, isDesktop } = useTheme();
  const reducedMotion = useReducedMotion();
  const [focused, setFocused] = useState(false);
  const color = done ? c.bg : c.accent;

  return (
    <View style={[styles.toggleBox, !isDesktop && styles.toggleBoxPhone]}>
      <Pressable
        role="button"
        aria-pressed={done}
        accessibilityState={{ checked: done }}
        onPress={onPress}
        onFocus={(event) => setFocused(isFocusVisible(event))}
        onBlur={() => setFocused(false)}
        style={({ pressed }) => [
          styles.toggle,
          {
            borderColor: c.accent,
            backgroundColor: done ? c.accent : 'transparent',
            opacity: pressed ? 0.8 : 1,
            transitionProperty: ['background-color', 'color'],
            transitionDuration: `${reducedMotion ? 0 : motion.hover}ms`,
          } as {},
          focused && { outlineWidth: 2, outlineStyle: 'solid', outlineColor: c.accent },
        ]}
      >
        {done ? <CheckIcon color={color} size={20} /> : <RingIcon color={color} size={20} />}
        <Text style={[styles.toggleText, { color }]}>
          {done ? 'Section done' : 'Mark section as done'}
        </Text>
      </Pressable>
      {hint ? (
        <Text style={[styles.hint, { color: c.muted }]}>
          {done ? 'Select again to undo' : 'Shows on the homepage'}
        </Text>
      ) : null}
    </View>
  );
}

type NavLinkProps = {
  section: Section;
  direction: 'previous' | 'next';
  // True when this section is done, so the next link stands out.
  highlight?: boolean;
};

function NavLink({ section, direction, highlight }: NavLinkProps) {
  const { c, l, isDesktop } = useTheme();
  const reducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const active = hovered || focused;
  const isNext = direction === 'next';
  const label = isNext ? 'Next' : 'Previous';
  const labelColor = active || highlight ? c.accent : c.muted;

  // Replace, so Back on the section page still returns to the home page.
  const onPress = (event: GestureResponderEvent) => {
    if (!isPlainClick(event)) {
      return;
    }
    event.preventDefault();
    router.replace({ pathname: '/[slug]', params: { slug: section.slug } });
  };

  return (
    <Pressable
      {...linkProps(`/${section.slug}`)}
      onPress={onPress}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      onFocus={(event) => setFocused(isFocusVisible(event))}
      onBlur={() => setFocused(false)}
      aria-label={`${label}: ${section.number}. ${section.title}`}
      style={[
        styles.link,
        { alignItems: isNext ? 'flex-end' : 'flex-start' },
        focused && { outlineWidth: 2, outlineStyle: 'solid', outlineColor: c.accent },
      ]}
    >
      <View style={[styles.labelRow, { flexDirection: isNext ? 'row-reverse' : 'row' }]}>
        <Animated.View
          style={{
            transform: [{ translateX: active ? (isNext ? 6 : -6) : 0 }],
            transitionProperty: 'transform',
            transitionDuration: reducedMotion ? 0 : motion.hover,
          }}
        >
          {isNext ? (
            <ArrowIcon color={labelColor} width={32} />
          ) : (
            <BackIcon color={active ? c.accent : c.muted} width={32} />
          )}
        </Animated.View>
        <Text style={[styles.label, { color: isNext ? labelColor : c.muted }]}>{label}</Text>
      </View>
      <Text
        style={[
          styles.title,
          {
            fontSize: isDesktop ? 28 : 20,
            lineHeight: isDesktop ? 34 : 25,
            color: active ? c.accent : c.text,
            textAlign: isNext ? 'right' : 'left',
          },
        ]}
      >
        {section.number}. {section.title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  nav: {
    borderTopWidth: 1,
    borderBottomWidth: 1,
    marginBottom: 48,
  },
  navDesktop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 32,
    paddingVertical: 56,
  },
  navPhone: {
    gap: 32,
    paddingVertical: 36,
  },
  phoneLinks: {
    flexDirection: 'row',
    gap: 20,
  },
  toggleBox: {
    alignItems: 'center',
    gap: 10,
  },
  toggleBoxPhone: {
    alignItems: 'stretch',
  },
  toggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    minHeight: 48,
    paddingLeft: 16,
    paddingRight: 22,
    borderRadius: 999,
    borderWidth: 1.5,
    outlineOffset: 4,
  },
  toggleText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 16,
  },
  hint: {
    fontFamily: fonts.body,
    fontSize: 13,
    textAlign: 'center',
  },
  slot: {
    flex: 1,
  },
  link: {
    gap: 8,
    paddingVertical: 8,
    borderRadius: 6,
    outlineOffset: 4,
  },
  labelRow: {
    alignItems: 'center',
    gap: 10,
  },
  label: {
    fontFamily: fonts.body,
    fontSize: 17,
  },
  title: {
    fontFamily: fonts.display,
  },
});
