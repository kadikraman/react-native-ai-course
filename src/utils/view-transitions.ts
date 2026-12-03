export type Point = { x: number; y: number };

export function animateThemeChange(update: () => void, _origin: Point) {
  update();
}
