import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 19:535 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"Mỹ Khê / 40","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"x":150.5,"y":59,"w":89,"h":24,"c":"#103f43ff","t":"Bước 4 / 5","z":17,"l":24,"align":"CENTER","sp":-0.102,"font":"BeVietnamPro_700Bold"},
  {"n":"Divider","x":20,"y":103,"w":65,"h":4,"c":"#006e69ff","r":2},
  {"n":"Divider","x":91,"y":103,"w":65,"h":4,"c":"#006e69ff","r":2},
  {"n":"Divider","x":162,"y":103,"w":65,"h":4,"c":"#006e69ff","r":2},
  {"n":"Divider","x":233,"y":103,"w":65,"h":4,"c":"#006e69ff","r":2},
  {"n":"Divider","x":304,"y":103,"w":65,"h":4,"c":"#d6e1dbff","r":2},
  {"x":20,"y":135,"w":203,"h":36,"c":"#103f43ff","t":"Điểm rác ở đâu?","z":26,"l":36,"sp":-0.78,"font":"BeVietnamPro_700Bold"},
  {"n":"Coastline Map","x":20,"y":194,"w":350,"h":260,"b":"#e6e0d5ff","bw":1,"r":20,"to":"s33","image":"c1cf433258c6"},
  {"n":"Ellipse","x":167,"y":296,"w":56,"h":56,"c":"#244a5029","r":999},
  {"n":"Center Pin","x":177,"y":306,"w":36,"h":36,"c":"#244a50ff","b":"#ffffffff","bw":2.5,"r":999},
  {"n":"Icon / MapPin","x":186,"y":315,"w":18,"h":18,"c":"#ffffffff","icon":"MapPin"},
  {"n":"GPS Badge","x":242,"y":206,"w":116,"h":28,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999},
  {"n":"Ellipse","x":254,"y":216.5,"w":7,"h":7,"c":"#3f7a68ff","r":999},
  {"x":268,"y":212.5,"w":58,"h":15,"c":"#1c2e31ff","t":"GPS ±4 m","z":12,"font":"Inter_600SemiBold"},
  {"x":20,"y":477,"w":214,"h":28,"c":"#103f43ff","t":"Bắc Mỹ Khê, Đà Nẵng","z":20,"l":28,"sp":-0.12,"font":"BeVietnamPro_700Bold"},
  {"x":21,"y":512,"w":246,"h":18,"c":"#526a6cff","t":"16.0598° B, 108.2465° Đ    ·    GPS ±4 m","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_500Medium"},
  {"n":"Gần chòi cứu hộ số 2","x":20,"y":555,"w":350,"h":72},
  {"n":"Lucide / map-pin","x":21,"y":580,"w":22,"h":22,"c":"#344b52ff","icon":"MapPin"},
  {"x":57,"y":568,"w":153,"h":21,"c":"#103f43ff","t":"Gần chòi cứu hộ số 2","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_600SemiBold"},
  {"x":57,"y":593,"w":164,"h":18,"c":"#526a6cff","t":"Mốc nhận diện tại bãi biển","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":353,"y":582.5,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Divider","x":57,"y":627,"w":313,"h":1,"c":"#d6e1dbff"},
  {"n":"Có một điểm rác cách bạn 45 m.\nKiểm tra để tránh gửi trùng.","x":20,"y":657,"w":350,"h":65,"c":"#e0f0e8ff","r":14,"to":"s34"},
  {"n":"Lucide / locate-fixed","x":34,"y":679.5,"w":20,"h":20,"c":"#344b52ff","icon":"LocateFixed"},
  {"x":66,"y":669.5,"w":272,"h":40,"c":"#103f43ff","t":"Có một điểm rác cách bạn 45 m.\nKiểm tra để tránh gửi trùng.","z":13,"l":20,"sp":-0.078,"font":"BeVietnamPro_500Medium"},
  {"n":"Lucide / chevron-right","x":340,"y":681,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Xem lại báo cáo","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s41"},
  {"x":135,"y":762,"w":120,"h":21,"c":"#ffffffff","t":"Xem lại báo cáo","z":15,"l":21,"align":"CENTER","sp":-0.09,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Lucide / arrow-right","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"ArrowRight"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"BACK"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#344b52ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

export default function S40Screen() {
  return <DesignScreen id="S40" layers={layers} tone="dark" />;
}
