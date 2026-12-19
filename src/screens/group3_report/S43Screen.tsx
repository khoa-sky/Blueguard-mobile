import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 26:473 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"Mỹ Khê / 43","x":0,"y":0,"w":390,"h":844,"c":"#fcfdfbff"},
  {"x":147.5,"y":59,"w":95,"h":21,"c":"#103f43ff","t":"Đã tiếp nhận","z":15,"l":21,"align":"CENTER","sp":-0.09,"font":"BeVietnamPro_700Bold"},
  {"n":"Trang chủ","x":289,"y":50,"w":83,"h":44,"to":"s21"},
  {"x":306,"y":62,"w":64,"h":18,"c":"#006e69ff","t":"Trang chủ","z":13,"l":18,"align":"RIGHT","sp":-0.078,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Pexels / 30234699","x":20,"y":114,"w":350,"h":242,"r":21,"to":"s48","image":"e668d2321987"},
  {"n":"Divider","x":20,"y":114,"w":350,"h":242,"gradient":[[0,"#00283208"],[1,"#002832db"]],"r":21},
  {"n":"BG-001","x":35,"y":129,"w":69,"h":27,"c":"#f9f8f2ff","r":14},
  {"x":46,"y":134,"w":47,"h":17,"c":"#103f43ff","t":"BG-001","z":12,"l":17,"sp":-0.072,"font":"BeVietnamPro_600SemiBold"},
  {"x":37,"y":280,"w":154,"h":29,"c":"#ffffffff","t":"Đã gửi báo cáo","z":21,"l":29,"sp":-0.63,"font":"BeVietnamPro_700Bold"},
  {"x":38,"y":314,"w":200,"h":18,"c":"#ffffffff","t":"Bắc Mỹ Khê   ·   Chòi cứu hộ số 2","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_500Medium"},
  {"n":"Lucide / arrow-right","x":330,"y":306,"w":20,"h":20,"c":"#ffffffff","icon":"ArrowRight"},
  {"x":20,"y":391,"w":162,"h":31,"c":"#103f43ff","t":"Tiếp theo là gì?","z":22,"l":31,"sp":-0.66,"font":"BeVietnamPro_700Bold"},
  {"x":21,"y":435,"w":348,"h":42,"c":"#526a6cff","t":"Người ở gần sẽ xác nhận điểm rác. Bạn sẽ nhận thông báo khi có cập nhật.","z":14,"l":21,"sp":-0.084,"font":"BeVietnamPro_400Regular"},
  {"n":"Tiến trình xử lý","x":20,"y":511,"w":350,"h":74,"to":"s48"},
  {"n":"Lucide / route","x":21,"y":537,"w":22,"h":22,"c":"#344b52ff","icon":"Route"},
  {"x":57,"y":525,"w":108,"h":21,"c":"#103f43ff","t":"Tiến trình xử lý","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_600SemiBold"},
  {"x":57,"y":550,"w":139,"h":18,"c":"#526a6cff","t":"Đã tiếp nhận lúc 08:15","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":353,"y":539.5,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Divider","x":57,"y":585,"w":313,"h":1,"c":"#d6e1dbff"},
  {"n":"Xem trước bản chia sẻ","x":20,"y":599,"w":350,"h":74,"to":"s98"},
  {"n":"Lucide / share-2","x":21,"y":625,"w":22,"h":22,"c":"#344b52ff","icon":"Share2"},
  {"x":57,"y":613,"w":165,"h":21,"c":"#103f43ff","t":"Xem trước bản chia sẻ","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_600SemiBold"},
  {"x":57,"y":638,"w":199,"h":18,"c":"#526a6cff","t":"Ảnh và vị trí, không kèm tên bạn","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":353,"y":627.5,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Divider","x":57,"y":673,"w":313,"h":1,"c":"#d6e1dbff"},
  {"n":"Theo dõi báo cáo","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s48"},
  {"x":130,"y":762,"w":130,"h":21,"c":"#ffffffff","t":"Theo dõi báo cáo","z":15,"l":21,"align":"CENTER","sp":-0.09,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Lucide / arrow-right","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"ArrowRight"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"BACK"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#344b52ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

export default function S43Screen() {
  return <DesignScreen id="S43" layers={layers} tone="dark" />;
}
