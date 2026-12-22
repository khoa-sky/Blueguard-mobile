import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:5618 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S44 — Kiểm tra báo cáo trùng","x":0,"y":0,"w":390,"h":844,"c":"#f7f4eeff"},
  {"n":"Mỹ Khê / 44","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"x":120.5,"y":59,"w":149,"h":24,"c":"#103f43ff","t":"Điểm rác gần bạn","z":17,"l":24,"sp":-0.102,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"x":20,"y":124,"w":289,"h":35,"c":"#103f43ff","t":"Có phải cùng một điểm?","z":25,"l":35,"sp":-0.75,"font":"BeVietnamPro_700Bold"},
  {"x":21,"y":168,"w":348,"h":21,"c":"#526a6cff","t":"Một báo cáo cách bạn 45 m vừa được gửi.","z":14,"l":21,"sp":-0.084,"font":"BeVietnamPro_400Regular"},
  {"n":"Pexels / 9034664","x":20,"y":215,"w":350,"h":232,"image":"496f80e8fca3","r":21},
  {"n":"Divider","x":20,"y":215,"w":350,"h":232,"gradient":[[0,"#00283208"],[1,"#002832db"]],"r":21},
  {"n":"Cách 45 m","x":35,"y":230,"w":87,"h":27,"c":"#f9f8f2ff","r":14},
  {"x":46,"y":235,"w":65,"h":17,"c":"#103f43ff","t":"Cách 45 m","z":12,"l":17,"sp":-0.072,"font":"BeVietnamPro_700Bold"},
  {"x":37,"y":371,"w":220,"h":29,"c":"#ffffffff","t":"Bắc Mỹ Khê  ·  BG-001","z":21,"l":29,"sp":-0.63,"font":"BeVietnamPro_700Bold"},
  {"x":38,"y":405,"w":188,"h":18,"c":"#ffffffff","t":"Nhựa và lưới cá   ·   3 xác nhận","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_500Medium"},
  {"n":"Lucide / arrow-right","x":330,"y":397,"w":20,"h":20,"c":"#ffffffff","icon":"ArrowRight"},
  {"n":"Đây là cùng một điểm","x":20,"y":473,"w":350,"h":86},
  {"n":"Lucide / circle-check","x":21,"y":505,"w":22,"h":22,"c":"#176b65ff","icon":"CircleCheck"},
  {"x":57,"y":493,"w":161,"h":21,"c":"#103f43ff","t":"Đây là cùng một điểm","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":518,"w":222,"h":18,"c":"#526a6cff","t":"Thêm xác nhận cho báo cáo có sẵn","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":353,"y":507.5,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Divider","x":57,"y":559,"w":313,"h":1,"c":"#d6e1dbff"},
  {"n":"Đây là điểm khác","x":20,"y":563,"w":350,"h":86},
  {"n":"Lucide / plus","x":21,"y":595,"w":22,"h":22,"c":"#344b52ff","icon":"Plus"},
  {"x":57,"y":583,"w":128,"h":21,"c":"#103f43ff","t":"Đây là điểm khác","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":608,"w":183,"h":18,"c":"#526a6cff","t":"Tiếp tục với báo cáo của bạn","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":353,"y":597.5,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Divider","x":57,"y":649,"w":313,"h":1,"c":"#d6e1dbff"},
  {"n":"Chọn một phương án","x":20,"y":746,"w":350,"h":54,"c":"#51696bff","r":16},
  {"n":"Xác nhận điểm có sẵn","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"visible":"2607:3588"},
  {"x":119,"y":762,"w":153,"h":21,"c":"#ffffffff","t":"Chọn một phương án","z":15,"l":21,"sp":-0.09000000357627869,"align":"CENTER","font":"BeVietnamPro_600SemiBold"},
  {"n":"Lucide / check","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"Check","visible":"2607:3588"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#1c2e31ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
  {"sp":-0.09000000357627869,"x":54,"y":762,"w":282,"h":21,"t":"Chọn một phương án","bind":"2607:3589","visible":"2607:3588","c":"#ffffffff","z":15,"l":21,"align":"CENTER","font":"BeVietnamPro_600SemiBold"},
];

export default function S44Screen() {
  return <DesignScreen id="S44" layers={layers} tone="dark" />;
}
