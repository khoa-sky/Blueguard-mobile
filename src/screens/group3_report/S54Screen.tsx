import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

import { state, type Event } from '@/data/prototype';

// Figma 2590:6349 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S54 — Hướng dẫn an toàn nguy cơ","x":0,"y":0,"w":390,"h":844,"c":"#f7f4eeff"},
  {"n":"An toàn · Hướng dẫn nhanh","x":0,"y":0,"w":390,"h":844,"c":"#fffdf7ff"},
  {"x":110.5,"y":59,"w":169,"h":24,"c":"#103f43ff","t":"An toàn hiện trường","z":17,"l":24,"font":"BeVietnamPro_700Bold"},
  {"n":"White knockout · WarningCircle","x":171.24,"y":121.24,"w":47.52,"h":47.52,"c":"#ffffffff","r":23.76},
  {"n":"Vector","x":165.75,"y":115.75,"w":58.5,"h":58.5,"c":"#a83b36ff","vector":["M29.25 0 C23.4649 1.9984e-15 17.8097 1.71548 12.9996 4.92951 C8.18945 8.14355 4.4404 12.7118 2.22654 18.0565 C0.0126736 23.4012 -0.566574 29.2824 0.562044 34.9564 C1.69066 40.6303 4.47645 45.8422 8.56714 49.9329 C12.6578 54.0236 17.8697 56.8093 23.5436 57.938 C29.2176 59.0666 35.0988 58.4873 40.4435 56.2735 C45.7882 54.0596 50.3565 50.3106 53.5705 45.5004 C56.7845 40.6903 58.5 35.0351 58.5 29.25 C58.4918 21.4949 55.4075 14.0598 49.9238 8.57617 C44.4402 3.09251 37.0051 0.00818949 29.25 0 Z M27 15.75 C27 15.1533 27.2371 14.581 27.659 14.159 C28.081 13.7371 28.6533 13.5 29.25 13.5 C29.8468 13.5 30.419 13.7371 30.841 14.159 C31.263 14.581 31.5 15.1533 31.5 15.75 L31.5 31.5 C31.5 32.0967 31.263 32.669 30.841 33.091 C30.419 33.5129 29.8468 33.75 29.25 33.75 C28.6533 33.75 28.081 33.5129 27.659 33.091 C27.2371 32.669 27 32.0967 27 31.5 L27 15.75 Z M29.25 45 C28.5825 45 27.93 44.8021 27.375 44.4312 C26.8199 44.0604 26.3874 43.5333 26.1319 42.9166 C25.8765 42.2999 25.8096 41.6213 25.9399 40.9666 C26.0701 40.3119 26.3915 39.7105 26.8635 39.2385 C27.3355 38.7665 27.9369 38.4451 28.5916 38.3148 C29.2463 38.1846 29.9249 38.2515 30.5416 38.5069 C31.1583 38.7624 31.6854 39.1949 32.0562 39.75 C32.4271 40.305 32.625 40.9575 32.625 41.625 C32.625 42.5201 32.2694 43.3785 31.6365 44.0115 C31.0036 44.6444 30.1451 45 29.25 45 Z"]},
  {"x":58.5,"y":202,"w":273,"h":32,"c":"#103f43ff","t":"Giữ khoảng cách an toàn","z":23,"l":32,"sp":-0.69,"font":"BeVietnamPro_700Bold"},
  {"x":76.5,"y":245,"w":237,"h":21,"c":"#974413ff","t":"Không chạm vào vật nguy hiểm.","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":270,"w":276,"h":20,"c":"#51696bff","t":"Chỉ chụp ảnh khi bạn đứng ở nơi an toàn.","z":14,"l":20,"font":"BeVietnamPro_400Regular"},
  {"x":20,"y":326,"w":201,"h":25,"c":"#103f43ff","t":"Bạn gặp nguy cơ nào?","z":18,"l":25,"font":"BeVietnamPro_700Bold"},
  {"n":"Vật sắc nhọn và rác y tế","x":20,"y":369,"w":350,"h":58,"c":"#ffffffff","b":"#e6e5daff","bw":1,"r":15},
  {"n":"Lucide / info","x":36,"y":387,"w":21,"h":21,"c":"#a83b36ff","icon":"Info"},
  {"x":69,"y":387,"w":246,"h":21,"c":"#103f43ff","t":"Vật sắc nhọn và rác y tế","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / chevron-down","x":334,"y":388,"w":20,"h":20,"c":"#858e92ff","icon":"ChevronDown"},
  {"n":"Hướng dẫn","x":21,"y":426,"w":348,"h":68,"c":"#fff2dfff","visible":"2309:1670"},
  {"x":36,"y":439,"w":318,"h":40,"c":"#69401eff","t":"Không nhặt kim tiêm, kính vỡ hoặc kim loại\ngỉ bằng tay. Báo vị trí cho đội phụ trách.","z":14,"l":20,"font":"BeVietnamPro_500Medium","sp":0,"visible":"2309:1670","align":"LEFT"},
  {"n":"Hóa chất và thùng rò rỉ","x":20,"y":505,"w":350,"h":58,"c":"#ffffffff","b":"#e6e5daff","bw":1,"r":15},
  {"n":"White knockout · WarningCircle","x":39.57,"y":526.57,"w":13.86,"h":13.86,"c":"#ffffffff","r":6.93},
  {"n":"Vector","x":37.969,"y":524.969,"w":17.063,"h":17.063,"c":"#a83b36ff","vector":["M8.53125 0 C6.84393 5.82867e-16 5.1945 0.500349 3.79155 1.43777 C2.38859 2.3752 1.29512 3.7076 0.649407 5.26648 C0.00369646 6.82536 -0.165251 8.54071 0.163929 10.1956 C0.49311 11.8505 1.30563 13.3706 2.49875 14.5638 C3.69187 15.7569 5.21199 16.5694 6.86689 16.8986 C8.52179 17.2278 10.2371 17.0588 11.796 16.4131 C13.3549 15.7674 14.6873 14.6739 15.6247 13.271 C16.5622 11.868 17.0625 10.2186 17.0625 8.53125 C17.0601 6.26935 16.1605 4.10079 14.5611 2.50138 C12.9617 0.901981 10.7931 0.0023886 8.53125 0 Z M7.875 4.59375 C7.875 4.4197 7.94414 4.25278 8.06721 4.12971 C8.19029 4.00664 8.35721 3.9375 8.53125 3.9375 C8.7053 3.9375 8.87222 4.00664 8.99529 4.12971 C9.11836 4.25278 9.1875 4.4197 9.1875 4.59375 L9.1875 9.1875 C9.1875 9.36155 9.11836 9.52847 8.99529 9.65154 C8.87222 9.77461 8.7053 9.84375 8.53125 9.84375 C8.35721 9.84375 8.19029 9.77461 8.06721 9.65154 C7.94414 9.52847 7.875 9.36155 7.875 9.1875 L7.875 4.59375 Z M8.53125 13.125 C8.33656 13.125 8.14624 13.0673 7.98436 12.9591 C7.82248 12.8509 7.69631 12.6972 7.62181 12.5173 C7.5473 12.3375 7.52781 12.1395 7.56579 11.9486 C7.60378 11.7576 7.69753 11.5822 7.8352 11.4446 C7.97286 11.3069 8.14826 11.2131 8.33921 11.1752 C8.53016 11.1372 8.72809 11.1567 8.90796 11.2312 C9.08783 11.3057 9.24157 11.4319 9.34973 11.5937 C9.4579 11.7556 9.51563 11.9459 9.51563 12.1406 C9.51563 12.4017 9.41192 12.6521 9.22731 12.8367 C9.04271 13.0213 8.79233 13.125 8.53125 13.125 Z"]},
  {"x":69,"y":523,"w":246,"h":21,"c":"#103f43ff","t":"Hóa chất và thùng rò rỉ","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / chevron-down","x":334,"y":524,"w":20,"h":20,"c":"#858e92ff","icon":"ChevronDown"},
  {"n":"Hướng dẫn","x":21,"y":562,"w":348,"h":68,"visible":"2309:1671","c":"#fff2dfff"},
  {"sp":0,"x":36,"y":575,"w":318,"h":40,"t":"Rời xa chỗ rò rỉ. Không mở thùng hoặc\nchạm vào chất lỏng lạ.","visible":"2309:1671","c":"#69401eff","z":14,"l":20,"align":"LEFT","font":"BeVietnamPro_500Medium"},
  {"n":"Lưới rối và ghềnh đá","x":20,"y":573,"w":350,"h":58,"c":"#ffffffff","b":"#e6e5daff","bw":1,"r":15},
  {"n":"Lucide / waves","x":36,"y":591,"w":21,"h":21,"c":"#555d5dff","icon":"Waves"},
  {"x":69,"y":591,"w":246,"h":21,"c":"#103f43ff","t":"Lưới rối và ghềnh đá","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / chevron-down","x":334,"y":592,"w":20,"h":20,"c":"#858e92ff","icon":"ChevronDown"},
  {"n":"Hướng dẫn","x":21,"y":630,"w":348,"h":68,"visible":"2309:1672","c":"#fff2dfff"},
  {"sp":0,"x":36,"y":643,"w":318,"h":40,"t":"Không xuống ghềnh đá trơn hoặc bước\nvào vùng sóng mạnh để gỡ lưới.","visible":"2309:1672","c":"#69401eff","z":14,"l":20,"align":"LEFT","font":"BeVietnamPro_500Medium"},
  {"n":"Báo điểm có vật nguy hiểm","x":20,"y":655,"w":350,"h":74},
  {"n":"Lucide / flag","x":21,"y":681,"w":22,"h":22,"c":"#a83b36ff","icon":"Flag"},
  {"x":57,"y":669,"w":199,"h":21,"c":"#103f43ff","t":"Báo điểm có vật nguy hiểm","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":694,"w":209,"h":18,"c":"#526a6cff","t":"Ghi rõ nguy cơ trong phần ghi chú","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":353,"y":683.5,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Tôi đã hiểu","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16},
  {"x":154.5,"y":762,"w":81,"h":21,"c":"#ffffffff","t":"Tôi đã hiểu","z":15,"l":21,"sp":-0.09,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / check","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"Check"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#1c2e31ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

const hazards = [
  { top: 369, key: '2309:1670' },
  { top: 505, key: '2309:1671' },
  { top: 573, key: '2309:1672' },
];

// Rows are 58px tall, with a 10px gap and 68px for the open instructions.
function topOf(index: number) {
  return 369 + 68 * index + (hazards.slice(0, index).some(h => state[h.key]) ? 68 : 0);
}

function resolveLayers(items: Layer[]): Layer[] {
  return items.map(o => {
    // Hidden instruction layers overlap the following header in the exported
    // frame, so associate them with their own visibility key before moving.
    const index = hazards.findIndex(h => o.visible ? o.visible === h.key : o.y >= h.top && o.y < h.top + 58);
    if (index < 0) return o;
    const hazard = hazards[index];
    const open = state[hazard.key];
    const y = o.y + topOf(index) - hazard.top;
    if (o.h === 58 && open) return { ...o, y, h: 126 };
    if (o.icon === 'ChevronDown' && open) return { ...o, y, icon: 'ChevronUp' };
    return { ...o, y };
  });
}

function resolveEvents(items: Event[]): Event[] {
  return items.filter(e => e.n !== 'Thu gọn').map(e => {
    const index = hazards.findIndex(h => h.top + 1 === e.y);
    if (index < 0) return e;
    const key = hazards[index].key;
    const header = { ...e, y: topOf(index) + 1 };
    if (!state[key]) return header;
    return { ...header, n: e.n.replace(/^Mở /, 'Thu gọn '), actions: [['set', key, false]] };
  });
}

export default function S54Screen() {
  return <DesignScreen id="S54" layers={layers} resolveLayers={resolveLayers} resolveEvents={resolveEvents} tone="dark" />;
}
