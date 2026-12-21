import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 30:921 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"Mỹ Khê / 81","x":0,"y":0,"w":390,"h":844,"c":"#f1f6faff"},
  {"x":131.5,"y":59,"w":127,"h":24,"c":"#103f43ff","t":"Khám phá biển","z":17,"l":24,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Đã lưu","x":300,"y":50,"w":74,"h":44,"to":"s88"},
  {"x":329,"y":62,"w":42,"h":19,"c":"#006e69ff","t":"Đã lưu","z":13,"l":19,"align":"RIGHT","font":"BeVietnamPro_600SemiBold"},
  {"n":"Pexels / 7169286","x":16,"y":108,"w":358,"h":240,"r":22,"to":"s83","image":"fc70e48e0677"},
  {"n":"Detail","x":16,"y":108,"w":358,"h":240,"gradient":[[0,"#001f2408"],[0.5,"#001f243b"],[1,"#001f24f0"]],"r":22},
  {"n":"Bài đọc nổi bật","x":33,"y":124,"w":115,"h":28,"c":"#ffffffff","r":14},
  {"x":45,"y":129,"w":91,"h":17,"c":"#103f43ff","t":"Bài đọc nổi bật","z":12,"l":17,"font":"BeVietnamPro_600SemiBold"},
  {"x":33,"y":268,"w":213,"h":31,"c":"#ffffffff","t":"Sự sống ở rạn san hô","z":22,"l":31,"sp":-0.66,"font":"BeVietnamPro_700Bold"},
  {"x":34,"y":306,"w":200,"h":19,"c":"#ffffffff","t":"Ghi chép Sơn Trà   ·   4 phút đọc","z":13,"l":19,"font":"BeVietnamPro_500Medium"},
  {"n":"San hô","x":20,"y":369,"w":65,"h":28,"c":"#daeee5ff","r":14,"to":"s82"},
  {"x":32,"y":374,"w":41,"h":17,"c":"#103f43ff","t":"San hô","z":12,"l":17,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Rùa biển","x":103,"y":369,"w":76,"h":28,"c":"#daeee5ff","r":14,"to":"s85"},
  {"x":115,"y":374,"w":52,"h":17,"c":"#103f43ff","t":"Rùa biển","z":12,"l":17,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Lưới ma","x":195,"y":369,"w":72,"h":28,"c":"#daeee5ff","r":14,"to":"s54"},
  {"x":207,"y":374,"w":48,"h":17,"c":"#103f43ff","t":"Lưới ma","z":12,"l":17,"font":"BeVietnamPro_600SemiBold"},
  {"n":"An toàn","x":285,"y":369,"w":71,"h":28,"c":"#daeee5ff","r":14,"to":"s80"},
  {"x":297,"y":374,"w":47,"h":17,"c":"#103f43ff","t":"An toàn","z":12,"l":17,"font":"BeVietnamPro_600SemiBold"},
  {"x":20,"y":430,"w":138,"h":27,"c":"#103f43ff","t":"Góc khám phá","z":19,"l":27,"font":"BeVietnamPro_700Bold"},
  {"n":"Học về rạn san hô","x":20,"y":473,"w":350,"h":81,"to":"s82"},
  {"n":"Pexels / 13085897","x":20,"y":481,"w":80,"h":65,"r":12,"image":"68cf9a6488d0"},
  {"x":114,"y":488.5,"w":132,"h":21,"c":"#103f43ff","t":"Học về rạn san hô","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":114,"y":516.5,"w":180,"h":17,"c":"#51696bff","t":"3 phần   ·   10 phút   ·   +30 điểm","z":12,"l":17,"font":"BeVietnamPro_500Medium"},
  {"n":"Lucide / chevron-right","x":352,"y":504.5,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Bộ sưu tập sinh vật","x":20,"y":557,"w":350,"h":81,"to":"s89"},
  {"n":"Pexels / 20443161","x":20,"y":565,"w":80,"h":65,"r":12,"image":"6f95614a9994"},
  {"x":114,"y":572.5,"w":142,"h":21,"c":"#103f43ff","t":"Bộ sưu tập sinh vật","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":114,"y":600.5,"w":140,"h":17,"c":"#51696bff","t":"4 sinh vật biển tiêu biểu","z":12,"l":17,"font":"BeVietnamPro_500Medium"},
  {"n":"Lucide / chevron-right","x":352,"y":588.5,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Tiếp tục đọc","x":20,"y":650,"w":350,"h":76,"to":"s88"},
  {"n":"Lucide / bookmark","x":21,"y":677,"w":22,"h":22,"c":"#344b52ff","icon":"Bookmark"},
  {"x":57,"y":662,"w":95,"h":21,"c":"#103f43ff","t":"Tiếp tục đọc","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":57,"y":687,"w":108,"h":19,"c":"#51696bff","t":"3 nội dung đã lưu","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":351,"y":679,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":57,"y":725,"w":313,"h":1,"c":"#d8e3ddff"},
  {"n":"Báo điểm rác ven biển","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s36"},
  {"x":112,"y":762,"w":166,"h":21,"c":"#ffffffff","t":"Báo điểm rác ven biển","z":15,"l":21,"align":"CENTER","font":"BeVietnamPro_600SemiBold"},
  {"n":"Lucide / map-pin","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"MapPin"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"s21"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#344b52ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

export default function S81Screen() {
  return <DesignScreen id="S81" layers={layers} tone="dark" />;
}
