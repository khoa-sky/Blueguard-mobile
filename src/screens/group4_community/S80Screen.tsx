import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:7994 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S80 — An toàn tình nguyện viên","x":0,"y":0,"w":390,"h":844,"c":"#f7f4eeff"},
  {"n":"Mỹ Khê / 80","x":0,"y":0,"w":390,"h":844,"c":"#fcfdfbff"},
  {"x":122.5,"y":59,"w":145,"h":24,"c":"#103f43ff","t":"An toàn dọn biển","z":17,"l":24,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Pexels / 9620528","x":16,"y":108,"w":358,"h":179,"image":"9ad63500ea1d","r":22},
  {"n":"Detail","x":16,"y":108,"w":358,"h":179,"gradient":[[0,"#001f2408"],[0.5,"#001f243b"],[1,"#001f24f0"]]},
  {"n":"Mỹ Khê","x":33,"y":124,"w":68,"h":28,"c":"#ffffffff","r":14},
  {"x":45,"y":129,"w":44,"h":17,"c":"#103f43ff","t":"Mỹ Khê","z":12,"l":17,"font":"BeVietnamPro_700Bold"},
  {"x":33,"y":207,"w":181,"h":31,"c":"#ffffffff","t":"Trước khi vào bãi","z":22,"l":31,"sp":-0.66,"font":"BeVietnamPro_700Bold"},
  {"x":34,"y":245,"w":171,"h":19,"c":"#ffffffff","t":"3 điều cần nhớ khi thu gom","z":13,"l":19,"font":"BeVietnamPro_500Medium"},
  {"n":"Mảnh kính và vật sắc nhọn","x":20,"y":318,"w":350,"h":84,"to":"s54"},
  {"x":20,"y":331,"w":22,"h":27,"c":"#006e69ff","t":"01","z":19,"l":27,"font":"BeVietnamPro_700Bold"},
  {"x":64,"y":330,"w":196,"h":21,"c":"#103f43ff","t":"Mảnh kính và vật sắc nhọn","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":64,"y":355,"w":284,"h":1,"c":"#51696bff","t":"Không nhặt bằng tay. Báo cho điều phối viên để được hỗ trợ.","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":352,"y":346,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":64,"y":400,"w":306,"h":1,"c":"#d8e3ddff"},
  {"n":"Chai lọ và thùng hóa chất","x":20,"y":421,"w":350,"h":84,"to":"s54"},
  {"x":20,"y":434,"w":26,"h":27,"c":"#006e69ff","t":"02","z":19,"l":27,"font":"BeVietnamPro_700Bold"},
  {"x":64,"y":433,"w":191,"h":21,"c":"#103f43ff","t":"Chai lọ và thùng hóa chất","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":64,"y":458,"w":284,"h":1,"c":"#51696bff","t":"Giữ khoảng cách, không mở nắp và báo ngay vị trí cho nhóm phụ trách.","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":352,"y":449,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":64,"y":503,"w":306,"h":1,"c":"#d8e3ddff"},
  {"x":20,"y":537,"w":27,"h":27,"c":"#006e69ff","t":"03","z":19,"l":27,"font":"BeVietnamPro_700Bold"},
  {"x":64,"y":536,"w":156,"h":21,"c":"#103f43ff","t":"Thủy triều và đá trơn","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":64,"y":561,"w":284,"h":1,"c":"#51696bff","t":"Đi cùng nhóm, tránh ghềnh đá trơn và rời mép nước khi triều dâng.","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Detail","x":64,"y":606,"w":306,"h":1,"c":"#d8e3ddff"},
  {"n":"Trạm sơ cứu tại chòi số 2","x":20,"y":638,"w":350,"h":78,"c":"#daeee5ff","r":15,"to":"s54"},
  {"n":"Lucide / shield-check","x":35,"y":664,"w":21,"h":21,"c":"#344b52ff","icon":"ShieldCheck"},
  {"x":69,"y":652,"w":173,"h":20,"c":"#103f43ff","t":"Trạm sơ cứu tại chòi số 2","z":14,"l":20,"font":"BeVietnamPro_700Bold"},
  {"x":69,"y":677,"w":211,"h":17,"c":"#51696bff","t":"Xem cách xử lý khi gặp rác nguy hại.","z":12,"l":17,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":343,"y":668,"w":16,"h":16,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Đã hiểu và quay lại","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"BACK"},
  {"x":124.5,"y":762,"w":141,"h":21,"c":"#ffffffff","t":"Đã hiểu và quay lại","z":15,"l":21,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / check","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"Check"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"BACK"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#1c2e31ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

export default function S80Screen() {
  return <DesignScreen id="S80" layers={layers} tone="dark" />;
}
