import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:7204 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S65 — Hủy đăng ký chiến dịch","x":0,"y":0,"w":390,"h":844,"c":"#f7f4eeff"},
  {"n":"Mỹ Khê / 65","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"x":142,"y":59,"w":106,"h":24,"c":"#103f43ff","t":"Hủy đăng ký","z":17,"l":24,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Sự kiện","x":300,"y":50,"w":74,"h":44,"to":"s61"},
  {"x":324,"y":62,"w":47,"h":19,"c":"#006e69ff","t":"Sự kiện","z":13,"l":19,"align":"RIGHT","font":"BeVietnamPro_700Bold"},
  {"x":20,"y":125,"w":293,"h":35,"c":"#103f43ff","t":"Nhường lại chỗ của bạn?","z":25,"l":35,"sp":-0.75,"font":"BeVietnamPro_700Bold"},
  {"x":22,"y":178,"w":346,"h":1,"c":"#51696bff","t":"Suất của bạn sẽ được mở lại cho những người đang chờ tham gia.","z":14,"l":20,"font":"BeVietnamPro_400Regular"},
  {"n":"Dọn biển Mỹ Khê","x":20,"y":254,"w":350,"h":103,"to":"s64"},
  {"n":"Pexels / 9034660","x":20,"y":262,"w":80,"h":87,"image":"2cb734bd5a7a","r":12},
  {"x":114,"y":280.5,"w":124,"h":21,"c":"#103f43ff","t":"Dọn biển Mỹ Khê","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":114,"y":308.5,"w":188,"h":17,"c":"#51696bff","t":"21/12   ·   08:00 – 10:00   ·   1 suất","z":12,"l":17,"font":"BeVietnamPro_500Medium"},
  {"n":"Lucide / chevron-right","x":352,"y":296.5,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":20,"y":381,"w":350,"h":1,"c":"#d8e3ddff"},
  {"n":"Lucide / ticket","x":21,"y":432,"w":22,"h":22,"c":"#344b52ff","icon":"Ticket"},
  {"x":57,"y":417,"w":93,"h":21,"c":"#103f43ff","t":"Vé MK-1208","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":442,"w":205,"h":19,"c":"#51696bff","t":"Alex Nguyễn   ·   Chòi cứu hộ số 2","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Detail","x":57,"y":480,"w":313,"h":1,"c":"#d8e3ddff"},
  {"n":"Lucide / calendar-days","x":21,"y":514,"w":22,"h":22,"c":"#344b52ff","icon":"CalendarDays"},
  {"x":57,"y":499,"w":72,"h":21,"c":"#103f43ff","t":"Lý do hủy","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":524,"w":167,"h":19,"c":"#51696bff","t":"Thay đổi lịch trình cá nhân","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Detail","x":57,"y":562,"w":313,"h":1,"c":"#d8e3ddff"},
  {"x":22,"y":590,"w":346,"h":1,"c":"#51696bff","t":"Bạn có thể đăng ký lại nếu chiến dịch còn chỗ trống.","z":14,"l":20,"font":"BeVietnamPro_400Regular"},
  {"x":140,"y":684,"w":110,"h":23,"c":"#006e69ff","t":"Giữ vé của tôi","z":16,"l":23,"align":"CENTER","to":"s64","font":"BeVietnamPro_700Bold"},
  {"n":"Xác nhận hủy đăng ký","x":20,"y":746,"w":350,"h":54,"c":"#a73725ff","r":16,"to":"s62"},
  {"x":113,"y":762,"w":164,"h":21,"c":"#ffffffff","t":"Xác nhận hủy đăng ký","z":15,"l":21,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / arrow-right","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"ArrowRight"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"s64"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#1c2e31ff","icon":"ChevronLeft"},
];

export default function S65Screen() {
  return <DesignScreen id="S65" layers={layers} tone="dark" />;
}
