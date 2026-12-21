import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:6753 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S58 — Xác minh kết quả dọn rác","x":0,"y":0,"w":390,"h":844,"c":"#f7f4eeff"},
  {"n":"Mỹ Khê / 58","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"x":130.5,"y":59,"w":129,"h":21,"c":"#103f43ff","t":"Xác minh kết quả","z":15,"l":21,"sp":-0.09,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Còn rác","x":289,"y":50,"w":83,"h":44,"to":"s60"},
  {"x":319,"y":62,"w":51,"h":18,"c":"#006e69ff","t":"Còn rác","z":13,"l":18,"sp":-0.078,"align":"RIGHT","font":"BeVietnamPro_700Bold"},
  {"x":20,"y":115,"w":241,"h":32,"c":"#103f43ff","t":"Bắc Mỹ Khê  ·  BG-001","z":23,"l":32,"sp":-0.69,"font":"BeVietnamPro_700Bold"},
  {"x":21,"y":158,"w":348,"h":21,"c":"#526a6cff","t":"So sánh ảnh với vị trí bạn đang đứng.","z":14,"l":21,"sp":-0.084,"font":"BeVietnamPro_400Regular"},
  {"n":"Pexels · Ron Lach / 9034663","x":20,"y":201,"w":171,"h":210,"image":"059d9ac1b100","r":17},
  {"n":"Trước","x":31,"y":213,"w":57,"h":27,"c":"#f9f8f2ff","r":14},
  {"x":42,"y":218,"w":35,"h":17,"c":"#103f43ff","t":"Trước","z":12,"l":17,"sp":-0.072,"font":"BeVietnamPro_700Bold"},
  {"n":"Pexels · Quang Nguyen Vinh / 6875504","x":199,"y":201,"w":171,"h":210,"image":"d9e74754c65f","r":17},
  {"n":"Sau","x":210,"y":213,"w":45,"h":27,"c":"#c9eee0ff","r":14},
  {"x":221,"y":218,"w":23,"h":17,"c":"#103f43ff","t":"Sau","z":12,"l":17,"sp":-0.072,"font":"BeVietnamPro_700Bold"},
  {"n":"Đúng vị trí báo cáo","x":20,"y":431,"w":350,"h":73,"to":"s33"},
  {"n":"Lucide / locate-fixed","x":21,"y":456.5,"w":22,"h":22,"c":"#344b52ff","icon":"LocateFixed"},
  {"x":57,"y":444.5,"w":141,"h":21,"c":"#103f43ff","t":"Đúng vị trí báo cáo","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":469.5,"w":188,"h":18,"c":"#526a6cff","t":"Bắc Mỹ Khê  ·  Sai số dưới 12 m","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":353,"y":459,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Divider","x":57,"y":504,"w":313,"h":1,"c":"#d6e1dbff"},
  {"n":"Lucide / circle-check","x":21,"y":533,"w":22,"h":22,"c":"#176b65ff","icon":"CircleCheck"},
  {"x":57,"y":521,"w":171,"h":21,"c":"#103f43ff","t":"Không còn nhựa và lưới","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":546,"w":163,"h":18,"c":"#526a6cff","t":"Đã kiểm tra dọc mép triều","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_400Regular"},
  {"n":"Divider","x":57,"y":580,"w":313,"h":1,"c":"#d6e1dbff"},
  {"n":"Vẫn còn rác?","x":20,"y":582,"w":350,"h":72,"to":"s60"},
  {"n":"Lucide / flag","x":21,"y":607,"w":22,"h":22,"c":"#555d5dff","icon":"Flag"},
  {"x":57,"y":595,"w":98,"h":21,"c":"#103f43ff","t":"Vẫn còn rác?","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":620,"w":129,"h":18,"c":"#526a6cff","t":"Yêu cầu dọn bổ sung","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":353,"y":609.5,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Divider","x":57,"y":654,"w":313,"h":1,"c":"#d6e1dbff"},
  {"x":83,"y":689,"w":224,"h":20,"c":"#006e69ff","t":"Đã có 2 / 3 lượt xác nhận tại chỗ","z":14,"l":20,"sp":-0.084,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Xác nhận đã dọn sạch","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s59"},
  {"x":113,"y":762,"w":164,"h":21,"c":"#ffffffff","t":"Xác nhận đã dọn sạch","z":15,"l":21,"sp":-0.09,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / check","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"Check"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"BACK"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#1c2e31ff","icon":"ChevronLeft"},
];

export default function S58Screen() {
  return <DesignScreen id="S58" layers={layers} tone="dark" />;
}
