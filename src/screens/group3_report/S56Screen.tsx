import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:6591 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S56 — Thêm bằng chứng dọn rác","x":0,"y":0,"w":390,"h":844,"c":"#f7f4eeff"},
  {"n":"Mỹ Khê / 56","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"x":144,"y":59,"w":102,"h":21,"c":"#103f43ff","t":"Ảnh đối chiếu","z":15,"l":21,"sp":-0.09,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Lưu nháp","x":289,"y":50,"w":83,"h":44,"to":"s50"},
  {"x":311,"y":62,"w":59,"h":18,"c":"#006e69ff","t":"Lưu nháp","z":13,"l":18,"sp":-0.078,"align":"RIGHT","font":"BeVietnamPro_700Bold"},
  {"x":20,"y":123,"w":244,"h":35,"c":"#103f43ff","t":"Trước và sau khi dọn","z":25,"l":35,"sp":-0.75,"font":"BeVietnamPro_700Bold"},
  {"x":21,"y":168,"w":348,"h":21,"c":"#526a6cff","t":"Chọn hai ảnh chụp từ cùng một vị trí.","z":14,"l":21,"sp":-0.084,"font":"BeVietnamPro_400Regular"},
  {"n":"Pexels · Ron Lach / 9034663","x":20,"y":213,"w":171,"h":206,"image":"059d9ac1b100","r":17,"to":"s51"},
  {"n":"Trước","x":31,"y":225,"w":57,"h":27,"c":"#f9f8f2ff","r":14},
  {"x":42,"y":230,"w":35,"h":17,"c":"#103f43ff","t":"Trước","z":12,"l":17,"sp":-0.072,"font":"BeVietnamPro_700Bold"},
  {"n":"Pexels · Quang Nguyen Vinh / 6875504","x":199,"y":213,"w":171,"h":206,"image":"d9e74754c65f","r":17,"to":"s51"},
  {"n":"Sau","x":210,"y":225,"w":45,"h":27,"c":"#c9eee0ff","r":14},
  {"x":221,"y":230,"w":23,"h":17,"c":"#103f43ff","t":"Sau","z":12,"l":17,"sp":-0.072,"font":"BeVietnamPro_700Bold"},
  {"n":"Báo cáo liên kết","x":20,"y":439,"w":350,"h":62,"to":"s48"},
  {"n":"Lucide / map-pin","x":21,"y":459,"w":22,"h":22,"c":"#344b52ff","icon":"MapPin"},
  {"x":57,"y":459.5,"w":119,"h":21,"c":"#103f43ff","t":"Báo cáo liên kết","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_700Bold"},
  {"x":238,"y":460.5,"w":107,"h":18,"c":"#006e69ff","t":"BG-001 · Mỹ Khê","z":13,"l":18,"sp":-0.078,"align":"RIGHT","font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / chevron-right","x":353,"y":461.5,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Divider","x":57,"y":501,"w":313,"h":1,"c":"#d6e1dbff"},
  {"n":"Lucide / recycle","x":21,"y":524.5,"w":22,"h":22,"c":"#344b52ff","icon":"Recycle"},
  {"x":57,"y":525,"w":85,"h":21,"c":"#103f43ff","t":"Đã thu gom","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_700Bold"},
  {"x":283,"y":526,"w":85,"h":18,"c":"#006e69ff","t":"12 kg  ·  3 bao","z":13,"l":18,"sp":-0.078,"align":"RIGHT","font":"BeVietnamPro_700Bold"},
  {"n":"Divider","x":57,"y":566,"w":313,"h":1,"c":"#d6e1dbff"},
  {"n":"Đã dọn dọc 250 m bờ biển","x":20,"y":568,"w":350,"h":77,"to":"s52"},
  {"n":"Lucide / file-text","x":21,"y":595.5,"w":22,"h":22,"c":"#344b52ff","icon":"FileText"},
  {"x":57,"y":583.5,"w":194,"h":21,"c":"#103f43ff","t":"Đã dọn dọc 250 m bờ biển","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":608.5,"w":172,"h":18,"c":"#526a6cff","t":"Ghi chú của đội tình nguyện","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":353,"y":598,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Divider","x":57,"y":645,"w":313,"h":1,"c":"#d6e1dbff"},
  {"n":"Kiểm tra 2 ảnh đính kèm","x":20,"y":654,"w":350,"h":62,"to":"s51"},
  {"n":"Lucide / images","x":21,"y":674,"w":22,"h":22,"c":"#344b52ff","icon":"Images"},
  {"x":57,"y":674.5,"w":177,"h":21,"c":"#103f43ff","t":"Kiểm tra 2 ảnh đính kèm","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / chevron-right","x":353,"y":676.5,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Divider","x":57,"y":716,"w":313,"h":1,"c":"#d6e1dbff"},
  {"n":"Gửi minh chứng","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s57"},
  {"x":137.5,"y":762,"w":115,"h":21,"c":"#ffffffff","t":"Gửi minh chứng","z":15,"l":21,"sp":-0.09,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / send","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"Send"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"s66"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#1c2e31ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

export default function S56Screen() {
  return <DesignScreen id="S56" layers={layers} tone="dark" />;
}
