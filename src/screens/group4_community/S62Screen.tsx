import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 29:695 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"Mỹ Khê / 62","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"x":117.5,"y":59,"w":155,"h":24,"c":"#103f43ff","t":"Chi tiết chiến dịch","z":17,"l":24,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"An toàn","x":300,"y":50,"w":74,"h":44,"to":"s80"},
  {"x":320,"y":62,"w":51,"h":19,"c":"#006e69ff","t":"An toàn","z":13,"l":19,"align":"RIGHT","font":"BeVietnamPro_600SemiBold"},
  {"n":"Pexels / 38822220","x":16,"y":108,"w":358,"h":217,"r":22,"image":"232046fb5d3d"},
  {"n":"Detail","x":16,"y":108,"w":358,"h":217,"gradient":[[0,"#001f2408"],[0.5,"#001f243b"],[1,"#001f24f0"]],"r":22},
  {"n":"Còn 12 chỗ","x":33,"y":124,"w":90,"h":28,"c":"#ffffffff","r":14},
  {"x":45,"y":129,"w":66,"h":17,"c":"#103f43ff","t":"Còn 12 chỗ","z":12,"l":17,"font":"BeVietnamPro_600SemiBold"},
  {"x":33,"y":245,"w":174,"h":31,"c":"#ffffffff","t":"Dọn biển Mỹ Khê","z":22,"l":31,"sp":-0.66,"font":"BeVietnamPro_700Bold"},
  {"x":34,"y":283,"w":235,"h":19,"c":"#ffffffff","t":"21/12    ·    08:00 – 10:00    ·    Đà Nẵng","z":13,"l":19,"font":"BeVietnamPro_500Medium"},
  {"x":20,"y":347,"w":184,"h":23,"c":"#103f43ff","t":"28 / 40 người tham gia","z":16,"l":23,"font":"BeVietnamPro_700Bold"},
  {"n":"Detail","x":20,"y":384,"w":350,"h":7,"c":"#d0e2dbff","r":4},
  {"n":"Detail","x":20,"y":384,"w":245,"h":7,"c":"#006e69ff","r":4},
  {"n":"Chòi cứu hộ số 2, Mỹ Khê","x":20,"y":411,"w":350,"h":76,"to":"s34"},
  {"n":"Lucide / map-pin","x":21,"y":438,"w":22,"h":22,"c":"#344b52ff","icon":"MapPin"},
  {"x":57,"y":423,"w":186,"h":21,"c":"#103f43ff","t":"Chòi cứu hộ số 2, Mỹ Khê","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":57,"y":448,"w":205,"h":19,"c":"#51696bff","t":"Tập trung lúc 07:30 tại điểm hẹn","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":351,"y":440,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":57,"y":486,"w":313,"h":1,"c":"#d8e3ddff"},
  {"n":"Đã có găng tay và bao tải","x":20,"y":490,"w":350,"h":76},
  {"n":"Lucide / backpack","x":21,"y":517,"w":22,"h":22,"c":"#344b52ff","icon":"Backpack"},
  {"x":57,"y":502,"w":193,"h":21,"c":"#103f43ff","t":"Đã có găng tay và bao tải","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":57,"y":527,"w":197,"h":19,"c":"#51696bff","t":"Mang bình nước và giày kín mũi","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Detail","x":57,"y":565,"w":313,"h":1,"c":"#d8e3ddff"},
  {"n":"CLB Bờ Biển Xanh Đà Nẵng","x":20,"y":569,"w":350,"h":76,"to":"s80"},
  {"n":"Lucide / shield-check","x":21,"y":596,"w":22,"h":22,"c":"#344b52ff","icon":"ShieldCheck"},
  {"x":57,"y":581,"w":202,"h":21,"c":"#103f43ff","t":"CLB Bờ Biển Xanh Đà Nẵng","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":57,"y":606,"w":150,"h":19,"c":"#51696bff","t":"Xem hướng dẫn an toàn","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":351,"y":598,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":57,"y":644,"w":313,"h":1,"c":"#d8e3ddff"},
  {"x":27.5,"y":682,"w":335,"h":1,"c":"#51696bff","t":"Bạn sẽ nhận vé QR ngay sau khi đăng ký.","z":13,"l":19,"align":"CENTER","font":"BeVietnamPro_400Regular"},
  {"n":"Đăng ký tham gia","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s63"},
  {"x":129.5,"y":762,"w":131,"h":21,"c":"#ffffffff","t":"Đăng ký tham gia","z":15,"l":21,"align":"CENTER","font":"BeVietnamPro_600SemiBold"},
  {"n":"Lucide / arrow-right","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"ArrowRight"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"s61"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#344b52ff","icon":"ChevronLeft"},
];

export default function S62Screen() {
  return <DesignScreen id="S62" layers={layers} tone="dark" />;
}
