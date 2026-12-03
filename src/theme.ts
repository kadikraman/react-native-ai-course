export const palettes = {
  light: {
    bg: '#FAF9F6',
    surface: '#F0ECE6',
    text: '#1F2328',
    muted: '#5B606A',
    accent: '#2D4A8A',
    // Borders and lines in diagrams.
    edge: '#1F2328',
    // Content components: docs link rules and tile, checkpoint outline.
    rule: '#DCD6CC',
    softBlue: '#D9E3EA',
    outline: '#C9C2B6',
    // The command chip background inside a task.
    chip: '#FFFFFF',
    obj: '#FFFFFF',
    sun: '#EFCFAE',
    leaf: '#93A58C',
    t0: '#EBDDD0',
    t1: '#D9E3EA',
    t2: '#E2E7D8',
    t3: '#EFDCD4',
    t4: '#E3E1EC',
    t5: '#F2E6BF',
    t6: '#F4D2E1',
  },
  dark: {
    bg: '#16181C',
    surface: '#23262C',
    text: '#ECEAE5',
    muted: '#A7ABB3',
    accent: '#A3B8EC',
    edge: '#5B606A',
    rule: '#33373E',
    softBlue: '#233140',
    outline: '#454A52',
    chip: '#16181C',
    obj: '#2B2F36',
    sun: '#F0B66E',
    leaf: '#8CC47A',
    t0: '#C4835C',
    t1: '#5585C2',
    t2: '#76A062',
    t3: '#CC7463',
    t4: '#8A7FD0',
    t5: '#C9A94A',
    t6: '#C76A9A',
  },
};

export type Scheme = keyof typeof palettes;
export type Palette = (typeof palettes)[Scheme];

export const fonts = {
  display: 'DMSerifDisplay_400Regular',
  body: 'DMSans_400Regular',
  bodyMedium: 'DMSans_500Medium',
  bodyBold: 'DMSans_700Bold',
  bodyItalic: 'DMSans_400Regular_Italic',
  mono: 'DMMono_400Regular',
};

export const maxContentWidth = 1040;
export const desktopMinWidth = 768;

export type Layout = {
  pad: number;
  barTop: number;
  heroTop: number;
  heroBottom: number;
  label: number;
  title: number;
  sub: number;
  partTitle: number;
  journeyTop: number;
  finish: number;
  finishArt: number;
  finishPad: number;
  foot: number;
  nodeHeight: number;
  stepRowGap: number;
  stepPad: number;
  stepOuterPad: number;
  numBox: number;
  numSize: number;
  stepTitle: number;
  body: number;
};

export const layouts: Record<'desktop' | 'phone', Layout> = {
  desktop: {
    pad: 32,
    barTop: 20,
    heroTop: 40,
    heroBottom: 24,
    label: 13,
    title: 64,
    sub: 20,
    partTitle: 48,
    journeyTop: 32,
    finish: 36,
    finishArt: 80,
    finishPad: 56,
    foot: 13,
    nodeHeight: 72,
    stepRowGap: 32,
    stepPad: 20,
    stepOuterPad: 0,
    numBox: 40,
    numSize: 17,
    stepTitle: 30,
    body: 16,
  },
  phone: {
    pad: 16,
    barTop: 12,
    heroTop: 24,
    heroBottom: 16,
    label: 12,
    title: 36,
    sub: 16,
    partTitle: 34,
    journeyTop: 24,
    finish: 26,
    finishArt: 64,
    finishPad: 40,
    foot: 13,
    nodeHeight: 48,
    stepRowGap: 16,
    stepPad: 12,
    stepOuterPad: 0,
    numBox: 36,
    numSize: 16,
    stepTitle: 24,
    body: 15,
  },
};

export const motion = {
  hover: 220,
  fold: 300,
  modeChange: 500,
};
