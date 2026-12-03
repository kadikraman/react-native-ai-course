// Home state that outlives the screen, so coming back from a section restores
// the scroll position.
export const homeMemory = {
  visited: false,
  scrollY: 0,
};
