import type { Motion } from '../theme/navMotion';
import snapshot from './prototype.json';

export type Value = string | number | boolean;
type Expr = Value | [string, ...Expr[]];
type Block = [Expr, Action[]];
type Action = ['set', string, Expr] | ['if', ...Block[]] |
  ['NAVIGATE' | 'OVERLAY' | 'SWAP' | 'BACK' | 'CLOSE', number?, Motion?];
export type Event = {
  n: string; x: number; y: number; w: number; h: number;
  delay?: number; visible?: string; actions: Action[];
};
export const events = snapshot.events as unknown as Event[][];
export const state: Record<string, Value> = {...snapshot.defaults};
// Onboarding and home settings use different Figma IDs for the same preference.
const homePreferences: Record<string,string> = {};
for (const [onboarding, home] of [
  ['2607:3526', '2304:3468'], ['2607:3530', '2304:3477'],
  ['2607:3534', '2304:3486'], ['2607:3538', '2304:3504'],
]) {
  homePreferences[onboarding] = home;
  homePreferences[home] = onboarding;
}

function read(expr: Expr): Value {
  if (!Array.isArray(expr)) return expr;
  const [op, ...args] = expr;
  const [a,b] = args.map(read);
  switch (op) {
    case 'var': return state[String(a)];
    case 'AND': return Boolean(a && b);
    case 'OR': return Boolean(a || b);
    case 'NOT': return !a;
    case 'EQUALS': return a === b;
    case 'GREATER_THAN': return a > b;
    case 'LESS_THAN': return a < b;
    case 'MULTIPLICATION': return Number(a) * Number(b);
    case 'SUBTRACTION': return Number(a) - Number(b);
    case 'ADDITION': return typeof a === 'string' || typeof b === 'string'
      ? String(a) + String(b) : Number(a) + Number(b);
    case 'STRINGIFY': return String(a);
    default: throw new Error('Unknown Figma expression: ' + op);
  }
}

// Figma evaluates each action against the values set by earlier actions.
export function execute(actions: Action[], route: (kind: string, target?: number, motion?: Motion) => void) {
  for (const action of actions) {
    if (action[0] === 'set') {
      const key = action[1];
      state[key] = read(action[2]);
      if (homePreferences[key]) state[homePreferences[key]] = state[key];
      if (key === '2607:3695' && state[key]) state['2607:3696'] = snapshot.defaults['2607:3696'];
    }
    else if (action[0] === 'if') {
      const [, ...blocks] = action;
      const match = blocks.find(([condition]) => read(condition));
      if (match) execute(match[1], route);
    } else route(action[0], action[1], action[2]);
  }
}
