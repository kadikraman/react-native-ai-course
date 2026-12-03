import { MoonIcon, SunIcon } from '@/components/icons';

type Props = {
  sun: boolean;
  color: string;
  background: string;
};

// Platforms other than web swap the icons without a morph.
export function ModeIcon({ sun, color }: Props) {
  return sun ? <SunIcon color={color} /> : <MoonIcon color={color} />;
}
