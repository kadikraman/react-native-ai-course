import { StyleSheet, Text, View } from 'react-native';

import { AppGallery } from '@/components/app-gallery';
import { CodeTimeline } from '@/components/code-timeline';
import { ExpoStack } from '@/components/expo-stack';
import { FrameworkPaths } from '@/components/framework-paths';
import { ModelRoles } from '@/components/model-roles';
import { ShareYourApp } from '@/components/share-your-app';
import { StoreTiers } from '@/components/store-tiers';
import { useTheme } from '@/components/theme-provider';
import type { DiagramName } from '@/sections';
import { fonts } from '@/theme';

const diagrams: Record<DiagramName, () => React.ReactNode> = {
  'code-timeline': CodeTimeline,
  'app-gallery': AppGallery,
  'expo-stack': ExpoStack,
  'framework-paths': FrameworkPaths,
  'model-roles': ModelRoles,
  'share-your-app': ShareYourApp,
  'store-tiers': StoreTiers,
};

// A full width diagram, with an optional caption under it.
export function Diagram({ name, caption }: { name: DiagramName; caption?: string }) {
  const { c, l } = useTheme();
  const Drawing = diagrams[name];

  return (
    <View role="figure" style={styles.figure}>
      <Drawing />
      {caption ? (
        <Text
          style={[styles.caption, { fontSize: l.foot, lineHeight: l.foot * 1.5, color: c.muted }]}
        >
          {caption}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  figure: {
    width: '100%',
    gap: 16,
    marginVertical: 8,
  },
  caption: {
    fontFamily: fonts.body,
  },
});
