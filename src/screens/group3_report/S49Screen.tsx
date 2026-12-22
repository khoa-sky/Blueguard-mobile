import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:5996 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"Mỹ Khê / 49","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"x":132.5,"y":59,"w":125,"h":21,"c":"#103f43ff","t":"Kết quả dọn biển","z":15,"l":21,"align":"CENTER","sp":-0.09,"font":"BeVietnamPro_700Bold"},
  {"n":"Bản đồ","x":289,"y":50,"w":83,"h":44},
  {"x":324,"y":62,"w":46,"h":18,"c":"#006e69ff","t":"Bản đồ","z":13,"l":18,"align":"RIGHT","sp":-0.078,"font":"BeVietnamPro_600SemiBold"},
  {"x":20,"y":118,"w":152,"h":38,"c":"#103f43ff","t":"Bắc Mỹ Khê","z":27,"l":38,"sp":-0.81,"font":"BeVietnamPro_700Bold"},
  {"x":21,"y":164,"w":255,"h":20,"c":"#526a6cff","t":"BG-001    ·    3 người xác minh đã sạch","z":14,"l":20,"sp":-0.084,"font":"BeVietnamPro_500Medium"},
  {"n":"Pexels · Ron Lach / 9034663","x":20,"y":208,"w":171,"h":221,"r":17,"image":"059d9ac1b100"},
  {"n":"Trước","x":31,"y":220,"w":57,"h":27,"c":"#f9f8f2ff","r":14},
  {"x":42,"y":225,"w":35,"h":17,"c":"#103f43ff","t":"Trước","z":12,"l":17,"sp":-0.072,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Pexels · Quang Nguyen Vinh / 6875504","x":199,"y":208,"w":171,"h":221,"r":17,"image":"d9e74754c65f"},
  {"n":"Sau","x":210,"y":220,"w":45,"h":27,"c":"#c9eee0ff","r":14},
  {"x":216,"y":225,"w":33,"h":17,"c":"#103f43ff","t":"Sau","align":"CENTER","z":12,"l":17,"sp":-0.072,"font":"BeVietnamPro_600SemiBold"},
  {"x":48.833,"y":457,"w":59,"h":34,"c":"#103f43ff","t":"12 kg","z":24,"l":34,"align":"CENTER","sp":-0.72,"font":"BeVietnamPro_700Bold"},
  {"x":32.333,"y":494,"w":92,"h":17,"c":"#526a6cff","t":"Rác đã thu gom","z":12,"l":17,"align":"CENTER","sp":-0.072,"font":"BeVietnamPro_500Medium"},
  {"n":"Divider","x":136.667,"y":465,"w":1,"h":44,"c":"#d6e1dbff"},
  {"x":182,"y":457,"w":26,"h":34,"c":"#103f43ff","t":"18","z":24,"l":34,"align":"CENTER","sp":-0.72,"font":"BeVietnamPro_700Bold"},
  {"x":146,"y":494,"w":98,"h":17,"c":"#526a6cff","t":"Tình nguyện viên","z":12,"l":17,"align":"CENTER","sp":-0.072,"font":"BeVietnamPro_500Medium"},
  {"n":"Divider","x":253.333,"y":465,"w":1,"h":44,"c":"#d6e1dbff"},
  {"x":274.667,"y":457,"w":74,"h":34,"c":"#103f43ff","t":"250 m","z":24,"l":34,"align":"CENTER","sp":-0.72,"font":"BeVietnamPro_700Bold"},
  {"x":267.667,"y":494,"w":88,"h":17,"c":"#526a6cff","t":"Bờ biển đã dọn","z":12,"l":17,"align":"CENTER","sp":-0.072,"font":"BeVietnamPro_500Medium"},
  {"n":"Divider","x":20,"y":545,"w":350,"h":1,"c":"#d6e1dbff"},
  {"x":20,"y":573,"w":272,"h":25,"c":"#103f43ff","t":"Ảnh minh họa · Ghi chú của đội","z":18,"l":25,"sp":-0.10800000429153442,"font":"BeVietnamPro_700Bold","align":"LEFT"},
  {"x":21,"y":612,"w":348,"h":42,"c":"#526a6cff","t":"Đã thu gom chai nhựa và lưới đánh cá dọc bờ biển, gần chòi cứu hộ số 2.","z":14,"l":21,"sp":-0.084,"font":"BeVietnamPro_400Regular"},
  {"x":21,"y":692,"w":187,"h":18,"c":"#526a6cff","t":"Công khai ảnh và tên bãi biển","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_500Medium"},
  {"n":"Chia sẻ kết quả","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16},
  {"x":138,"y":762,"w":114,"h":21,"c":"#ffffffff","t":"Chia sẻ kết quả","z":15,"l":21,"align":"CENTER","sp":-0.09,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Lucide / share-2","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"Share2"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#344b52ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

export default function S49Screen() {
  return <DesignScreen id="S49" layers={layers} tone="dark" />;
}
