import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { InlineCode } from '@/components/content/inline-code';
import { CheckDisc, CommitIcon, ExternalIcon, FlagIcon } from '@/components/icons';
import { useTheme } from '@/components/theme-provider';
import { fonts } from '@/theme';
import { workshopRepo } from '@/sections';
import { checkpointLink } from '@/utils/checkpoint-link';
import { isFocusVisible } from '@/utils/is-focus-visible';
import { linkProps } from '@/utils/link-props';
import { emphasisFont, splitLinks } from '@/utils/split-links';

const dots = 14;
const border = 1.5;

// Where a student should be at the end of a section. A ticket with a flag stub,
// a dotted perforation, and a notch at each end of the perforation.
export function Checkpoint({
  items,
  commit,
  repo,
}: {
  items: string[];
  commit?: string;
  repo?: boolean;
}) {
  const { c, isDesktop } = useTheme();
  const stub = isDesktop ? 150 : 92;
  const perforation = isDesktop ? 148 : 90;
  const notch = isDesktop ? 136 : 78;
  const size = isDesktop ? 18 : 16;
  const lineHeight = size * 1.4;
  const label = isDesktop ? 12 : 10;

  const notchStyle = {
    left: notch,
    backgroundColor: c.bg,
    borderColor: c.outline,
  };

  return (
    <View style={[styles.ticket, { borderColor: c.outline }]}>
      <View style={[styles.stub, { width: stub }]}>
        <FlagIcon c={c} size={isDesktop ? 36 : 26} />
        <Text
          style={[styles.label, { fontSize: label, letterSpacing: label * 0.12, color: c.text }]}
        >
          Checkpoint
        </Text>
        <CommitPill commit={commit} repo={repo} />
      </View>

      <View aria-hidden style={[styles.perforation, { left: perforation - 1 }]}>
        {Array.from({ length: dots }, (_, index) => (
          <View key={index} style={[styles.dot, { backgroundColor: c.outline }]} />
        ))}
      </View>
      <View aria-hidden style={[styles.notch, styles.notchTop, notchStyle]} />
      <View aria-hidden style={[styles.notch, styles.notchBottom, notchStyle]} />

      <View
        role="list"
        style={[
          styles.list,
          isDesktop
            ? { paddingVertical: 28, paddingRight: 28, paddingLeft: 32, gap: 14 }
            : { paddingVertical: 22, paddingRight: 18, paddingLeft: 22, gap: 12 },
        ]}
      >
        {items.map((item) => (
          <View key={item} role="listitem" style={styles.item}>
            <View style={{ marginTop: (lineHeight - 24) / 2 }}>
              <CheckDisc c={c} />
            </View>
            <Text style={[styles.text, { fontSize: size, lineHeight, color: c.text }]}>
              {splitLinks(item).map((part, index) =>
                part.code ? (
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
          </View>
        ))}
      </View>
    </View>
  );
}

// The workshop app's changes in this section, or with repo, the workshop app repo.
// A section with no app changes has no commit.
function CommitPill({ commit, repo }: { commit?: string; repo?: boolean }) {
  const { c, isDesktop } = useTheme();
  const [focused, setFocused] = useState(false);
  const iconSize = isDesktop ? 14 : 11;
  const pill = isDesktop
    ? { paddingVertical: 5, paddingHorizontal: 10, gap: 5 }
    : { paddingVertical: 4, paddingHorizontal: 7, gap: 4 };
  const textSize = { fontSize: isDesktop ? 13 : 11 };

  if (!commit && !repo) return null;

  const short = commit ? commit.slice(0, 7) : 'repo';
  return (
    <Pressable
      {...linkProps(commit ? checkpointLink(commit) : workshopRepo)}
      // Opens in a new tab, so the course page stays open.
      {...({ hrefAttrs: { target: '_blank', rel: 'noopener' } } as {})}
      aria-label={
        commit
          ? `View the changes in this section, up to commit ${short}`
          : 'View the workshop app repo on GitHub'
      }
      onFocus={(event) => setFocused(isFocusVisible(event))}
      onBlur={() => setFocused(false)}
      style={[
        styles.pill,
        pill,
        { borderColor: c.outline },
        focused && { outlineWidth: 2, outlineStyle: 'solid', outlineColor: c.accent },
      ]}
    >
      <CommitIcon color={c.accent} size={iconSize} />
      <Text style={[styles.hash, textSize, { color: c.accent }]}>{short}</Text>
      {isDesktop ? <ExternalIcon color={c.accent} /> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  ticket: {
    width: '100%',
    flexDirection: 'row',
    borderWidth: border,
    borderRadius: 20,
    marginVertical: 8,
  },
  stub: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 24,
  },
  label: {
    fontFamily: fonts.bodyMedium,
    textTransform: 'uppercase',
  },
  perforation: {
    position: 'absolute',
    top: 20,
    bottom: 20,
    width: 2,
    justifyContent: 'space-between',
  },
  dot: {
    width: 2,
    height: 2,
    borderRadius: 1,
  },
  notch: {
    position: 'absolute',
    width: 26,
    height: 14.5,
    borderWidth: border,
  },
  notchTop: {
    top: -border,
    borderTopWidth: 0,
    borderBottomLeftRadius: 13,
    borderBottomRightRadius: 13,
  },
  notchBottom: {
    bottom: -border,
    borderBottomWidth: 0,
    borderTopLeftRadius: 13,
    borderTopRightRadius: 13,
  },
  list: {
    flex: 1,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 999,
    marginTop: 4,
    outlineOffset: 2,
  },
  hash: {
    fontFamily: fonts.mono,
  },
  item: {
    flexDirection: 'row',
    gap: 14,
  },
  text: {
    flex: 1,
    fontFamily: fonts.body,
  },
});
