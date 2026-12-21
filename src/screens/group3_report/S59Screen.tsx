import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:6838 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S59 — Đã xác minh hoàn tất","x":0,"y":0,"w":390,"h":844,"c":"#f7f4eeff"},
  {"n":"Mỹ Khê / 59","x":0,"y":0,"w":390,"h":844,"c":"#fcfdfbff"},
  {"x":149,"y":59,"w":92,"h":21,"c":"#103f43ff","t":"Đã xác minh","z":15,"l":21,"sp":-0.09,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Tác động","x":289,"y":50,"w":83,"h":44,"to":"s91"},
  {"x":309,"y":62,"w":61,"h":18,"c":"#006e69ff","t":"Tác động","z":13,"l":18,"sp":-0.078,"align":"RIGHT","font":"BeVietnamPro_700Bold"},
  {"n":"Pexels / 5232498","x":20,"y":110,"w":350,"h":286,"image":"5ef0b1c21606","r":21,"to":"s49"},
  {"n":"Divider","x":20,"y":110,"w":350,"h":286,"gradient":[[0,"#00283208"],[1,"#002832db"]]},
  {"n":"Đã đóng   ·   3 / 3 xác nhận","x":35,"y":125,"w":177,"h":27,"c":"#f9f8f2ff","r":14},
  {"x":46,"y":130,"w":155,"h":17,"c":"#103f43ff","t":"Đã đóng   ·   3 / 3 xác nhận","z":12,"l":17,"sp":-0.072,"font":"BeVietnamPro_700Bold"},
  {"x":37,"y":320,"w":166,"h":29,"c":"#ffffffff","t":"Bãi biển đã sạch","z":21,"l":29,"sp":-0.63,"font":"BeVietnamPro_700Bold"},
  {"x":38,"y":354,"w":145,"h":18,"c":"#ffffffff","t":"Bắc Mỹ Khê   ·   BG-001","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_500Medium"},
  {"n":"Lucide / arrow-right","x":330,"y":346,"w":20,"h":20,"c":"#ffffffff","icon":"ArrowRight"},
  {"x":20,"y":426,"w":145,"h":34,"c":"#103f43ff","t":"Cảm ơn bạn!","z":24,"l":34,"sp":-0.72,"font":"BeVietnamPro_700Bold"},
  {"x":21,"y":474,"w":348,"h":42,"c":"#526a6cff","t":"Bạn vừa góp một lượt xác minh để hoàn tất báo cáo này.","z":14,"l":21,"sp":-0.084,"font":"BeVietnamPro_400Regular"},
  {"n":"Vị trí đã được cập nhật","x":20,"y":542,"w":350,"h":78,"to":"s33"},
  {"n":"Lucide / map-pin","x":21,"y":570,"w":22,"h":22,"c":"#344b52ff","icon":"MapPin"},
  {"x":57,"y":558,"w":170,"h":21,"c":"#103f43ff","t":"Vị trí đã được cập nhật","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":583,"w":186,"h":18,"c":"#526a6cff","t":"Xem điểm đã dọn trên bản đồ","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":353,"y":572.5,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Divider","x":57,"y":620,"w":313,"h":1,"c":"#d6e1dbff"},
  {"n":"Đóng góp của bạn","x":20,"y":627,"w":350,"h":78,"to":"s91"},
  {"n":"Lucide / hand-heart","x":21,"y":655,"w":22,"h":22,"c":"#344b52ff","icon":"HandHeart"},
  {"x":57,"y":643,"w":136,"h":21,"c":"#103f43ff","t":"Đóng góp của bạn","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":668,"w":190,"h":18,"c":"#526a6cff","t":"Xem lại hoạt động bảo vệ biển","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":353,"y":657.5,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Divider","x":57,"y":705,"w":313,"h":1,"c":"#d6e1dbff"},
  {"n":"Xem kết quả dọn biển","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s49"},
  {"x":115.5,"y":762,"w":159,"h":21,"c":"#ffffffff","t":"Xem kết quả dọn biển","z":15,"l":21,"sp":-0.09,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / arrow-right","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"ArrowRight"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"BACK"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#1c2e31ff","icon":"ChevronLeft"},
];

export default function S59Screen() {
  return <DesignScreen id="S59" layers={layers} tone="dark" />;
}
