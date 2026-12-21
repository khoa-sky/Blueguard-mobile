import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:8344 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S90 — Tổng kết hành động học biển","x":0,"y":0,"w":390,"h":844,"c":"#f7f4eeff"},
  {"n":"Mỹ Khê / 90","x":0,"y":0,"w":390,"h":844,"c":"#f1f6faff"},
  {"x":112,"y":59,"w":166,"h":24,"c":"#103f43ff","t":"Hoàn thành bài học","z":17,"l":24,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Thư viện","x":300,"y":50,"w":74,"h":44,"to":"s81"},
  {"x":316,"y":62,"w":55,"h":19,"c":"#006e69ff","t":"Thư viện","z":13,"l":19,"align":"RIGHT","font":"BeVietnamPro_700Bold"},
  {"n":"Pexels / 17276181","x":16,"y":109,"w":358,"h":239,"image":"1d710704b1e3","r":22},
  {"n":"Detail","x":16,"y":109,"w":358,"h":239,"gradient":[[0,"#001f2408"],[0.5,"#001f243b"],[1,"#001f24f0"]]},
  {"n":"Sinh thái rạn san hô","x":33,"y":125,"w":141,"h":28,"c":"#ffffffff","r":14},
  {"x":45,"y":130,"w":117,"h":17,"c":"#103f43ff","t":"Sinh thái rạn san hô","z":12,"l":17,"font":"BeVietnamPro_700Bold"},
  {"x":33,"y":268,"w":235,"h":31,"c":"#ffffffff","t":"Từ bài học đến bờ biển","z":22,"l":31,"sp":-0.66,"font":"BeVietnamPro_700Bold"},
  {"x":34,"y":306,"w":238,"h":19,"c":"#ffffffff","t":"Bạn đã hoàn thành chuyên đề san hô.","z":13,"l":19,"font":"BeVietnamPro_500Medium"},
  {"x":20,"y":379,"w":141,"h":27,"c":"#103f43ff","t":"Bước tiếp theo","z":19,"l":27,"font":"BeVietnamPro_700Bold"},
  {"n":"Mang theo bình cá nhân","x":20,"y":425,"w":350,"h":76,"to":"s75"},
  {"n":"Lucide / droplets","x":21,"y":452,"w":22,"h":22,"c":"#344b52ff","icon":"Droplets"},
  {"x":57,"y":437,"w":178,"h":21,"c":"#103f43ff","t":"Mang theo bình cá nhân","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":462,"w":213,"h":19,"c":"#51696bff","t":"Giảm một chai nhựa dùng một lần","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":351,"y":454,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":57,"y":500,"w":313,"h":1,"c":"#d8e3ddff"},
  {"n":"Mở lại tủ sách","x":20,"y":512,"w":350,"h":76,"to":"s88"},
  {"n":"Lucide / bookmark","x":21,"y":539,"w":22,"h":22,"c":"#344b52ff","icon":"Bookmark"},
  {"x":57,"y":524,"w":104,"h":21,"c":"#103f43ff","t":"Mở lại tủ sách","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":549,"w":194,"h":19,"c":"#51696bff","t":"Ôn hướng dẫn trước khi ra biển","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":351,"y":541,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":57,"y":587,"w":313,"h":1,"c":"#d8e3ddff"},
  {"n":"Nhận diện sinh vật biển","x":20,"y":599,"w":350,"h":76,"to":"s89"},
  {"n":"Lucide / fish","x":21,"y":626,"w":22,"h":22,"c":"#344b52ff","icon":"Fish"},
  {"x":57,"y":611,"w":172,"h":21,"c":"#103f43ff","t":"Nhận diện sinh vật biển","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":636,"w":217,"h":19,"c":"#51696bff","t":"Xem ảnh rùa, cá bướm và sao biển","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":351,"y":628,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":57,"y":674,"w":313,"h":1,"c":"#d8e3ddff"},
  {"n":"Ghi nhận hành động xanh","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s75"},
  {"x":101.5,"y":762,"w":187,"h":21,"c":"#ffffffff","t":"Ghi nhận hành động xanh","z":15,"l":21,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / arrow-right","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"ArrowRight"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"s21"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#1c2e31ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

export default function S90Screen() {
  return <DesignScreen id="S90" layers={layers} tone="dark" />;
}
