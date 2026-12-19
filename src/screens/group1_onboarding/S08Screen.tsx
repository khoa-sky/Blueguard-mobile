import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 7:139 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"Journal · S08","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"n":"Quay lại","x":19,"y":49,"w":44,"h":44,"c":"#ffffffff","b":"#d1e1d9ff","bw":1,"r":22,"to":"BACK"},
  {"n":"Icon / ChevronLeft","x":31,"y":61,"w":20,"h":20,"c":"#344b52ff","icon":"ChevronLeft"},
  {"x":175.5,"y":60,"w":39,"h":23,"c":"#103f43ff","t":"Vị trí","z":16,"l":23,"align":"CENTER","font":"BeVietnamPro_600SemiBold"},
  {"n":"Étapes","x":21,"y":110,"w":348,"h":4,"c":"#d1e1d9ff","r":2},
  {"n":"Surface","x":21,"y":110,"w":116,"h":4,"c":"#006e69ff","r":2},
  {"n":"Đà Nẵng · Bản đồ gốc","x":20,"y":144,"w":350,"h":272,"r":20,"image":"c1cf433258c6"},
  {"n":"Đà Nẵng  ·  Mỹ Khê","x":36,"y":367,"w":134,"h":29,"c":"#ffffffff","r":14},
  {"x":48,"y":373,"w":110,"h":18,"c":"#103f43ff","t":"Đà Nẵng  ·  Mỹ Khê","z":12,"l":18,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Mỹ Khê · Đà Nẵng","x":222,"y":273,"w":36,"h":36,"c":"#ffffffff","b":"#006e69ff","bw":1,"r":18},
  {"n":"Lucide / map-pin · 0.468.0","x":229,"y":280,"w":22,"h":22,"c":"#344b52ff","icon":"MapPin"},
  {"x":22,"y":452,"w":208,"h":37,"c":"#103f43ff","t":"Có gì gần bạn?","z":29,"l":37,"sp":-0.87,"font":"BeVietnamPro_700Bold"},
  {"x":23,"y":509,"w":295,"h":66,"c":"#526b6aff","t":"Dùng vị trí để tìm buổi dọn biển gần nhất\nvà ghim đúng nơi bạn phát hiện rác.\nBạn vẫn có thể chọn vị trí bằng tay.","z":15,"l":22,"font":"BeVietnamPro_400Regular"},
  {"n":"Cho phép khi dùng ứng dụng","x":20,"y":677,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s11"},
  {"x":89.5,"y":693,"w":211,"h":22,"c":"#ffffffff","t":"Cho phép khi dùng ứng dụng","z":15,"l":22,"align":"CENTER","font":"BeVietnamPro_600SemiBold"},
  {"n":"Để sau","x":20,"y":750,"w":350,"h":46,"to":"s11"},
  {"x":171,"y":762,"w":48,"h":21,"c":"#006e69ff","t":"Để sau","z":14,"l":21,"align":"CENTER","font":"BeVietnamPro_600SemiBold"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#1c2e3133","r":99},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
];

export default function S08Screen() {
  return <DesignScreen id="S08" layers={layers} tone="dark" />;
}
