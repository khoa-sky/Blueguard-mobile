import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:8125 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S83 — Chi tiết bài đọc","x":0,"y":0,"w":390,"h":844,"c":"#f7f4eeff"},
  {"n":"Mỹ Khê / 83","x":0,"y":0,"w":390,"h":844,"c":"#f1f6faff"},
  {"x":119.5,"y":59,"w":151,"h":24,"c":"#103f43ff","t":"Ghi chép thực địa","z":17,"l":24,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Đã lưu","x":300,"y":50,"w":74,"h":44,"to":"s88"},
  {"x":329,"y":62,"w":42,"h":19,"c":"#006e69ff","t":"Đã lưu","z":13,"l":19,"align":"RIGHT","font":"BeVietnamPro_700Bold"},
  {"n":"Pexels / 4618221","x":0,"y":106,"w":390,"h":204,"image":"af1283673c3b"},
  {"x":20,"y":333,"w":162,"h":17,"c":"#006e69ff","t":"SƠN TRÀ    /    4 PHÚT ĐỌC","z":12,"l":17,"font":"BeVietnamPro_700Bold"},
  {"x":20,"y":364,"w":252,"h":37,"c":"#103f43ff","t":"Sự sống ở rạn san hô","z":26,"l":37,"sp":-0.78,"font":"BeVietnamPro_700Bold"},
  {"x":21,"y":420,"w":347,"h":1,"c":"#51696bff","t":"Ở vùng nước nông quanh bán đảo Sơn Trà, những nhánh san hô tạo thành nơi trú ẩn cho cá nhỏ và các loài giáp xác.","z":15,"l":21,"font":"BeVietnamPro_400Regular"},
  {"x":21,"y":521,"w":347,"h":1,"c":"#51696bff","t":"Lớp mô sống bên ngoài san hô rất mỏng. Khi quan sát, hãy giữ chân vịt cách xa rạn và tránh chạm vào các nhánh san hô.","z":15,"l":21,"font":"BeVietnamPro_400Regular"},
  {"n":"Detail","x":20,"y":628,"w":350,"h":1,"c":"#d8e3ddff"},
  {"n":"Rùa biển xanh","x":20,"y":641,"w":350,"h":83,"to":"s85"},
  {"n":"Pexels / 20443161","x":20,"y":649,"w":80,"h":67,"image":"6f95614a9994","r":12},
  {"x":114,"y":657.5,"w":104,"h":21,"c":"#103f43ff","t":"Rùa biển xanh","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":114,"y":685.5,"w":143,"h":17,"c":"#51696bff","t":"Khám phá hồ sơ sinh vật","z":12,"l":17,"font":"BeVietnamPro_500Medium"},
  {"n":"Lucide / chevron-right","x":352,"y":673.5,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Bắt đầu bài học thực hành","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s84"},
  {"x":97,"y":762,"w":196,"h":21,"c":"#ffffffff","t":"Bắt đầu bài học thực hành","z":15,"l":21,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / arrow-right","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"ArrowRight"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"BACK"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#1c2e31ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

export default function S83Screen() {
  return <DesignScreen id="S83" layers={layers} tone="dark" />;
}
