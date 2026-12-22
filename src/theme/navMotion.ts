export type Motion = { type: 'fade' | 'moveLeft'; ms: number };
export const TAB_SCREENS = new Set(['s21', 's61', 's91', 's99']);

// Most prototype links dissolve in 200 ms. Other links carry their own timing.
const defaultMotion: Motion = { type: 'fade', ms: 200 };
let nextMotion = defaultMotion;

export function setNextMotion(motion = defaultMotion) {
  nextMotion = motion;
}

export function consumeMotion() {
  const motion = nextMotion;
  nextMotion = defaultMotion;
  return motion;
}
