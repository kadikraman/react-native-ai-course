import type { GestureResponderEvent } from 'react-native';

type ClickInfo = {
  metaKey?: boolean;
  ctrlKey?: boolean;
  shiftKey?: boolean;
  altKey?: boolean;
  button?: number;
};

// A left click with no modifier keys. Other clicks, such as opening a link in
// a new tab, are left to the browser.
export function isPlainClick(event: GestureResponderEvent) {
  const click = event as unknown as ClickInfo;
  return !(
    click.metaKey ||
    click.ctrlKey ||
    click.shiftKey ||
    click.altKey ||
    (click.button ?? 0) > 0
  );
}
