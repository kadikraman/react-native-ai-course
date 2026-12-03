import { StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/components/theme-provider';
import { fonts } from '@/theme';

// What a section covers, at its start.
export function ListCard({ items }: { items: string[] }) {
  const { c, l, isDesktop } = useTheme();
  const lineHeight = l.body * 1.6;

  return (
    <View style={[styles.card, { borderColor: c.edge, padding: isDesktop ? 24 : 16 }]}>
      <Text style={[styles.label, { color: c.accent }]}>In this section</Text>
      <View role="list" style={styles.list}>
        {items.map((item) => (
          <View key={item} role="listitem" style={styles.item}>
            <View
              aria-hidden
              style={[styles.dot, { marginTop: (lineHeight - 10) / 2, backgroundColor: c.accent }]}
            />
            <Text style={[styles.text, { fontSize: l.body, lineHeight, color: c.text }]}>
              {item}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    gap: 12,
    borderRadius: 20,
    borderWidth: 1.2,
  },
  label: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
  list: {
    gap: 6,
  },
  item: {
    flexDirection: 'row',
    gap: 14,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  text: {
    flex: 1,
    fontFamily: fonts.body,
  },
});
