import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:7776 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S76 — Đã ghi nhận điểm xanh","x":0,"y":0,"w":390,"h":844,"c":"#f7f4eeff"},
  {"n":"Mỹ Khê / 76","x":0,"y":0,"w":390,"h":844,"c":"#f1f7f6ff"},
  {"x":150,"y":59,"w":90,"h":24,"c":"#103f43ff","t":"Điểm xanh","z":17,"l":24,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Trang chủ","x":300,"y":50,"w":74,"h":44},
  {"x":306,"y":62,"w":65,"h":19,"c":"#006e69ff","t":"Trang chủ","z":13,"l":19,"align":"RIGHT","font":"BeVietnamPro_700Bold"},
  {"n":"Cộng điểm","x":20,"y":115,"w":350,"h":234,"image":"7cb19db779b8","gradient":[[0,"#04242cde"],[1,"#0526321f"]],"r":24},
  {"n":"Lucide / leaf","x":41,"y":137,"w":33,"h":33,"c":"#ffffffff","icon":"Leaf"},
  {"x":40,"y":189,"w":178,"h":55,"c":"#ffffffff","t":"+20 điểm","z":39,"l":55,"sp":-1.17,"font":"BeVietnamPro_700Bold"},
  {"x":42,"y":261,"w":176,"h":23,"c":"#ffffffff","t":"Bình cá nhân và túi vải","z":16,"l":23,"font":"BeVietnamPro_500Medium"},
  {"x":42,"y":304,"w":123,"h":19,"c":"#ffffffff","t":"Tổng điểm của bạn","z":13,"l":19,"font":"BeVietnamPro_600SemiBold","sp":0,"align":"LEFT"},
  {"x":20,"y":387,"w":150,"h":27,"c":"#103f43ff","t":"3 / 5 hành động","z":19,"l":27,"font":"BeVietnamPro_700Bold"},
  {"x":310,"y":392,"w":58,"h":19,"c":"#51696bff","t":"Tuần này","z":13,"l":19,"align":"RIGHT","font":"BeVietnamPro_500Medium"},
  {"n":"Detail","x":20,"y":440,"w":350,"h":7,"c":"#d0e2dbff","r":4},
  {"n":"Detail","x":20,"y":440,"w":210,"h":7,"c":"#006e69ff","r":4},
  {"x":22,"y":464,"w":346,"h":20,"c":"#51696bff","t":"Thêm hai lần nữa để hoàn thành mục tiêu.","z":14,"l":20,"font":"BeVietnamPro_400Regular"},
  {"n":"Người bảo vệ biển","x":20,"y":529,"w":350,"h":76},
  {"n":"Lucide / medal","x":21,"y":556,"w":22,"h":22,"c":"#344b52ff","icon":"Medal"},
  {"x":57,"y":541,"w":135,"h":21,"c":"#103f43ff","t":"Người bảo vệ biển","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":566,"w":132,"h":19,"c":"#51696bff","t":"Huy hiệu đã mở khóa","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":351,"y":558,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":57,"y":604,"w":313,"h":1,"c":"#d8e3ddff"},
  {"n":"Tác động của tôi","x":20,"y":616,"w":350,"h":76},
  {"n":"Lucide / waves","x":21,"y":643,"w":22,"h":22,"c":"#344b52ff","icon":"Waves"},
  {"x":57,"y":628,"w":126,"h":21,"c":"#103f43ff","t":"Tác động của tôi","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":653,"w":187,"h":19,"c":"#51696bff","t":"12 kg đã thu gom  ·  3 báo cáo","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":351,"y":645,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":57,"y":691,"w":313,"h":1,"c":"#d8e3ddff"},
  {"n":"Xem thử thách tuần này","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16},
  {"x":106.5,"y":762,"w":177,"h":21,"c":"#ffffffff","t":"Xem thử thách tuần này","z":15,"l":21,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / arrow-right","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"ArrowRight"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#1c2e31ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
  {"sp":0,"x":177,"y":304,"w":24,"h":19,"t":"160","bind":"2609:3537","c":"#ffffffff","z":13,"l":19,"align":"LEFT","font":"BeVietnamPro_600SemiBold"},
];

export default function S76Screen() {
  return <DesignScreen id="S76" layers={layers} tone="dark" />;
}
