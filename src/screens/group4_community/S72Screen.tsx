import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 29:1054 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"Mỹ Khê / 72","x":0,"y":0,"w":390,"h":844,"c":"#fcfdfbff"},
  {"x":120.5,"y":59,"w":149,"h":24,"c":"#103f43ff","t":"Chi tiết thử thách","z":17,"l":24,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Pexels / 7565797","x":16,"y":108,"w":358,"h":220,"r":22,"image":"141cb9f2fa33"},
  {"n":"Detail","x":16,"y":108,"w":358,"h":220,"gradient":[[0,"#001f2408"],[0.5,"#001f243b"],[1,"#001f24f0"]],"r":22},
  {"n":"7 ngày","x":33,"y":124,"w":64,"h":28,"c":"#ffffffff","r":14},
  {"x":45,"y":129,"w":40,"h":17,"c":"#103f43ff","t":"7 ngày","z":12,"l":17,"font":"BeVietnamPro_600SemiBold"},
  {"x":33,"y":248,"w":202,"h":31,"c":"#ffffffff","t":"Tuần lễ không nhựa","z":22,"l":31,"sp":-0.66,"font":"BeVietnamPro_700Bold"},
  {"x":34,"y":286,"w":241,"h":19,"c":"#ffffffff","t":"15 – 21/12    ·    20 điểm mỗi hành động","z":13,"l":19,"font":"BeVietnamPro_500Medium"},
  {"x":20,"y":354,"w":222,"h":27,"c":"#103f43ff","t":"Chọn một việc hôm nay","z":19,"l":27,"font":"BeVietnamPro_700Bold"},
  {"n":"Dùng bình cá nhân và túi vải","x":20,"y":397,"w":350,"h":76,"to":"s75"},
  {"n":"Lucide / droplets","x":21,"y":424,"w":22,"h":22,"c":"#344b52ff","icon":"Droplets"},
  {"x":57,"y":409,"w":209,"h":21,"c":"#103f43ff","t":"Dùng bình cá nhân và túi vải","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":57,"y":434,"w":221,"h":19,"c":"#51696bff","t":"Thay chai và túi nhựa dùng một lần","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":351,"y":426,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":57,"y":472,"w":313,"h":1,"c":"#d8e3ddff"},
  {"n":"Báo điểm rác mới","x":20,"y":478,"w":350,"h":76,"to":"s36"},
  {"n":"Lucide / map-pin","x":21,"y":505,"w":22,"h":22,"c":"#344b52ff","icon":"MapPin"},
  {"x":57,"y":490,"w":131,"h":21,"c":"#103f43ff","t":"Báo điểm rác mới","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":57,"y":515,"w":218,"h":19,"c":"#51696bff","t":"Chụp ảnh và đánh dấu trên bản đồ","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":351,"y":507,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":57,"y":553,"w":313,"h":1,"c":"#d8e3ddff"},
  {"n":"Tìm hiểu về biển","x":20,"y":559,"w":350,"h":76,"to":"s81"},
  {"n":"Lucide / book-open","x":21,"y":586,"w":22,"h":22,"c":"#344b52ff","icon":"BookOpen"},
  {"x":57,"y":571,"w":120,"h":21,"c":"#103f43ff","t":"Tìm hiểu về biển","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":57,"y":596,"w":243,"h":19,"c":"#51696bff","t":"Hoàn thành một bài học trong thư viện","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":351,"y":588,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":57,"y":634,"w":313,"h":1,"c":"#d8e3ddff"},
  {"n":"Hoàn thành 5 hành động","x":20,"y":651,"w":350,"h":78,"c":"#daeee5ff","r":15,"to":"s95"},
  {"n":"Lucide / trophy","x":35,"y":677,"w":21,"h":21,"c":"#344b52ff","icon":"Trophy"},
  {"x":69,"y":665,"w":170,"h":20,"c":"#103f43ff","t":"Hoàn thành 5 hành động","z":14,"l":20,"font":"BeVietnamPro_600SemiBold"},
  {"x":69,"y":690,"w":213,"h":17,"c":"#51696bff","t":"Nhận 100 điểm và huy hiệu của tuần.","z":12,"l":17,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":343,"y":681,"w":16,"h":16,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Đặt mục tiêu cho tuần","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s75"},
  {"x":112.5,"y":762,"w":165,"h":21,"c":"#ffffffff","t":"Đặt mục tiêu cho tuần","z":15,"l":21,"align":"CENTER","font":"BeVietnamPro_600SemiBold"},
  {"n":"Lucide / arrow-right","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"ArrowRight"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"s71"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#344b52ff","icon":"ChevronLeft"},
];

export default function S72Screen() {
  return <DesignScreen id="S72" layers={layers} tone="dark" />;
}
