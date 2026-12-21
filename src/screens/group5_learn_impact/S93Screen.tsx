import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:8495 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S93 — Chi tiết chiến dịch của tôi","x":0,"y":0,"w":390,"h":844,"c":"#f7f4eeff"},
  {"n":"Mỹ Khê / 93","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"x":117.5,"y":59,"w":155,"h":24,"c":"#103f43ff","t":"Chiến dịch của tôi","z":17,"l":24,"font":"BeVietnamPro_700Bold"},
  {"x":21,"y":109,"w":96,"h":54,"c":"#103f43ff","t":"4 giờ","z":39,"l":54,"sp":-1.17,"font":"BeVietnamPro_700Bold"},
  {"x":23,"y":165,"w":196,"h":20,"c":"#51696bff","t":"tình nguyện qua 2 chiến dịch","z":14,"l":20,"font":"BeVietnamPro_500Medium"},
  {"x":21,"y":219,"w":114,"h":28,"c":"#103f43ff","t":"Sắp diễn ra","z":20,"l":28,"font":"BeVietnamPro_700Bold"},
  {"n":"Photo / event · Ron Lach · Pexels 9035238","x":20,"y":263,"w":350,"h":195,"image":"8c116cef4e75","r":20,"to":"s62"},
  {"n":"Detail","x":20,"y":263,"w":350,"h":195,"gradient":[[0,"#002d340d"],[1,"#00262ceb"]]},
  {"n":"Đã đăng ký","x":36,"y":278,"w":85,"h":26,"c":"#cdede2ff","r":13},
  {"x":47,"y":283,"w":63,"h":15,"c":"#103f43ff","t":"Đã đăng ký","z":11,"l":15,"font":"BeVietnamPro_700Bold"},
  {"x":37,"y":381,"w":174,"h":30,"c":"#ffffffff","t":"Dọn biển Mỹ Khê","z":22,"l":30,"sp":-0.66,"font":"BeVietnamPro_700Bold"},
  {"x":38,"y":418,"w":197,"h":20,"c":"#ffffffff","t":"21/12    ·    07:30    ·    Đà Nẵng","z":14,"l":20,"font":"BeVietnamPro_500Medium"},
  {"n":"Lucide / arrow-right · 0.468.0","x":329,"y":409,"w":20,"h":20,"c":"#ffffffff","icon":"ArrowRight"},
  {"x":21,"y":487,"w":140,"h":26,"c":"#103f43ff","t":"Đã hoàn thành","z":19,"l":26,"font":"BeVietnamPro_700Bold"},
  {"n":"Dọn rác lối xuống biển","x":20,"y":532,"w":350,"h":74,"to":"s96"},
  {"x":60,"y":545,"w":166,"h":21,"c":"#103f43ff","t":"Dọn rác lối xuống biển","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":60,"y":569,"w":137,"h":17,"c":"#51696bff","t":"24/11   ·   2 giờ   ·   6,5 kg","z":12,"l":17,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / check · 0.468.0","x":23,"y":558,"w":22,"h":22,"c":"#176b65ff","icon":"Check"},
  {"n":"Lucide / chevron-right · 0.468.0","x":350,"y":560,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":60,"y":606,"w":310,"h":1,"c":"#d7e4deff"},
  {"n":"Dọn rác tuyến ven biển","x":20,"y":611,"w":350,"h":74,"to":"s96"},
  {"x":60,"y":624,"w":169,"h":21,"c":"#103f43ff","t":"Dọn rác tuyến ven biển","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":60,"y":648,"w":133,"h":17,"c":"#51696bff","t":"10/11   ·   2 giờ   ·   5,5 kg","z":12,"l":17,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / check · 0.468.0","x":23,"y":637,"w":22,"h":22,"c":"#176b65ff","icon":"Check"},
  {"n":"Lucide / chevron-right · 0.468.0","x":350,"y":639,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":60,"y":685,"w":310,"h":1,"c":"#d7e4deff"},
  {"n":"Tìm chiến dịch mới","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s61"},
  {"x":125,"y":762,"w":140,"h":21,"c":"#ffffffff","t":"Tìm chiến dịch mới","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / arrow-right · 0.468.0","x":328,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"ArrowRight"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"BACK"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#1c2e31ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

export default function S93Screen() {
  return <DesignScreen id="S93" layers={layers} tone="dark" />;
}
