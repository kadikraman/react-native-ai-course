import type { NativeSyntheticEvent, TargetedEvent } from 'react-native';

type FocusTarget = { matches?: (selector: string) => boolean };

// True when the browser would show a focus ring, such as after a Tab key press,
// and false after a mouse click.
export function isFocusVisible(event: NativeSyntheticEvent<TargetedEvent>) {
  const target = (event.nativeEvent as unknown as { target?: FocusTarget }).target;
  return target?.matches?.(':focus-visible') ?? true;
}
