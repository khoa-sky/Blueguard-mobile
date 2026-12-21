import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:3647 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S10 — Tùy chọn thông báo","x":0,"y":0,"w":390,"h":844,"c":"#f7f4eeff"},
  {"n":"Journal · S10","x":0,"y":0,"w":390,"h":844,"c":"#fcfdfbff"},
  {"n":"Quay lại","x":19,"y":49,"w":44,"h":44,"c":"#ffffffff","b":"#d1e1d9ff","bw":1,"r":22,"to":"BACK"},
  {"n":"Icon / ChevronLeft","x":31,"y":61,"w":20,"h":20,"c":"#1c2e31ff","icon":"ChevronLeft"},
  {"x":152,"y":60,"w":86,"h":23,"c":"#103f43ff","t":"Thông báo","z":16,"l":23,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Étapes","x":21,"y":110,"w":348,"h":4,"c":"#d1e1d9ff","r":2},
  {"n":"Surface","x":21,"y":110,"w":348,"h":4,"c":"#006e69ff","r":2},
  {"n":"Pexels / 31701990","x":20,"y":144,"w":350,"h":272,"image":"6cddcf2616d2","r":20},
  {"n":"Surface","x":20,"y":144,"w":350,"h":272,"gradient":[[0,"#00283008"],[1,"#00272d30"]]},
  {"n":"Nhắc lịch","x":33,"y":292,"w":324,"h":109,"c":"#ffffffff","r":18},
  {"n":"Lucide / waves · 0.468.0","x":48,"y":307,"w":20,"h":20,"c":"#344b52ff","icon":"Waves"},
  {"x":78,"y":308,"w":78,"h":18,"c":"#103f43ff","t":"BLUEGUARD","z":12,"l":18,"font":"BeVietnamPro_700Bold"},
  {"x":295,"y":307,"w":45,"h":18,"c":"#526b6aff","t":"Bây giờ","z":12,"l":18,"font":"BeVietnamPro_500Medium"},
  {"x":49,"y":337,"w":232,"h":23,"c":"#103f43ff","t":"Mai mình gặp nhau ở Mỹ Khê!","z":16,"l":23,"font":"BeVietnamPro_700Bold"},
  {"x":49,"y":367,"w":254,"h":19,"c":"#526b6aff","t":"Tập trung lúc 07:45 tại chòi cứu hộ số 2.","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"x":22,"y":452,"w":236,"h":37,"c":"#103f43ff","t":"Nhớ lịch dọn biển","z":29,"l":37,"sp":-0.87,"font":"BeVietnamPro_700Bold"},
  {"x":23,"y":509,"w":294,"h":66,"c":"#526b6aff","t":"Nhận lời nhắc trước giờ tập trung và tin\nmới khi báo cáo của bạn được xác minh.\nBạn có thể đổi lại trong phần Cài đặt.","z":15,"l":22,"font":"BeVietnamPro_400Regular"},
  {"n":"Bật thông báo","x":20,"y":677,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s11"},
  {"x":141,"y":693,"w":108,"h":22,"c":"#ffffffff","t":"Bật thông báo","z":15,"l":22,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Không bật lúc này","x":20,"y":750,"w":350,"h":46,"to":"s11"},
  {"x":132,"y":762,"w":126,"h":21,"c":"#006e69ff","t":"Không bật lúc này","z":14,"l":21,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#1c2e3133","r":99},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
];

export default function S10Screen() {
  return <DesignScreen id="S10" layers={layers} tone="dark" />;
}
