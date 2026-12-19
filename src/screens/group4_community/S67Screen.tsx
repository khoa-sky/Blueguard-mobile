import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 29:869 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"Mỹ Khê / 67","x":0,"y":0,"w":390,"h":844,"c":"#fcfdfbff"},
  {"x":149.5,"y":59,"w":91,"h":24,"c":"#103f43ff","t":"Điểm danh","z":17,"l":24,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Chi tiết","x":300,"y":50,"w":74,"h":44,"to":"s62"},
  {"x":323,"y":62,"w":48,"h":19,"c":"#006e69ff","t":"Chi tiết","z":13,"l":19,"align":"RIGHT","font":"BeVietnamPro_600SemiBold"},
  {"n":"Pexels / 9034676","x":16,"y":109,"w":358,"h":222,"r":22,"image":"e67d2af85864"},
  {"n":"Detail","x":16,"y":109,"w":358,"h":222,"gradient":[[0,"#001f2408"],[0.5,"#001f243b"],[1,"#001f24f0"]],"r":22},
  {"n":"Mỹ Khê  /  21.12","x":33,"y":125,"w":115,"h":28,"c":"#ffffffff","r":14},
  {"x":45,"y":130,"w":91,"h":17,"c":"#103f43ff","t":"Mỹ Khê  /  21.12","z":12,"l":17,"font":"BeVietnamPro_600SemiBold"},
  {"x":33,"y":251,"w":146,"h":31,"c":"#ffffffff","t":"Đã điểm danh","z":22,"l":31,"sp":-0.66,"font":"BeVietnamPro_700Bold"},
  {"x":34,"y":289,"w":211,"h":19,"c":"#ffffffff","t":"Alex Nguyễn   ·   Nhóm Bắc Chòi 2","z":13,"l":19,"font":"BeVietnamPro_500Medium"},
  {"x":20,"y":361,"w":182,"h":27,"c":"#103f43ff","t":"Lịch trình sáng nay","z":19,"l":27,"font":"BeVietnamPro_700Bold"},
  {"n":"08:00   Hướng dẫn an toàn","x":20,"y":408,"w":350,"h":84,"to":"s16"},
  {"x":20,"y":421,"w":22,"h":27,"c":"#006e69ff","t":"01","z":19,"l":27,"font":"BeVietnamPro_700Bold"},
  {"x":64,"y":420,"w":198,"h":21,"c":"#103f43ff","t":"08:00   Hướng dẫn an toàn","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":64,"y":445,"w":284,"h":1,"c":"#51696bff","t":"Gặp điều phối viên và nhận dụng cụ.","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":352,"y":436,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":64,"y":490,"w":306,"h":1,"c":"#d8e3ddff"},
  {"n":"08:15   Dọn khu Bắc Chòi 2","x":20,"y":499,"w":350,"h":84,"to":"s62"},
  {"x":20,"y":512,"w":26,"h":27,"c":"#006e69ff","t":"02","z":19,"l":27,"font":"BeVietnamPro_700Bold"},
  {"x":64,"y":511,"w":197,"h":21,"c":"#103f43ff","t":"08:15   Dọn khu Bắc Chòi 2","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":64,"y":536,"w":284,"h":1,"c":"#51696bff","t":"CLB Bờ Biển Xanh Đà Nẵng phụ trách.","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":352,"y":527,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":64,"y":581,"w":306,"h":1,"c":"#d8e3ddff"},
  {"n":"10:00   Cân và phân loại rác","x":20,"y":590,"w":350,"h":84,"to":"s91"},
  {"x":20,"y":603,"w":27,"h":27,"c":"#006e69ff","t":"03","z":19,"l":27,"font":"BeVietnamPro_700Bold"},
  {"x":64,"y":602,"w":206,"h":21,"c":"#103f43ff","t":"10:00   Cân và phân loại rác","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":64,"y":627,"w":284,"h":1,"c":"#51696bff","t":"Ghi nhận số giờ và khối lượng thu gom.","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":352,"y":618,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":64,"y":672,"w":306,"h":1,"c":"#d8e3ddff"},
  {"n":"Ghi nhận kết quả dọn biển","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s91"},
  {"x":99,"y":762,"w":192,"h":21,"c":"#ffffffff","t":"Ghi nhận kết quả dọn biển","z":15,"l":21,"align":"CENTER","font":"BeVietnamPro_600SemiBold"},
  {"n":"Lucide / arrow-right","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"ArrowRight"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"s64"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#344b52ff","icon":"ChevronLeft"},
];

export default function S67Screen() {
  return <DesignScreen id="S67" layers={layers} tone="dark" />;
}
