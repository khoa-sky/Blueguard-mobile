import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 8:532 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"Journal · S20","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"n":"Quay lại","x":19,"y":49,"w":44,"h":44,"c":"#ffffffff","b":"#d1e1d9ff","bw":1,"r":22,"to":"BACK"},
  {"n":"Icon / ChevronLeft","x":31,"y":61,"w":20,"h":20,"c":"#344b52ff","icon":"ChevronLeft"},
  {"x":22,"y":120,"w":226,"h":74,"c":"#103f43ff","t":"Bạn muốn làm gì\nhôm nay?","z":29,"l":37,"sp":-0.87,"font":"BeVietnamPro_700Bold"},
  {"x":23,"y":210,"w":240,"h":22,"c":"#526b6aff","t":"Chọn một hoạt động để bắt đầu.","z":15,"l":22,"font":"BeVietnamPro_400Regular"},
  {"n":"Pexels / 18674211","x":20,"y":268,"w":350,"h":210,"r":19,"to":"s36","image":"7e641c706703"},
  {"n":"Surface","x":20,"y":268,"w":350,"h":210,"gradient":[[0,"#00283008"],[1,"#00272de3"]],"r":19},
  {"n":"Bắt đầu tại đây","x":35,"y":284,"w":117,"h":29,"c":"#ffffffff","r":14},
  {"x":47,"y":290,"w":93,"h":18,"c":"#103f43ff","t":"Bắt đầu tại đây","z":12,"l":18,"font":"BeVietnamPro_600SemiBold"},
  {"x":36,"y":399,"w":147,"h":29,"c":"#ffffffff","t":"Báo điểm rác","z":23,"l":29,"sp":-0.69,"font":"BeVietnamPro_700Bold"},
  {"x":37,"y":437,"w":169,"h":21,"c":"#ffffffff","t":"Chụp ảnh và ghi lại vị trí.","z":14,"l":21,"font":"BeVietnamPro_500Medium"},
  {"n":"Tham gia dọn biển","x":20,"y":507,"w":350,"h":87,"to":"s61"},
  {"n":"Pexels / 9034660 · cleanup","x":20,"y":507,"w":81,"h":80,"r":14,"image":"2cb734bd5a7a"},
  {"x":118,"y":520,"w":147,"h":23,"c":"#103f43ff","t":"Tham gia dọn biển","z":16,"l":23,"font":"BeVietnamPro_600SemiBold"},
  {"x":118,"y":550,"w":147,"h":19,"c":"#526b6aff","t":"Tìm chiến dịch gần bạn","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right · 0.468.0","x":351,"y":538,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Khám phá đại dương","x":20,"y":606,"w":350,"h":87,"to":"s81"},
  {"n":"Pexels / 13085897 · fish","x":20,"y":606,"w":81,"h":80,"r":14,"image":"68cf9a6488d0"},
  {"x":118,"y":619,"w":165,"h":23,"c":"#103f43ff","t":"Khám phá đại dương","z":16,"l":23,"font":"BeVietnamPro_600SemiBold"},
  {"x":118,"y":649,"w":136,"h":19,"c":"#526b6aff","t":"Tìm hiểu sinh vật biển","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right · 0.468.0","x":351,"y":637,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Vào trang chủ","x":20,"y":745,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s21"},
  {"x":142.5,"y":761,"w":105,"h":22,"c":"#ffffffff","t":"Vào trang chủ","z":15,"l":22,"align":"CENTER","font":"BeVietnamPro_600SemiBold"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#1c2e3133","r":99},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
];

export default function S20Screen() {
  return <DesignScreen id="S20" layers={layers} tone="dark" />;
}
