import type { ReactNode } from 'react';
import { StyleSheet, Text, View, type TextStyle } from 'react-native';

import { useTheme } from '@/components/theme-provider';
import type { ListItem } from '@/sections';

type Props = {
  items: ListItem[];
  textStyle: TextStyle & { lineHeight: number };
  renderText: (text: string) => ReactNode;
  level?: number;
};

// A bullet list. An array right after an item is a second level list under it.
// The first level has filled dots, the second level open rings.
export function BulletList({ items, textStyle, renderText, level = 0 }: Props) {
  const { c } = useTheme();
  const entries: { text: string; children?: string[] }[] = [];
  for (const item of items) {
    if (Array.isArray(item)) {
      const parent = entries[entries.length - 1];
      if (parent) {
        parent.children = item;
      }
    } else {
      entries.push({ text: item });
    }
  }
  const dot = level === 0 ? 10 : 8;

  return (
    <View role="list" style={[styles.list, level > 0 && styles.nested]}>
      {entries.map((entry) => (
        <View key={entry.text} role="listitem" style={styles.item}>
          <View
            aria-hidden
            style={[
              {
                width: dot,
                height: dot,
                borderRadius: dot / 2,
                marginTop: (textStyle.lineHeight - dot) / 2,
              },
              level === 0
                ? { backgroundColor: c.accent }
                : { borderWidth: 1.5, borderColor: c.accent },
            ]}
          />
          <View style={styles.body}>
            <Text style={textStyle}>{renderText(entry.text)}</Text>
            {entry.children ? (
              <BulletList
                items={entry.children}
                textStyle={textStyle}
                renderText={renderText}
                level={level + 1}
              />
            ) : null}
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: 6,
  },
  nested: {
    marginTop: 6,
  },
  item: {
    flexDirection: 'row',
    gap: 14,
  },
  body: {
    flex: 1,
  },
});
