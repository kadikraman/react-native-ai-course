import { useRef, type ComponentRef } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ModeIcon } from '@/components/mode-icon';
import { useTheme } from '@/components/theme-provider';
import { animateThemeChange } from '@/utils/view-transitions';

export function ModeToggle() {
  const { c, scheme, toggleScheme } = useTheme();
  const isDark = scheme === 'dark';
  const ref = useRef<ComponentRef<typeof View>>(null);

  const onPress = () => {
    ref.current?.measureInWindow((x, y, width, height) =>
      animateThemeChange(toggleScheme, { x: x + width / 2, y: y + height / 2 }),
    );
  };

  return (
    <Pressable
      ref={ref}
      onPress={onPress}
      role="button"
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      style={[styles.toggle, { borderColor: c.muted }]}
    >
      <ModeIcon sun={isDark} color={c.text} background={c.bg} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  toggle: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 44,
    height: 44,
    borderRadius: 999,
    borderWidth: 1,
  },
});
