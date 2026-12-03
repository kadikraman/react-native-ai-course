import { DMMono_400Regular } from '@expo-google-fonts/dm-mono';
import {
  DMSans_400Regular,
  DMSans_400Regular_Italic,
  DMSans_500Medium,
  DMSans_700Bold,
} from '@expo-google-fonts/dm-sans';
import { DMSerifDisplay_400Regular } from '@expo-google-fonts/dm-serif-display';
import { useFonts } from 'expo-font';
import { Slot } from 'expo-router';

import { ThemeProvider } from '@/components/theme-provider';

export default function RootLayout() {
  useFonts({
    DMSerifDisplay_400Regular,
    DMSans_400Regular,
    DMSans_400Regular_Italic,
    DMSans_500Medium,
    DMSans_700Bold,
    DMMono_400Regular,
  });

  return (
    <ThemeProvider>
      <Slot />
    </ThemeProvider>
  );
}
