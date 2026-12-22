import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:7528 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"Mỹ Khê / 71","x":0,"y":0,"w":390,"h":844,"c":"#fcfdfbff"},
  {"x":151.5,"y":59,"w":87,"h":24,"c":"#103f43ff","t":"Thử thách","z":17,"l":24,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Xếp hạng","x":300,"y":50,"w":74,"h":44},
  {"x":309,"y":62,"w":62,"h":19,"c":"#006e69ff","t":"Xếp hạng","z":13,"l":19,"align":"RIGHT","font":"BeVietnamPro_600SemiBold"},
  {"x":20,"y":111,"w":238,"h":37,"c":"#103f43ff","t":"Tuần lễ không nhựa","z":26,"l":37,"sp":-0.78,"font":"BeVietnamPro_700Bold"},
  {"x":22,"y":155,"w":346,"h":20,"c":"#51696bff","t":"15 – 21/12   ·   142 người bạn ở Đà Nẵng","z":14,"l":20,"font":"BeVietnamPro_400Regular"},
  {"n":"Pexels / 6388962","x":16,"y":202,"w":358,"h":220,"r":22,"image":"21f3768194fe"},
  {"n":"Detail","x":16,"y":202,"w":358,"h":220,"gradient":[[0,"#001f2408"],[0.5,"#001f243b"],[1,"#001f24f0"]],"r":22},
  {"n":"Đang tham gia","x":33,"y":219,"w":112,"h":28,"c":"#ffffffff","r":14},
  {"x":45,"y":224,"w":88,"h":17,"c":"#103f43ff","t":"Đang tham gia","z":12,"l":17,"font":"BeVietnamPro_600SemiBold"},
  {"x":34,"y":295,"w":81,"h":51,"c":"#ffffffff","t":"2 / 5","z":36,"l":51,"sp":-1.08,"font":"BeVietnamPro_700Bold","bind":"2609:2067","align":"LEFT"},
  {"x":35,"y":352,"w":220,"h":20,"c":"#ffffffff","t":"Còn 3 hành động để hoàn thành","z":14,"l":20,"font":"BeVietnamPro_500Medium","sp":0,"bind":"2609:2068","align":"LEFT"},
  {"n":"Detail","x":35,"y":392,"w":319,"h":7,"c":"#d0e2dbff","r":4},
  {"n":"Detail","x":35,"y":392,"w":127.6,"h":7,"c":"#ffaf87ff","r":4,"widthVar":"2609:2069"},
  {"n":"Thể lệ và phần thưởng","x":20,"y":456,"w":350,"h":76},
  {"n":"Lucide / flag","x":21,"y":483,"w":22,"h":22,"c":"#344b52ff","icon":"Flag"},
  {"x":57,"y":468,"w":165,"h":21,"c":"#103f43ff","t":"Thể lệ và phần thưởng","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":57,"y":493,"w":220,"h":19,"c":"#51696bff","t":"Mỗi hành động được cộng 20 điểm","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":351,"y":485,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":57,"y":531,"w":313,"h":1,"c":"#d8e3ddff"},
  {"n":"Người bảo vệ biển","x":20,"y":541,"w":350,"h":76},
  {"n":"Lucide / medal","x":21,"y":568,"w":22,"h":22,"c":"#344b52ff","icon":"Medal"},
  {"x":57,"y":553,"w":135,"h":21,"c":"#103f43ff","t":"Người bảo vệ biển","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":57,"y":578,"w":111,"h":19,"c":"#51696bff","t":"Huy hiệu của Alex","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":351,"y":570,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":57,"y":616,"w":313,"h":1,"c":"#d8e3ddff"},
  {"n":"Điểm xanh của tôi","x":20,"y":626,"w":350,"h":76},
  {"n":"Lucide / leaf","x":21,"y":653,"w":22,"h":22,"c":"#344b52ff","icon":"Leaf"},
  {"x":57,"y":638,"w":134,"h":21,"c":"#103f43ff","t":"Điểm xanh của tôi","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":57,"y":663,"w":121,"h":19,"c":"#51696bff","t":"Xem lịch sử tích lũy","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"x":282,"y":639,"w":24,"h":19,"c":"#006e69ff","t":"140","z":13,"l":19,"align":"LEFT","font":"BeVietnamPro_600SemiBold","sp":0,"bind":"4065:3"},
  {"n":"Lucide / chevron-right","x":351,"y":655,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":57,"y":701,"w":313,"h":1,"c":"#d8e3ddff"},
  {"n":"Ghi nhận hôm nay","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16},
  {"x":129,"y":762,"w":132,"h":21,"c":"#ffffffff","t":"Ghi nhận hôm nay","z":15,"l":21,"align":"CENTER","font":"BeVietnamPro_600SemiBold","sp":0,"bind":"2609:2072"},
  {"n":"Lucide / plus","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"Plus"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#344b52ff","icon":"ChevronLeft"},
  {"sp":0,"x":310,"y":639,"w":33,"h":19,"t":"điểm","c":"#006e69ff","z":13,"l":19,"align":"LEFT","font":"BeVietnamPro_600SemiBold"},
];

export default function S71Screen() {
  return <DesignScreen id="S71" layers={layers} tone="dark" />;
}
