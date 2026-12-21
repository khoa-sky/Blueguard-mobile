import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:7395 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S69 — Đã lưu đóng góp","x":0,"y":0,"w":390,"h":844,"c":"#f7f4eeff"},
  {"n":"Mỹ Khê / 69","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"x":123,"y":59,"w":144,"h":24,"c":"#103f43ff","t":"Kết quả dọn biển","z":17,"l":24,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Dọn biển","x":300,"y":50,"w":74,"h":44,"to":"s61"},
  {"x":314,"y":62,"w":57,"h":19,"c":"#006e69ff","t":"Dọn biển","z":13,"l":19,"align":"RIGHT","font":"BeVietnamPro_700Bold"},
  {"n":"Pexels / 9034665","x":16,"y":108,"w":358,"h":234,"image":"5bc458c2d658","r":22,"to":"s62"},
  {"n":"Detail","x":16,"y":108,"w":358,"h":234,"gradient":[[0,"#001f2408"],[0.5,"#001f243b"],[1,"#001f24f0"]]},
  {"n":"Chờ xác nhận","x":33,"y":124,"w":106,"h":28,"c":"#ffffffff","r":14},
  {"x":45,"y":129,"w":82,"h":17,"c":"#103f43ff","t":"Chờ xác nhận","z":12,"l":17,"font":"BeVietnamPro_700Bold"},
  {"x":33,"y":262,"w":170,"h":31,"c":"#ffffffff","t":"Đã nhận kết quả","z":22,"l":31,"sp":-0.66,"font":"BeVietnamPro_700Bold"},
  {"x":34,"y":300,"w":183,"h":19,"c":"#ffffffff","t":"Mỹ Khê   ·   CLB Bờ Biển Xanh","z":13,"l":19,"font":"BeVietnamPro_500Medium"},
  {"n":"Dữ liệu","x":20,"y":368,"w":350,"h":96,"c":"#daeee5ff","r":16},
  {"x":77,"y":380,"w":60,"h":35,"c":"#103f43ff","t":"2 giờ","z":25,"l":35,"sp":-0.75,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"x":68.5,"y":422,"w":77,"h":19,"c":"#51696bff","t":"Tình nguyện","z":13,"l":19,"align":"CENTER","font":"BeVietnamPro_500Medium"},
  {"n":"Detail","x":194,"y":390,"w":1,"h":52,"c":"#a6c8bcff"},
  {"x":244,"y":380,"w":76,"h":35,"c":"#103f43ff","t":"3,5 kg","z":25,"l":35,"sp":-0.75,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"x":241.5,"y":422,"w":81,"h":19,"c":"#51696bff","t":"Đã phân loại","z":13,"l":19,"align":"CENTER","font":"BeVietnamPro_500Medium"},
  {"n":"Ảnh minh chứng","x":20,"y":494,"w":350,"h":76,"to":"s56"},
  {"n":"Lucide / camera","x":21,"y":521,"w":22,"h":22,"c":"#344b52ff","icon":"Camera"},
  {"x":57,"y":506,"w":119,"h":21,"c":"#103f43ff","t":"Ảnh minh chứng","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":531,"w":151,"h":19,"c":"#51696bff","t":"Bổ sung ảnh sau khi dọn","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":351,"y":523,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":57,"y":569,"w":313,"h":1,"c":"#d8e3ddff"},
  {"n":"Hồ sơ chiến dịch","x":20,"y":577,"w":350,"h":76,"to":"s62"},
  {"n":"Lucide / calendar-days","x":21,"y":604,"w":22,"h":22,"c":"#344b52ff","icon":"CalendarDays"},
  {"x":57,"y":589,"w":123,"h":21,"c":"#103f43ff","t":"Hồ sơ chiến dịch","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":614,"w":177,"h":19,"c":"#51696bff","t":"Xem thông tin buổi dọn biển","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":351,"y":606,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":57,"y":652,"w":313,"h":1,"c":"#d8e3ddff"},
  {"x":27.5,"y":682,"w":335,"h":1,"c":"#51696bff","t":"Số liệu sẽ cập nhật khi ban tổ chức xác nhận.","z":13,"l":19,"align":"CENTER","font":"BeVietnamPro_400Regular"},
  {"n":"Xem tác động của tôi","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s91"},
  {"x":115,"y":762,"w":160,"h":21,"c":"#ffffffff","t":"Xem tác động của tôi","z":15,"l":21,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / arrow-right","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"ArrowRight"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"s62"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#1c2e31ff","icon":"ChevronLeft"},
];

export default function S69Screen() {
  return <DesignScreen id="S69" layers={layers} tone="dark" />;
}
