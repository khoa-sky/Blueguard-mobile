import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:6222 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S52 — Thêm ghi chú báo cáo","x":0,"y":0,"w":390,"h":844,"c":"#f7f4eeff"},
  {"n":"Mỹ Khê / 52","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"x":167,"y":59,"w":56,"h":21,"c":"#103f43ff","t":"Ghi chú","z":15,"l":21,"sp":-0.09,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Hủy","x":289,"y":50,"w":83,"h":44,"to":"s41"},
  {"x":345,"y":62,"w":25,"h":18,"c":"#006e69ff","t":"Hủy","z":13,"l":18,"sp":-0.078,"align":"RIGHT","font":"BeVietnamPro_700Bold"},
  {"x":20,"y":126,"w":218,"h":36,"c":"#103f43ff","t":"Mô tả hiện trường","z":26,"l":36,"sp":-0.78,"font":"BeVietnamPro_700Bold"},
  {"x":21,"y":177,"w":348,"h":21,"c":"#526a6cff","t":"Ghi lại những chi tiết khó thấy trong ảnh.","z":14,"l":21,"sp":-0.084,"font":"BeVietnamPro_400Regular"},
  {"n":"Ghi chú hiện trường","x":20,"y":226,"w":350,"h":229,"c":"#ffffffff","b":"#82ada8ff","bw":1,"r":16},
  {"x":37,"y":244,"w":312,"h":78,"c":"#103f43ff","t":"Chai nhựa và một đoạn lưới cũ nằm dọc mép triều, cách chòi cứu hộ số 2 khoảng 50 m về phía bắc.","z":16,"l":26,"sp":-0.096,"font":"BeVietnamPro_400Regular"},
  {"x":292,"y":416,"w":57,"h":18,"c":"#526a6cff","t":"95 / 500","z":13,"l":18,"sp":-0.078,"align":"RIGHT","font":"BeVietnamPro_500Medium"},
  {"n":"Bắc Mỹ Khê","x":20,"y":478,"w":350,"h":70,"to":"s51"},
  {"n":"Pexels · Ron Lach / 9034663","x":20,"y":482,"w":58,"h":58,"image":"059d9ac1b100","r":13},
  {"x":92,"y":488,"w":87,"h":21,"c":"#103f43ff","t":"Bắc Mỹ Khê","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_700Bold"},
  {"x":92,"y":514,"w":160,"h":17,"c":"#526a6cff","t":"BG-001  ·  2 ảnh hiện trường","z":12,"l":17,"sp":-0.072,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":352,"y":503.5,"w":18,"h":18,"c":"#858e92ff","icon":"ChevronRight"},
  {"x":20,"y":579,"w":105,"h":25,"c":"#103f43ff","t":"Gợi ý nhanh","z":18,"l":25,"sp":-0.108,"font":"BeVietnamPro_700Bold"},
  {"n":"Gần chòi cứu hộ","x":20,"y":622,"w":117,"h":27,"c":"#e0f0e8ff","r":14},
  {"x":31,"y":627,"w":95,"h":17,"c":"#103f43ff","t":"Gần chòi cứu hộ","z":12,"l":17,"sp":-0.072,"font":"BeVietnamPro_700Bold"},
  {"n":"Mắc trong kẽ đá","x":161,"y":622,"w":118,"h":27,"c":"#e0f0e8ff","r":14},
  {"x":172,"y":627,"w":96,"h":17,"c":"#103f43ff","t":"Mắc trong kẽ đá","z":12,"l":17,"sp":-0.072,"font":"BeVietnamPro_700Bold"},
  {"n":"Cần bao tải lớn","x":20,"y":664,"w":112,"h":27,"c":"#e0f0e8ff","r":14},
  {"x":31,"y":669,"w":90,"h":17,"c":"#103f43ff","t":"Cần bao tải lớn","z":12,"l":17,"sp":-0.072,"font":"BeVietnamPro_700Bold"},
  {"n":"Lưu ghi chú","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s41"},
  {"x":153,"y":762,"w":84,"h":21,"c":"#ffffffff","t":"Lưu ghi chú","z":15,"l":21,"sp":-0.09,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / check","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"Check"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"s41"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#1c2e31ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

export default function S52Screen() {
  return <DesignScreen id="S52" layers={layers} tone="dark" />;
}
