import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:8230 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S87 — Kết quả trắc nghiệm","x":0,"y":0,"w":390,"h":844,"c":"#f7f4eeff"},
  {"n":"Mỹ Khê / 87","x":0,"y":0,"w":390,"h":844,"c":"#f1f6faff"},
  {"x":162,"y":59,"w":66,"h":24,"c":"#103f43ff","t":"Kết quả","z":17,"l":24,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Làm lại","x":300,"y":50,"w":74,"h":44},
  {"x":324,"y":62,"w":47,"h":19,"c":"#006e69ff","t":"Làm lại","z":13,"l":19,"align":"RIGHT","font":"BeVietnamPro_700Bold"},
  {"n":"Pexels / 7001715","x":16,"y":109,"w":358,"h":225,"image":"4fe231b75177","r":22},
  {"n":"Detail","x":16,"y":109,"w":358,"h":225,"gradient":[[0,"#001f2408"],[0.5,"#001f243b"],[1,"#001f24f0"]],"r":22},
  {"n":"Đã cộng 30 điểm","x":33,"y":125,"w":127,"h":28,"c":"#ffffffff","r":14},
  {"x":45,"y":130,"w":110,"h":17,"c":"#103f43ff","t":"0 / 30 điểm","z":12,"l":17,"font":"BeVietnamPro_600SemiBold","sp":0,"bind":"4084:25","align":"LEFT"},
  {"x":33,"y":254,"w":310,"h":31,"c":"#ffffffff","t":"0 / 3 câu đúng","z":22,"l":31,"sp":-0.66,"font":"BeVietnamPro_700Bold","bind":"4084:27","align":"LEFT"},
  {"x":34,"y":292,"w":125,"h":19,"c":"#ffffffff","t":"Sinh thái rạn san hô","z":13,"l":19,"font":"BeVietnamPro_500Medium"},
  {"x":20,"y":370,"w":176,"h":27,"c":"#103f43ff","t":"Độc giả đại dương","z":19,"l":27,"font":"BeVietnamPro_700Bold"},
  {"x":314,"y":374,"w":55,"h":19,"c":"#006e69ff","t":"2 / 3 bài","z":13,"l":19,"align":"RIGHT","font":"BeVietnamPro_700Bold"},
  {"n":"Detail","x":20,"y":416,"w":350,"h":7,"c":"#d0e2dbff","r":4},
  {"n":"Detail","x":20,"y":416,"w":233.333,"h":7,"c":"#006e69ff","r":4},
  {"x":22,"y":448,"w":346,"h":40,"c":"#51696bff","t":"Bạn chỉ còn một bài học nữa để mở khóa huy hiệu Độc giả đại dương.","z":14,"l":20,"font":"BeVietnamPro_400Regular"},
  {"n":"Điều cần nhớ","x":20,"y":543,"w":350,"h":78,"c":"#daeee5ff","r":15},
  {"n":"Lucide / waves","x":35,"y":569,"w":21,"h":21,"c":"#344b52ff","icon":"Waves"},
  {"x":69,"y":557,"w":91,"h":20,"c":"#103f43ff","t":"Điều cần nhớ","z":14,"l":20,"font":"BeVietnamPro_700Bold"},
  {"x":69,"y":582,"w":263,"h":34,"c":"#51696bff","t":"Giữ người nổi ngang và tránh chạm vào rạn.","z":12,"l":17,"font":"BeVietnamPro_400Regular","sp":0,"bind":"4084:29","align":"LEFT"},
  {"n":"Lucide / chevron-right","x":343,"y":573,"w":16,"h":16,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Xem bài học đã lưu","x":20,"y":645,"w":350,"h":62},
  {"n":"Lucide / bookmark","x":21,"y":665,"w":22,"h":22,"c":"#344b52ff","icon":"Bookmark"},
  {"x":57,"y":665,"w":142,"h":21,"c":"#103f43ff","t":"Xem bài học đã lưu","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / chevron-right","x":351,"y":667,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":57,"y":706,"w":313,"h":1,"c":"#d8e3ddff"},
  {"n":"Gợi ý việc bạn có thể làm","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16},
  {"x":101,"y":762,"w":188,"h":21,"c":"#ffffffff","t":"Gợi ý việc bạn có thể làm","z":15,"l":21,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / arrow-right","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"ArrowRight"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#1c2e31ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

export default function S87Screen() {
  return <DesignScreen id="S87" layers={layers} tone="dark" />;
}
