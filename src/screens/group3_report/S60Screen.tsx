import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:6913 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S60 — Cần theo dõi bổ sung","x":0,"y":0,"w":390,"h":844,"c":"#f7f4eeff"},
  {"n":"Mỹ Khê / 60","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"x":143,"y":59,"w":104,"h":21,"c":"#103f43ff","t":"Cần dọn thêm","z":15,"l":21,"sp":-0.09,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Báo mới","x":289,"y":50,"w":83,"h":44,"to":"s36"},
  {"x":317,"y":62,"w":53,"h":18,"c":"#006e69ff","t":"Báo mới","z":13,"l":18,"sp":-0.078,"align":"RIGHT","font":"BeVietnamPro_700Bold"},
  {"x":20,"y":121,"w":270,"h":35,"c":"#103f43ff","t":"Vẫn còn rác ở Mỹ Khê?","z":25,"l":35,"sp":-0.75,"font":"BeVietnamPro_700Bold"},
  {"x":21,"y":166,"w":348,"h":42,"c":"#526a6cff","t":"Giữ báo cáo BG-001 mở để đội dọn biển quay lại kiểm tra.","z":14,"l":21,"sp":-0.084,"font":"BeVietnamPro_400Regular"},
  {"n":"Pexels · Ron Lach / 9034663","x":20,"y":234,"w":171,"h":178,"image":"059d9ac1b100","r":17,"to":"s51"},
  {"n":"Trước","x":31,"y":246,"w":57,"h":27,"c":"#f9f8f2ff","r":14},
  {"x":42,"y":251,"w":35,"h":17,"c":"#103f43ff","t":"Trước","z":12,"l":17,"sp":-0.072,"font":"BeVietnamPro_700Bold"},
  {"n":"Pexels · A R T / 34765804","x":199,"y":234,"w":171,"h":178,"image":"b7ac8f19c355","r":17,"to":"s51"},
  {"n":"Còn rác","x":210,"y":246,"w":69,"h":27,"c":"#c9eee0ff","r":14},
  {"x":221,"y":251,"w":47,"h":17,"c":"#103f43ff","t":"Còn rác","z":12,"l":17,"sp":-0.072,"font":"BeVietnamPro_700Bold"},
  {"n":"Rác nhựa sát mép triều","x":20,"y":435,"w":350,"h":83,"to":"s47"},
  {"n":"Lucide / waves","x":21,"y":465.5,"w":22,"h":22,"c":"#344b52ff","icon":"Waves"},
  {"x":57,"y":453.5,"w":170,"h":21,"c":"#103f43ff","t":"Rác nhựa sát mép triều","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":478.5,"w":222,"h":18,"c":"#526a6cff","t":"Túi nilon và mảnh xốp sau thủy triều","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":353,"y":468,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Divider","x":57,"y":518,"w":313,"h":1,"c":"#d6e1dbff"},
  {"n":"Ảnh hiện trường","x":20,"y":523,"w":350,"h":82,"to":"s51"},
  {"n":"Lucide / images","x":21,"y":553,"w":22,"h":22,"c":"#344b52ff","icon":"Images"},
  {"x":57,"y":541,"w":117,"h":21,"c":"#103f43ff","t":"Ảnh hiện trường","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":566,"w":212,"h":18,"c":"#526a6cff","t":"Xem lại hoặc thêm góc chụp khác","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":353,"y":555.5,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Divider","x":57,"y":605,"w":313,"h":1,"c":"#d6e1dbff"},
  {"n":"Rác ở một vị trí khác?","x":20,"y":612,"w":350,"h":82,"to":"s36"},
  {"n":"Lucide / plus","x":21,"y":642,"w":22,"h":22,"c":"#344b52ff","icon":"Plus"},
  {"x":57,"y":630,"w":161,"h":21,"c":"#103f43ff","t":"Rác ở một vị trí khác?","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":655,"w":202,"h":18,"c":"#526a6cff","t":"Tạo báo cáo riêng cho điểm mới","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":353,"y":644.5,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Divider","x":57,"y":694,"w":313,"h":1,"c":"#d6e1dbff"},
  {"n":"Yêu cầu dọn bổ sung","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s55"},
  {"x":119.5,"y":762,"w":151,"h":21,"c":"#ffffffff","t":"Yêu cầu dọn bổ sung","z":15,"l":21,"sp":-0.09,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / send","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"Send"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"BACK"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#1c2e31ff","icon":"ChevronLeft"},
];

export default function S60Screen() {
  return <DesignScreen id="S60" layers={layers} tone="dark" />;
}
