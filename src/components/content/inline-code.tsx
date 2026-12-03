import { StyleSheet, Text } from 'react-native';

import { useTheme } from '@/components/theme-provider';
import { fonts } from '@/theme';

// Code inside a sentence, such as a file name or a value to type.
export function InlineCode({ text, size }: { text: string; size: number }) {
  const { c } = useTheme();
  return (
    <Text style={[styles.code, { fontSize: size * 0.88, backgroundColor: c.chip, color: c.text }]}>
      {text}
    </Text>
  );
}

const styles = StyleSheet.create({
  code: {
    fontFamily: fonts.mono,
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 5,
  },
});
