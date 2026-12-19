import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 19:839 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"Mỹ Khê / 37","x":0,"y":0,"w":390,"h":844,"c":"#111618ff"},
  {"x":112.5,"y":59,"w":165,"h":24,"c":"#ffffffff","t":"Mỹ Khê  ·  GPS ±4 m","z":17,"l":24,"align":"CENTER","sp":-0.102,"font":"BeVietnamPro_700Bold"},
  {"n":"Pexels · Ron Lach / 9034663","x":0,"y":106,"w":390,"h":500,"image":"059d9ac1b100"},
  {"n":"Divider","x":0,"y":106,"w":390,"h":500,"gradient":[[0,"#00283208"],[1,"#0028328f"]]},
  {"n":"1 / 5   ·   Ảnh hiện trường","x":19,"y":123,"w":160,"h":27,"c":"#f9f8f2ff","r":14},
  {"x":30,"y":128,"w":138,"h":17,"c":"#103f43ff","t":"1 / 5   ·   Ảnh hiện trường","z":12,"l":17,"sp":-0.072,"font":"BeVietnamPro_600SemiBold"},
  {"x":22,"y":556,"w":220,"h":21,"c":"#ffffffff","t":"Giữ điểm rác trong khung hình","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Chụp ảnh","x":155,"y":634,"w":80,"h":80,"b":"#ffffffff","bw":3,"r":40,"to":"s38"},
  {"n":"Divider","x":162,"y":641,"w":66,"h":66,"c":"#ffffffff","r":33},
  {"n":"Pexels · A R T / 34765804","x":25,"y":645,"w":56,"h":56,"r":11,"to":"s38","image":"b7ac8f19c355"},
  {"n":"Dùng ảnh","x":277,"y":649,"w":96,"h":47,"c":"#ffffffff","r":24,"to":"s38"},
  {"x":294.5,"y":663,"w":61,"h":18,"c":"#103f43ff","t":"Dùng ảnh","z":13,"l":18,"align":"CENTER","sp":-0.078,"font":"BeVietnamPro_600SemiBold"},
  {"x":124.5,"y":754,"w":141,"h":20,"c":"#ffffffff","t":"Chọn ảnh từ thư viện","z":14,"l":20,"align":"CENTER","sp":-0.084,"to":"s38","font":"BeVietnamPro_600SemiBold"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#fffffff0","r":999,"to":"BACK"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#344b52ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#ffffff73","r":99},
];

export default function S37Screen() {
  return <DesignScreen id="S37" layers={layers} tone="light" />;
}
