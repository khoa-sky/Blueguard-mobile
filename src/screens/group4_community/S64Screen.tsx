import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 29:766 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"Mỹ Khê / 64","x":0,"y":0,"w":390,"h":844,"c":"#fcfdfbff"},
  {"x":152,"y":59,"w":86,"h":24,"c":"#103f43ff","t":"Vé của tôi","z":17,"l":24,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Trang chủ","x":300,"y":50,"w":74,"h":44,"to":"s21"},
  {"x":306,"y":62,"w":65,"h":19,"c":"#006e69ff","t":"Trang chủ","z":13,"l":19,"align":"RIGHT","font":"BeVietnamPro_600SemiBold"},
  {"n":"Pexels / 4321802","x":16,"y":108,"w":358,"h":236,"r":22,"to":"s66","image":"e2c502d93f1c"},
  {"n":"Detail","x":16,"y":108,"w":358,"h":236,"gradient":[[0,"#001f2408"],[0.5,"#001f243b"],[1,"#001f24f0"]],"r":22},
  {"n":"Mã vé  MK-1208","x":33,"y":124,"w":121,"h":28,"c":"#ffffffff","r":14},
  {"x":45,"y":129,"w":97,"h":17,"c":"#103f43ff","t":"Mã vé  MK-1208","z":12,"l":17,"font":"BeVietnamPro_600SemiBold"},
  {"x":33,"y":264,"w":158,"h":31,"c":"#ffffffff","t":"Bạn đã có chỗ!","z":22,"l":31,"sp":-0.66,"font":"BeVietnamPro_700Bold"},
  {"x":34,"y":302,"w":206,"h":19,"c":"#ffffffff","t":"Hẹn Alex lúc 07:30  ·  Ngày 21/12","z":13,"l":19,"font":"BeVietnamPro_500Medium"},
  {"n":"Dọn biển Mỹ Khê","x":20,"y":374,"w":350,"h":76,"to":"s62"},
  {"n":"Lucide / calendar-days","x":21,"y":401,"w":22,"h":22,"c":"#344b52ff","icon":"CalendarDays"},
  {"x":57,"y":386,"w":124,"h":21,"c":"#103f43ff","t":"Dọn biển Mỹ Khê","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":57,"y":411,"w":214,"h":19,"c":"#51696bff","t":"08:00 – 10:00  ·  1 tình nguyện viên","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":351,"y":403,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":57,"y":449,"w":313,"h":1,"c":"#d8e3ddff"},
  {"n":"Chòi cứu hộ số 2","x":20,"y":458,"w":350,"h":76,"to":"s33"},
  {"n":"Lucide / map-pin","x":21,"y":485,"w":22,"h":22,"c":"#344b52ff","icon":"MapPin"},
  {"x":57,"y":470,"w":123,"h":21,"c":"#103f43ff","t":"Chòi cứu hộ số 2","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":57,"y":495,"w":174,"h":19,"c":"#51696bff","t":"Xem bản đồ điểm tập trung","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":351,"y":487,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":57,"y":533,"w":313,"h":1,"c":"#d8e3ddff"},
  {"n":"Bạn không thể tham gia?","x":20,"y":542,"w":350,"h":76,"to":"s61"},
  {"n":"Lucide / ticket","x":21,"y":569,"w":22,"h":22,"c":"#344b52ff","icon":"Ticket"},
  {"x":57,"y":554,"w":186,"h":21,"c":"#103f43ff","t":"Bạn không thể tham gia?","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":57,"y":579,"w":209,"h":19,"c":"#51696bff","t":"Nhường suất cho người đang chờ","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":351,"y":571,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":57,"y":617,"w":313,"h":1,"c":"#d8e3ddff"},
  {"x":27.5,"y":669,"w":335,"h":1,"c":"#51696bff","t":"Xuất trình vé QR để nhận dụng cụ tại điểm hẹn.","z":13,"l":19,"align":"CENTER","font":"BeVietnamPro_400Regular"},
  {"n":"Mở vé QR điểm danh","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s66"},
  {"x":118.5,"y":762,"w":153,"h":21,"c":"#ffffffff","t":"Mở vé QR điểm danh","z":15,"l":21,"align":"CENTER","font":"BeVietnamPro_600SemiBold"},
  {"n":"Lucide / ticket","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"Ticket"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"s61"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#344b52ff","icon":"ChevronLeft"},
];

export default function S64Screen() {
  return <DesignScreen id="S64" layers={layers} tone="dark" />;
}
