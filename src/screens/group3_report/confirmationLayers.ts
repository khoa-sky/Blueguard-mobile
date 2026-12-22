import type { Layer } from '@/components/DesignScreen';
import { state } from '@/data/prototype';

export function confirmationLayers(items: Layer[]): Layer[] {
  const isDuplicate = items.some(o => o.bind === '2607:3589');
  const ready = state[isDuplicate ? '2607:3588' : '2607:3595'];
  const first = state[isDuplicate ? '2607:3587' : '2607:3594'];
  const firstOption = items.find(o => o.icon === 'CircleCheck');
  return items.map(o => {
    if (o.icon !== 'CircleCheck' || (ready && first === (o === firstOption))) return o;
    return { x: o.x + 2, y: o.y + 2, w: 18, h: 18, b: '#89a69fff', bw: 1.5, r: 9 };
  });
}
