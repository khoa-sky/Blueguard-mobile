import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:7642 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S73 — Chọn mục tiêu thử thách","x":0,"y":0,"w":390,"h":844,"c":"#f7f4eeff"},
  {"n":"Mỹ Khê / 73","x":0,"y":0,"w":390,"h":844,"c":"#fcfdfbff"},
  {"x":126.5,"y":59,"w":137,"h":24,"c":"#103f43ff","t":"Mục tiêu của tôi","z":17,"l":24,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"x":20,"y":115,"w":336,"h":38,"c":"#103f43ff","t":"7 ngày giảm nhựa","z":27,"l":38,"sp":-0.81,"font":"BeVietnamPro_700Bold"},
  {"x":22,"y":163,"w":346,"h":20,"c":"#51696bff","t":"Duy trì thói quen dùng bình và túi vải.","z":14,"l":20,"font":"BeVietnamPro_400Regular","sp":0,"align":"LEFT"},
  {"n":"Pexels / 7879841","x":16,"y":213,"w":358,"h":165,"image":"8a9405752bec","r":22},
  {"n":"Detail","x":16,"y":213,"w":358,"h":165,"gradient":[[0,"#001f2408"],[0.5,"#001f243b"],[1,"#001f24f0"]],"r":22},
  {"n":"Mục tiêu của Alex","x":33,"y":229,"w":130,"h":28,"c":"#ffffffff","r":14},
  {"x":45,"y":234,"w":106,"h":17,"c":"#103f43ff","t":"Mục tiêu của Alex","z":12,"l":17,"font":"BeVietnamPro_700Bold"},
  {"x":33,"y":298,"w":166,"h":31,"c":"#ffffffff","t":"5 lần trong tuần","z":22,"l":31,"sp":-0.66,"font":"BeVietnamPro_700Bold"},
  {"x":34,"y":336,"w":152,"h":19,"c":"#ffffffff","t":"Tích lũy tối đa 100 điểm","z":13,"l":19,"font":"BeVietnamPro_500Medium"},
  {"n":"Lucide / circle-check","x":21,"y":436,"w":22,"h":22,"c":"#176b65ff","icon":"CircleCheck"},
  {"x":57,"y":421,"w":167,"h":21,"c":"#103f43ff","t":"Bình cá nhân và túi vải","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":446,"w":164,"h":19,"c":"#51696bff","t":"Ưu tiên khi ghi nhận nhanh","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Detail","x":57,"y":484,"w":313,"h":1,"c":"#d8e3ddff"},
  {"n":"Lucide / bell","x":21,"y":518,"w":22,"h":22,"c":"#344b52ff","icon":"Bell"},
  {"x":57,"y":503,"w":148,"h":21,"c":"#103f43ff","t":"Nhắc vào buổi sáng","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":528,"w":100,"h":19,"c":"#51696bff","t":"08:00 mỗi ngày","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Rectangle","x":322,"y":515,"w":47,"h":28,"c":"#d2cec5ff","r":14},
  {"n":"Rectangle","x":325,"y":518,"w":22,"h":22,"c":"#ffffffff","r":11},
  {"n":"Rectangle","x":322,"y":515,"w":47,"h":28,"c":"#006e69ff","r":14,"visible":"4073:9"},
  {"n":"Rectangle","x":344,"y":518,"w":22,"h":22,"c":"#ffffffff","r":11,"visible":"4073:9"},
  {"n":"Detail","x":57,"y":566,"w":313,"h":1,"c":"#d8e3ddff"},
  {"n":"Cách tính điểm","x":20,"y":573,"w":350,"h":76},
  {"n":"Lucide / star","x":21,"y":600,"w":22,"h":22,"c":"#344b52ff","icon":"Star"},
  {"x":57,"y":585,"w":114,"h":21,"c":"#103f43ff","t":"Cách tính điểm","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":610,"w":218,"h":19,"c":"#51696bff","t":"20 điểm cho mỗi hành động hợp lệ","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":351,"y":602,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":57,"y":648,"w":313,"h":1,"c":"#d8e3ddff"},
  {"x":27.5,"y":685,"w":335,"h":19,"c":"#51696bff","t":"Bạn có thể thay đổi hoạt động mỗi ngày.","z":13,"l":19,"align":"CENTER","font":"BeVietnamPro_400Regular"},
  {"n":"Xác nhận mục tiêu","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16},
  {"x":126,"y":762,"w":138,"h":21,"c":"#ffffffff","t":"Xác nhận mục tiêu","z":15,"l":21,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / check","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"Check"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#1c2e31ff","icon":"ChevronLeft"},
];

export default function S73Screen() {
  return <DesignScreen id="S73" layers={layers} tone="dark" />;
}
