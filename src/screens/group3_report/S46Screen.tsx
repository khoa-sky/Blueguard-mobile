import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:5757 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S46 — Đã gửi xác minh","x":0,"y":0,"w":390,"h":844,"c":"#f7f4eeff"},
  {"n":"Mỹ Khê / 46","x":0,"y":0,"w":390,"h":844,"c":"#fcfdfbff"},
  {"x":148.5,"y":59,"w":93,"h":21,"c":"#103f43ff","t":"Đã xác nhận","z":15,"l":21,"sp":-0.09,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Tạo mới","x":289,"y":50,"w":83,"h":44,"to":"s36"},
  {"x":318,"y":62,"w":52,"h":18,"c":"#006e69ff","t":"Tạo mới","z":13,"l":18,"sp":-0.078,"align":"RIGHT","font":"BeVietnamPro_700Bold"},
  {"n":"Pexels / 6422472","x":20,"y":118,"w":350,"h":260,"image":"14be6397b955","r":21},
  {"n":"Divider","x":20,"y":118,"w":350,"h":260,"gradient":[[0,"#00283208"],[1,"#002832db"]]},
  {"n":"BG-001   ·   Bắc Mỹ Khê","x":35,"y":134,"w":158,"h":27,"c":"#f9f8f2ff","r":14},
  {"x":46,"y":139,"w":136,"h":17,"c":"#103f43ff","t":"BG-001   ·   Bắc Mỹ Khê","z":12,"l":17,"sp":-0.072,"font":"BeVietnamPro_700Bold"},
  {"x":37,"y":255,"w":141,"h":54,"c":"#ffffffff","t":"4 người","z":39,"l":54,"sp":-1.17,"font":"BeVietnamPro_700Bold"},
  {"x":38,"y":320,"w":207,"h":23,"c":"#ffffffff","t":"đã xác nhận, bao gồm bạn","z":16,"l":23,"sp":-0.096,"font":"BeVietnamPro_500Medium"},
  {"x":20,"y":415,"w":280,"h":34,"c":"#103f43ff","t":"Cảm ơn bạn đã kiểm tra!","z":24,"l":34,"sp":-0.72,"font":"BeVietnamPro_700Bold"},
  {"x":21,"y":463,"w":348,"h":42,"c":"#526a6cff","t":"Đội dọn biển sẽ ưu tiên điểm này khi sắp xếp lịch thu gom cuối tuần.","z":14,"l":21,"sp":-0.084,"font":"BeVietnamPro_400Regular"},
  {"n":"Theo dõi điểm rác","x":20,"y":540,"w":350,"h":76,"to":"s47"},
  {"n":"Lucide / route","x":21,"y":567,"w":22,"h":22,"c":"#344b52ff","icon":"Route"},
  {"x":57,"y":555,"w":134,"h":21,"c":"#103f43ff","t":"Theo dõi điểm rác","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":580,"w":194,"h":18,"c":"#526a6cff","t":"Tình trạng điều phối tại Mỹ Khê","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":353,"y":569.5,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Divider","x":57,"y":616,"w":313,"h":1,"c":"#d6e1dbff"},
  {"n":"Thấy điểm rác khác?","x":20,"y":622,"w":350,"h":76,"to":"s36"},
  {"n":"Lucide / plus","x":21,"y":649,"w":22,"h":22,"c":"#344b52ff","icon":"Plus"},
  {"x":57,"y":637,"w":156,"h":21,"c":"#103f43ff","t":"Thấy điểm rác khác?","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":662,"w":106,"h":18,"c":"#526a6cff","t":"Tạo báo cáo mới","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":353,"y":651.5,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Divider","x":57,"y":698,"w":313,"h":1,"c":"#d6e1dbff"},
  {"n":"Quay lại bản đồ","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s33"},
  {"x":137,"y":762,"w":116,"h":21,"c":"#ffffffff","t":"Quay lại bản đồ","z":15,"l":21,"sp":-0.09,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / map","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"Map"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"s34"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#1c2e31ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

export default function S46Screen() {
  return <DesignScreen id="S46" layers={layers} tone="dark" />;
}
