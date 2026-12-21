import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:6272 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S53 — Cài đặt báo cáo ẩn danh","x":0,"y":0,"w":390,"h":844,"c":"#f7f4eeff"},
  {"n":"Mỹ Khê / 53","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"x":133.5,"y":59,"w":123,"h":24,"c":"#103f43ff","t":"Quyền riêng tư","z":17,"l":24,"sp":-0.102,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"x":20,"y":124,"w":213,"h":36,"c":"#103f43ff","t":"Ai thấy báo cáo?","z":26,"l":36,"sp":-0.78,"font":"BeVietnamPro_700Bold"},
  {"x":21,"y":168,"w":348,"h":42,"c":"#526a6cff","t":"Đây là cách báo cáo xuất hiện trên bản đồ cộng đồng.","z":14,"l":21,"sp":-0.084,"font":"BeVietnamPro_400Regular"},
  {"n":"Pexels · Ron Lach / 9034663","x":20,"y":237,"w":350,"h":202,"image":"059d9ac1b100","r":20},
  {"n":"Divider","x":20,"y":237,"w":350,"h":202,"gradient":[[0,"#00283208"],[1,"#002832db"]]},
  {"n":"Ẩn danh","x":36,"y":252,"w":71,"h":27,"c":"#f9f8f2ff","r":14},
  {"x":47,"y":257,"w":49,"h":17,"c":"#103f43ff","t":"Ẩn danh","z":12,"l":17,"sp":-0.072,"font":"BeVietnamPro_700Bold"},
  {"x":37,"y":368,"w":153,"h":28,"c":"#ffffffff","t":"Nhựa và lưới cá","z":20,"l":28,"sp":-0.12,"font":"BeVietnamPro_700Bold"},
  {"x":38,"y":402,"w":145,"h":18,"c":"#ffffffff","t":"Bắc Mỹ Khê   ·   BG-001","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_500Medium"},
  {"n":"Lucide / eye-off","x":21,"y":482.5,"w":22,"h":22,"c":"#344b52ff","icon":"EyeOff"},
  {"x":57,"y":470.5,"w":89,"h":21,"c":"#103f43ff","t":"Gửi ẩn danh","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":495.5,"w":193,"h":18,"c":"#526a6cff","t":"Ẩn tên và ảnh đại diện của bạn","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_400Regular"},
  {"x":285,"y":484,"w":60,"h":18,"c":"#006e69ff","t":"Đang bật","z":13,"l":18,"sp":-0.078,"align":"RIGHT","font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / chevron-right","x":353,"y":485,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Divider","x":57,"y":531,"w":313,"h":1,"c":"#d6e1dbff"},
  {"n":"Lucide / lock-keyhole","x":21,"y":561.5,"w":22,"h":22,"c":"#344b52ff","icon":"LockKeyhole"},
  {"x":57,"y":549.5,"w":126,"h":21,"c":"#103f43ff","t":"Thông tin thiết bị","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":574.5,"w":191,"h":18,"c":"#526a6cff","t":"Tự xóa khỏi ảnh trước khi đăng","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_400Regular"},
  {"n":"Divider","x":57,"y":610,"w":313,"h":1,"c":"#d6e1dbff"},
  {"n":"Quyền riêng tư tài khoản","x":20,"y":622,"w":350,"h":75,"to":"s100"},
  {"n":"Lucide / shield-check","x":21,"y":648.5,"w":22,"h":22,"c":"#344b52ff","icon":"ShieldCheck"},
  {"x":57,"y":636.5,"w":180,"h":21,"c":"#103f43ff","t":"Quyền riêng tư tài khoản","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":661.5,"w":225,"h":18,"c":"#526a6cff","t":"Báo cáo vẫn có trong hồ sơ cá nhân","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":353,"y":651,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Divider","x":57,"y":697,"w":313,"h":1,"c":"#d6e1dbff"},
  {"n":"Xác nhận chế độ","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s41"},
  {"x":133,"y":762,"w":124,"h":21,"c":"#ffffffff","t":"Xác nhận chế độ","z":15,"l":21,"sp":-0.09,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / check","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"Check"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"s41"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#1c2e31ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

export default function S53Screen() {
  return <DesignScreen id="S53" layers={layers} tone="dark" />;
}
