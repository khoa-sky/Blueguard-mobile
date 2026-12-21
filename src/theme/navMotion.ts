export type NavKind = 'tab' | 'push' | 'back' | 'modal';

export const TAB_SCREENS = new Set(['s21', 's61', 's91', 's99']);
export const MODAL_SCREENS = new Set(['s28', 's35', 's65', 's70']);

let nextMotion: NavKind = 'push';

export function setNextMotion(kind: NavKind) {
  nextMotion = kind;
}

export function consumeMotion(): NavKind {
  const current = nextMotion;
  nextMotion = 'push';
  return current;
}
