import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

import { state, type Event } from '@/data/prototype';

// Figma 2590:5185 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"Mỹ Khê / 39","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"x":151,"y":59,"w":88,"h":24,"c":"#103f43ff","t":"Bước 3 / 5","z":17,"l":24,"align":"CENTER","sp":-0.102,"font":"BeVietnamPro_700Bold"},
  {"n":"Divider","x":20,"y":103,"w":65,"h":4,"c":"#006e69ff","r":2},
  {"n":"Divider","x":91,"y":103,"w":65,"h":4,"c":"#006e69ff","r":2},
  {"n":"Divider","x":162,"y":103,"w":65,"h":4,"c":"#006e69ff","r":2},
  {"n":"Divider","x":233,"y":103,"w":65,"h":4,"c":"#d6e1dbff","r":2},
  {"n":"Divider","x":304,"y":103,"w":65,"h":4,"c":"#d6e1dbff","r":2},
  {"x":20,"y":138,"w":226,"h":36,"c":"#103f43ff","t":"Có bao nhiêu rác?","z":26,"l":36,"sp":-0.78,"font":"BeVietnamPro_700Bold"},
  {"x":21,"y":184,"w":348,"h":21,"c":"#526a6cff","t":"Ước lượng để đội dọn biển chuẩn bị dụng cụ.","z":14,"l":21,"sp":-0.084,"font":"BeVietnamPro_400Regular"},
  {"n":"Dưới 2 kg","x":20,"y":231,"w":112,"h":122,"c":"#eaefe9ff","r":16},
  {"n":"Dưới 2 kg","x":20,"y":231,"w":112,"h":122,"c":"#103f43ff","r":16,"visible":"2607:3264"},
  {"n":"Lucide / trash-2","x":64,"y":246,"w":24,"h":24,"c":"#344b52ff","icon":"Trash2"},
  {"x":26,"y":280,"w":100,"h":24,"c":"#103f43ff","t":"Ít","z":17,"l":24,"align":"CENTER","sp":-0.102,"font":"BeVietnamPro_700Bold"},
  {"x":26,"y":313,"w":100,"h":18,"c":"#526a6cff","t":"Dưới 2 kg","z":13,"l":18,"align":"CENTER","sp":-0.078,"font":"BeVietnamPro_500Medium"},
  {"n":"2 – 10 kg","x":139,"y":231,"w":112,"h":122,"c":"#eaefe9ff","r":16},
  {"n":"2 – 10 kg","x":139,"y":231,"w":112,"h":122,"c":"#103f43ff","r":16,"visible":"2607:3265"},
  {"n":"Lucide / trash-2","x":183,"y":246,"w":24,"h":24,"c":"#344b52ff","icon":"Trash2"},
  {"x":145,"y":280,"w":100,"h":24,"c":"#103f43ff","t":"Vừa","z":17,"l":24,"align":"CENTER","sp":-0.102,"font":"BeVietnamPro_700Bold"},
  {"x":145,"y":313,"w":100,"h":18,"c":"#526a6cff","t":"2 – 10 kg","z":13,"l":18,"align":"CENTER","sp":-0.078,"font":"BeVietnamPro_500Medium"},
  {"n":"Trên 10 kg","x":258,"y":231,"w":112,"h":122,"c":"#eaefe9ff","r":16},
  {"n":"Trên 10 kg","x":258,"y":231,"w":112,"h":122,"c":"#103f43ff","r":16,"visible":"2607:3266"},
  {"n":"Lucide / trash-2","x":302,"y":246,"w":24,"h":24,"c":"#344b52ff","icon":"Trash2"},
  {"x":264,"y":280,"w":100,"h":24,"c":"#103f43ff","t":"Nhiều","z":17,"l":24,"align":"CENTER","sp":-0.102,"font":"BeVietnamPro_700Bold"},
  {"x":264,"y":313,"w":100,"h":18,"c":"#526a6cff","t":"Trên 10 kg","z":13,"l":18,"align":"CENTER","sp":-0.078,"font":"BeVietnamPro_500Medium"},
  {"x":20,"y":388,"w":142,"h":27,"c":"#103f43ff","t":"Tại hiện trường","z":19,"l":27,"sp":-0.114,"font":"BeVietnamPro_700Bold"},
  {"n":"Sát mép sóng","x":20,"y":425,"w":350,"h":70},
  {"n":"Lucide / waves","x":21,"y":449,"w":22,"h":22,"c":"#344b52ff","icon":"Waves"},
  {"x":57,"y":437,"w":101,"h":21,"c":"#103f43ff","t":"Sát mép sóng","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_600SemiBold"},
  {"x":57,"y":462,"w":180,"h":18,"c":"#526a6cff","t":"Thủy triều có thể cuốn rác đi","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_400Regular"},
  {"n":"Divider","x":57,"y":495,"w":313,"h":1,"c":"#d6e1dbff"},
  {"n":"Cần dụng cụ gắp","x":20,"y":502,"w":350,"h":70},
  {"n":"Lucide / check","x":21,"y":526,"w":22,"h":22,"c":"#000000ff","icon":"Check"},
  {"x":57,"y":514,"w":125,"h":21,"c":"#103f43ff","t":"Cần dụng cụ gắp","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_600SemiBold"},
  {"x":57,"y":539,"w":214,"h":18,"c":"#526a6cff","t":"Rác mắc trong kẽ đá hoặc bụi cây","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_400Regular"},
  {"n":"Divider","x":57,"y":572,"w":313,"h":1,"c":"#d6e1dbff"},
  {"n":"Có vật sắc nhọn","x":20,"y":579,"w":350,"h":70},
  {"n":"Lucide / info","x":21,"y":603,"w":22,"h":22,"c":"#a83b36ff","icon":"Info"},
  {"x":57,"y":591,"w":280,"h":21,"c":"#103f43ff","t":"Có vật sắc nhọn","z":15,"l":21,"sp":-0.09000000357627869,"font":"BeVietnamPro_600SemiBold","bind":"2607:3317","align":"LEFT"},
  {"x":57,"y":616,"w":226,"h":18,"c":"#526a6cff","t":"Kim loại gỉ, mảnh kính hoặc kim tiêm","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":353,"y":605.5,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Divider","x":57,"y":649,"w":313,"h":1,"c":"#d6e1dbff"},
  {"x":22,"y":684,"w":211,"h":20,"c":"#006e69ff","t":"Hướng dẫn an toàn tại bãi biển","z":14,"l":20,"sp":-0.084,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Xác nhận vị trí","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16},
  {"x":141.5,"y":762,"w":107,"h":21,"c":"#ffffffff","t":"Xác nhận vị trí","z":15,"l":21,"align":"CENTER","sp":-0.09,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Lucide / map-pin","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"MapPin"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#344b52ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

function resolveLayers(items: Layer[]): Layer[] {
  // All three cards share one selection, including their labels and trash icon.
  const active = items.find(o => o.y === 231 && o.visible && state[o.visible]);
  if (!active) return items;
  return items.map(o => {
    if (o.x < active.x || o.x >= active.x + active.w || o.y <= 231 || o.y >= 353) return o;
    return { ...o, c: o.y === 313 ? '#c9eee0ff' : '#ffffffff' };
  });
}

function resolveEvents(items: Event[]) {
  // The three extra Figma overlays duplicate the underlying radio hit areas.
  return items.filter(e => !(e.y === 231 && e.visible));
}

export default function S39Screen() {
  return <DesignScreen id="S39" layers={layers} resolveLayers={resolveLayers} resolveEvents={resolveEvents} tone="dark" />;
}
