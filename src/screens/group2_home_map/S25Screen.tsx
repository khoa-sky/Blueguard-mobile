import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:4236 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S25 — Gợi ý học biển","x":0,"y":0,"w":390,"h":844,"c":"#f7f4eeff"},
  {"n":"Mỹ Khê / 25","x":0,"y":0,"w":390,"h":844,"c":"#f1f6faff"},
  {"x":106.5,"y":59,"w":177,"h":24,"c":"#103f43ff","t":"Khám phá đại dương","z":17,"l":24,"font":"BeVietnamPro_700Bold"},
  {"x":314,"y":62,"w":55,"h":18,"c":"#006e69ff","t":"Thư viện","z":13,"l":18,"to":"s81","font":"BeVietnamPro_700Bold"},
  {"n":"Pexels / 15463396","x":16,"y":109,"w":358,"h":288,"image":"83a575171b03","r":20,"to":"s83"},
  {"n":"Detail","x":16,"y":109,"w":358,"h":288,"gradient":[[0,"#002d3405"],[1,"#00262ceb"]]},
  {"n":"SINH THÁI BIỂN","x":32,"y":125,"w":107,"h":26,"c":"#f9f8f2ff","r":13},
  {"x":43,"y":130,"w":85,"h":15,"c":"#103f43ff","t":"SINH THÁI BIỂN","z":11,"l":15,"font":"BeVietnamPro_700Bold"},
  {"x":32,"y":308,"w":232,"h":33,"c":"#ffffffff","t":"Sự sống ở rạn san hô","z":24,"l":33,"sp":-0.72,"font":"BeVietnamPro_700Bold"},
  {"x":34,"y":353,"w":90,"h":21,"c":"#ffffffff","t":"Đọc bài viết","z":15,"l":21,"font":"BeVietnamPro_500Medium"},
  {"n":"Lucide / arrow-right","x":324,"y":350,"w":20,"h":20,"c":"#ffffffff","icon":"ArrowRight"},
  {"x":20,"y":429,"w":87,"h":28,"c":"#103f43ff","t":"Đọc tiếp","z":20,"l":28,"font":"BeVietnamPro_700Bold"},
  {"x":327,"y":434,"w":42,"h":18,"c":"#006e69ff","t":"Đã lưu","z":13,"l":18,"to":"s88","font":"BeVietnamPro_700Bold"},
  {"n":"Lặn ngắm san hô an toàn","x":20,"y":471,"w":350,"h":103,"to":"s84"},
  {"n":"Pexels · TUAN PHAN · 36731639","x":20,"y":480,"w":84,"h":84,"image":"d046cb5066ec","r":12},
  {"x":118,"y":500.5,"w":186,"h":21,"c":"#103f43ff","t":"Lặn ngắm san hô an toàn","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":118,"y":526.5,"w":107,"h":17,"c":"#51696bff","t":"Bài học thực hành","z":12,"l":17,"font":"BeVietnamPro_500Medium"},
  {"n":"Lucide / chevron-right","x":353,"y":514.5,"w":16,"h":16,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":22,"y":582,"w":346,"h":1,"c":"#d7e4deff"},
  {"n":"Rùa biển xanh","x":20,"y":595,"w":350,"h":103,"to":"s85"},
  {"n":"Photo / turtle · Matt Botha · Pexels 4777690","x":20,"y":604,"w":84,"h":84,"image":"1d2a477f764c","r":12},
  {"x":118,"y":624.5,"w":104,"h":21,"c":"#103f43ff","t":"Rùa biển xanh","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":118,"y":650.5,"w":111,"h":17,"c":"#51696bff","t":"Hồ sơ sinh vật biển","z":12,"l":17,"font":"BeVietnamPro_500Medium"},
  {"n":"Lucide / chevron-right","x":353,"y":638.5,"w":16,"h":16,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Khám phá thư viện","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s81"},
  {"x":126,"y":762,"w":138,"h":21,"c":"#ffffffff","t":"Khám phá thư viện","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / book-open","x":328,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"BookOpen"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"BACK"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#1c2e31ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

export default function S25Screen() {
  return <DesignScreen id="S25" layers={layers} tone="dark" />;
}
