import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:7347 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S68 — Ghi nhận đóng góp","x":0,"y":0,"w":390,"h":844,"c":"#f7f4eeff"},
  {"n":"Mỹ Khê / 68","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"x":119,"y":59,"w":152,"h":24,"c":"#103f43ff","t":"Tổng kết buổi dọn","z":17,"l":24,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"x":20,"y":115,"w":204,"h":35,"c":"#103f43ff","t":"Mỹ Khê, Đà Nẵng","z":25,"l":35,"sp":-0.75,"font":"BeVietnamPro_700Bold"},
  {"x":22,"y":160,"w":346,"h":20,"c":"#51696bff","t":"21/12    ·    08:00 – 10:00    ·    Bắc Chòi 2","z":14,"l":20,"font":"BeVietnamPro_400Regular"},
  {"n":"Dữ liệu","x":20,"y":211,"w":350,"h":96,"c":"#daeee5ff","r":16},
  {"x":77,"y":223,"w":60,"h":35,"c":"#103f43ff","t":"2 giờ","z":25,"l":35,"sp":-0.75,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"x":77,"y":265,"w":60,"h":19,"c":"#51696bff","t":"Tham gia","z":13,"l":19,"align":"CENTER","font":"BeVietnamPro_500Medium"},
  {"n":"Detail","x":194,"y":233,"w":1,"h":52,"c":"#a6c8bcff"},
  {"x":244,"y":223,"w":76,"h":35,"c":"#103f43ff","t":"3,5 kg","z":25,"l":35,"sp":-0.75,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"x":245,"y":265,"w":74,"h":19,"c":"#51696bff","t":"Đã thu gom","z":13,"l":19,"align":"CENTER","font":"BeVietnamPro_500Medium"},
  {"x":20,"y":346,"w":158,"h":27,"c":"#103f43ff","t":"Kết quả thực địa","z":19,"l":27,"font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / clock","x":21,"y":420,"w":22,"h":22,"c":"#344b52ff","icon":"Clock"},
  {"x":57,"y":405,"w":191,"h":21,"c":"#103f43ff","t":"Khớp thời gian điểm danh","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":430,"w":89,"h":19,"c":"#51696bff","t":"08:00 – 10:00","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Detail","x":57,"y":468,"w":313,"h":1,"c":"#d8e3ddff"},
  {"n":"Lucide / recycle","x":21,"y":500,"w":22,"h":22,"c":"#344b52ff","icon":"Recycle"},
  {"x":57,"y":485,"w":156,"h":21,"c":"#103f43ff","t":"Đã tách nhựa tái chế","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":510,"w":209,"h":19,"c":"#51696bff","t":"Chai nhựa, nắp chai và mảnh lưới","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Detail","x":57,"y":548,"w":313,"h":1,"c":"#d8e3ddff"},
  {"n":"Ảnh trước và sau","x":20,"y":553,"w":350,"h":76},
  {"n":"Lucide / camera","x":21,"y":580,"w":22,"h":22,"c":"#344b52ff","icon":"Camera"},
  {"x":57,"y":565,"w":185,"h":21,"c":"#103f43ff","t":"Ảnh trước và sau của đội","z":15,"l":21,"font":"BeVietnamPro_600SemiBold","sp":0,"align":"LEFT"},
  {"x":57,"y":590,"w":187,"h":19,"c":"#51696bff","t":"Đính kèm ảnh làm minh chứng","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":351,"y":582,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":57,"y":628,"w":313,"h":1,"c":"#d8e3ddff"},
  {"x":27.5,"y":667,"w":335,"h":38,"c":"#51696bff","t":"Ban tổ chức sẽ đối chiếu kết quả trước khi cấp chứng nhận tình nguyện.","z":13,"l":19,"align":"CENTER","font":"BeVietnamPro_400Regular"},
  {"n":"Gửi kết quả","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16},
  {"x":152,"y":762,"w":86,"h":21,"c":"#ffffffff","t":"Gửi kết quả","z":15,"l":21,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / arrow-right","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"ArrowRight"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#1c2e31ff","icon":"ChevronLeft"},
];

export default function S68Screen() {
  return <DesignScreen id="S68" layers={layers} tone="dark" />;
}
