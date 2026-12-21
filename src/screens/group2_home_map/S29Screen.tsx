import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 19:1586 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"Mỹ Khê / 29","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"n":"Tìm kiếm","x":20,"y":53,"w":285,"h":50,"c":"#ffffffff","b":"#d7e4deff","bw":1,"r":16,"to":"s32"},
  {"n":"Lucide / search","x":35,"y":68,"w":20,"h":20,"c":"#344b52ff","icon":"Search"},
  {"x":66,"y":68,"w":51,"h":20,"c":"#51696bff","t":"Mỹ Khê","z":14,"l":20,"font":"BeVietnamPro_500Medium"},
  {"x":337,"y":68,"w":29,"h":21,"c":"#006e69ff","t":"Hủy","z":15,"l":21,"to":"s21","font":"BeVietnamPro_600SemiBold"},
  {"n":"Tất cả","x":20,"y":126,"w":67,"h":36,"c":"#103f43ff","r":18},
  {"x":34,"y":135,"w":39,"h":17,"c":"#ffffffff","t":"Tất cả","z":12,"l":17,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Bãi biển","x":94,"y":126,"w":76,"h":36,"c":"#ffffffff","r":18,"to":"s32"},
  {"x":107.5,"y":135,"w":49,"h":17,"c":"#103f43ff","t":"Bãi biển","z":12,"l":17,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Báo cáo","x":177,"y":126,"w":80,"h":36,"c":"#ffffffff","r":18,"to":"s22"},
  {"x":191.5,"y":135,"w":51,"h":17,"c":"#103f43ff","t":"Báo cáo","z":12,"l":17,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Chiến dịch","x":264,"y":126,"w":105,"h":36,"c":"#ffffffff","r":18,"to":"s61"},
  {"x":284.5,"y":135,"w":64,"h":17,"c":"#103f43ff","t":"Chiến dịch","z":12,"l":17,"font":"BeVietnamPro_600SemiBold"},
  {"x":20,"y":195,"w":233,"h":28,"c":"#103f43ff","t":"4 kết quả cho “Mỹ Khê”","z":20,"l":28,"font":"BeVietnamPro_700Bold"},
  {"n":"Bãi biển Mỹ Khê","x":20,"y":247,"w":350,"h":101,"to":"s33"},
  {"n":"Pexels · Tugce Turan · 40479440","x":20,"y":256,"w":82,"h":82,"r":12,"image":"8e9b9b8482fa"},
  {"x":116,"y":275.5,"w":119,"h":21,"c":"#103f43ff","t":"Bãi biển Mỹ Khê","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":116,"y":301.5,"w":160,"h":17,"c":"#51696bff","t":"Đà Nẵng  ·  3 điểm ghi nhận","z":12,"l":17,"font":"BeVietnamPro_500Medium"},
  {"n":"Lucide / chevron-right","x":353,"y":289.5,"w":16,"h":16,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":116,"y":352,"w":252,"h":1,"c":"#d7e4deff"},
  {"n":"Rác nhựa ở Bắc Mỹ Khê","x":20,"y":358,"w":350,"h":101,"to":"s34"},
  {"n":"Pexels · Ron Lach · 9034663","x":20,"y":367,"w":82,"h":82,"r":12,"image":"be9d2740d11b"},
  {"x":116,"y":386.5,"w":174,"h":21,"c":"#103f43ff","t":"Rác nhựa ở Bắc Mỹ Khê","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":116,"y":412.5,"w":159,"h":17,"c":"#51696bff","t":"BG-001  ·  Cách bạn 400 m","z":12,"l":17,"font":"BeVietnamPro_500Medium"},
  {"n":"Lucide / chevron-right","x":353,"y":400.5,"w":16,"h":16,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":116,"y":463,"w":252,"h":1,"c":"#d7e4deff"},
  {"n":"Dọn biển Mỹ Khê","x":20,"y":469,"w":350,"h":101,"to":"s23"},
  {"n":"Photo / event · Ron Lach · Pexels 9035238","x":20,"y":478,"w":82,"h":82,"r":12,"image":"8c116cef4e75"},
  {"x":116,"y":497.5,"w":124,"h":21,"c":"#103f43ff","t":"Dọn biển Mỹ Khê","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":116,"y":523.5,"w":160,"h":17,"c":"#51696bff","t":"21/12  ·  07:30  ·  Còn 12 chỗ","z":12,"l":17,"font":"BeVietnamPro_500Medium"},
  {"n":"Lucide / chevron-right","x":353,"y":511.5,"w":16,"h":16,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":116,"y":574,"w":252,"h":1,"c":"#d7e4deff"},
  {"n":"Rùa biển xanh","x":20,"y":580,"w":350,"h":101,"to":"s85"},
  {"n":"Photo / turtle · Matt Botha · Pexels 4777690","x":20,"y":589,"w":82,"h":82,"r":12,"image":"1d2a477f764c"},
  {"x":116,"y":608.5,"w":104,"h":21,"c":"#103f43ff","t":"Rùa biển xanh","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":116,"y":634.5,"w":111,"h":17,"c":"#51696bff","t":"Hồ sơ sinh vật biển","z":12,"l":17,"font":"BeVietnamPro_500Medium"},
  {"n":"Lucide / chevron-right","x":353,"y":622.5,"w":16,"h":16,"c":"#858e92ff","icon":"ChevronRight"},
  {"x":118,"y":749,"w":162,"h":21,"c":"#006e69ff","t":"Mở bản đồ khu vực  →","z":15,"l":21,"to":"s33","font":"BeVietnamPro_600SemiBold"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

export default function S29Screen() {
  return <DesignScreen id="S29" layers={layers} tone="dark" />;
}
