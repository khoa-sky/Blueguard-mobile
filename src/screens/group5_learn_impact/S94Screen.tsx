import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:8535 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S94 — Chi tiết rác đã thu gom","x":0,"y":0,"w":390,"h":844,"c":"#f7f4eeff"},
  {"n":"Mỹ Khê / 94","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"x":128,"y":59,"w":134,"h":24,"c":"#103f43ff","t":"Rác đã thu gom","z":17,"l":24,"font":"BeVietnamPro_700Bold"},
  {"n":"Khối lượng","x":79,"y":121,"w":232,"h":232,"c":"#006e69ff","r":116,"arc":[-1.558750033378601,2.061389923095703,0.8100000023841858]},
  {"n":"Khối lượng","x":79,"y":121,"w":232,"h":232,"c":"#ff9c73ff","r":116,"arc":[2.085390090942383,3.6321399211883545,0.8100000023841858]},
  {"n":"Khối lượng","x":79,"y":121,"w":232,"h":232,"c":"#92beb6ff","r":116,"arc":[3.656140089035034,4.700250148773193,0.8100000023841858]},
  {"x":151,"y":199,"w":88,"h":49,"c":"#103f43ff","t":"12 kg","z":36,"l":49,"sp":-1.08,"font":"BeVietnamPro_700Bold"},
  {"x":156,"y":253,"w":78,"h":18,"c":"#51696bff","t":"2 chiến dịch","z":13,"l":18,"font":"BeVietnamPro_500Medium"},
  {"n":"Detail","x":23,"y":390,"w":11,"h":11,"c":"#006e69ff","r":6},
  {"x":48,"y":385,"w":130,"h":20,"c":"#103f43ff","t":"Nhựa dùng một lần","z":14,"l":20,"font":"BeVietnamPro_500Medium"},
  {"x":272,"y":385,"w":29,"h":20,"c":"#103f43ff","t":"7 kg","z":14,"l":20,"font":"BeVietnamPro_700Bold"},
  {"x":335,"y":385,"w":31,"h":20,"c":"#51696bff","t":"58%","z":14,"l":20,"font":"BeVietnamPro_500Medium"},
  {"n":"Detail","x":23,"y":439,"w":11,"h":11,"c":"#ff9c73ff","r":6},
  {"x":48,"y":434,"w":135,"h":20,"c":"#103f43ff","t":"Rác hỗn hợp và xốp","z":14,"l":20,"font":"BeVietnamPro_500Medium"},
  {"x":271,"y":434,"w":30,"h":20,"c":"#103f43ff","t":"3 kg","z":14,"l":20,"font":"BeVietnamPro_700Bold"},
  {"x":335,"y":434,"w":31,"h":20,"c":"#51696bff","t":"25%","z":14,"l":20,"font":"BeVietnamPro_500Medium"},
  {"n":"Detail","x":23,"y":488,"w":11,"h":11,"c":"#92beb6ff","r":6},
  {"x":48,"y":483,"w":141,"h":20,"c":"#103f43ff","t":"Thủy tinh và kim loại","z":14,"l":20,"font":"BeVietnamPro_500Medium"},
  {"x":271,"y":483,"w":30,"h":20,"c":"#103f43ff","t":"2 kg","z":14,"l":20,"font":"BeVietnamPro_700Bold"},
  {"x":340,"y":483,"w":26,"h":20,"c":"#51696bff","t":"17%","z":14,"l":20,"font":"BeVietnamPro_500Medium"},
  {"n":"Detail","x":22,"y":534,"w":346,"h":1,"c":"#d7e4deff"},
  {"n":"Khoảng 3 kg chờ xác minh","x":20,"y":547,"w":350,"h":74},
  {"x":60,"y":560,"w":149,"h":21,"c":"#103f43ff","t":"3,5 kg chờ xác minh","z":15,"l":21,"font":"BeVietnamPro_600SemiBold","sp":0,"align":"LEFT"},
  {"x":60,"y":584,"w":162,"h":17,"c":"#51696bff","t":"Chưa tính vào tổng thu gom","z":12,"l":17,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / clock · 0.468.0","x":23,"y":573,"w":22,"h":22,"c":"#344b52ff","icon":"Clock"},
  {"n":"Lucide / chevron-right · 0.468.0","x":350,"y":575,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":60,"y":621,"w":310,"h":1,"c":"#d7e4deff"},
  {"n":"Bãi biển Mỹ Khê","x":20,"y":627,"w":350,"h":74},
  {"x":60,"y":640,"w":119,"h":21,"c":"#103f43ff","t":"Bãi biển Mỹ Khê","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":60,"y":664,"w":118,"h":17,"c":"#51696bff","t":"Xem khu vực đã dọn","z":12,"l":17,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / map-pin · 0.468.0","x":23,"y":653,"w":22,"h":22,"c":"#344b52ff","icon":"MapPin"},
  {"n":"Lucide / chevron-right · 0.468.0","x":350,"y":655,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":60,"y":701,"w":310,"h":1,"c":"#d7e4deff"},
  {"n":"Xem sự kiện dọn biển","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16},
  {"x":117,"y":762,"w":156,"h":21,"c":"#ffffffff","t":"Xem sự kiện dọn biển","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / arrow-right · 0.468.0","x":328,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"ArrowRight"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#1c2e31ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

export default function S94Screen() {
  return <DesignScreen id="S94" layers={layers} tone="dark" />;
}
