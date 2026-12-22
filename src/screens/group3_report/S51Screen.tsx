import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

import { state, type Event } from '@/data/prototype';

// Figma 2590:6142 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S51 — Ảnh đính kèm báo cáo","x":0,"y":0,"w":390,"h":844,"c":"#f7f4eeff"},
  {"n":"Mỹ Khê / 51","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"x":145,"y":59,"w":100,"h":21,"c":"#103f43ff","t":"Ảnh đính kèm","z":15,"l":21,"sp":-0.09,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Camera","x":289,"y":50,"w":83,"h":44},
  {"x":318,"y":62,"w":52,"h":18,"c":"#006e69ff","t":"Camera","z":13,"l":18,"sp":-0.078,"align":"RIGHT","font":"BeVietnamPro_700Bold"},
  {"x":20,"y":120,"w":181,"h":34,"c":"#103f43ff","t":"Ảnh hiện trường","z":24,"l":34,"sp":-0.72,"font":"BeVietnamPro_700Bold"},
  {"x":273,"y":130,"w":94,"h":20,"c":"#006e69ff","t":"2 / 4 ảnh","z":14,"l":20,"sp":-0.0840000033378601,"align":"RIGHT","font":"BeVietnamPro_600SemiBold","bind":"4084:128"},
  {"x":21,"y":163,"w":348,"h":42,"c":"#526a6cff","t":"Chạm vào ảnh để đặt làm ảnh bìa hoặc sửa chú thích.","z":14,"l":21,"sp":-0.084,"font":"BeVietnamPro_400Regular"},
  {"n":"Pexels · Ron Lach / 9034663","x":20,"y":228,"w":350,"h":210,"image":"059d9ac1b100","r":16},
  {"n":"Ảnh bìa","x":33,"y":241,"w":70,"h":27,"c":"#f9f8f2ff","r":14},
  {"x":44,"y":246,"w":46,"h":17,"c":"#103f43ff","t":"Ảnh bìa","z":12,"l":17,"sp":-0.07200000286102295,"font":"BeVietnamPro_600SemiBold","bind":"4084:135","align":"LEFT"},
  {"n":"Lucide / pencil-line","x":21,"y":614.5,"w":22,"h":22,"c":"#344b52ff","icon":"PencilLine"},
  {"x":57,"y":603,"w":281,"h":21,"c":"#103f43ff","t":"Rác dọc mép triều","z":15,"l":21,"sp":-0.09000000357627869,"font":"BeVietnamPro_600SemiBold","bind":"4084:118","align":"LEFT"},
  {"x":57,"y":627.5,"w":110,"h":18,"c":"#526a6cff","t":"Chú thích ảnh bìa","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":353,"y":617,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Divider","x":57,"y":661,"w":313,"h":1,"c":"#d6e1dbff"},
  {"n":"Lucide / images","x":21,"y":683.5,"w":22,"h":22,"c":"#344b52ff","icon":"Images"},
  {"x":57,"y":684,"w":120,"h":21,"c":"#103f43ff","t":"Chọn từ thư viện","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / chevron-right","x":353,"y":686,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Divider","x":57,"y":724,"w":313,"h":1,"c":"#d6e1dbff"},
  {"n":"Lưu ảnh đính kèm","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16},
  {"x":131,"y":762,"w":128,"h":21,"c":"#ffffffff","t":"Lưu ảnh đính kèm","z":15,"l":21,"sp":-0.09,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / check","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"Check"},
  {"n":"Pexels · Nhi Tran / 19852482","x":20,"y":454,"w":169,"h":121,"image":"9f74c1e5640f","r":16},
  {"n":"Ảnh 02","x":30,"y":464,"w":70,"h":27,"c":"#f9f8f2ff","r":14},
  {"x":35,"y":469,"w":60,"h":17,"c":"#103f43ff","t":"Ảnh 02","z":12,"l":17,"sp":-0.07200000286102295,"font":"BeVietnamPro_600SemiBold","bind":"4084:140","align":"CENTER"},
  {"n":"Thêm ảnh","x":201,"y":454,"w":169,"h":121,"c":"#e0f0e8ff","r":16,"visible":"4084:130"},
  {"n":"Lucide / plus","x":272.5,"y":487.5,"w":26,"h":26,"c":"#344b52ff","icon":"Plus","visible":"4084:130"},
  {"x":252,"y":522,"w":68,"h":20,"c":"#006e69ff","t":"Thêm ảnh","z":14,"l":20,"sp":-0.0840000033378601,"align":"CENTER","font":"BeVietnamPro_600SemiBold","visible":"4084:130"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#1c2e31ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
  {"n":"Ảnh bổ sung 03","x":20,"y":454,"w":169,"h":121,"visible":"4084:153","image":"641c5f33c9fb","r":16},
  {"n":"Nhãn ảnh","x":30,"y":464,"w":70,"h":27,"c":"#f9f8f2ff","r":14,"visible":"4084:153"},
  {"sp":-0.07200000286102295,"x":35,"y":469,"w":60,"h":17,"t":"Ảnh 03","bind":"4084:146","visible":"4084:153","c":"#103f43ff","z":12,"l":17,"align":"CENTER","font":"BeVietnamPro_600SemiBold"},
  {"n":"Ảnh bổ sung 04","x":20,"y":454,"w":169,"h":121,"visible":"4084:157","image":"d9e74754c65f","r":16},
  {"n":"Nhãn ảnh","x":30,"y":464,"w":70,"h":27,"visible":"4084:157","c":"#f9f8f2ff","r":14},
  {"sp":-0.07200000286102295,"x":35,"y":469,"w":60,"h":17,"t":"Ảnh 04","bind":"4084:151","visible":"4084:157","c":"#103f43ff","z":12,"l":17,"align":"CENTER","font":"BeVietnamPro_600SemiBold"},
];

// Photo 2, optional photos and the add tile share one row, in that order.
function thumbnail<T extends Layer | Event>(o: T): T {
  if (o.y < 454 || o.y >= 575) return o;
  const third = !!state['4084:153'];
  const fourth = !!state['4084:157'];
  const columns = third || fourth ? 3 : 2;
  const gap = 12;
  const width = (350 - gap * (columns - 1)) / columns;
  const add = o.visible === '4084:130';
  const column = add ? columns - 1 : o.visible === '4084:157' ? 1 + Number(third)
    : o.visible === '4084:153' ? 1 : 0;
  const left = 20 + column * (width + gap);
  if (o.y === 454) return { ...o, x: left, w: width, h: 121 };
  if (add) return { ...o, x: left + (width - o.w) / 2 };
  return { ...o, x: left + (o.y === 464 ? 10 : 15) };
}

function resolveLayers(items: Layer[]) {
  return items.map(thumbnail);
}

function resolveEvents(items: Event[]) {
  return items.map(thumbnail);
}

export default function S51Screen() {
  return <DesignScreen id="S51" layers={layers} resolveLayers={resolveLayers} resolveEvents={resolveEvents} tone="dark" />;
}
