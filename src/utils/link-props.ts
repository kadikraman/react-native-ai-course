// React Native Web renders a view with an href as an anchor, so links work with
// a middle click, a new tab, and crawlers. React Native's types do not list href.
export function linkProps(href: string) {
  return { href, role: 'link' } as {};
}
