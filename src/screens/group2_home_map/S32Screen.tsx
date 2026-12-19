import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 19:1214 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"Mỹ Khê / 32","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"x":151,"y":59,"w":88,"h":24,"c":"#103f43ff","t":"Chọn vị trí","z":17,"l":24,"font":"BeVietnamPro_700Bold"},
  {"x":323,"y":62,"w":46,"h":18,"c":"#006e69ff","t":"Bản đồ","z":13,"l":18,"to":"s33","font":"BeVietnamPro_600SemiBold"},
  {"n":"Tìm kiếm","x":20,"y":110,"w":350,"h":50,"c":"#ffffffff","b":"#d7e4deff","bw":1,"r":16,"to":"s29"},
  {"n":"Lucide / search","x":35,"y":125,"w":20,"h":20,"c":"#344b52ff","icon":"Search"},
  {"x":66,"y":125,"w":220,"h":20,"c":"#51696bff","t":"Tìm bãi biển, vịnh hoặc bán đảo","z":14,"l":20,"font":"BeVietnamPro_500Medium"},
  {"n":"Map Strip","x":18,"y":180,"w":354,"h":181,"r":17,"to":"s33","image":"c1cf433258c6"},
  {"n":"GPS  ·  Mỹ Khê","x":33,"y":319,"w":99,"h":26,"c":"#ffffffff","r":13},
  {"x":44,"y":324,"w":77,"h":15,"c":"#103f43ff","t":"GPS  ·  Mỹ Khê","z":11,"l":15,"font":"BeVietnamPro_600SemiBold"},
  {"n":"locate-fixed","x":314,"y":303,"w":44,"h":44,"c":"#ffffffff","r":22,"to":"s33"},
  {"n":"Lucide / locate-fixed","x":325,"y":314,"w":22,"h":22,"c":"#344b52ff","icon":"LocateFixed"},
  {"x":20,"y":388,"w":149,"h":28,"c":"#103f43ff","t":"Bãi biển đã lưu","z":20,"l":28,"font":"BeVietnamPro_700Bold"},
  {"n":"Mỹ Khê, Đà Nẵng","x":20,"y":434,"w":350,"h":83,"to":"s21"},
  {"n":"Pexels · Tugce Turan · 40479440","x":20,"y":443,"w":64,"h":64,"r":12,"image":"8e9b9b8482fa"},
  {"x":98,"y":453.5,"w":128,"h":21,"c":"#103f43ff","t":"Mỹ Khê, Đà Nẵng","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":98,"y":479.5,"w":127,"h":17,"c":"#51696bff","t":"200 m  ·  Vị trí hiện tại","z":12,"l":17,"font":"BeVietnamPro_500Medium"},
  {"n":"Lucide / circle-check","x":345,"y":465,"w":22,"h":22,"c":"#176b65ff","icon":"CircleCheck"},
  {"n":"Detail","x":98,"y":522,"w":270,"h":1,"c":"#d7e4deff"},
  {"n":"Non Nước, Đà Nẵng","x":20,"y":527,"w":350,"h":83,"to":"s33"},
  {"n":"Photo / beach · Pham Huynh Tuan Vy · Pexels 38190183","x":20,"y":536,"w":64,"h":64,"r":12,"image":"641c5f33c9fb"},
  {"x":98,"y":546.5,"w":146,"h":21,"c":"#103f43ff","t":"Non Nước, Đà Nẵng","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":98,"y":572.5,"w":166,"h":17,"c":"#51696bff","t":"5,4 km  ·  2 báo cáo gần đây","z":12,"l":17,"font":"BeVietnamPro_500Medium"},
  {"n":"Lucide / chevron-right","x":353,"y":560.5,"w":16,"h":16,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":98,"y":615,"w":270,"h":1,"c":"#d7e4deff"},
  {"n":"An Bàng, Hội An","x":20,"y":620,"w":350,"h":83,"to":"s33"},
  {"n":"Photo / foam · Marina Zvada · Pexels 39337597","x":20,"y":629,"w":64,"h":64,"r":12,"image":"0bf62e100bfa"},
  {"x":98,"y":639.5,"w":120,"h":21,"c":"#103f43ff","t":"An Bàng, Hội An","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":98,"y":665.5,"w":160,"h":17,"c":"#51696bff","t":"18,2 km  ·  Trạm tình nguyện","z":12,"l":17,"font":"BeVietnamPro_500Medium"},
  {"n":"Lucide / chevron-right","x":353,"y":653.5,"w":16,"h":16,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Chọn biển Mỹ Khê","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s21"},
  {"x":128.5,"y":762,"w":133,"h":21,"c":"#ffffffff","t":"Chọn biển Mỹ Khê","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Lucide / check","x":328,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"Check"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"BACK"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#344b52ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

export default function S32Screen() {
  return <DesignScreen id="S32" layers={layers} tone="dark" />;
}
