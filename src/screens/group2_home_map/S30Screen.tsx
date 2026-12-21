import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:4529 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S30 — Tùy chỉnh trang chủ","x":0,"y":0,"w":390,"h":844,"c":"#f7f4eeff"},
  {"n":"Mỹ Khê / 30","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"x":111,"y":59,"w":168,"h":24,"c":"#103f43ff","t":"Tùy chỉnh trang chủ","z":17,"l":24,"font":"BeVietnamPro_700Bold"},
  {"x":325,"y":62,"w":44,"h":18,"c":"#006e69ff","t":"Đặt lại","z":13,"l":18,"to":"SET_VARIABLE","font":"BeVietnamPro_700Bold"},
  {"x":21,"y":125,"w":199,"h":33,"c":"#103f43ff","t":"Nội dung của bạn","z":24,"l":33,"sp":-0.72,"font":"BeVietnamPro_700Bold"},
  {"x":21,"y":171,"w":304,"h":42,"c":"#51696bff","t":"Bật hoặc tắt từng mục rồi lưu để cập nhật\ntrang chủ của bạn.","z":15,"l":21,"font":"BeVietnamPro_400Regular"},
  {"x":53,"y":265,"w":140,"h":22,"c":"#103f43ff","t":"Điểm rác gần bạn","z":16,"l":22,"font":"BeVietnamPro_700Bold"},
  {"x":53,"y":295,"w":146,"h":18,"c":"#51696bff","t":"Vị trí và tình trạng xử lý","z":13,"l":18,"font":"BeVietnamPro_400Regular"},
  {"n":"Switch 1","x":321,"y":276,"w":48,"h":28,"c":"#006e69ff","r":14},
  {"n":"Knob 1","x":344,"y":279,"w":22,"h":22,"c":"#ffffffff","r":11},
  {"n":"Lucide / map-pin","x":20,"y":280,"w":20,"h":20,"c":"#344b52ff","icon":"MapPin"},
  {"n":"Detail","x":52,"y":335,"w":316,"h":1,"c":"#d7e4deff"},
  {"x":53,"y":353,"w":157,"h":22,"c":"#103f43ff","t":"Chiến dịch dọn biển","z":16,"l":22,"font":"BeVietnamPro_700Bold"},
  {"x":53,"y":383,"w":199,"h":18,"c":"#51696bff","t":"Lịch tập trung và số chỗ còn lại","z":13,"l":18,"font":"BeVietnamPro_400Regular"},
  {"n":"Switch 2","x":321,"y":364,"w":48,"h":28,"c":"#006e69ff","r":14},
  {"n":"Knob 2","x":344,"y":367,"w":22,"h":22,"c":"#ffffffff","r":11},
  {"n":"Lucide / calendar-days","x":20,"y":368,"w":20,"h":20,"c":"#344b52ff","icon":"CalendarDays"},
  {"n":"Detail","x":52,"y":423,"w":316,"h":1,"c":"#d7e4deff"},
  {"x":53,"y":441,"w":134,"h":22,"c":"#103f43ff","t":"Tác động của tôi","z":16,"l":22,"font":"BeVietnamPro_700Bold"},
  {"x":53,"y":471,"w":139,"h":18,"c":"#51696bff","t":"Lượng rác đã thu gom","z":13,"l":18,"font":"BeVietnamPro_400Regular"},
  {"n":"Switch 3","x":321,"y":452,"w":48,"h":28,"c":"#006e69ff","r":14},
  {"n":"Knob 3","x":344,"y":455,"w":22,"h":22,"c":"#ffffffff","r":11},
  {"n":"Lucide / waves","x":20,"y":456,"w":20,"h":20,"c":"#344b52ff","icon":"Waves"},
  {"n":"Detail","x":52,"y":511,"w":316,"h":1,"c":"#d7e4deff"},
  {"x":53,"y":529,"w":123,"h":22,"c":"#103f43ff","t":"Thử thách xanh","z":16,"l":22,"font":"BeVietnamPro_700Bold"},
  {"x":53,"y":559,"w":150,"h":18,"c":"#51696bff","t":"Tiến độ và điểm thưởng","z":13,"l":18,"font":"BeVietnamPro_400Regular"},
  {"n":"Switch 4","x":321,"y":540,"w":48,"h":28,"c":"#006e69ff","r":14},
  {"n":"Knob 4","x":344,"y":543,"w":22,"h":22,"c":"#ffffffff","r":11},
  {"n":"Lucide / trophy","x":20,"y":544,"w":20,"h":20,"c":"#344b52ff","icon":"Trophy"},
  {"n":"Detail","x":52,"y":599,"w":316,"h":1,"c":"#d7e4deff"},
  {"x":53,"y":617,"w":165,"h":22,"c":"#103f43ff","t":"Khám phá đại dương","z":16,"l":22,"font":"BeVietnamPro_700Bold"},
  {"x":53,"y":647,"w":172,"h":18,"c":"#51696bff","t":"Bài đọc về hệ sinh thái biển","z":13,"l":18,"font":"BeVietnamPro_400Regular"},
  {"n":"Switch 5","x":321,"y":628,"w":48,"h":28,"c":"#879c98ff","r":14},
  {"n":"Knob 5","x":324,"y":631,"w":22,"h":22,"c":"#ffffffff","r":11},
  {"n":"Lucide / book-open","x":20,"y":632,"w":20,"h":20,"c":"#344b52ff","icon":"BookOpen"},
  {"n":"Detail","x":52,"y":687,"w":316,"h":1,"c":"#d7e4deff"},
  {"n":"Lưu thay đổi","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s21"},
  {"x":148.5,"y":762,"w":93,"h":21,"c":"#ffffffff","t":"Lưu thay đổi","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / check","x":328,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"Check"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"BACK"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#1c2e31ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

export default function S30Screen() {
  return <DesignScreen id="S30" layers={layers} tone="dark" />;
}
