import type { Layer } from '@/components/DesignScreen';
import { state } from '@/data/prototype';

// The empty ring and the full Lucide glyph are mutually exclusive.
export function selectionLayers(layers: Layer[]): Layer[] {
  return layers.map(o => {
    if (o.icon !== 'CircleCheck' || !o.visible || state[o.visible]) return o;
    return {
      x: o.x + 2, y: o.y + 2, w: 18, h: 18,
      b: '#89a69fff', bw: 1.5, r: 9,
    };
  });
}
