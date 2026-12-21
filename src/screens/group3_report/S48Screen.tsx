import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 26:647 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"Mỹ Khê / 48","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"x":136,"y":59,"w":118,"h":21,"c":"#103f43ff","t":"Báo cáo của tôi","z":15,"l":21,"align":"CENTER","sp":-0.09,"font":"BeVietnamPro_700Bold"},
  {"n":"Bản đồ","x":289,"y":50,"w":83,"h":44,"to":"s33"},
  {"x":324,"y":62,"w":46,"h":18,"c":"#006e69ff","t":"Bản đồ","z":13,"l":18,"align":"RIGHT","sp":-0.078,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Pexels · Ron Lach / 9034663","x":20,"y":111,"w":350,"h":254,"r":21,"to":"s51","image":"059d9ac1b100"},
  {"n":"Divider","x":20,"y":111,"w":350,"h":254,"gradient":[[0,"#00283208"],[1,"#002832db"]],"r":21},
  {"n":"Đã xác minh","x":35,"y":126,"w":95,"h":27,"c":"#f9f8f2ff","r":14},
  {"x":46,"y":131,"w":73,"h":17,"c":"#103f43ff","t":"Đã xác minh","z":12,"l":17,"sp":-0.072,"font":"BeVietnamPro_600SemiBold"},
  {"x":37,"y":289,"w":194,"h":29,"c":"#ffffffff","t":"Rác nhựa và lưới cá","z":21,"l":29,"sp":-0.63,"font":"BeVietnamPro_700Bold"},
  {"x":38,"y":323,"w":238,"h":18,"c":"#ffffffff","t":"BG-001   ·   08:15 hôm nay   ·   2 – 10 kg","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_500Medium"},
  {"n":"Lucide / arrow-right","x":330,"y":315,"w":20,"h":20,"c":"#ffffffff","icon":"ArrowRight"},
  {"n":"Bắc Mỹ Khê, Đà Nẵng","x":20,"y":383,"w":350,"h":81,"to":"s33"},
  {"n":"Lucide / map-pin","x":21,"y":412.5,"w":22,"h":22,"c":"#344b52ff","icon":"MapPin"},
  {"x":57,"y":400.5,"w":160,"h":21,"c":"#103f43ff","t":"Bắc Mỹ Khê, Đà Nẵng","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_600SemiBold"},
  {"x":57,"y":425.5,"w":130,"h":18,"c":"#526a6cff","t":"Gần chòi cứu hộ số 2","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":353,"y":415,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Divider","x":57,"y":464,"w":313,"h":1,"c":"#d6e1dbff"},
  {"n":"Lịch sử cập nhật","x":20,"y":467,"w":350,"h":81,"to":"s55"},
  {"n":"Lucide / history","x":21,"y":496.5,"w":22,"h":22,"c":"#344b52ff","icon":"History"},
  {"x":57,"y":484.5,"w":122,"h":21,"c":"#103f43ff","t":"Lịch sử cập nhật","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_600SemiBold"},
  {"x":57,"y":509.5,"w":153,"h":18,"c":"#526a6cff","t":"4 hoạt động đã ghi nhận","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":353,"y":499,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Divider","x":57,"y":548,"w":313,"h":1,"c":"#d6e1dbff"},
  {"n":"Tình trạng xử lý","x":20,"y":575,"w":350,"h":132,"c":"#e0f0e8ff","r":18,"to":"s47"},
  {"x":37,"y":590,"w":196,"h":24,"c":"#103f43ff","t":"Đang điều phối đội dọn","z":17,"l":24,"sp":-0.102,"font":"BeVietnamPro_700Bold"},
  {"x":319,"y":593,"w":31,"h":18,"c":"#006e69ff","t":"3 / 4","z":13,"l":18,"align":"RIGHT","sp":-0.078,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Divider","x":37,"y":634,"w":75,"h":6,"c":"#006e69ff","r":3},
  {"n":"Divider","x":117,"y":634,"w":75,"h":6,"c":"#006e69ff","r":3},
  {"n":"Divider","x":197,"y":634,"w":75,"h":6,"c":"#006e69ff","r":3},
  {"n":"Divider","x":277,"y":634,"w":75,"h":6,"c":"#b6d4c8ff","r":3},
  {"x":37,"y":660,"w":224,"h":18,"c":"#526a6cff","t":"Đội Sơn Trà đã tiếp nhận lúc 09:45.","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_500Medium"},
  {"n":"Tất cả báo cáo của tôi","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s92"},
  {"x":111.5,"y":762,"w":167,"h":21,"c":"#ffffffff","t":"Tất cả báo cáo của tôi","z":15,"l":21,"align":"CENTER","sp":-0.09,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Lucide / arrow-right","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"ArrowRight"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"BACK"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#344b52ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

export default function S48Screen() {
  return <DesignScreen id="S48" layers={layers} tone="dark" />;
}
