import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 19:2148 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"Mỹ Khê / 23","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"x":118,"y":59,"w":154,"h":24,"c":"#103f43ff","t":"Chiến dịch sắp tới","z":17,"l":24,"font":"BeVietnamPro_700Bold"},
  {"n":"Photo / event · Ron Lach · Pexels 9035238","x":16,"y":108,"w":358,"h":241,"r":22,"image":"8c116cef4e75"},
  {"n":"Detail","x":16,"y":108,"w":358,"h":241,"gradient":[[0,"#002d3400"],[1,"#00262cd9"]],"r":22},
  {"n":"Còn 12 chỗ","x":31,"y":123,"w":82,"h":26,"c":"#fae8c9ff","r":13},
  {"x":42,"y":128,"w":60,"h":15,"c":"#103f43ff","t":"Còn 12 chỗ","z":11,"l":15,"font":"BeVietnamPro_600SemiBold"},
  {"x":33,"y":264,"w":205,"h":36,"c":"#ffffffff","t":"Dọn biển Mỹ Khê","z":26,"l":36,"sp":-0.78,"font":"BeVietnamPro_700Bold"},
  {"x":35,"y":309,"w":178,"h":21,"c":"#ffffffff","t":"21/12    ·    08:00 – 10:00","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":21,"y":375,"w":201,"h":22,"c":"#103f43ff","t":"28 / 40 người đã đăng ký","z":16,"l":22,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Detail","x":21,"y":413,"w":348,"h":6,"c":"#d4e3daff","r":3},
  {"n":"Detail","x":21,"y":413,"w":243.6,"h":6,"c":"#006e69ff","r":3},
  {"n":"07:30 tại chòi cứu hộ số 2","x":20,"y":443,"w":350,"h":78,"to":"s33"},
  {"n":"Lucide / map-pin","x":23,"y":471,"w":22,"h":22,"c":"#344b52ff","icon":"MapPin"},
  {"x":60,"y":456,"w":193,"h":21,"c":"#103f43ff","t":"07:30 tại chòi cứu hộ số 2","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":60,"y":480,"w":150,"h":17,"c":"#51696bff","t":"Bãi biển Mỹ Khê, Đà Nẵng","z":12,"l":17,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":350,"y":473,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":60,"y":521,"w":310,"h":1,"c":"#d7e4deff"},
  {"n":"Dụng cụ được phát tại chỗ","x":20,"y":527,"w":350,"h":78,"to":"s16"},
  {"n":"Lucide / shield-check","x":23,"y":555,"w":22,"h":22,"c":"#344b52ff","icon":"ShieldCheck"},
  {"x":60,"y":540,"w":197,"h":21,"c":"#103f43ff","t":"Dụng cụ được phát tại chỗ","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":60,"y":564,"w":200,"h":17,"c":"#51696bff","t":"Găng tay, kẹp gắp và túi phân loại","z":12,"l":17,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":350,"y":557,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":60,"y":605,"w":310,"h":1,"c":"#d7e4deff"},
  {"n":"Thông tin chiến dịch","x":20,"y":611,"w":350,"h":78,"to":"s62"},
  {"n":"Lucide / calendar-days","x":23,"y":639,"w":22,"h":22,"c":"#344b52ff","icon":"CalendarDays"},
  {"x":60,"y":624,"w":151,"h":21,"c":"#103f43ff","t":"Thông tin chiến dịch","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":60,"y":648,"w":183,"h":17,"c":"#51696bff","t":"Xem lịch trình và đơn vị tổ chức","z":12,"l":17,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":350,"y":641,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":60,"y":689,"w":310,"h":1,"c":"#d7e4deff"},
  {"n":"Đăng ký tham gia","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s63"},
  {"x":129.5,"y":762,"w":131,"h":21,"c":"#ffffffff","t":"Đăng ký tham gia","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Lucide / arrow-right","x":328,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"ArrowRight"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"BACK"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#344b52ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

export default function S23Screen() {
  return <DesignScreen id="S23" layers={layers} tone="dark" />;
}
