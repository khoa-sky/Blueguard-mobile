import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

import { selectionLayers } from '../selectionLayers';

// Figma 2590:5071 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"Mỹ Khê / 38","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"x":151,"y":59,"w":88,"h":24,"c":"#103f43ff","t":"Bước 2 / 5","z":17,"l":24,"align":"CENTER","sp":-0.102,"font":"BeVietnamPro_700Bold"},
  {"n":"Divider","x":20,"y":103,"w":65,"h":4,"c":"#006e69ff","r":2},
  {"n":"Divider","x":91,"y":103,"w":65,"h":4,"c":"#006e69ff","r":2},
  {"n":"Divider","x":162,"y":103,"w":65,"h":4,"c":"#d6e1dbff","r":2},
  {"n":"Divider","x":233,"y":103,"w":65,"h":4,"c":"#d6e1dbff","r":2},
  {"n":"Divider","x":304,"y":103,"w":65,"h":4,"c":"#d6e1dbff","r":2},
  {"x":20,"y":134,"w":279,"h":36,"c":"#103f43ff","t":"Bạn thấy loại rác nào?","z":26,"l":36,"sp":-0.78,"font":"BeVietnamPro_700Bold"},
  {"x":21,"y":178,"w":348,"h":21,"c":"#526a6cff","t":"Kiểm tra các loại rác nhận diện từ ảnh.","z":14,"l":21,"sp":-0.084,"font":"BeVietnamPro_400Regular"},
  {"n":"Nhựa và lưới đánh cá","x":20,"y":221,"w":350,"h":88},
  {"n":"Pexels · Ron Lach / 9034663","x":20,"y":225,"w":76,"h":76,"r":13,"image":"059d9ac1b100"},
  {"x":110,"y":240,"w":155,"h":21,"c":"#103f43ff","t":"Nhựa và lưới đánh cá","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_600SemiBold"},
  {"x":110,"y":266,"w":171,"h":17,"c":"#526a6cff","t":"Gợi ý từ ảnh  ·  Chọn nhiều loại","z":12,"l":17,"sp":-0.072,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":352,"y":255.5,"w":18,"h":18,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Rác nhựa","x":20,"y":326,"w":350,"h":67,"c":"#fafaf7ff","r":14},
  {"n":"Lucide / recycle","x":33,"y":347,"w":23,"h":23,"c":"#344b52ff","icon":"Recycle"},
  {"x":71,"y":337,"w":69,"h":21,"c":"#103f43ff","t":"Rác nhựa","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_600SemiBold"},
  {"x":71,"y":361,"w":145,"h":17,"c":"#526a6cff","t":"Chai lọ, túi nilon, hộp xốp","z":12,"l":17,"sp":-0.072,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / circle-check","x":335,"y":348,"w":22,"h":22,"c":"#176b65ff","icon":"CircleCheck","visible":"2607:3490"},
  {"n":"Lưới và ngư cụ","x":20,"y":401,"w":350,"h":67,"c":"#fafaf7ff","r":14},
  {"n":"Lucide / fish","x":33,"y":422,"w":23,"h":23,"c":"#344b52ff","icon":"Fish"},
  {"x":71,"y":412,"w":106,"h":21,"c":"#103f43ff","t":"Lưới và ngư cụ","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_600SemiBold"},
  {"x":71,"y":436,"w":132,"h":17,"c":"#526a6cff","t":"Lưới cá, dây câu, phao","z":12,"l":17,"sp":-0.072,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / circle-check","x":335,"y":423,"w":22,"h":22,"c":"#176b65ff","icon":"CircleCheck","visible":"2607:3494"},
  {"n":"Kim loại và thủy tinh","x":20,"y":476,"w":350,"h":67,"r":14,"c":"#fafaf7ff"},
  {"n":"Lucide / trash-2","x":33,"y":497,"w":23,"h":23,"c":"#344b52ff","icon":"Trash2"},
  {"x":71,"y":487,"w":149,"h":21,"c":"#103f43ff","t":"Kim loại và thủy tinh","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_600SemiBold"},
  {"x":71,"y":511,"w":143,"h":17,"c":"#526a6cff","t":"Lon, mảnh kính, nắp chai","z":12,"l":17,"sp":-0.072,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / circle-check","x":335,"y":498,"w":22,"h":22,"c":"#176b65ff","icon":"CircleCheck","visible":"2607:3498"},
  {"n":"Rác hỗn hợp","x":20,"y":551,"w":350,"h":67,"r":14,"c":"#fafaf7ff"},
  {"n":"Lucide / circle-help","x":33,"y":572,"w":23,"h":23,"c":"#344b52ff","icon":"CircleHelp"},
  {"x":71,"y":562,"w":92,"h":21,"c":"#103f43ff","t":"Rác hỗn hợp","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_600SemiBold"},
  {"x":71,"y":586,"w":164,"h":17,"c":"#526a6cff","t":"Vải, cao su, gỗ vụn","z":12,"l":17,"sp":-0.072,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / circle-check","x":335,"y":573,"w":22,"h":22,"c":"#176b65ff","icon":"CircleCheck","visible":"2607:3505"},
  {"n":"Có vật sắc nhọn hoặc hóa chất?\nXem hướng dẫn an toàn.","x":20,"y":650,"w":350,"h":73,"r":14},
  {"n":"Lucide / info","x":34,"y":676.5,"w":20,"h":20,"c":"#a83b36ff","icon":"Info"},
  {"x":66,"y":666.5,"w":272,"h":40,"c":"#8a431cff","t":"Có vật sắc nhọn hoặc hóa chất?\nXem hướng dẫn an toàn.","z":13,"l":20,"sp":-0.078,"font":"BeVietnamPro_500Medium"},
  {"n":"Lucide / chevron-right","x":340,"y":678,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Ước tính lượng rác","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16},
  {"x":127.5,"y":762,"w":135,"h":21,"c":"#ffffffff","t":"Ước tính lượng rác","z":15,"l":21,"align":"CENTER","sp":-0.09,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Lucide / arrow-right","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"ArrowRight"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#344b52ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

export default function S38Screen() {
  return <DesignScreen id="S38" layers={layers} resolveLayers={selectionLayers} tone="dark" />;
}
