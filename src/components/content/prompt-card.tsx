import * as Clipboard from 'expo-clipboard';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { CheckIcon, CopyIcon } from '@/components/icons';
import { useTheme } from '@/components/theme-provider';
import appPlanSkill from '../../../skills/app-plan/SKILL.md';
import { fonts } from '@/theme';
import { isFocusVisible } from '@/utils/is-focus-visible';

// A prompt for students to copy into their own agent, so they get results close
// to the ones shown in the workshop. A large quote mark, with no box around it.
// A compact prompt is smaller, for use inside a task step.
// {site} in a prompt becomes the address of this site, such as for a file in public/.
// {skill:app-plan} becomes the text of that skill.
export function PromptCard({ prompt: text, compact }: { prompt: string; compact?: boolean }) {
  const { c, isDesktop } = useTheme();
  // The static HTML has no address, so the origin is read after the first render.
  const [site, setSite] = useState('');
  useEffect(() => setSite(globalThis.location?.origin ?? ''), []);
  const prompt = text.replaceAll('{site}', site).replaceAll('{skill:app-plan}', appPlanSkill);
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
      setCopied(await Clipboard.setStringAsync(prompt));
    } catch {
      // The browser blocked the clipboard. The text can still be selected and copied.
    }
  };

  const quote = compact ? (isDesktop ? 64 : 48) : isDesktop ? 96 : 64;
  const size = compact ? 16 : isDesktop ? 18 : 16;

  return (
    <View style={[styles.row, { gap: isDesktop ? 18 : 12 }]}>
      <Text
        aria-hidden
        style={[styles.quote, { fontSize: quote, lineHeight: quote * 0.8, color: c.accent }]}
      >
        “
      </Text>
      <View style={styles.column}>
        <Text
          selectable
          style={[styles.prompt, { fontSize: size, lineHeight: size * 1.7, color: c.text }]}
        >
          {prompt}
        </Text>
        <View style={styles.footer}>
          <View aria-hidden style={[styles.rule, { backgroundColor: c.accent }]} />
          <Pressable
            onPress={copy}
            onFocus={(event) => setFocused(isFocusVisible(event))}
            onBlur={() => setFocused(false)}
            aria-label="Copy prompt"
            style={({ pressed }) => [
              styles.button,
              { opacity: pressed ? 0.6 : 1 },
              focused && { outlineWidth: 2, outlineStyle: 'solid', outlineColor: c.accent },
            ]}
          >
            {copied ? <CheckIcon color={c.accent} /> : <CopyIcon color={c.accent} />}
            <Text style={[styles.buttonText, { color: c.accent }]}>
              {copied ? 'Copied' : 'Copy prompt'}
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    width: '100%',
    flexDirection: 'row',
    marginVertical: 8,
  },
  quote: {
    fontFamily: fonts.display,
  },
  column: {
    flex: 1,
    gap: 16,
  },
  prompt: {
    fontFamily: fonts.mono,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  rule: {
    width: 48,
    height: 2,
  },
  button: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderRadius: 6,
    outlineOffset: 2,
    transitionProperty: 'opacity',
    transitionDuration: '150ms',
  },
  buttonText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 15,
  },
});
