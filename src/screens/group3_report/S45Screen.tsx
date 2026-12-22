import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:5683 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S45 — Mời cộng đồng xác minh","x":0,"y":0,"w":390,"h":844,"c":"#f7f4eeff"},
  {"n":"Mỹ Khê / 45","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"x":125,"y":59,"w":140,"h":21,"c":"#103f43ff","t":"Xác nhận điểm rác","z":15,"l":21,"sp":-0.09,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Hủy","x":289,"y":50,"w":83,"h":44},
  {"x":345,"y":62,"w":25,"h":18,"c":"#006e69ff","t":"Hủy","z":13,"l":18,"sp":-0.078,"align":"RIGHT","font":"BeVietnamPro_700Bold"},
  {"x":20,"y":119,"w":242,"h":36,"c":"#103f43ff","t":"Rác vẫn còn ở đây?","z":26,"l":36,"sp":-0.78,"font":"BeVietnamPro_700Bold"},
  {"x":21,"y":165,"w":348,"h":21,"c":"#526a6cff","t":"Chỉ xác nhận những gì bạn thấy tại chỗ.","z":14,"l":21,"sp":-0.084,"font":"BeVietnamPro_400Regular"},
  {"n":"Pexels / 12255498","x":20,"y":209,"w":350,"h":215,"image":"44431e1cfe06","r":21},
  {"n":"Divider","x":20,"y":209,"w":350,"h":215,"gradient":[[0,"#00283208"],[1,"#002832db"]],"r":21},
  {"n":"3 người đã xác nhận","x":35,"y":224,"w":141,"h":27,"c":"#f9f8f2ff","r":14},
  {"x":46,"y":229,"w":119,"h":17,"c":"#103f43ff","t":"3 người đã xác nhận","z":12,"l":17,"sp":-0.072,"font":"BeVietnamPro_700Bold"},
  {"x":37,"y":348,"w":220,"h":29,"c":"#ffffffff","t":"Bắc Mỹ Khê  ·  BG-001","z":21,"l":29,"sp":-0.63,"font":"BeVietnamPro_700Bold"},
  {"x":38,"y":382,"w":174,"h":18,"c":"#ffffffff","t":"Nhựa và lưới cá   ·   2 – 10 kg","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_500Medium"},
  {"n":"Lucide / arrow-right","x":330,"y":374,"w":20,"h":20,"c":"#ffffffff","icon":"ArrowRight"},
  {"n":"Rác vẫn còn","x":20,"y":449,"w":350,"h":80},
  {"n":"Lucide / circle-check","x":21,"y":478,"w":22,"h":22,"c":"#176b65ff","icon":"CircleCheck"},
  {"x":57,"y":466,"w":91,"h":21,"c":"#103f43ff","t":"Rác vẫn còn","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":491,"w":149,"h":18,"c":"#526a6cff","t":"Thêm xác nhận của bạn","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":353,"y":480.5,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Divider","x":57,"y":529,"w":313,"h":1,"c":"#d6e1dbff"},
  {"n":"Đã dọn sạch","x":20,"y":535,"w":350,"h":80},
  {"n":"Lucide / waves","x":21,"y":564,"w":22,"h":22,"c":"#344b52ff","icon":"Waves"},
  {"x":57,"y":552,"w":93,"h":21,"c":"#103f43ff","t":"Đã dọn sạch","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":577,"w":180,"h":18,"c":"#526a6cff","t":"Đối chiếu với ảnh sau khi dọn","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":353,"y":566.5,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Divider","x":57,"y":615,"w":313,"h":1,"c":"#d6e1dbff"},
  {"n":"Bạn chỉ có thể xác nhận một lần cho mỗi điểm rác.","x":20,"y":646,"w":350,"h":73,"c":"#e0f0e8ff","r":14},
  {"n":"Lucide / user-round","x":34,"y":672.5,"w":20,"h":20,"c":"#344b52ff","icon":"UserRound"},
  {"x":66,"y":662.5,"w":288,"h":40,"c":"#103f43ff","t":"Bạn chỉ có thể xác nhận một lần cho mỗi điểm rác.","z":13,"l":20,"sp":-0.078,"font":"BeVietnamPro_500Medium"},
  {"n":"Chọn một phương án","x":20,"y":746,"w":350,"h":54,"c":"#51696bff","r":16},
  {"n":"Xác nhận còn rác","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"visible":"2607:3595"},
  {"x":119,"y":762,"w":153,"h":21,"c":"#ffffffff","t":"Chọn một phương án","z":15,"l":21,"sp":-0.09000000357627869,"align":"CENTER","font":"BeVietnamPro_600SemiBold"},
  {"n":"Lucide / check","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"Check","visible":"2607:3595"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#1c2e31ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
  {"sp":-0.09000000357627869,"x":54,"y":762,"w":282,"h":21,"t":"Chọn một phương án","bind":"2607:3596","visible":"2607:3595","c":"#ffffffff","z":15,"l":21,"align":"CENTER","font":"BeVietnamPro_600SemiBold"},
];

export default function S45Screen() {
  return <DesignScreen id="S45" layers={layers} tone="dark" />;
}
