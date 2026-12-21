import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 26:724 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"Mỹ Khê / 50","x":0,"y":0,"w":390,"h":844,"c":"#f1f7f6ff"},
  {"x":159.5,"y":59,"w":71,"h":21,"c":"#103f43ff","t":"Bản nháp","z":15,"l":21,"align":"CENTER","sp":-0.09,"font":"BeVietnamPro_700Bold"},
  {"n":"Trang chủ","x":289,"y":50,"w":83,"h":44,"to":"s21"},
  {"x":306,"y":62,"w":64,"h":18,"c":"#006e69ff","t":"Trang chủ","z":13,"l":18,"align":"RIGHT","sp":-0.078,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Hàng đợi ngoại tuyến","x":20,"y":120,"w":350,"h":177,"r":20,"image":"1e96b7dcb8ed","gradient":[[0,"#04242cde"],[1,"#0526321f"]]},
  {"n":"Lucide / wifi-off","x":38,"y":140,"w":27,"h":27,"c":"#ffffffff","icon":"WifiOff"},
  {"x":38,"y":186,"w":209,"h":32,"c":"#ffffffff","t":"2 bản nháp chờ gửi","z":23,"l":32,"sp":-0.69,"font":"BeVietnamPro_700Bold"},
  {"x":38,"y":230,"w":241,"h":40,"c":"#ffffffff","t":"Ảnh và tọa độ được lưu trên thiết bị.\nỨng dụng sẽ gửi khi có mạng.","z":14,"l":20,"sp":-0.084,"font":"BeVietnamPro_400Regular"},
  {"x":20,"y":334,"w":156,"h":28,"c":"#103f43ff","t":"Đã lưu trên máy","z":20,"l":28,"sp":-0.12,"font":"BeVietnamPro_700Bold"},
  {"n":"Bắc Mỹ Khê · Nhựa","x":20,"y":386,"w":350,"h":87,"to":"s41"},
  {"n":"Pexels · Ron Lach / 9034663","x":20,"y":390,"w":75,"h":75,"r":13,"image":"059d9ac1b100"},
  {"x":109,"y":404.5,"w":137,"h":21,"c":"#103f43ff","t":"Bắc Mỹ Khê · Nhựa","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_600SemiBold"},
  {"x":109,"y":430.5,"w":189,"h":17,"c":"#526a6cff","t":"4 phút trước  ·  2 ảnh  ·  GPS ±4 m","z":12,"l":17,"sp":-0.072,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":352,"y":420,"w":18,"h":18,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Divider","x":110,"y":483,"w":258,"h":1,"c":"#d6e1dbff"},
  {"n":"Ghềnh Sơn Trà · Lưới cá","x":20,"y":499,"w":350,"h":87,"to":"s41"},
  {"n":"Pexels · Nhi Tran / 19852482","x":20,"y":503,"w":75,"h":75,"r":13,"image":"9f74c1e5640f"},
  {"x":109,"y":517.5,"w":173,"h":21,"c":"#103f43ff","t":"Ghềnh Sơn Trà · Lưới cá","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_600SemiBold"},
  {"x":109,"y":543.5,"w":193,"h":17,"c":"#526a6cff","t":"25 phút trước  ·  1 ảnh  ·  GPS ±6 m","z":12,"l":17,"sp":-0.072,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":352,"y":533,"w":18,"h":18,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Quản lý bản nháp","x":20,"y":624,"w":350,"h":76,"to":"s41"},
  {"n":"Lucide / trash-2","x":21,"y":651,"w":22,"h":22,"c":"#a83b36ff","icon":"Trash2"},
  {"x":57,"y":639,"w":129,"h":21,"c":"#103f43ff","t":"Quản lý bản nháp","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_600SemiBold"},
  {"x":57,"y":664,"w":141,"h":18,"c":"#526a6cff","t":"Chọn bản nháp để xóa","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":353,"y":653.5,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Divider","x":57,"y":700,"w":313,"h":1,"c":"#d6e1dbff"},
  {"n":"Đồng bộ ngay","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s42"},
  {"x":143.5,"y":762,"w":103,"h":21,"c":"#ffffffff","t":"Đồng bộ ngay","z":15,"l":21,"align":"CENTER","sp":-0.09,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Lucide / cloud-upload","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"CloudUpload"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"s21"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#344b52ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

export default function S50Screen() {
  return <DesignScreen id="S50" layers={layers} tone="dark" />;
}
