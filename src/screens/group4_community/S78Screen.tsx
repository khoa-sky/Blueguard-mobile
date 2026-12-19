import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 29:1269 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"Mỹ Khê / 78","x":0,"y":0,"w":390,"h":844,"c":"#f1f7f6ff"},
  {"x":131.5,"y":59,"w":127,"h":24,"c":"#103f43ff","t":"Bảng xếp hạng","z":17,"l":24,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"x":20,"y":112,"w":113,"h":38,"c":"#103f43ff","t":"Đà Nẵng","z":27,"l":38,"sp":-0.81,"font":"BeVietnamPro_700Bold"},
  {"x":261,"y":123,"w":107,"h":19,"c":"#006e69ff","t":"Tháng 12 / 2026","z":13,"l":19,"align":"RIGHT","font":"BeVietnamPro_600SemiBold"},
  {"x":22,"y":166,"w":346,"h":1,"c":"#51696bff","t":"Khối lượng thu gom đã được xác nhận.","z":14,"l":20,"font":"BeVietnamPro_400Regular"},
  {"n":"Dẫn đầu","x":20,"y":222,"w":350,"h":112,"r":18,"image":"02753b5cf562","gradient":[[0,"#04242cc9"],[1,"#05263296"]]},
  {"n":"Lucide / trophy","x":37,"y":247,"w":29,"h":29,"c":"#ffffffff","icon":"Trophy"},
  {"x":81,"y":242,"w":88,"h":27,"c":"#ffffffff","t":"Minh Anh","z":19,"l":27,"font":"BeVietnamPro_700Bold"},
  {"x":81,"y":282,"w":117,"h":19,"c":"#ffffffff","t":"Sơn Trà    ·    4 buổi","z":13,"l":19,"font":"BeVietnamPro_500Medium"},
  {"x":277,"y":258,"w":73,"h":27,"c":"#ffffffff","t":"28,5 kg","z":19,"l":27,"align":"RIGHT","font":"BeVietnamPro_700Bold"},
  {"n":"Hải Đăng","x":20,"y":350,"w":350,"h":76,"r":15},
  {"x":34,"y":375,"w":22,"h":23,"c":"#006e69ff","t":"02","z":16,"l":23,"font":"BeVietnamPro_700Bold"},
  {"x":77,"y":362,"w":69,"h":21,"c":"#103f43ff","t":"Hải Đăng","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":77,"y":388,"w":77,"h":19,"c":"#51696bff","t":"Biển Mỹ Khê","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"x":315,"y":374,"w":39,"h":21,"c":"#103f43ff","t":"21 kg","z":15,"l":21,"align":"RIGHT","font":"BeVietnamPro_700Bold"},
  {"n":"Thảo Vy","x":20,"y":429,"w":350,"h":76,"r":15},
  {"x":34,"y":454,"w":23,"h":23,"c":"#006e69ff","t":"03","z":16,"l":23,"font":"BeVietnamPro_700Bold"},
  {"x":77,"y":441,"w":62,"h":21,"c":"#103f43ff","t":"Thảo Vy","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":77,"y":467,"w":86,"h":19,"c":"#51696bff","t":"Bãi Non Nước","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"x":299,"y":453,"w":55,"h":21,"c":"#103f43ff","t":"16,4 kg","z":15,"l":21,"align":"RIGHT","font":"BeVietnamPro_700Bold"},
  {"n":"Alex Nguyễn · Bạn","x":20,"y":508,"w":350,"h":76,"c":"#daeee5ff","r":15,"to":"s91"},
  {"x":34,"y":533,"w":23,"h":23,"c":"#006e69ff","t":"04","z":16,"l":23,"font":"BeVietnamPro_700Bold"},
  {"x":77,"y":520,"w":134,"h":21,"c":"#103f43ff","t":"Alex Nguyễn · Bạn","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":77,"y":546,"w":77,"h":19,"c":"#51696bff","t":"Biển Mỹ Khê","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"x":315,"y":532,"w":39,"h":21,"c":"#103f43ff","t":"12 kg","z":15,"l":21,"align":"RIGHT","font":"BeVietnamPro_700Bold"},
  {"n":"Quốc Bảo","x":20,"y":587,"w":350,"h":76,"r":15},
  {"x":34,"y":612,"w":23,"h":23,"c":"#006e69ff","t":"05","z":16,"l":23,"font":"BeVietnamPro_700Bold"},
  {"x":77,"y":599,"w":74,"h":21,"c":"#103f43ff","t":"Quốc Bảo","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":77,"y":625,"w":87,"h":19,"c":"#51696bff","t":"Vịnh Đà Nẵng","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"x":306,"y":611,"w":48,"h":21,"c":"#103f43ff","t":"9,8 kg","z":15,"l":21,"align":"RIGHT","font":"BeVietnamPro_700Bold"},
  {"x":27.5,"y":685,"w":335,"h":1,"c":"#51696bff","t":"Chỉ hiển thị tên công khai và số kg đã xác minh.","z":13,"l":19,"align":"CENTER","font":"BeVietnamPro_400Regular"},
  {"n":"Xem thử thách tuần này","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s71"},
  {"x":106.5,"y":762,"w":177,"h":21,"c":"#ffffffff","t":"Xem thử thách tuần này","z":15,"l":21,"align":"CENTER","font":"BeVietnamPro_600SemiBold"},
  {"n":"Lucide / arrow-right","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"ArrowRight"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"s71"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#344b52ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

export default function S78Screen() {
  return <DesignScreen id="S78" layers={layers} tone="dark" />;
}
