import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 7:321 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"Journal · S12","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"n":"Quay lại","x":19,"y":49,"w":44,"h":44,"c":"#ffffffff","b":"#d1e1d9ff","bw":1,"r":22,"to":"BACK"},
  {"n":"Icon / ChevronLeft","x":31,"y":61,"w":20,"h":20,"c":"#344b52ff","icon":"ChevronLeft"},
  {"x":128.5,"y":60,"w":133,"h":23,"c":"#103f43ff","t":"Bãi biển của bạn","z":16,"l":23,"align":"CENTER","font":"BeVietnamPro_600SemiBold"},
  {"n":"Đà Nẵng · Bản đồ gốc","x":0,"y":108,"w":390,"h":316,"image":"c1cf433258c6"},
  {"n":"Đà Nẵng","x":20,"y":131,"w":76,"h":29,"c":"#ffffffff","r":14},
  {"x":32,"y":137,"w":52,"h":18,"c":"#103f43ff","t":"Đà Nẵng","z":12,"l":18,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Mỹ Khê · Đà Nẵng","x":223,"y":263,"w":36,"h":36,"c":"#ffffffff","b":"#006e69ff","bw":1,"r":18},
  {"n":"Lucide / map-pin · 0.468.0","x":230,"y":270,"w":22,"h":22,"c":"#344b52ff","icon":"MapPin"},
  {"n":"Pexels / 6875504 · coast","x":20,"y":454,"w":350,"h":136,"r":18,"image":"d9e74754c65f"},
  {"x":22,"y":611,"w":219,"h":37,"c":"#103f43ff","t":"Bãi biển Mỹ Khê","z":29,"l":37,"sp":-0.87,"font":"BeVietnamPro_700Bold"},
  {"x":23,"y":659,"w":275,"h":22,"c":"#526b6aff","t":"Theo dõi điểm rác và lịch dọn tại đây.","z":15,"l":22,"font":"BeVietnamPro_400Regular"},
  {"n":"Chọn Mỹ Khê","x":20,"y":745,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s16"},
  {"x":146.5,"y":761,"w":97,"h":22,"c":"#ffffffff","t":"Chọn Mỹ Khê","z":15,"l":22,"align":"CENTER","font":"BeVietnamPro_600SemiBold"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#1c2e3133","r":99},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
];

export default function S12Screen() {
  return <DesignScreen id="S12" layers={layers} tone="dark" />;
}
