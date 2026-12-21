import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 29:1160 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"Mỹ Khê / 75","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"x":119.5,"y":59,"w":151,"h":24,"c":"#103f43ff","t":"Ghi nhận hôm nay","z":17,"l":24,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"x":20,"y":111,"w":271,"h":34,"c":"#103f43ff","t":"Bạn đã làm gì hôm nay?","z":24,"l":34,"sp":-0.72,"font":"BeVietnamPro_700Bold"},
  {"x":22,"y":158,"w":346,"h":1,"c":"#51696bff","t":"Tuần lễ không nhựa   ·   2/5 hành động","z":14,"l":20,"font":"BeVietnamPro_400Regular"},
  {"n":"Detail","x":20,"y":205,"w":350,"h":7,"c":"#d0e2dbff","r":4},
  {"n":"Detail","x":20,"y":205,"w":140,"h":7,"c":"#006e69ff","r":4},
  {"n":"Đã chọn","x":20,"y":251,"w":350,"h":96,"c":"#daeee5ff","r":16,"to":"s76"},
  {"n":"Lucide / circle-check","x":35,"y":286,"w":21,"h":21,"c":"#176b65ff","icon":"CircleCheck"},
  {"x":69,"y":271,"w":211,"h":21,"c":"#103f43ff","t":"Dùng bình cá nhân và túi vải","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":69,"y":301,"w":174,"h":19,"c":"#51696bff","t":"Thay đồ nhựa dùng một lần","z":13,"l":19,"font":"BeVietnamPro_500Medium"},
  {"n":"Gửi báo cáo điểm rác","x":20,"y":373,"w":350,"h":76,"to":"s36"},
  {"n":"Lucide / map-pin","x":21,"y":400,"w":22,"h":22,"c":"#344b52ff","icon":"MapPin"},
  {"x":57,"y":385,"w":162,"h":21,"c":"#103f43ff","t":"Gửi báo cáo điểm rác","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":57,"y":410,"w":152,"h":19,"c":"#51696bff","t":"Chụp ảnh và ghi lại vị trí","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":351,"y":402,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":57,"y":448,"w":313,"h":1,"c":"#d8e3ddff"},
  {"n":"Tham gia dọn biển","x":20,"y":455,"w":350,"h":76,"to":"s61"},
  {"n":"Lucide / users","x":21,"y":482,"w":22,"h":22,"c":"#344b52ff","icon":"Users"},
  {"x":57,"y":467,"w":138,"h":21,"c":"#103f43ff","t":"Tham gia dọn biển","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":57,"y":492,"w":167,"h":19,"c":"#51696bff","t":"Tìm buổi dọn biển gần bạn","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":351,"y":484,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":57,"y":530,"w":313,"h":1,"c":"#d8e3ddff"},
  {"n":"Học về đại dương","x":20,"y":537,"w":350,"h":76,"to":"s81"},
  {"n":"Lucide / book-open","x":21,"y":564,"w":22,"h":22,"c":"#344b52ff","icon":"BookOpen"},
  {"x":57,"y":549,"w":131,"h":21,"c":"#103f43ff","t":"Học về đại dương","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":57,"y":574,"w":217,"h":19,"c":"#51696bff","t":"Đọc cẩm nang và làm trắc nghiệm","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":351,"y":566,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":57,"y":612,"w":313,"h":1,"c":"#d8e3ddff"},
  {"x":27.5,"y":662,"w":335,"h":1,"c":"#51696bff","t":"Thói quen dùng bình và túi cá nhân được tính điểm một lần mỗi ngày.","z":13,"l":19,"align":"CENTER","font":"BeVietnamPro_400Regular"},
  {"n":"Xác nhận  ·  +20 điểm","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s76"},
  {"x":115.5,"y":762,"w":159,"h":21,"c":"#ffffffff","t":"Xác nhận  ·  +20 điểm","z":15,"l":21,"align":"CENTER","font":"BeVietnamPro_600SemiBold"},
  {"n":"Lucide / check","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"Check"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"s71"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#344b52ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

export default function S75Screen() {
  return <DesignScreen id="S75" layers={layers} tone="dark" />;
}
