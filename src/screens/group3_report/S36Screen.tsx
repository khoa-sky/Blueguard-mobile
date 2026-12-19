import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 19:888 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"Mỹ Khê / 36","x":0,"y":0,"w":390,"h":844,"c":"#fcfdfbff"},
  {"x":158,"y":59,"w":74,"h":21,"c":"#103f43ff","t":"Bước 1 / 5","z":15,"l":21,"align":"CENTER","sp":-0.09,"font":"BeVietnamPro_700Bold"},
  {"n":"Bản nháp","x":289,"y":50,"w":83,"h":44,"to":"s50"},
  {"x":309,"y":62,"w":61,"h":18,"c":"#006e69ff","t":"Bản nháp","z":13,"l":18,"align":"RIGHT","sp":-0.078,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Divider","x":20,"y":103,"w":65,"h":4,"c":"#006e69ff","r":2},
  {"n":"Divider","x":91,"y":103,"w":65,"h":4,"c":"#d6e1dbff","r":2},
  {"n":"Divider","x":162,"y":103,"w":65,"h":4,"c":"#d6e1dbff","r":2},
  {"n":"Divider","x":233,"y":103,"w":65,"h":4,"c":"#d6e1dbff","r":2},
  {"n":"Divider","x":304,"y":103,"w":65,"h":4,"c":"#d6e1dbff","r":2},
  {"x":20,"y":137,"w":179,"h":39,"c":"#103f43ff","t":"Báo điểm rác","z":28,"l":39,"sp":-0.84,"font":"BeVietnamPro_700Bold"},
  {"x":21,"y":187,"w":348,"h":21,"c":"#526a6cff","t":"Chụp toàn cảnh để đội dọn biển dễ tìm vị trí.","z":14,"l":21,"sp":-0.084,"font":"BeVietnamPro_400Regular"},
  {"n":"Pexels / 18674200","x":20,"y":229,"w":350,"h":211,"r":20,"to":"s37","image":"0b920c95bdb8"},
  {"n":"Divider","x":20,"y":229,"w":350,"h":211,"gradient":[[0,"#00283208"],[1,"#002832db"]],"r":20},
  {"n":"Mỹ Khê  ·  Đà Nẵng","x":35,"y":244,"w":131,"h":27,"c":"#f9f8f2ff","r":14},
  {"x":46,"y":249,"w":109,"h":17,"c":"#103f43ff","t":"Mỹ Khê  ·  Đà Nẵng","z":12,"l":17,"sp":-0.072,"font":"BeVietnamPro_600SemiBold"},
  {"x":37,"y":388,"w":216,"h":28,"c":"#ffffffff","t":"Thêm ảnh hiện trường","z":20,"l":28,"sp":-0.12,"font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / camera","x":322,"y":387,"w":26,"h":26,"c":"#ffffffff","icon":"Camera"},
  {"n":"Chọn từ thư viện","x":20,"y":451,"w":350,"h":74,"to":"s38"},
  {"n":"Lucide / images","x":21,"y":477,"w":22,"h":22,"c":"#344b52ff","icon":"Images"},
  {"x":57,"y":465,"w":120,"h":21,"c":"#103f43ff","t":"Chọn từ thư viện","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_600SemiBold"},
  {"x":57,"y":490,"w":171,"h":18,"c":"#526a6cff","t":"Dùng ảnh đã chụp trước đó","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":353,"y":479.5,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Divider","x":57,"y":525,"w":313,"h":1,"c":"#d6e1dbff"},
  {"n":"Tiếp tục bản nháp","x":20,"y":544,"w":350,"h":76,"to":"s41"},
  {"n":"Pexels · Ron Lach / 9034663","x":20,"y":548,"w":64,"h":64,"r":13,"image":"059d9ac1b100"},
  {"x":98,"y":557,"w":134,"h":21,"c":"#103f43ff","t":"Tiếp tục bản nháp","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_600SemiBold"},
  {"x":98,"y":583,"w":158,"h":17,"c":"#526a6cff","t":"Bắc Mỹ Khê  ·  12 phút trước","z":12,"l":17,"sp":-0.072,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":352,"y":572.5,"w":18,"h":18,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Giữ khoảng cách với vật sắc nhọn.\nXem cách ghi nhận an toàn.","x":20,"y":646,"w":350,"h":73,"r":14,"to":"s16"},
  {"n":"Lucide / info","x":34,"y":672.5,"w":20,"h":20,"c":"#a83b36ff","icon":"Info"},
  {"x":66,"y":662.5,"w":272,"h":40,"c":"#8a431cff","t":"Giữ khoảng cách với vật sắc nhọn.\nXem cách ghi nhận an toàn.","z":13,"l":20,"sp":-0.078,"font":"BeVietnamPro_500Medium"},
  {"n":"Lucide / chevron-right","x":340,"y":674,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Mở máy ảnh","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s37"},
  {"x":150.5,"y":762,"w":89,"h":21,"c":"#ffffffff","t":"Mở máy ảnh","z":15,"l":21,"align":"CENTER","sp":-0.09,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Lucide / camera","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"Camera"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"BACK"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#344b52ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

export default function S36Screen() {
  return <DesignScreen id="S36" layers={layers} tone="dark" />;
}
