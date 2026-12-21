import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:4317 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S27 — Xem nhanh thông báo","x":0,"y":0,"w":390,"h":844,"c":"#f7f4eeff"},
  {"n":"Mỹ Khê / 27","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"x":118.5,"y":59,"w":153,"h":24,"c":"#103f43ff","t":"Cập nhật gần đây","z":17,"l":24,"font":"BeVietnamPro_700Bold"},
  {"x":20,"y":111,"w":102,"h":40,"c":"#103f43ff","t":"Mỹ Khê","z":29,"l":40,"sp":-0.87,"font":"BeVietnamPro_700Bold"},
  {"x":21,"y":159,"w":99,"h":20,"c":"#51696bff","t":"2 tin chưa đọc","z":14,"l":20,"font":"BeVietnamPro_500Medium"},
  {"n":"Có 3 người đã xác nhận","x":20,"y":201,"w":350,"h":127,"to":"s47"},
  {"n":"Pexels · Ron Lach · 9034663","x":20,"y":212,"w":67,"h":70,"image":"be9d2740d11b","r":14},
  {"x":102,"y":210,"w":177,"h":21,"c":"#103f43ff","t":"Có 3 người đã xác nhận","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":102,"y":238,"w":199,"h":36,"c":"#51696bff","t":"Điểm rác BG-001 ở Bắc Mỹ Khê\nđang chờ xử lý.","z":13,"l":18,"font":"BeVietnamPro_400Regular"},
  {"x":102,"y":288,"w":79,"h":17,"c":"#006e69ff","t":"10 phút trước","z":12,"l":17,"font":"BeVietnamPro_500Medium"},
  {"n":"Detail","x":359,"y":217,"w":8,"h":8,"c":"#d76536ff","r":4},
  {"n":"Detail","x":22,"y":320,"w":346,"h":1,"c":"#d7e4deff"},
  {"n":"Lịch dọn biển Mỹ Khê","x":20,"y":334,"w":350,"h":127,"to":"s64"},
  {"n":"Photo / event · Ron Lach · Pexels 9035238","x":20,"y":345,"w":67,"h":70,"image":"8c116cef4e75","r":14},
  {"x":102,"y":343,"w":160,"h":21,"c":"#103f43ff","t":"Lịch dọn biển Mỹ Khê","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":102,"y":371,"w":195,"h":36,"c":"#51696bff","t":"Tập trung lúc 07:30 ngày 21/12\ntại chòi cứu hộ số 2.","z":13,"l":18,"font":"BeVietnamPro_400Regular"},
  {"x":102,"y":421,"w":65,"h":17,"c":"#006e69ff","t":"2 giờ trước","z":12,"l":17,"font":"BeVietnamPro_500Medium"},
  {"n":"Detail","x":359,"y":350,"w":8,"h":8,"c":"#d76536ff","r":4},
  {"n":"Detail","x":22,"y":453,"w":346,"h":1,"c":"#d7e4deff"},
  {"n":"An toàn khi dọn biển","x":20,"y":467,"w":350,"h":127,"to":"s54"},
  {"n":"Photo / rock · Nhi Tran · Pexels 19852482","x":20,"y":478,"w":67,"h":70,"image":"9f74c1e5640f","r":14},
  {"x":102,"y":476,"w":154,"h":21,"c":"#103f43ff","t":"An toàn khi dọn biển","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":102,"y":504,"w":171,"h":36,"c":"#51696bff","t":"Cách xử lý khi gặp lưới rối,\nmảnh kính và vật sắc nhọn.","z":13,"l":18,"font":"BeVietnamPro_400Regular"},
  {"x":102,"y":554,"w":53,"h":17,"c":"#006e69ff","t":"Hôm qua","z":12,"l":17,"font":"BeVietnamPro_500Medium"},
  {"n":"Detail","x":22,"y":586,"w":346,"h":1,"c":"#d7e4deff"},
  {"n":"Cài đặt thông báo","x":20,"y":617,"w":350,"h":76,"to":"s100"},
  {"n":"Lucide / bell","x":23,"y":644,"w":22,"h":22,"c":"#344b52ff","icon":"Bell"},
  {"x":60,"y":630,"w":137,"h":21,"c":"#103f43ff","t":"Cài đặt thông báo","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":60,"y":654,"w":176,"h":17,"c":"#51696bff","t":"Chọn nội dung bạn muốn nhận","z":12,"l":17,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":350,"y":646,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":60,"y":693,"w":310,"h":1,"c":"#d7e4deff"},
  {"n":"Xem tất cả thông báo","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s31"},
  {"x":113.5,"y":762,"w":163,"h":21,"c":"#ffffffff","t":"Xem tất cả thông báo","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / arrow-right","x":328,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"ArrowRight"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"BACK"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#1c2e31ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

export default function S27Screen() {
  return <DesignScreen id="S27" layers={layers} tone="dark" />;
}
