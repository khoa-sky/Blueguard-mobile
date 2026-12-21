import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 30:1034 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"Mỹ Khê / 84","x":0,"y":0,"w":390,"h":844,"c":"#f1f6faff"},
  {"x":125,"y":59,"w":140,"h":24,"c":"#103f43ff","t":"Bài học thực địa","z":17,"l":24,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"x":20,"y":111,"w":71,"h":20,"c":"#006e69ff","t":"Phần 2 / 3","z":14,"l":20,"font":"BeVietnamPro_600SemiBold"},
  {"x":324,"y":111,"w":45,"h":20,"c":"#51696bff","t":"4 phút","z":14,"l":20,"align":"RIGHT","font":"BeVietnamPro_500Medium"},
  {"n":"Detail","x":20,"y":144,"w":350,"h":7,"c":"#d0e2dbff","r":4},
  {"n":"Detail","x":20,"y":144,"w":233.333,"h":7,"c":"#006e69ff","r":4},
  {"n":"Pexels / 2405643","x":20,"y":177,"w":350,"h":183,"r":18,"image":"7fe8195eec62"},
  {"x":20,"y":384,"w":273,"h":33,"c":"#103f43ff","t":"Lặn ngắm san hô an toàn","z":23,"l":33,"sp":-0.69,"font":"BeVietnamPro_700Bold"},
  {"n":"Giữ cơ thể nổi ngang","x":20,"y":439,"w":350,"h":84},
  {"x":20,"y":452,"w":22,"h":27,"c":"#006e69ff","t":"01","z":19,"l":27,"font":"BeVietnamPro_700Bold"},
  {"x":64,"y":451,"w":153,"h":21,"c":"#103f43ff","t":"Giữ cơ thể nổi ngang","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":64,"y":476,"w":284,"h":1,"c":"#51696bff","t":"Nhìn phía dưới và để chân vịt cách xa những nhánh san hô.","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Detail","x":64,"y":521,"w":306,"h":1,"c":"#d8e3ddff"},
  {"n":"Đừng đứng lên rạn","x":20,"y":531,"w":350,"h":84},
  {"x":20,"y":544,"w":26,"h":27,"c":"#006e69ff","t":"02","z":19,"l":27,"font":"BeVietnamPro_700Bold"},
  {"x":64,"y":543,"w":136,"h":21,"c":"#103f43ff","t":"Đừng đứng lên rạn","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":64,"y":568,"w":284,"h":1,"c":"#51696bff","t":"Khi cần nghỉ, hãy rời khu vực có san hô theo hướng dẫn của nhóm.","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Detail","x":64,"y":613,"w":306,"h":1,"c":"#d8e3ddff"},
  {"n":"Để sinh vật ở lại biển","x":20,"y":623,"w":350,"h":84},
  {"x":20,"y":636,"w":27,"h":27,"c":"#006e69ff","t":"03","z":19,"l":27,"font":"BeVietnamPro_700Bold"},
  {"x":64,"y":635,"w":154,"h":21,"c":"#103f43ff","t":"Để sinh vật ở lại biển","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":64,"y":660,"w":284,"h":1,"c":"#51696bff","t":"Không nhặt san hô hay kéo lưới mắc trong rạn. Báo cho người phụ trách.","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Detail","x":64,"y":705,"w":306,"h":1,"c":"#d8e3ddff"},
  {"n":"Làm trắc nghiệm","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s86"},
  {"x":132,"y":762,"w":126,"h":21,"c":"#ffffffff","t":"Làm trắc nghiệm","z":15,"l":21,"align":"CENTER","font":"BeVietnamPro_600SemiBold"},
  {"n":"Lucide / arrow-right","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"ArrowRight"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"s83"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#344b52ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

export default function S84Screen() {
  return <DesignScreen id="S84" layers={layers} tone="dark" />;
}
