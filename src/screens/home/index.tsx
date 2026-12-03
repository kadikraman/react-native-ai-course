import { Link } from 'expo-router';
import { Fragment, useLayoutEffect, useRef, type ComponentRef } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { FinishBadge } from '@/components/icons';
import { ModeToggle } from '@/components/mode-toggle';
import { useTheme } from '@/components/theme-provider';
import { finish, sections } from '@/sections';
import { fonts, maxContentWidth } from '@/theme';
import { useDoneSections } from '@/utils/section-progress';

import { JourneyNode } from './journey-node';
import { homeMemory } from './memory';
import { Step } from './step';

export function Home() {
  const { c, l } = useTheme();
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const done = useDoneSections();

  useLayoutEffect(() => {
    homeMemory.visited = true;
    scrollRef.current?.scrollTo({ y: homeMemory.scrollY, animated: false });
  }, []);

  return (
    <View style={[styles.page, { backgroundColor: c.bg }]}>
      <ScrollView
        ref={scrollRef}
        contentContainerStyle={styles.content}
        scrollEventThrottle={32}
        onScroll={(event) => {
          homeMemory.scrollY = event.nativeEvent.contentOffset.y;
        }}
      >
        <View style={[styles.column, { paddingHorizontal: l.pad }]}>
          <View style={[styles.bar, { paddingTop: l.barTop }]}>
            <ModeToggle />
          </View>

          <View style={[styles.hero, { paddingTop: l.heroTop, paddingBottom: l.heroBottom }]}>
            <Text style={[styles.label, { fontSize: l.label, color: c.accent }]}>
              A hands-on workshop for{' '}
              <Link href="https://master.dev/" style={styles.labelLink}>
                Master.dev
              </Link>
            </Text>
            <Text
              role="heading"
              aria-level={1}
              style={[
                styles.title,
                {
                  fontSize: l.title,
                  lineHeight: l.title * 1.04,
                  letterSpacing: l.title * -0.01,
                  color: c.text,
                },
              ]}
            >
              React Native in the Age of AI
            </Text>
            <Text
              style={[styles.sub, { fontSize: l.sub, lineHeight: l.sub * 1.5, color: c.muted }]}
            >
              From idea to App Store.
            </Text>
          </View>

          <View style={{ height: l.journeyTop }} />
          {sections.map((section, index, list) => (
            <Fragment key={section.slug}>
              {index > 0 ? (
                <JourneyNode
                  from={list[index - 1].number}
                  to={section.number}
                  done={done.has(list[index - 1].slug)}
                />
              ) : null}
              <Step section={section} done={done.has(section.slug)} />
            </Fragment>
          ))}

          <JourneyNode
            from={sections.at(-1)!.number}
            to={null}
            done={done.has(sections.at(-1)!.slug)}
          />
          <View style={[styles.finish, { paddingBottom: l.finishPad }]}>
            <FinishBadge c={c} size={l.finishArt} />
            <Text
              role="heading"
              aria-level={2}
              style={[
                styles.finishText,
                {
                  fontSize: l.finish,
                  lineHeight: l.finish * 1.1,
                  letterSpacing: l.finish * -0.01,
                  color: c.text,
                },
              ]}
            >
              {finish}
            </Text>
          </View>

          <Text
            style={[styles.footer, { fontSize: l.foot, color: c.muted, borderColor: c.surface }]}
          >
            By Kadi Kraman
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
  },
  content: {
    alignItems: 'center',
  },
  column: {
    width: '100%',
    maxWidth: maxContentWidth,
  },
  bar: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  hero: {
    alignItems: 'flex-start',
    gap: 22,
  },
  label: {
    fontFamily: fonts.bodyMedium,
    letterSpacing: 0.15,
  },
  labelLink: {
    textDecorationLine: 'underline',
  },
  title: {
    maxWidth: 900,
    fontFamily: fonts.display,
  },
  sub: {
    fontFamily: fonts.body,
  },
  finish: {
    alignItems: 'flex-start',
    gap: 24,
    paddingTop: 8,
  },
  finishText: {
    maxWidth: 800,
    fontFamily: fonts.display,
  },
  footer: {
    borderTopWidth: 1,
    paddingTop: 28,
    paddingBottom: 48,
    fontFamily: fonts.body,
  },
});
