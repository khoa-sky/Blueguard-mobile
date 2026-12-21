import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:5472 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S42 — Đang gửi báo cáo","x":0,"y":0,"w":390,"h":844,"c":"#f7f4eeff"},
  {"n":"Mỹ Khê / 42","x":0,"y":0,"w":390,"h":844,"c":"#fcfdfbff"},
  {"x":161,"y":59,"w":68,"h":21,"c":"#103f43ff","t":"Đang gửi","z":15,"l":21,"sp":-0.09,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"x":327,"y":62,"w":43,"h":18,"c":"#006e69ff","t":"Thử lại","z":13,"l":18,"sp":-0.078,"align":"RIGHT","to":"s43","font":"BeVietnamPro_700Bold"},
  {"n":"Pexels / 18186576","x":20,"y":120,"w":350,"h":213,"image":"0ac4520ea169","r":20},
  {"n":"Divider","x":20,"y":120,"w":350,"h":213,"gradient":[[0,"#00283208"],[1,"#002832db"]]},
  {"x":36,"y":224,"w":91,"h":61,"c":"#ffffffff","t":"72%","z":44,"l":61,"sp":-1.32,"font":"BeVietnamPro_700Bold"},
  {"x":38,"y":291,"w":181,"h":20,"c":"#ffffffff","t":"Đang tải 2 ảnh hiện trường","z":14,"l":20,"sp":-0.084,"font":"BeVietnamPro_500Medium"},
  {"n":"Divider","x":20,"y":355,"w":350,"h":8,"c":"#d6e1dbff","r":4},
  {"n":"Divider","x":20,"y":355,"w":252,"h":8,"c":"#006e69ff","r":4},
  {"n":"Lucide / circle-check","x":21,"y":414.5,"w":22,"h":22,"c":"#176b65ff","icon":"CircleCheck"},
  {"x":57,"y":402.5,"w":100,"h":21,"c":"#103f43ff","t":"Đã lưu tọa độ","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":427.5,"w":150,"h":18,"c":"#526a6cff","t":"Bắc Mỹ Khê  ·  GPS ±4 m","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_400Regular"},
  {"n":"Divider","x":57,"y":463,"w":313,"h":1,"c":"#d6e1dbff"},
  {"n":"Lucide / cloud-upload","x":21,"y":492.5,"w":22,"h":22,"c":"#344b52ff","icon":"CloudUpload"},
  {"x":57,"y":480.5,"w":117,"h":21,"c":"#103f43ff","t":"Ảnh hiện trường","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":505.5,"w":76,"h":18,"c":"#526a6cff","t":"Đang tải lên","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_400Regular"},
  {"x":340,"y":494,"w":28,"h":18,"c":"#006e69ff","t":"72%","z":13,"l":18,"sp":-0.078,"align":"RIGHT","font":"BeVietnamPro_700Bold"},
  {"n":"Divider","x":57,"y":541,"w":313,"h":1,"c":"#d6e1dbff"},
  {"n":"Lucide / clock-3","x":21,"y":570.5,"w":22,"h":22,"c":"#344b52ff","icon":"Clock3"},
  {"x":57,"y":558.5,"w":147,"h":21,"c":"#103f43ff","t":"Kiểm tra điểm trùng","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":583.5,"w":106,"h":18,"c":"#526a6cff","t":"Chờ tải ảnh xong","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_400Regular"},
  {"n":"Divider","x":57,"y":619,"w":313,"h":1,"c":"#d6e1dbff"},
  {"x":21,"y":653,"w":348,"h":42,"c":"#526a6cff","t":"Nếu mất mạng, bạn có thể lưu bản nháp và gửi lại sau.","z":14,"l":21,"sp":-0.084,"font":"BeVietnamPro_400Regular"},
  {"n":"Dừng và lưu bản nháp","x":20,"y":746,"w":350,"h":54,"c":"#e0f0e8ff","r":16,"to":"s50"},
  {"x":115.5,"y":762,"w":159,"h":21,"c":"#103f43ff","t":"Dừng và lưu bản nháp","z":15,"l":21,"sp":-0.09,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / file-text","x":329,"y":763,"w":20,"h":20,"c":"#344b52ff","icon":"FileText"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"s41"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#1c2e31ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

export default function S42Screen() {
  return <DesignScreen id="S42" layers={layers} tone="dark" autoTo={{ to: "s43", delayMs: 3000 }} />;
}
