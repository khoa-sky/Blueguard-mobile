import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:4272 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S26 — Thử thách nổi bật","x":0,"y":0,"w":390,"h":844,"c":"#f7f4eeff"},
  {"n":"Mỹ Khê / 26","x":0,"y":0,"w":390,"h":844,"c":"#f1f7f6ff"},
  {"x":120,"y":59,"w":150,"h":24,"c":"#103f43ff","t":"Thử thách của tôi","z":17,"l":24,"font":"BeVietnamPro_700Bold"},
  {"x":329,"y":62,"w":40,"h":18,"c":"#006e69ff","t":"Thể lệ","z":13,"l":18,"to":"s72","font":"BeVietnamPro_700Bold"},
  {"n":"Pexels · TUAN PHAN · 36731639","x":16,"y":107,"w":358,"h":221,"image":"d046cb5066ec","r":20,"to":"s72"},
  {"n":"Detail","x":16,"y":107,"w":358,"h":221,"gradient":[[0,"#002d3412"],[1,"#00262ceb"]]},
  {"n":"15 – 21/12","x":31,"y":122,"w":77,"h":26,"c":"#f9f8f2ff","r":13},
  {"x":42,"y":127,"w":55,"h":15,"c":"#103f43ff","t":"15 – 21/12","z":11,"l":15,"font":"BeVietnamPro_700Bold"},
  {"x":32,"y":242,"w":229,"h":34,"c":"#ffffffff","t":"Tuần lễ không nhựa","z":25,"l":34,"sp":-0.75,"font":"BeVietnamPro_700Bold"},
  {"x":34,"y":286,"w":204,"h":20,"c":"#ffffffff","t":"Mỹ Khê   ·   142 người tham gia","z":14,"l":20,"font":"BeVietnamPro_500Medium"},
  {"x":21,"y":355,"w":158,"h":28,"c":"#103f43ff","t":"2 / 5 hành động","z":20,"l":28,"font":"BeVietnamPro_700Bold"},
  {"x":328,"y":358,"w":39,"h":24,"c":"#006e69ff","t":"40%","z":17,"l":24,"font":"BeVietnamPro_700Bold"},
  {"n":"Detail","x":21,"y":401,"w":62,"h":9,"c":"#006e69ff","r":5},
  {"n":"Detail","x":92,"y":401,"w":62,"h":9,"c":"#006e69ff","r":5},
  {"n":"Detail","x":163,"y":401,"w":62,"h":9,"c":"#d7e4deff","r":5},
  {"n":"Detail","x":234,"y":401,"w":62,"h":9,"c":"#d7e4deff","r":5},
  {"n":"Detail","x":305,"y":401,"w":62,"h":9,"c":"#d7e4deff","r":5},
  {"x":21,"y":427,"w":288,"h":20,"c":"#51696bff","t":"Mỗi hành động hợp lệ được cộng 20 điểm.","z":14,"l":20,"font":"BeVietnamPro_500Medium"},
  {"x":20,"y":481,"w":198,"h":28,"c":"#103f43ff","t":"Hôm nay bạn có thể","z":20,"l":28,"font":"BeVietnamPro_700Bold"},
  {"n":"Mang theo bình nước","x":20,"y":521,"w":350,"h":71,"to":"s75"},
  {"n":"Lucide / droplets","x":23,"y":545.5,"w":22,"h":22,"c":"#344b52ff","icon":"Droplets"},
  {"x":60,"y":534,"w":156,"h":21,"c":"#103f43ff","t":"Mang theo bình nước","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":60,"y":558,"w":193,"h":17,"c":"#51696bff","t":"Thay cho chai nhựa dùng một lần","z":12,"l":17,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":350,"y":547.5,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":60,"y":592,"w":310,"h":1,"c":"#d7e4deff"},
  {"n":"Dùng túi vải khi mua hàng","x":20,"y":599,"w":350,"h":71,"to":"s75"},
  {"n":"Lucide / check","x":23,"y":623.5,"w":22,"h":22,"c":"#176b65ff","icon":"Check"},
  {"x":60,"y":612,"w":190,"h":21,"c":"#103f43ff","t":"Dùng túi vải khi mua hàng","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":60,"y":636,"w":160,"h":17,"c":"#51696bff","t":"Giảm túi nhựa mang ra biển","z":12,"l":17,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":350,"y":625.5,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":60,"y":670,"w":310,"h":1,"c":"#d7e4deff"},
  {"x":119.5,"y":693,"w":158,"h":20,"c":"#006e69ff","t":"Xem bảng xếp hạng  →","z":14,"l":20,"to":"s78","font":"BeVietnamPro_700Bold"},
  {"n":"Ghi nhận hành động","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s75"},
  {"x":121,"y":762,"w":148,"h":21,"c":"#ffffffff","t":"Ghi nhận hành động","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / arrow-right","x":328,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"ArrowRight"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"BACK"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#1c2e31ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

export default function S26Screen() {
  return <DesignScreen id="S26" layers={layers} tone="dark" />;
}
