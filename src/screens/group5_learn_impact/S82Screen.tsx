import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 30:961 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"Mỹ Khê / 82","x":0,"y":0,"w":390,"h":844,"c":"#f1f6faff"},
  {"x":150,"y":59,"w":90,"h":24,"c":"#103f43ff","t":"Chuyên đề","z":17,"l":24,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Pexels / 39926830","x":16,"y":106,"w":358,"h":215,"r":22,"image":"e665deb84d16"},
  {"n":"Detail","x":16,"y":106,"w":358,"h":215,"gradient":[[0,"#001f2408"],[0.5,"#001f243b"],[1,"#001f24f0"]],"r":22},
  {"n":"Thưởng 30 điểm","x":33,"y":122,"w":122,"h":28,"c":"#ffffffff","r":14},
  {"x":45,"y":127,"w":98,"h":17,"c":"#103f43ff","t":"Thưởng 30 điểm","z":12,"l":17,"font":"BeVietnamPro_600SemiBold"},
  {"x":33,"y":241,"w":204,"h":31,"c":"#ffffffff","t":"Sinh thái rạn san hô","z":22,"l":31,"sp":-0.66,"font":"BeVietnamPro_700Bold"},
  {"x":34,"y":279,"w":119,"h":19,"c":"#ffffffff","t":"3 phần    ·    10 phút","z":13,"l":19,"font":"BeVietnamPro_500Medium"},
  {"x":20,"y":354,"w":156,"h":27,"c":"#103f43ff","t":"Lộ trình của bạn","z":19,"l":27,"font":"BeVietnamPro_700Bold"},
  {"n":"Sự sống ở rạn san hô","x":20,"y":400,"w":350,"h":84,"to":"s84"},
  {"x":20,"y":413,"w":22,"h":27,"c":"#006e69ff","t":"01","z":19,"l":27,"font":"BeVietnamPro_700Bold"},
  {"x":64,"y":412,"w":153,"h":21,"c":"#103f43ff","t":"Sự sống ở rạn san hô","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":64,"y":437,"w":284,"h":1,"c":"#51696bff","t":"Bài đọc  ·  4 phút","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":352,"y":428,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":64,"y":482,"w":306,"h":1,"c":"#d8e3ddff"},
  {"n":"Lặn ngắm san hô an toàn","x":20,"y":491,"w":350,"h":84,"to":"s84"},
  {"x":20,"y":504,"w":26,"h":27,"c":"#006e69ff","t":"02","z":19,"l":27,"font":"BeVietnamPro_700Bold"},
  {"x":64,"y":503,"w":186,"h":21,"c":"#103f43ff","t":"Lặn ngắm san hô an toàn","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":64,"y":528,"w":284,"h":1,"c":"#51696bff","t":"Hướng dẫn thực địa  ·  4 phút","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":352,"y":519,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":64,"y":573,"w":306,"h":1,"c":"#d8e3ddff"},
  {"n":"Trắc nghiệm bảo vệ san hô","x":20,"y":582,"w":350,"h":84,"to":"s86"},
  {"x":20,"y":595,"w":27,"h":27,"c":"#006e69ff","t":"03","z":19,"l":27,"font":"BeVietnamPro_700Bold"},
  {"x":64,"y":594,"w":199,"h":21,"c":"#103f43ff","t":"Trắc nghiệm bảo vệ san hô","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":64,"y":619,"w":284,"h":1,"c":"#51696bff","t":"3 câu hỏi  ·  2 phút","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":352,"y":610,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":64,"y":664,"w":306,"h":1,"c":"#d8e3ddff"},
  {"x":27.5,"y":691,"w":335,"h":1,"c":"#51696bff","t":"Hoàn thành chuyên đề để mở khóa huy hiệu.","z":13,"l":19,"align":"CENTER","font":"BeVietnamPro_400Regular"},
  {"n":"Đọc bài đầu tiên","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s84"},
  {"x":133,"y":762,"w":124,"h":21,"c":"#ffffffff","t":"Đọc bài đầu tiên","z":15,"l":21,"align":"CENTER","font":"BeVietnamPro_600SemiBold"},
  {"n":"Lucide / arrow-right","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"ArrowRight"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"s81"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#344b52ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

export default function S82Screen() {
  return <DesignScreen id="S82" layers={layers} tone="dark" />;
}
