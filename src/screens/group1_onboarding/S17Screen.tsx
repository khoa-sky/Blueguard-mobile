import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:3853 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S17 — Cá nhân hóa trang chủ","x":0,"y":0,"w":390,"h":844,"c":"#f7f4eeff"},
  {"n":"Journal · S17","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"n":"Quay lại","x":19,"y":49,"w":44,"h":44,"c":"#ffffffff","b":"#d1e1d9ff","bw":1,"r":22,"to":"BACK"},
  {"n":"Icon / ChevronLeft","x":31,"y":61,"w":20,"h":20,"c":"#1c2e31ff","icon":"ChevronLeft"},
  {"x":155,"y":60,"w":80,"h":23,"c":"#103f43ff","t":"Trang chủ","z":16,"l":23,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Bỏ qua","x":287,"y":48,"w":87,"h":44,"to":"s18"},
  {"x":319,"y":60,"w":49,"h":21,"c":"#006e69ff","t":"Bỏ qua","z":14,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":22,"y":121,"w":252,"h":37,"c":"#103f43ff","t":"Sắp xếp trang chủ","z":29,"l":37,"sp":-0.87,"font":"BeVietnamPro_700Bold"},
  {"x":23,"y":175,"w":313,"h":44,"c":"#526b6aff","t":"Chọn nội dung muốn xem trước. Bạn có thể\nthay đổi bất cứ lúc nào trên trang chủ.","z":15,"l":22,"font":"BeVietnamPro_400Regular"},
  {"n":"Pexels / 35151098","x":20,"y":262,"w":350,"h":125,"image":"94ba56051c1f","r":17},
  {"n":"Surface","x":20,"y":262,"w":350,"h":125,"gradient":[[0,"#00283008"],[1,"#00272dcc"]]},
  {"x":36,"y":324,"w":122,"h":29,"c":"#ffffffff","t":"Biển Mỹ Khê","z":20,"l":29,"font":"BeVietnamPro_700Bold"},
  {"x":37,"y":354,"w":56,"h":19,"c":"#ffffffff","t":"Đà Nẵng","z":13,"l":19,"font":"BeVietnamPro_500Medium"},
  {"n":"Icon / DragHandle","x":22,"y":442,"w":22,"h":22},
  {"x":59,"y":429,"w":132,"h":22,"c":"#103f43ff","t":"Điểm rác gần bạn","z":15,"l":22,"font":"BeVietnamPro_700Bold"},
  {"x":59,"y":454,"w":152,"h":19,"c":"#526b6aff","t":"Theo dõi tình trạng xử lý","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Interrupteur","x":319,"y":438,"w":47,"h":28,"c":"#006e69ff","r":14},
  {"n":"Surface","x":341,"y":441,"w":22,"h":22,"c":"#ffffffff","r":11},
  {"n":"Surface","x":59,"y":492,"w":309,"h":1,"c":"#d1e1d9ff"},
  {"n":"Icon / DragHandle","x":22,"y":516,"w":22,"h":22},
  {"x":59,"y":503,"w":135,"h":22,"c":"#103f43ff","t":"Chiến dịch sắp tới","z":15,"l":22,"font":"BeVietnamPro_700Bold"},
  {"x":59,"y":528,"w":148,"h":19,"c":"#526b6aff","t":"Lịch dọn biển cuối tuần","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Interrupteur","x":319,"y":512,"w":47,"h":28,"c":"#006e69ff","r":14},
  {"n":"Surface","x":341,"y":515,"w":22,"h":22,"c":"#ffffffff","r":11},
  {"n":"Surface","x":59,"y":566,"w":309,"h":1,"c":"#d1e1d9ff"},
  {"n":"Icon / DragHandle","x":22,"y":590,"w":22,"h":22},
  {"x":59,"y":577,"w":134,"h":22,"c":"#103f43ff","t":"Tác động của bạn","z":15,"l":22,"font":"BeVietnamPro_700Bold"},
  {"x":59,"y":602,"w":183,"h":19,"c":"#526b6aff","t":"Báo cáo và lượng rác đã dọn","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Interrupteur","x":319,"y":586,"w":47,"h":28,"c":"#006e69ff","r":14},
  {"n":"Surface","x":341,"y":589,"w":22,"h":22,"c":"#ffffffff","r":11},
  {"n":"Surface","x":59,"y":640,"w":309,"h":1,"c":"#d1e1d9ff"},
  {"n":"Icon / DragHandle","x":22,"y":664,"w":22,"h":22},
  {"x":59,"y":651,"w":154,"h":22,"c":"#103f43ff","t":"Khám phá đại dương","z":15,"l":22,"font":"BeVietnamPro_700Bold"},
  {"x":59,"y":676,"w":150,"h":19,"c":"#526b6aff","t":"Bài đọc về sinh vật biển","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Interrupteur","x":319,"y":660,"w":47,"h":28,"c":"#a8b9b4ff","r":14},
  {"n":"Surface","x":322,"y":663,"w":22,"h":22,"c":"#ffffffff","r":11},
  {"n":"Surface","x":59,"y":714,"w":309,"h":1,"c":"#d1e1d9ff"},
  {"n":"Lưu tùy chọn","x":20,"y":745,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s18"},
  {"x":147,"y":761,"w":96,"h":22,"c":"#ffffffff","t":"Lưu tùy chọn","z":15,"l":22,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#1c2e3133","r":99},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
];

export default function S17Screen() {
  return <DesignScreen id="S17" layers={layers} tone="dark" />;
}
