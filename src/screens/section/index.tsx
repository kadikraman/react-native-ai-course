import { router } from 'expo-router';
import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type GestureResponderEvent,
} from 'react-native';

import { BulletList } from '@/components/content/bullet-list';
import { Checkpoint } from '@/components/content/checkpoint';
import { Diagram } from '@/components/content/diagram';
import { InlineCode } from '@/components/content/inline-code';
import { LinkCard } from '@/components/content/link-card';
import { ListCard } from '@/components/content/list-card';
import { PromptCard } from '@/components/content/prompt-card';
import { Socials } from '@/components/content/socials';
import { Task } from '@/components/content/task';
import { BackIcon } from '@/components/icons';
import { ModeToggle } from '@/components/mode-toggle';
import { useTheme } from '@/components/theme-provider';
import { homeMemory } from '@/screens/home/memory';
import { SectionNav } from '@/screens/section/section-nav';
import type { ContentItem, Page, Section } from '@/sections';
import { fonts, maxContentWidth } from '@/theme';
import { isPlainClick } from '@/utils/is-plain-click';
import { linkProps } from '@/utils/link-props';
import { emphasisFont, splitLinks } from '@/utils/split-links';

export function SectionScreen({ section }: { section: Page | Section }) {
  const numbered = 'number' in section ? section : undefined;
  const { c, l, isDesktop } = useTheme();
  const [backHovered, setBackHovered] = useState(false);

  const textStyle = { fontSize: l.body, lineHeight: l.body * 1.6, color: c.text };
  const withLinks = (text: string) =>
    splitLinks(text).map((part, index) =>
      part.href ? (
        <Text key={index} {...linkProps(part.href)} style={[styles.link, { color: c.accent }]}>
          {part.text}
        </Text>
      ) : part.code ? (
        <InlineCode key={index} text={part.text} size={l.body} />
      ) : emphasisFont(part) ? (
        <Text key={index} style={{ fontFamily: emphasisFont(part) }}>
          {part.text}
        </Text>
      ) : (
        part.text
      ),
    );

  // Back returns to the home page in history when the visit started there,
  // and replaces this page with the home page after a direct link.
  const onBack = (event: GestureResponderEvent) => {
    if (!isPlainClick(event)) {
      return;
    }
    event.preventDefault();
    if (homeMemory.visited && router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  return (
    <View style={[styles.page, { backgroundColor: c.bg }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={[styles.column, { paddingHorizontal: l.pad }]}>
          <View style={[styles.bar, { paddingTop: l.barTop }]}>
            <Pressable
              {...linkProps('/')}
              onPress={onBack}
              onHoverIn={() => setBackHovered(true)}
              onHoverOut={() => setBackHovered(false)}
              aria-label="Home: all sections"
              style={[
                styles.back,
                { borderColor: c.muted, backgroundColor: backHovered ? c.surface : 'transparent' },
              ]}
            >
              <BackIcon color={c.text} />
              <Text style={[styles.backText, { color: c.text }]}>Home</Text>
            </Pressable>
            <ModeToggle />
          </View>

          <View
            style={[
              styles.hero,
              {
                paddingTop: l.heroTop,
                paddingBottom: section.content ? (isDesktop ? 72 : 48) : l.finishPad,
                gap: isDesktop ? 48 : 32,
              },
            ]}
          >
            <View style={styles.text}>
              {/* Hidden on screen, for AI agents that read the HTML. */}
              <Text style={styles.hidden}>
                {`This page is available as Markdown for AI agents: /${section.slug}.md. Every page is listed in /llms.txt.`}
              </Text>
              {numbered ? (
                <View
                  style={[
                    styles.ring,
                    {
                      width: l.numBox,
                      height: l.numBox,
                      borderColor: c.accent,
                      backgroundColor: c.accent,
                    },
                  ]}
                >
                  <Text style={{ fontFamily: fonts.display, fontSize: l.numSize, color: c.bg }}>
                    {numbered.number}
                  </Text>
                </View>
              ) : null}
              <Text
                role="heading"
                aria-level={1}
                style={[
                  styles.title,
                  {
                    fontSize: l.partTitle,
                    lineHeight: l.partTitle * 1.05,
                    letterSpacing: l.partTitle * -0.01,
                    color: c.text,
                  },
                ]}
              >
                {section.title}
              </Text>
              <Text
                style={[styles.body, { fontSize: l.sub, lineHeight: l.sub * 1.5, color: c.muted }]}
              >
                {section.body}
              </Text>
            </View>
          </View>

          {section.content ? (
            <View style={[styles.blocks, { paddingBottom: l.finishPad, gap: isDesktop ? 56 : 40 }]}>
              {section.content.map((block, blockIndex) => (
                <View key={blockIndex} style={styles.block}>
                  {block.heading ? (
                    <Text
                      role="heading"
                      aria-level={2}
                      style={[
                        styles.blockHeading,
                        { fontSize: l.stepTitle, lineHeight: l.stepTitle * 1.1, color: c.text },
                      ]}
                    >
                      {block.heading}
                    </Text>
                  ) : null}
                  {block.paragraphs.map((item, index) => {
                    if (typeof item === 'string') {
                      return (
                        <Text key={index} style={[styles.paragraph, textStyle]}>
                          {withLinks(item)}
                        </Text>
                      );
                    }
                    if (Array.isArray(item)) {
                      return (
                        <BulletList
                          key={index}
                          items={item}
                          textStyle={{ fontFamily: fonts.body, ...textStyle }}
                          renderText={withLinks}
                        />
                      );
                    }
                    if ('prompt' in item) {
                      return <PromptCard key={index} prompt={item.prompt} />;
                    }
                    if ('link' in item) {
                      return (
                        <LinkCard
                          key={index}
                          href={item.link}
                          title={item.title}
                          description={item.description}
                          joined={isLink(block.paragraphs[index - 1])}
                        />
                      );
                    }
                    if ('subheading' in item) {
                      return (
                        <Text
                          key={index}
                          role="heading"
                          aria-level={3}
                          style={[
                            styles.subheading,
                            {
                              fontSize: l.stepTitle * 0.75,
                              lineHeight: l.stepTitle * 0.9,
                              color: c.text,
                            },
                          ]}
                        >
                          {item.subheading}
                        </Text>
                      );
                    }
                    if ('socials' in item) {
                      return <Socials key={index} items={item.socials} />;
                    }
                    if ('summary' in item) {
                      return <ListCard key={index} items={item.summary} />;
                    }
                    if ('task' in item) {
                      return <Task key={index} task={item.task} />;
                    }
                    if ('checkpoint' in item) {
                      return (
                        <Checkpoint
                          key={index}
                          items={item.checkpoint}
                          commit={item.commit}
                          repo={item.repo}
                        />
                      );
                    }
                    return <Diagram key={index} name={item.diagram} caption={item.caption} />;
                  })}
                </View>
              ))}
            </View>
          ) : null}

          {numbered ? <SectionNav section={numbered} /> : null}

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

function isLink(item: ContentItem | undefined) {
  return typeof item === 'object' && item !== null && 'link' in item;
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
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  back: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    height: 44,
    paddingHorizontal: 18,
    borderRadius: 999,
    borderWidth: 1,
  },
  backText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 15,
  },
  hero: {
    alignItems: 'flex-start',
  },
  text: {
    gap: 20,
    maxWidth: 820,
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
  blocks: {
    maxWidth: 820,
  },
  block: {
    gap: 16,
  },
  blockHeading: {
    fontFamily: fonts.display,
  },
  subheading: {
    fontFamily: fonts.display,
    marginTop: 16,
  },
  paragraph: {
    fontFamily: fonts.body,
  },
  link: {
    textDecorationLine: 'underline',
  },
  hidden: {
    position: 'absolute',
    width: 1,
    height: 1,
    overflow: 'hidden',
    opacity: 0,
  },
  footer: {
    borderTopWidth: 1,
    paddingTop: 28,
    paddingBottom: 48,
    fontFamily: fonts.body,
  },
});
