import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

import { state, type Event } from '@/data/prototype';

// Figma 2590:6063 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"Mỹ Khê / 50","x":0,"y":0,"w":390,"h":844,"c":"#f1f7f6ff"},
  {"x":159.5,"y":59,"w":71,"h":21,"c":"#103f43ff","t":"Bản nháp","z":15,"l":21,"align":"CENTER","sp":-0.09,"font":"BeVietnamPro_700Bold"},
  {"n":"Trang chủ","x":289,"y":50,"w":83,"h":44},
  {"x":306,"y":62,"w":64,"h":18,"c":"#006e69ff","t":"Trang chủ","z":13,"l":18,"align":"RIGHT","sp":-0.078,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Hàng đợi ngoại tuyến","x":20,"y":120,"w":350,"h":177,"r":20,"image":"1e96b7dcb8ed","gradient":[[0,"#04242cde"],[1,"#0526321f"]]},
  {"n":"Lucide / wifi-off","x":38,"y":140,"w":27,"h":27,"c":"#ffffffff","icon":"WifiOff"},
  {"x":38,"y":186,"w":306,"h":32,"c":"#ffffffff","t":"2 bản nháp chờ gửi","z":23,"l":32,"sp":-0.69,"font":"BeVietnamPro_700Bold","bind":"4084:65","align":"LEFT"},
  {"x":38,"y":230,"w":241,"h":40,"c":"#ffffffff","t":"Ảnh và tọa độ được lưu trên thiết bị.\nỨng dụng sẽ gửi khi có mạng.","z":14,"l":20,"sp":-0.084,"font":"BeVietnamPro_400Regular"},
  {"x":20,"y":334,"w":340,"h":28,"c":"#103f43ff","t":"Đã lưu trên máy","z":20,"l":28,"sp":-0.12000000476837158,"font":"BeVietnamPro_700Bold","bind":"4084:67","align":"LEFT"},
  {"n":"Bắc Mỹ Khê · Nhựa","x":20,"y":386,"w":350,"h":87,"visible":"4084:52"},
  {"n":"Pexels · Ron Lach / 9034663","x":20,"y":390,"w":75,"h":75,"r":13,"image":"059d9ac1b100","visible":"4084:52"},
  {"x":109,"y":405,"w":137,"h":21,"c":"#103f43ff","t":"Bắc Mỹ Khê · Nhựa","z":15,"l":21,"sp":-0.09000000357627869,"font":"BeVietnamPro_600SemiBold","visible":"4084:52","align":"LEFT"},
  {"x":109,"y":431,"w":189,"h":17,"c":"#526a6cff","t":"4 phút trước  ·  2 ảnh  ·  GPS ±4 m","z":12,"l":17,"sp":-0.07200000286102295,"font":"BeVietnamPro_400Regular","visible":"4084:52","align":"LEFT"},
  {"n":"Lucide / chevron-right","x":352,"y":420,"w":18,"h":18,"c":"#858e92ff","icon":"ChevronRight","visible":"4084:52"},
  {"n":"Ghềnh Sơn Trà · Lưới cá","x":20,"y":499,"w":350,"h":87,"visible":"4084:54"},
  {"n":"Pexels · Nhi Tran / 19852482","x":20,"y":503,"w":75,"h":75,"r":13,"image":"9f74c1e5640f","visible":"4084:54"},
  {"x":109,"y":518,"w":173,"h":21,"c":"#103f43ff","t":"Ghềnh Sơn Trà · Lưới cá","z":15,"l":21,"sp":-0.09000000357627869,"font":"BeVietnamPro_600SemiBold","visible":"4084:54","align":"LEFT"},
  {"x":109,"y":544,"w":193,"h":17,"c":"#526a6cff","t":"25 phút trước  ·  1 ảnh  ·  GPS ±6 m","z":12,"l":17,"sp":-0.07200000286102295,"font":"BeVietnamPro_400Regular","visible":"4084:54","align":"LEFT"},
  {"n":"Lucide / chevron-right","x":352,"y":533,"w":18,"h":18,"c":"#858e92ff","icon":"ChevronRight","visible":"4084:54"},
  {"n":"Quản lý bản nháp","x":20,"y":624,"w":350,"h":76,"visible":"4084:56"},
  {"n":"Lucide / trash-2","x":21,"y":651,"w":22,"h":22,"c":"#a83b36ff","icon":"Trash2","visible":"4084:56"},
  {"x":57,"y":639,"w":129,"h":21,"c":"#103f43ff","t":"Quản lý bản nháp","z":15,"l":21,"sp":-0.09000000357627869,"font":"BeVietnamPro_600SemiBold","visible":"4084:56","align":"LEFT"},
  {"x":57,"y":664,"w":141,"h":18,"c":"#526a6cff","t":"Chọn bản nháp để xóa","z":13,"l":18,"sp":-0.07800000309944152,"font":"BeVietnamPro_400Regular","visible":"4084:56","align":"LEFT"},
  {"n":"Lucide / chevron-right","x":353,"y":653.5,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight","visible":"4084:56"},
  {"n":"Divider","x":57,"y":700,"w":313,"h":1,"c":"#d6e1dbff","visible":"4084:56"},
  {"n":"Đồng bộ ngay","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16},
  {"x":65,"y":762,"w":260,"h":23,"c":"#ffffffff","t":"Đồng bộ ngay","z":15,"l":21,"align":"CENTER","sp":-0.09000000357627869,"font":"BeVietnamPro_600SemiBold","bind":"4084:69"},
  {"n":"Lucide / cloud-upload","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"CloudUpload","visible":"4084:56"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#344b52ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
  {"n":"Divider","x":110,"y":472,"w":258,"h":1,"visible":"4084:52","c":"#d6e1dbff"},
  {"sp":0,"x":20,"y":385,"w":342,"h":42,"t":"Báo cáo tạo khi không có mạng sẽ xuất hiện ở đây cho đến khi được đồng bộ.","bg":"2266:9","visible":"4084:57","c":"#1c2e31ff","z":14,"l":21,"align":"LEFT","font":"BeVietnamPro_400Regular"},
];

function positionDraft<T extends Layer | Event>(item: T): T {
  if (!state['4084:52'] && item.visible === '4084:54') return { ...item, y: item.y - 113 };
  return item;
}

function resolveLayers(items: Layer[]) {
  return items.filter(o => o.n !== 'Divider' || o.y !== 472 || state['4084:54']).map(positionDraft);
}

function resolveEvents(items: Event[]) {
  return items.map(positionDraft);
}

export default function S50Screen() {
  return <DesignScreen id="S50" layers={layers} resolveLayers={resolveLayers} resolveEvents={resolveEvents} tone="dark" />;
}
