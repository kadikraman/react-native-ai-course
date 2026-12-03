import * as Clipboard from 'expo-clipboard';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, useReducedMotion } from 'react-native-reanimated';

import { InlineCode } from '@/components/content/inline-code';
import { LinkCard } from '@/components/content/link-card';
import { PromptCard } from '@/components/content/prompt-card';
import { CheckDisc, CheckIcon, CopyIcon, PencilIcon } from '@/components/icons';
import { useTheme } from '@/components/theme-provider';
import type { TaskContent, TaskStep } from '@/sections';
import { fonts, motion } from '@/theme';
import { isFocusVisible } from '@/utils/is-focus-visible';
import { linkProps } from '@/utils/link-props';
import { emphasisFont, splitLinks } from '@/utils/split-links';

// The done state lives in this browser only, so a student keeps their progress
// when they come back. Storage can be missing or blocked, so every use is guarded.
const storageKey = (id: string) => `task-done:${id}`;
const border = 1.5;

function readDone(id: string) {
  try {
    return globalThis.localStorage?.getItem(storageKey(id)) === '1';
  } catch {
    return false;
  }
}

function writeDone(id: string, done: boolean) {
  try {
    if (done) {
      globalThis.localStorage?.setItem(storageKey(id), '1');
    } else {
      globalThis.localStorage?.removeItem(storageKey(id));
    }
  } catch {
    // The task still works, it just is not remembered.
  }
}

// Something the student must do: a "Your turn" tab over an accent outline, with
// numbered steps. Marked as done, it folds to one line.
export function Task({ task }: { task: TaskContent }) {
  const { c, isDesktop } = useTheme();
  const [done, setDone] = useState(false);
  const [expanded, setExpanded] = useState(false);

  // Read the saved state after the first render, so it matches the static HTML.
  useEffect(() => setDone(readDone(task.id)), [task.id]);

  const reducedMotion = useReducedMotion();
  const [height, setHeight] = useState<number | undefined>(undefined);
  // Only a change the student makes animates, not the saved state on load.
  const [animate, setAnimate] = useState(false);
  const change = (update: () => void) => {
    setAnimate(true);
    update();
  };

  const toggle = () =>
    change(() => {
      const next = !done;
      setDone(next);
      setExpanded(false);
      writeDone(task.id, next);
    });

  const open = !done || expanded;

  return (
    <View style={styles.task}>
      <View style={[styles.tab, { backgroundColor: c.accent }]}>
        <PencilIcon color={c.bg} />
        <Text style={[styles.tabText, { color: c.bg }]}>Your turn</Text>
      </View>

      {/* The outline animates its height between the full task and the one line. */}
      <Animated.View
        style={[
          styles.box,
          {
            borderColor: c.accent,
            height,
            transitionProperty: 'height',
            transitionDuration: animate && !reducedMotion ? motion.fold : 0,
            transitionTimingFunction: 'ease-in-out',
          },
        ]}
      >
        <View onLayout={(event) => setHeight(event.nativeEvent.layout.height + border * 2)}>
          {open ? (
            <Animated.View
              key="open"
              entering={animate && !reducedMotion ? FadeIn.duration(motion.fold) : undefined}
              style={
                isDesktop
                  ? { paddingTop: 36, paddingHorizontal: 40, paddingBottom: 40, gap: 32 }
                  : { paddingTop: 24, paddingHorizontal: 20, paddingBottom: 28, gap: 24 }
              }
            >
              <View style={styles.head}>
                <Title text={task.title} size={isDesktop ? 34 : 26} lineHeight={1.12} />
                {task.intro ? (
                  <Text
                    style={[
                      styles.intro,
                      {
                        fontSize: isDesktop ? 18 : 16,
                        lineHeight: (isDesktop ? 18 : 16) * 1.55,
                        color: c.muted,
                      },
                    ]}
                  >
                    {task.intro}
                  </Text>
                ) : null}
              </View>

              <View role="list" style={{ gap: isDesktop ? 28 : 24 }}>
                {task.steps.map((step, index) => (
                  <Step key={step.text} step={step} number={index + 1} />
                ))}
              </View>

              <View style={styles.footer}>
                <DoneButton done={done} onPress={toggle} />
                {done ? (
                  <TextButton
                    label="Collapse"
                    expanded
                    onPress={() => change(() => setExpanded(false))}
                  />
                ) : null}
              </View>
            </Animated.View>
          ) : (
            <Animated.View
              key="done"
              entering={animate && !reducedMotion ? FadeIn.duration(motion.fold) : undefined}
              style={[
                styles.doneRow,
                isDesktop
                  ? { paddingVertical: 22, paddingHorizontal: 28 }
                  : { paddingVertical: 18, paddingHorizontal: 18 },
              ]}
            >
              <CheckDisc c={c} size={28} />
              <View style={styles.doneTitle}>
                <Title text={task.title} size={isDesktop ? 24 : 20} lineHeight={1.2} />
              </View>
              <TextButton
                label="Show steps"
                expanded={false}
                onPress={() => change(() => setExpanded(true))}
              />
            </Animated.View>
          )}
        </View>
      </Animated.View>
    </View>
  );
}

function Title({ text, size, lineHeight }: { text: string; size: number; lineHeight: number }) {
  const { c } = useTheme();
  return (
    <Text
      role="heading"
      aria-level={3}
      style={[styles.title, { fontSize: size, lineHeight: size * lineHeight, color: c.text }]}
    >
      {text}
    </Text>
  );
}

function Step({ step, number }: { step: TaskStep; number: number }) {
  const { c, isDesktop } = useTheme();
  const size = isDesktop ? 18 : 16;
  const lineHeight = size * 1.5;

  return (
    <View role="listitem" style={[styles.step, { gap: isDesktop ? 18 : 12 }]}>
      <View
        aria-hidden
        style={[styles.number, { backgroundColor: c.softBlue, marginTop: (lineHeight - 30) / 2 }]}
      >
        <Text style={[styles.numberText, { color: c.text }]}>{number}</Text>
      </View>
      <View style={styles.stepContent}>
        <Text style={[styles.stepText, { fontSize: size, lineHeight, color: c.text }]}>
          {splitLinks(step.text).map((part, index) =>
            part.href ? (
              <Text
                key={index}
                {...linkProps(part.href)}
                {...({ hrefAttrs: { target: '_blank', rel: 'noopener' } } as {})}
                style={[styles.inlineLink, { color: c.accent }]}
              >
                {part.text}
              </Text>
            ) : part.code ? (
              <InlineCode key={index} text={part.text} size={size} />
            ) : emphasisFont(part) ? (
              <Text key={index} style={{ fontFamily: emphasisFont(part) }}>
                {part.text}
              </Text>
            ) : (
              part.text
            ),
          )}
        </Text>
        {step.command ? <CommandChip command={step.command} /> : null}
        {step.commands?.map(({ label, command }) => (
          <View key={command} style={styles.labelled}>
            <Text style={[styles.commandLabel, { color: c.muted }]}>{label}</Text>
            <CommandChip command={command} />
          </View>
        ))}
        {step.prompt ? <PromptCard prompt={step.prompt} compact /> : null}
        {step.prompts ? <PromptChoice prompts={step.prompts} /> : null}
        {step.link ? (
          <LinkCard
            href={step.link.href}
            title={step.link.title}
            description={step.link.description}
            compact
          />
        ) : null}
      </View>
    </View>
  );
}

// One prompt with versions, such as one per platform. The buttons pick the version.
function PromptChoice({ prompts }: { prompts: { label: string; prompt: string }[] }) {
  const [selected, setSelected] = useState(0);
  return (
    <View style={styles.choice}>
      <View role="radiogroup" aria-label="Pick a version of the prompt" style={styles.choiceRow}>
        {prompts.map((item, index) => (
          <ChoiceButton
            key={item.label}
            label={item.label}
            selected={index === selected}
            onPress={() => setSelected(index)}
          />
        ))}
      </View>
      <PromptCard prompt={prompts[selected].prompt} compact />
    </View>
  );
}

function ChoiceButton({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  const { c } = useTheme();
  const [focused, setFocused] = useState(false);
  return (
    <Pressable
      role="radio"
      aria-checked={selected}
      accessibilityState={{ checked: selected }}
      onPress={onPress}
      onFocus={(event) => setFocused(isFocusVisible(event))}
      onBlur={() => setFocused(false)}
      style={({ pressed }) => [
        styles.choiceButton,
        {
          borderColor: selected ? c.accent : c.outline,
          backgroundColor: selected ? c.accent : 'transparent',
          opacity: pressed ? 0.8 : 1,
        },
        focused && { outlineWidth: 2, outlineStyle: 'solid', outlineColor: c.accent },
      ]}
    >
      <Text style={[styles.choiceText, { color: selected ? c.bg : c.text }]}>{label}</Text>
    </Pressable>
  );
}

// A terminal command with a copy button.
function CommandChip({ command }: { command: string }) {
  const { c } = useTheme();
  const [copied, setCopied] = useState(false);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (!copied) {
      return;
    }
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      // On the web, this is false when the browser did not copy the text.
      setCopied(await Clipboard.setStringAsync(command));
    } catch {
      // The browser blocked the clipboard. The text can still be selected.
    }
  };

  return (
    <View style={[styles.chip, { backgroundColor: c.chip, borderColor: c.rule }]}>
      <Text aria-hidden style={[styles.mono, { color: c.muted }]}>
        $
      </Text>
      <Text selectable style={[styles.mono, styles.command, { color: c.text }]}>
        {command}
      </Text>
      <View aria-hidden style={[styles.chipRule, { backgroundColor: c.rule }]} />
      <Pressable
        onPress={copy}
        onFocus={(event) => setFocused(isFocusVisible(event))}
        onBlur={() => setFocused(false)}
        aria-label={copied ? 'Command copied' : 'Copy command'}
        hitSlop={12}
        style={[
          styles.chipButton,
          focused && { outlineWidth: 2, outlineStyle: 'solid', outlineColor: c.accent },
        ]}
      >
        {copied ? <CheckIcon color={c.accent} /> : <CopyIcon color={c.accent} />}
      </Pressable>
    </View>
  );
}

function DoneButton({ done, onPress }: { done: boolean; onPress: () => void }) {
  const { c } = useTheme();
  const [focused, setFocused] = useState(false);
  return (
    <Pressable
      role="switch"
      aria-checked={done}
      accessibilityState={{ checked: done }}
      onPress={onPress}
      onFocus={(event) => setFocused(isFocusVisible(event))}
      onBlur={() => setFocused(false)}
      style={({ pressed }) => [
        styles.doneButton,
        { backgroundColor: c.accent, opacity: pressed ? 0.8 : 1 },
        focused && { outlineWidth: 2, outlineStyle: 'solid', outlineColor: c.accent },
      ]}
    >
      <CheckIcon color={c.bg} size={18} />
      <Text style={[styles.doneText, { color: c.bg }]}>{done ? 'Done' : 'Mark as done'}</Text>
    </Pressable>
  );
}

function TextButton({
  label,
  expanded,
  onPress,
}: {
  label: string;
  expanded: boolean;
  onPress: () => void;
}) {
  const { c } = useTheme();
  const [focused, setFocused] = useState(false);
  return (
    <Pressable
      role="button"
      aria-expanded={expanded}
      onPress={onPress}
      onFocus={(event) => setFocused(isFocusVisible(event))}
      onBlur={() => setFocused(false)}
      style={({ pressed }) => [
        styles.textButton,
        { opacity: pressed ? 0.6 : 1 },
        focused && { outlineWidth: 2, outlineStyle: 'solid', outlineColor: c.accent },
      ]}
    >
      <Text style={[styles.textButtonText, { color: c.accent }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  choice: {
    gap: 14,
  },
  choiceRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  choiceButton: {
    borderWidth: 1.5,
    borderRadius: 999,
    paddingVertical: 6,
    paddingHorizontal: 14,
    outlineOffset: 2,
  },
  choiceText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 15,
  },
  task: {
    width: '100%',
    marginVertical: 8,
  },
  tab: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingTop: 10,
    paddingBottom: 9,
    paddingHorizontal: 18,
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
  },
  tabText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    letterSpacing: 13 * 0.12,
    textTransform: 'uppercase',
  },
  box: {
    overflow: 'hidden',
    borderWidth: border,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  head: {
    gap: 10,
  },
  title: {
    fontFamily: fonts.display,
  },
  intro: {
    fontFamily: fonts.body,
  },
  step: {
    flexDirection: 'row',
  },
  number: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  numberText: {
    fontFamily: fonts.display,
    fontSize: 16,
  },
  stepContent: {
    flex: 1,
    gap: 14,
  },
  stepText: {
    fontFamily: fonts.body,
  },
  inlineLink: {
    textDecorationLine: 'underline',
  },
  labelled: {
    gap: 6,
  },
  commandLabel: {
    fontFamily: fonts.bodyMedium,
    fontSize: 14,
  },
  chip: {
    alignSelf: 'flex-start',
    maxWidth: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderRadius: 10,
  },
  mono: {
    fontFamily: fonts.mono,
    fontSize: 15,
  },
  command: {
    flexShrink: 1,
  },
  chipRule: {
    width: 1,
    alignSelf: 'stretch',
  },
  chipButton: {
    borderRadius: 4,
    outlineOffset: 2,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  doneButton: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minHeight: 48,
    paddingHorizontal: 22,
    borderRadius: 999,
    outlineOffset: 3,
    transitionProperty: 'opacity',
    transitionDuration: '150ms',
  },
  doneText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 16,
  },
  doneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  doneTitle: {
    flex: 1,
  },
  textButton: {
    minHeight: 44,
    justifyContent: 'center',
    borderRadius: 6,
    outlineOffset: 2,
  },
  textButtonText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 15,
  },
});
