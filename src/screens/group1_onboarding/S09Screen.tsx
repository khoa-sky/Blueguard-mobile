import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:3629 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S09 — Quyền máy ảnh & thư viện","x":0,"y":0,"w":390,"h":844,"c":"#f7f4eeff"},
  {"n":"Journal · S09","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"n":"Quay lại","x":19,"y":49,"w":44,"h":44,"c":"#ffffffff","b":"#d1e1d9ff","bw":1,"r":22,"to":"BACK"},
  {"n":"Icon / ChevronLeft","x":31,"y":61,"w":20,"h":20,"c":"#1c2e31ff","icon":"ChevronLeft"},
  {"x":118,"y":60,"w":154,"h":23,"c":"#103f43ff","t":"Camera và thư viện","z":16,"l":23,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Étapes","x":21,"y":110,"w":348,"h":4,"c":"#d1e1d9ff","r":2},
  {"n":"Surface","x":21,"y":110,"w":232,"h":4,"c":"#006e69ff","r":2},
  {"n":"Pexels / 10899678","x":20,"y":144,"w":350,"h":272,"image":"ee8b0b3b4c71","r":20},
  {"n":"Ảnh hiện trường","x":36,"y":367,"w":119,"h":29,"c":"#ffffffff","r":14},
  {"x":48,"y":373,"w":95,"h":18,"c":"#103f43ff","t":"Ảnh hiện trường","z":12,"l":18,"font":"BeVietnamPro_700Bold"},
  {"x":22,"y":452,"w":215,"h":37,"c":"#103f43ff","t":"Ghi lại điểm rác","z":29,"l":37,"sp":-0.87,"font":"BeVietnamPro_700Bold"},
  {"x":23,"y":509,"w":292,"h":66,"c":"#526b6aff","t":"Chụp ảnh tại chỗ hoặc chọn ảnh có sẵn.\nBLUEGUARD chỉ nhận những ảnh bạn\nchọn gửi kèm báo cáo.","z":15,"l":22,"font":"BeVietnamPro_400Regular"},
  {"n":"Cho phép chụp và chọn ảnh","x":20,"y":677,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s10"},
  {"x":92,"y":693,"w":206,"h":22,"c":"#ffffffff","t":"Cho phép chụp và chọn ảnh","z":15,"l":22,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Để sau","x":20,"y":750,"w":350,"h":46,"to":"s10"},
  {"x":171,"y":762,"w":48,"h":21,"c":"#006e69ff","t":"Để sau","z":14,"l":21,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#1c2e3133","r":99},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
];

export default function S09Screen() {
  return <DesignScreen id="S09" layers={layers} tone="dark" />;
}
