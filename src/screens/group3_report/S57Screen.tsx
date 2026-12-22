import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:6684 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S57 — Đã gửi bằng chứng","x":0,"y":0,"w":390,"h":844,"c":"#f7f4eeff"},
  {"n":"Mỹ Khê / 57","x":0,"y":0,"w":390,"h":844,"c":"#f1f7f6ff"},
  {"x":154.5,"y":59,"w":81,"h":21,"c":"#103f43ff","t":"Đã gửi ảnh","z":15,"l":21,"sp":-0.09,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Trang chủ","x":289,"y":50,"w":83,"h":44},
  {"x":306,"y":62,"w":64,"h":18,"c":"#006e69ff","t":"Trang chủ","z":13,"l":18,"sp":-0.078,"align":"RIGHT","font":"BeVietnamPro_700Bold"},
  {"n":"Chờ cộng đồng xác nhận","x":20,"y":112,"w":350,"h":202,"image":"415b5c55fd8e","gradient":[[0,"#04242cde"],[1,"#0526321f"]],"r":20},
  {"x":39,"y":131,"w":139,"h":17,"c":"#ffffffff","t":"ĐÃ NHẬN MINH CHỨNG","z":12,"l":17,"sp":-0.072,"font":"BeVietnamPro_700Bold"},
  {"x":37,"y":158,"w":90,"h":56,"c":"#ffffffff","t":"2 / 3","z":40,"l":56,"sp":-1.2,"font":"BeVietnamPro_700Bold","align":"LEFT"},
  {"x":39,"y":222,"w":199,"h":21,"c":"#ffffffff","t":"lượt xác nhận từ cộng đồng","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_500Medium"},
  {"n":"Divider","x":38,"y":276,"w":101,"h":8,"c":"#c9eee0ff","r":4},
  {"n":"Divider","x":145,"y":276,"w":101,"h":8,"c":"#497072ff","r":4},
  {"n":"Divider","x":252,"y":276,"w":101,"h":8,"c":"#497072ff","r":4},
  {"n":"Bắc Mỹ Khê  ·  BG-001","x":20,"y":344,"w":350,"h":86},
  {"n":"Pexels · Quang Nguyen Vinh / 6875504","x":20,"y":348,"w":74,"h":74,"image":"d9e74754c65f","r":13},
  {"x":108,"y":362,"w":163,"h":21,"c":"#103f43ff","t":"Bắc Mỹ Khê  ·  BG-001","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_700Bold"},
  {"x":108,"y":388,"w":151,"h":17,"c":"#526a6cff","t":"2 ảnh trước và sau khi dọn","z":12,"l":17,"sp":-0.072,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":352,"y":377.5,"w":18,"h":18,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Chòi cứu hộ số 2","x":20,"y":454,"w":350,"h":78},
  {"n":"Lucide / map-pin","x":21,"y":482,"w":22,"h":22,"c":"#344b52ff","icon":"MapPin"},
  {"x":57,"y":470,"w":122,"h":21,"c":"#103f43ff","t":"Chòi cứu hộ số 2","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":495,"w":135,"h":18,"c":"#526a6cff","t":"Xem vị trí trên bản đồ","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":353,"y":484.5,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Divider","x":57,"y":532,"w":313,"h":1,"c":"#d6e1dbff"},
  {"x":20,"y":564,"w":193,"h":28,"c":"#103f43ff","t":"Còn 1 lượt xác nhận","z":20,"l":28,"sp":-0.12000000476837158,"font":"BeVietnamPro_700Bold","align":"LEFT"},
  {"x":21,"y":606,"w":348,"h":42,"c":"#526a6cff","t":"Báo cáo sẽ đóng sau khi 3 thành viên tại khu vực xác nhận đã dọn sạch.","z":14,"l":21,"sp":-0.084,"font":"BeVietnamPro_400Regular"},
  {"n":"Xem lượt xác minh","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16},
  {"x":101,"y":762,"w":188,"h":21,"c":"#ffffffff","t":"Mô phỏng người xác minh","z":15,"l":21,"sp":-0.09000000357627869,"align":"CENTER","font":"BeVietnamPro_600SemiBold"},
  {"n":"Lucide / arrow-right","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"ArrowRight"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#1c2e31ff","icon":"ChevronLeft"},
];

export default function S57Screen() {
  return <DesignScreen id="S57" layers={layers} tone="dark" />;
}
