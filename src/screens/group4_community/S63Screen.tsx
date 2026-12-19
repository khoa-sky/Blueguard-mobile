import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 29:733 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"Mỹ Khê / 63","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"x":120,"y":59,"w":150,"h":24,"c":"#103f43ff","t":"Đăng ký tham gia","z":17,"l":24,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Dọn biển Mỹ Khê","x":20,"y":109,"w":350,"h":110,"to":"s62"},
  {"n":"Pexels / 9034660","x":20,"y":117,"w":80,"h":94,"r":12,"image":"2cb734bd5a7a"},
  {"x":114,"y":139,"w":124,"h":21,"c":"#103f43ff","t":"Dọn biển Mỹ Khê","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":114,"y":167,"w":209,"h":17,"c":"#51696bff","t":"21/12   ·   08:00 – 10:00   ·   Chòi số 2","z":12,"l":17,"font":"BeVietnamPro_500Medium"},
  {"n":"Lucide / chevron-right","x":352,"y":155,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":20,"y":240,"w":350,"h":1,"c":"#d8e3ddff"},
  {"x":20,"y":265,"w":172,"h":27,"c":"#103f43ff","t":"Thông tin của bạn","z":19,"l":27,"font":"BeVietnamPro_700Bold"},
  {"n":"Người tham gia","x":20,"y":312,"w":350,"h":74},
  {"n":"Pexels / 28942228","x":20,"y":315,"w":56,"h":56,"r":28,"image":"9ec69295932f"},
  {"x":93,"y":316,"w":100,"h":23,"c":"#103f43ff","t":"Alex Nguyễn","z":16,"l":23,"font":"BeVietnamPro_700Bold"},
  {"x":93,"y":343,"w":93,"h":20,"c":"#51696bff","t":"0905 ••• 418","z":14,"l":20,"font":"BeVietnamPro_500Medium"},
  {"n":"1 suất","x":293,"y":325,"w":59,"h":28,"c":"#daeee5ff","r":14},
  {"x":305,"y":330,"w":35,"h":17,"c":"#103f43ff","t":"1 suất","z":12,"l":17,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Nhận dụng cụ tại trạm","x":20,"y":400,"w":350,"h":76},
  {"n":"Lucide / backpack","x":21,"y":427,"w":22,"h":22,"c":"#344b52ff","icon":"Backpack"},
  {"x":57,"y":412,"w":165,"h":21,"c":"#103f43ff","t":"Nhận dụng cụ tại trạm","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":57,"y":437,"w":184,"h":19,"c":"#51696bff","t":"Găng tay, kẹp gắp và bao tải","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Detail","x":57,"y":475,"w":313,"h":1,"c":"#d8e3ddff"},
  {"n":"Nhắc tôi lúc 07:00","x":20,"y":480,"w":350,"h":76},
  {"n":"Lucide / bell","x":21,"y":507,"w":22,"h":22,"c":"#344b52ff","icon":"Bell"},
  {"x":57,"y":492,"w":138,"h":21,"c":"#103f43ff","t":"Nhắc tôi lúc 07:00","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":57,"y":517,"w":175,"h":19,"c":"#51696bff","t":"Trước giờ tập trung 30 phút","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Detail","x":57,"y":555,"w":313,"h":1,"c":"#d8e3ddff"},
  {"n":"Quy định an toàn","x":20,"y":560,"w":350,"h":76,"to":"s16"},
  {"n":"Lucide / shield-check","x":21,"y":587,"w":22,"h":22,"c":"#344b52ff","icon":"ShieldCheck"},
  {"x":57,"y":572,"w":127,"h":21,"c":"#103f43ff","t":"Quy định an toàn","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":57,"y":597,"w":206,"h":19,"c":"#51696bff","t":"Đọc trước khi xác nhận tham gia","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":351,"y":589,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":57,"y":635,"w":313,"h":1,"c":"#d8e3ddff"},
  {"x":27.5,"y":669,"w":335,"h":1,"c":"#51696bff","t":"Khi xác nhận, bạn đồng ý tuân thủ hướng dẫn của điều phối viên tại bãi biển.","z":13,"l":19,"align":"CENTER","font":"BeVietnamPro_400Regular"},
  {"n":"Xác nhận đăng ký","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s64"},
  {"x":128,"y":762,"w":134,"h":21,"c":"#ffffffff","t":"Xác nhận đăng ký","z":15,"l":21,"align":"CENTER","font":"BeVietnamPro_600SemiBold"},
  {"n":"Lucide / check","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"Check"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"s62"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#344b52ff","icon":"ChevronLeft"},
];

export default function S63Screen() {
  return <DesignScreen id="S63" layers={layers} tone="dark" />;
}
