import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

import { selectionLayers } from '../selectionLayers';

// Figma 2590:4872 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"Mỹ Khê / 35","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"x":136,"y":59,"w":118,"h":24,"c":"#103f43ff","t":"Bộ lọc bản đồ","z":17,"l":24,"font":"BeVietnamPro_700Bold"},
  {"x":325,"y":62,"w":44,"h":18,"c":"#006e69ff","t":"Đặt lại","z":13,"l":18,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Tìm kiếm","x":20,"y":108,"w":350,"h":50,"c":"#ffffffff","b":"#d7e4deff","bw":1,"r":16},
  {"n":"Lucide / search","x":35,"y":123,"w":20,"h":20,"c":"#344b52ff","icon":"Search"},
  {"x":66,"y":123,"w":179,"h":20,"c":"#51696bff","t":"Khu vực hoặc mã báo cáo","z":14,"l":20,"font":"BeVietnamPro_500Medium","input":true},
  {"x":20,"y":191,"w":80,"h":28,"c":"#103f43ff","t":"Khu vực","z":20,"l":28,"font":"BeVietnamPro_700Bold"},
  {"n":"Mỹ Khê","x":20,"y":237,"w":87,"h":36,"c":"#103f43ff","r":18},
  {"x":41.5,"y":246,"w":44,"h":17,"c":"#ffffffff","t":"Mỹ Khê","z":12,"l":17,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Sơn Trà","x":115,"y":237,"w":88,"h":36,"c":"#ffffffff","r":18},
  {"x":136,"y":246,"w":46,"h":17,"c":"#103f43ff","t":"Sơn Trà","z":12,"l":17,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Mân Thái","x":211,"y":237,"w":99,"h":36,"c":"#ffffffff","r":18},
  {"x":233,"y":246,"w":55,"h":17,"c":"#103f43ff","t":"Mân Thái","z":12,"l":17,"font":"BeVietnamPro_600SemiBold"},
  {"x":20,"y":309,"w":104,"h":28,"c":"#103f43ff","t":"Tình trạng","z":20,"l":28,"font":"BeVietnamPro_700Bold"},
  {"n":"Detail","x":23,"y":366,"w":10,"h":10,"c":"#bb542fff","r":5},
  {"x":48,"y":359,"w":100,"h":21,"c":"#103f43ff","t":"Chờ xác minh","z":15,"l":21,"font":"BeVietnamPro_500Medium"},
  {"n":"Lucide / circle-check","x":345,"y":359,"w":22,"h":22,"c":"#176b65ff","icon":"CircleCheck","visible":"2304:3516"},
  {"n":"Detail","x":23,"y":418,"w":10,"h":10,"c":"#87702cff","r":5},
  {"x":48,"y":411,"w":91,"h":21,"c":"#103f43ff","t":"Đã xác minh","z":15,"l":21,"font":"BeVietnamPro_500Medium"},
  {"n":"Lucide / circle-check","x":345,"y":411,"w":22,"h":22,"c":"#176b65ff","icon":"CircleCheck","visible":"2304:3525"},
  {"n":"Detail","x":23,"y":470,"w":10,"h":10,"c":"#006e69ff","r":5},
  {"x":48,"y":463,"w":93,"h":21,"c":"#103f43ff","t":"Đã dọn sạch","z":15,"l":21,"font":"BeVietnamPro_500Medium"},
  {"n":"Lucide / circle-check","x":345,"y":463,"w":22,"h":22,"c":"#176b65ff","icon":"CircleCheck","visible":"2304:3534"},
  {"n":"Detail","x":22,"y":510,"w":346,"h":1,"c":"#d7e4deff"},
  {"x":20,"y":537,"w":133,"h":28,"c":"#103f43ff","t":"Khoảng cách","z":20,"l":28,"font":"BeVietnamPro_700Bold"},
  {"n":"1 km","x":20,"y":584,"w":70,"h":36,"c":"#ffffffff","r":18},
  {"x":42,"y":593,"w":26,"h":17,"c":"#103f43ff","t":"1 km","z":12,"l":17,"font":"BeVietnamPro_600SemiBold"},
  {"n":"5 km","x":99,"y":584,"w":70,"h":36,"c":"#103f43ff","r":18},
  {"x":119.5,"y":593,"w":29,"h":17,"c":"#ffffffff","t":"5 km","z":12,"l":17,"font":"BeVietnamPro_600SemiBold"},
  {"n":"10 km","x":178,"y":584,"w":82,"h":36,"c":"#ffffffff","r":18},
  {"x":202,"y":593,"w":34,"h":17,"c":"#103f43ff","t":"10 km","z":12,"l":17,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Tất cả","x":269,"y":584,"w":88,"h":36,"c":"#ffffffff","r":18},
  {"x":293.5,"y":593,"w":39,"h":17,"c":"#103f43ff","t":"Tất cả","z":12,"l":17,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Loại rác","x":20,"y":644,"w":350,"h":70},
  {"n":"Lucide / sliders-horizontal","x":23,"y":668,"w":22,"h":22,"c":"#344b52ff","icon":"SlidersHorizontal"},
  {"x":60,"y":657,"w":184,"h":21,"c":"#103f43ff","t":"Xem danh sách điểm rác","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":60,"y":681,"w":146,"h":17,"c":"#51696bff","t":"Nhựa, lưới, ngư cụ và xốp","z":12,"l":17,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":350,"y":670,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":60,"y":714,"w":310,"h":1,"c":"#d7e4deff"},
  {"n":"Hiển thị 3 điểm trên bản đồ","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16},
  {"x":138.5,"y":762,"w":113,"h":21,"c":"#ffffffff","t":"Áp dụng bộ lọc","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Lucide / map","x":328,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"Map"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#344b52ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

export default function S35Screen() {
  return <DesignScreen id="S35" layers={layers} resolveLayers={selectionLayers} tone="dark" />;
}
