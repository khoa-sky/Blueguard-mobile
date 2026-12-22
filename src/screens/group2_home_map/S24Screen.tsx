import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:4179 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"Mỹ Khê / 24","x":0,"y":0,"w":390,"h":844,"c":"#f1f7f6ff"},
  {"x":123,"y":59,"w":144,"h":24,"c":"#103f43ff","t":"Tác động của tôi","z":17,"l":24,"font":"BeVietnamPro_700Bold"},
  {"n":"Pexels / 4321562","x":16,"y":109,"w":358,"h":206,"r":19,"image":"e9e21ca30278"},
  {"n":"Detail","x":16,"y":109,"w":358,"h":206,"gradient":[[0,"#002d341a"],[1,"#00262ce0"]],"r":19},
  {"x":34,"y":197,"w":107,"h":60,"c":"#ffffffff","t":"12 kg","z":44,"l":60,"sp":-1.32,"font":"BeVietnamPro_700Bold"},
  {"x":36,"y":264,"w":236,"h":21,"c":"#ffffffff","t":"rác đã thu gom qua 2 chiến dịch","z":15,"l":21,"font":"BeVietnamPro_500Medium"},
  {"n":"Lucide / arrow-up-right","x":324,"y":132,"w":25,"h":25,"c":"#ffffffff","icon":"ArrowUpRight"},
  {"x":20,"y":343,"w":188,"h":28,"c":"#103f43ff","t":"Lượng rác thu gom","z":20,"l":28,"font":"BeVietnamPro_700Bold"},
  {"x":321,"y":348,"w":48,"h":18,"c":"#006e69ff","t":"Chi tiết","z":13,"l":18,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Biểu đồ · 6 tháng","x":20,"y":394,"w":350,"h":150},
  {"n":"Detail","x":26,"y":489.04,"w":41,"h":22.96,"c":"#a4cbbfff","r":8},
  {"x":29.0,"y":520,"w":34,"h":17,"c":"#51696bff","t":"T7","z":12,"l":17,"font":"BeVietnamPro_600SemiBold","align":"CENTER"},
  {"n":"Detail","x":85,"y":480.84,"w":41,"h":31.16,"c":"#a4cbbfff","r":8},
  {"x":88.0,"y":520,"w":34,"h":17,"c":"#51696bff","t":"T8","z":12,"l":17,"font":"BeVietnamPro_600SemiBold","align":"CENTER"},
  {"n":"Detail","x":144,"y":472.64,"w":41,"h":39.36,"c":"#a4cbbfff","r":8},
  {"x":147.0,"y":520,"w":34,"h":17,"c":"#51696bff","t":"T9","z":12,"l":17,"font":"BeVietnamPro_600SemiBold","align":"CENTER"},
  {"n":"Detail","x":203,"y":456.24,"w":41,"h":55.76,"c":"#a4cbbfff","r":8},
  {"x":206.0,"y":520,"w":34,"h":17,"c":"#51696bff","t":"T10","z":12,"l":17,"font":"BeVietnamPro_600SemiBold","align":"CENTER"},
  {"n":"Detail","x":262,"y":441.48,"w":41,"h":70.52,"c":"#a4cbbfff","r":8},
  {"x":265.0,"y":520,"w":34,"h":17,"c":"#51696bff","t":"T11","z":12,"l":17,"font":"BeVietnamPro_600SemiBold","align":"CENTER"},
  {"n":"Detail","x":321,"y":420.16,"w":41,"h":91.84,"c":"#006e69ff","r":8},
  {"x":324.0,"y":520,"w":34,"h":17,"c":"#51696bff","t":"T12","z":12,"l":17,"font":"BeVietnamPro_600SemiBold","align":"CENTER"},
  {"x":321,"y":394,"w":38,"h":17,"c":"#006e69ff","t":"3,8 kg","z":12,"l":17,"font":"BeVietnamPro_700Bold"},
  {"n":"Detail","x":22,"y":561,"w":346,"h":1,"c":"#d7e4deff"},
  {"n":"140 điểm thưởng","x":20,"y":573,"w":350,"h":69},
  {"n":"Lucide / award","x":23,"y":596.5,"w":22,"h":22,"c":"#344b52ff","icon":"Award"},
  {"x":60,"y":586,"w":125,"h":21,"c":"#103f43ff","t":"140 điểm thưởng","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":60,"y":610,"w":105,"h":17,"c":"#51696bff","t":"Lịch sử nhận điểm","z":12,"l":17,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":350,"y":598.5,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":60,"y":642,"w":310,"h":1,"c":"#d7e4deff"},
  {"n":"Tuần lễ không nhựa","x":20,"y":647,"w":350,"h":69},
  {"n":"Lucide / trophy","x":23,"y":670.5,"w":22,"h":22,"c":"#344b52ff","icon":"Trophy"},
  {"x":60,"y":660,"w":144,"h":21,"c":"#103f43ff","t":"Tuần lễ không nhựa","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":60,"y":684,"w":163,"h":17,"c":"#51696bff","t":"Đã làm 2 trong 5 hành động","z":12,"l":17,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":350,"y":672.5,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":60,"y":716,"w":310,"h":1,"c":"#d7e4deff"},
  {"n":"Xem toàn bộ đóng góp","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16},
  {"x":110,"y":762,"w":170,"h":21,"c":"#ffffffff","t":"Xem toàn bộ đóng góp","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Lucide / arrow-right","x":328,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"ArrowRight"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#344b52ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

export default function S24Screen() {
  return <DesignScreen id="S24" layers={layers} tone="dark" />;
}
