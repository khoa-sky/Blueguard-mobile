import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:7689 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S74 — Đã tham gia thử thách","x":0,"y":0,"w":390,"h":844,"c":"#f7f4eeff"},
  {"n":"Mỹ Khê / 74","x":0,"y":0,"w":390,"h":844,"c":"#fcfdfbff"},
  {"x":137,"y":59,"w":116,"h":24,"c":"#103f43ff","t":"Mục tiêu tuần","z":17,"l":24,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Trang chủ","x":300,"y":50,"w":74,"h":44,"to":"s21"},
  {"x":306,"y":62,"w":65,"h":19,"c":"#006e69ff","t":"Trang chủ","z":13,"l":19,"align":"RIGHT","font":"BeVietnamPro_700Bold"},
  {"n":"Pexels / 4053894","x":16,"y":111,"w":358,"h":263,"image":"62c1507b1c71","r":22},
  {"n":"Detail","x":16,"y":111,"w":358,"h":263,"gradient":[[0,"#001f2408"],[0.5,"#001f243b"],[1,"#001f24f0"]]},
  {"n":"Tuần lễ không nhựa","x":33,"y":127,"w":139,"h":28,"c":"#ffffffff","r":14},
  {"x":45,"y":132,"w":115,"h":17,"c":"#103f43ff","t":"Tuần lễ không nhựa","z":12,"l":17,"font":"BeVietnamPro_700Bold"},
  {"x":33,"y":294,"w":167,"h":31,"c":"#ffffffff","t":"Đã đặt mục tiêu","z":22,"l":31,"sp":-0.66,"font":"BeVietnamPro_700Bold"},
  {"x":34,"y":332,"w":164,"h":19,"c":"#ffffffff","t":"5 hành động   ·   15 – 21/12","z":13,"l":19,"font":"BeVietnamPro_500Medium"},
  {"x":20,"y":408,"w":185,"h":27,"c":"#103f43ff","t":"Bắt đầu từ việc nhỏ","z":19,"l":27,"font":"BeVietnamPro_700Bold"},
  {"x":22,"y":449,"w":346,"h":1,"c":"#51696bff","t":"Lần tới khi ra biển, hãy mang theo bình nước cá nhân để không cần mua chai nhựa.","z":14,"l":20,"font":"BeVietnamPro_400Regular"},
  {"n":"Gợi ý hôm nay","x":20,"y":541,"w":350,"h":78,"c":"#daeee5ff","r":15,"to":"s75"},
  {"n":"Lucide / droplets","x":35,"y":567,"w":21,"h":21,"c":"#344b52ff","icon":"Droplets"},
  {"x":69,"y":555,"w":98,"h":20,"c":"#103f43ff","t":"Gợi ý hôm nay","z":14,"l":20,"font":"BeVietnamPro_700Bold"},
  {"x":69,"y":580,"w":239,"h":17,"c":"#51696bff","t":"Dùng bình cá nhân và túi vải   ·   +20 điểm","z":12,"l":17,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":343,"y":571,"w":16,"h":16,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Xem các hoạt động khác","x":20,"y":638,"w":350,"h":64,"to":"s72"},
  {"n":"Lucide / flag","x":21,"y":659,"w":22,"h":22,"c":"#344b52ff","icon":"Flag"},
  {"x":57,"y":659,"w":187,"h":21,"c":"#103f43ff","t":"Xem các hoạt động khác","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / chevron-right","x":351,"y":661,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":57,"y":701,"w":313,"h":1,"c":"#d8e3ddff"},
  {"n":"Ghi nhận hành động","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s75"},
  {"x":121,"y":762,"w":148,"h":21,"c":"#ffffffff","t":"Ghi nhận hành động","z":15,"l":21,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / arrow-right","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"ArrowRight"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"s72"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#1c2e31ff","icon":"ChevronLeft"},
];

export default function S74Screen() {
  return <DesignScreen id="S74" layers={layers} tone="dark" />;
}
