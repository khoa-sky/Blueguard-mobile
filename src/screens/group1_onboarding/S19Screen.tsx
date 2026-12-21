import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:3962 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S19 — Sẵn sàng bảo vệ đại dương","x":0,"y":0,"w":390,"h":844,"c":"#244a50ff"},
  {"n":"Journal · S19","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"n":"Pexels / 26571269 · sunset","x":0,"y":0,"w":390,"h":844,"image":"2905bced2cab"},
  {"n":"Surface","x":0,"y":0,"w":390,"h":844,"gradient":[[0,"#0028304d"],[1,"#00272de0"]]},
  {"x":143,"y":69,"w":104,"h":22,"c":"#ffffffff","t":"BLUEGUARD","z":15,"l":22,"sp":0.75,"align":"CENTER","font":"BeVietnamPro_800ExtraBold"},
  {"x":22,"y":437,"w":185,"h":49,"c":"#ffffffff","t":"Hẹn bạn ở","z":39,"l":49,"sp":-1.17,"font":"BeVietnamPro_700Bold"},
  {"x":21,"y":487,"w":163,"h":59,"c":"#ffffffff","t":"Mỹ Khê.","z":47,"l":59,"sp":-1.41,"font":"Lora_400Regular_Italic"},
  {"x":23,"y":575,"w":287,"h":44,"c":"#ffffffff","t":"Xem những điểm rác gần bờ hoặc chọn\nmột buổi dọn biển cùng cộng đồng.","z":15,"l":22,"font":"BeVietnamPro_500Medium"},
  {"n":"Chọn hoạt động đầu tiên","x":20,"y":682,"w":350,"h":54,"c":"#ffffffff","r":16,"to":"s20"},
  {"x":102.5,"y":698,"w":185,"h":22,"c":"#103f43ff","t":"Chọn hoạt động đầu tiên","z":15,"l":22,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Xem lại thiết lập","x":20,"y":752,"w":350,"h":46,"to":"s18"},
  {"x":138,"y":764,"w":114,"h":21,"c":"#ffffffff","t":"Xem lại thiết lập","z":14,"l":21,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#ffffff73","r":99},
];

export default function S19Screen() {
  return <DesignScreen id="S19" layers={layers} tone="light" />;
}
