import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 19:1134 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"Mỹ Khê / 34","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"x":123.5,"y":59,"w":143,"h":24,"c":"#103f43ff","t":"Chi tiết điểm rác","z":17,"l":24,"font":"BeVietnamPro_700Bold"},
  {"x":314,"y":62,"w":55,"h":18,"c":"#006e69ff","t":"Báo cáo","z":13,"l":18,"to":"s36","font":"BeVietnamPro_600SemiBold"},
  {"n":"Pexels · Ron Lach · 9034663","x":16,"y":109,"w":358,"h":230,"r":22,"image":"be9d2740d11b"},
  {"n":"BG-001","x":31,"y":124,"w":65,"h":26,"c":"#ffffffff","r":13},
  {"x":42,"y":129,"w":43,"h":15,"c":"#103f43ff","t":"BG-001","z":11,"l":15,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Chờ xác minh","x":31,"y":297,"w":96,"h":26,"c":"#fae8c9ff","r":13},
  {"x":42,"y":302,"w":74,"h":15,"c":"#103f43ff","t":"Chờ xác minh","z":11,"l":15,"font":"BeVietnamPro_600SemiBold"},
  {"x":20,"y":361,"w":179,"h":34,"c":"#103f43ff","t":"Bờ Bắc Mỹ Khê","z":25,"l":34,"sp":-0.75,"font":"BeVietnamPro_700Bold"},
  {"x":21,"y":406,"w":275,"h":20,"c":"#51696bff","t":"Gần chòi cứu hộ số 2  ·  Cách bạn 400 m","z":14,"l":20,"font":"BeVietnamPro_500Medium"},
  {"x":21,"y":451,"w":297,"h":42,"c":"#103f43ff","t":"Chai nhựa, mảnh xốp và lưới đánh cá trôi\ndạt dọc mép nước.","z":15,"l":21,"font":"BeVietnamPro_400Regular"},
  {"n":"Vị trí trên bản đồ","x":20,"y":521,"w":350,"h":68,"to":"s33"},
  {"n":"Lucide / map-pin","x":23,"y":544,"w":22,"h":22,"c":"#344b52ff","icon":"MapPin"},
  {"x":60,"y":534,"w":126,"h":21,"c":"#103f43ff","t":"Vị trí trên bản đồ","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":60,"y":558,"w":143,"h":17,"c":"#51696bff","t":"16.0544° N, 108.2472° E","z":12,"l":17,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":350,"y":546,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":60,"y":589,"w":310,"h":1,"c":"#d7e4deff"},
  {"n":"3 người đã xác nhận","x":20,"y":591,"w":350,"h":68,"to":"s48"},
  {"n":"Lucide / users","x":23,"y":614,"w":22,"h":22,"c":"#344b52ff","icon":"Users"},
  {"x":60,"y":604,"w":151,"h":21,"c":"#103f43ff","t":"3 người đã xác nhận","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":60,"y":628,"w":111,"h":17,"c":"#51696bff","t":"Xem tiến trình xử lý","z":12,"l":17,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":350,"y":616,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":60,"y":659,"w":310,"h":1,"c":"#d7e4deff"},
  {"x":102.5,"y":687,"w":192,"h":20,"c":"#006e69ff","t":"Tổ chức dọn biển tại đây  →","z":14,"l":20,"to":"s61","font":"BeVietnamPro_600SemiBold"},
  {"n":"Tôi cũng thấy điểm rác này","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s36"},
  {"x":94,"y":762,"w":202,"h":21,"c":"#ffffffff","t":"Tôi cũng thấy điểm rác này","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Lucide / check","x":328,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"Check"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"BACK"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#344b52ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

export default function S34Screen() {
  return <DesignScreen id="S34" layers={layers} tone="dark" />;
}
