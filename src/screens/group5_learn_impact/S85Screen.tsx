import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:8182 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S85 — Hồ sơ sinh vật biển","x":0,"y":0,"w":390,"h":844,"c":"#f7f4eeff"},
  {"n":"Mỹ Khê / 85","x":0,"y":0,"w":390,"h":844,"c":"#f1f6faff"},
  {"x":135.5,"y":59,"w":119,"h":24,"c":"#103f43ff","t":"Hồ sơ sinh vật","z":17,"l":24,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Bài đọc","x":300,"y":50,"w":74,"h":44,"to":"s83"},
  {"x":321,"y":62,"w":50,"h":19,"c":"#006e69ff","t":"Bài đọc","z":13,"l":19,"align":"RIGHT","font":"BeVietnamPro_700Bold"},
  {"n":"Pexels / 20443161","x":0,"y":104,"w":390,"h":248,"image":"6f95614a9994"},
  {"x":20,"y":375,"w":186,"h":40,"c":"#103f43ff","t":"Rùa biển xanh","z":28,"l":40,"sp":-0.84,"font":"BeVietnamPro_700Bold"},
  {"x":20,"y":419,"w":130,"h":26,"c":"#006e69ff","t":"Chelonia mydas","z":18,"l":26,"font":"Lora_400Regular_Italic"},
  {"x":20,"y":477,"w":127,"h":27,"c":"#103f43ff","t":"Nơi sinh sống","z":19,"l":27,"font":"BeVietnamPro_700Bold"},
  {"x":22,"y":512,"w":346,"h":1,"c":"#51696bff","t":"Thảm cỏ biển và rạn san hô là nơi rùa kiếm ăn và nghỉ ngơi.","z":14,"l":20,"font":"BeVietnamPro_400Regular"},
  {"x":20,"y":591,"w":110,"h":27,"c":"#103f43ff","t":"Khi gặp rùa","z":19,"l":27,"font":"BeVietnamPro_700Bold"},
  {"x":22,"y":628,"w":346,"h":1,"c":"#51696bff","t":"Giữ khoảng cách, không chặn đường rùa lên mặt nước. Nếu thấy rùa vướng lưới, hãy báo cho đội cứu hộ địa phương.","z":14,"l":20,"font":"BeVietnamPro_400Regular"},
  {"n":"Ghi nhận hành động bảo tồn","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s75"},
  {"x":90.5,"y":762,"w":209,"h":21,"c":"#ffffffff","t":"Ghi nhận hành động bảo tồn","z":15,"l":21,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / arrow-right","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"ArrowRight"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"BACK"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#1c2e31ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

export default function S85Screen() {
  return <DesignScreen id="S85" layers={layers} tone="dark" />;
}
