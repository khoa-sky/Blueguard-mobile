import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 19:592 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"Mỹ Khê / 22","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"x":119.5,"y":59,"w":151,"h":24,"c":"#103f43ff","t":"Điểm rác gần bạn","z":17,"l":24,"font":"BeVietnamPro_700Bold"},
  {"x":314,"y":62,"w":55,"h":18,"c":"#006e69ff","t":"Báo cáo","z":13,"l":18,"to":"s36","font":"BeVietnamPro_600SemiBold"},
  {"n":"Map Strip","x":16,"y":109,"w":358,"h":185,"r":19,"to":"s33","image":"c1cf433258c6"},
  {"n":"Mỹ Khê  ·  Đà Nẵng","x":29,"y":253,"w":123,"h":26,"c":"#ffffffff","r":13},
  {"x":40,"y":258,"w":101,"h":15,"c":"#103f43ff","t":"Mỹ Khê  ·  Đà Nẵng","z":11,"l":15,"font":"BeVietnamPro_600SemiBold"},
  {"n":"map","x":317,"y":239,"w":44,"h":44,"c":"#ffffffff","r":22,"to":"s33"},
  {"n":"Lucide / map","x":328,"y":250,"w":22,"h":22,"c":"#344b52ff","icon":"Map"},
  {"x":20,"y":319,"w":190,"h":28,"c":"#103f43ff","t":"3 điểm đã ghi nhận","z":20,"l":28,"font":"BeVietnamPro_700Bold"},
  {"x":21,"y":355,"w":148,"h":18,"c":"#51696bff","t":"Cập nhật 10 phút trước","z":13,"l":18,"font":"BeVietnamPro_500Medium"},
  {"n":"Bờ Bắc Mỹ Khê","x":20,"y":394,"w":350,"h":103,"to":"s34"},
  {"n":"Pexels · Ron Lach · 9034663","x":20,"y":399,"w":79,"h":84,"r":14,"image":"be9d2740d11b"},
  {"x":114,"y":398,"w":119,"h":22,"c":"#103f43ff","t":"Bờ Bắc Mỹ Khê","z":16,"l":22,"font":"BeVietnamPro_600SemiBold"},
  {"x":114,"y":425,"w":117,"h":18,"c":"#51696bff","t":"400 m  ·  Rác nhựa","z":13,"l":18,"font":"BeVietnamPro_500Medium"},
  {"n":"Chờ xác minh","x":114,"y":452,"w":96,"h":26,"c":"#fae8c9ff","r":13},
  {"x":125,"y":457,"w":74,"h":15,"c":"#103f43ff","t":"Chờ xác minh","z":11,"l":15,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Lucide / chevron-right","x":351,"y":431,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":115,"y":491,"w":253,"h":1,"c":"#d7e4deff"},
  {"n":"Đường Võ Nguyên Giáp","x":20,"y":501,"w":350,"h":103,"to":"s34"},
  {"n":"Photo / rock · Nhi Tran · Pexels 19852482","x":20,"y":506,"w":79,"h":84,"r":14,"image":"9f74c1e5640f"},
  {"x":114,"y":505,"w":184,"h":22,"c":"#103f43ff","t":"Đường Võ Nguyên Giáp","z":16,"l":22,"font":"BeVietnamPro_600SemiBold"},
  {"x":114,"y":532,"w":105,"h":18,"c":"#51696bff","t":"900 m  ·  Lưới cá","z":13,"l":18,"font":"BeVietnamPro_500Medium"},
  {"n":"Đang xử lý","x":114,"y":559,"w":90,"h":26,"c":"#cdede2ff","r":13},
  {"x":125,"y":564,"w":68,"h":15,"c":"#103f43ff","t":"Đã xác minh","z":11,"l":15,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Lucide / chevron-right","x":351,"y":538,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":115,"y":598,"w":253,"h":1,"c":"#d7e4deff"},
  {"n":"Lối xuống biển số 4","x":20,"y":608,"w":350,"h":103,"to":"s34"},
  {"n":"Photo / beach · Pham Huynh Tuan Vy · Pexels 38190183","x":20,"y":613,"w":79,"h":84,"r":14,"image":"641c5f33c9fb"},
  {"x":114,"y":612,"w":154,"h":22,"c":"#103f43ff","t":"Lối xuống biển số 4","z":16,"l":22,"font":"BeVietnamPro_600SemiBold"},
  {"x":114,"y":639,"w":124,"h":18,"c":"#51696bff","t":"1,6 km  ·  4,5 kg xốp","z":13,"l":18,"font":"BeVietnamPro_500Medium"},
  {"n":"Đã dọn sạch","x":114,"y":666,"w":91,"h":26,"c":"#ddeedcff","r":13},
  {"x":125,"y":671,"w":69,"h":15,"c":"#103f43ff","t":"Đã dọn sạch","z":11,"l":15,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Lucide / chevron-right","x":351,"y":645,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Mở bản đồ","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s33"},
  {"x":155.5,"y":762,"w":79,"h":21,"c":"#ffffffff","t":"Mở bản đồ","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Lucide / map","x":328,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"Map"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"BACK"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#344b52ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

export default function S22Screen() {
  return <DesignScreen id="S22" layers={layers} tone="dark" />;
}
