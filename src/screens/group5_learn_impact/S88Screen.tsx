import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:8270 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S88 — Bài học đã lưu","x":0,"y":0,"w":390,"h":844,"c":"#f7f4eeff"},
  {"n":"Mỹ Khê / 88","x":0,"y":0,"w":390,"h":844,"c":"#f1f6faff"},
  {"x":134,"y":59,"w":122,"h":24,"c":"#103f43ff","t":"Bài học đã lưu","z":17,"l":24,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"x":20,"y":114,"w":202,"h":37,"c":"#103f43ff","t":"Tủ sách của bạn","z":26,"l":37,"sp":-0.78,"font":"BeVietnamPro_700Bold"},
  {"x":22,"y":159,"w":346,"h":1,"c":"#51696bff","t":"3 nội dung có thể đọc khi ngoại tuyến.","z":14,"l":20,"font":"BeVietnamPro_400Regular"},
  {"n":"Pexels / 13010781","x":16,"y":207,"w":358,"h":182,"image":"f0f95054c5c4","r":22,"to":"s83"},
  {"n":"Detail","x":16,"y":207,"w":358,"h":182,"gradient":[[0,"#001f2408"],[0.5,"#001f243b"],[1,"#001f24f0"]]},
  {"n":"Đang đọc","x":33,"y":223,"w":83,"h":28,"c":"#ffffffff","r":14},
  {"x":45,"y":228,"w":59,"h":17,"c":"#103f43ff","t":"Đang đọc","z":12,"l":17,"font":"BeVietnamPro_700Bold"},
  {"x":33,"y":309,"w":213,"h":31,"c":"#ffffffff","t":"Sự sống ở rạn san hô","z":22,"l":31,"sp":-0.66,"font":"BeVietnamPro_700Bold"},
  {"x":34,"y":347,"w":167,"h":19,"c":"#ffffffff","t":"Đã đọc 75%   ·   Còn 1 phút","z":13,"l":19,"font":"BeVietnamPro_500Medium"},
  {"n":"Detail","x":33,"y":374,"w":324,"h":7,"c":"#d0e2dbff","r":4},
  {"n":"Detail","x":33,"y":374,"w":243,"h":7,"c":"#ffaf87ff","r":4},
  {"x":20,"y":427,"w":82,"h":27,"c":"#103f43ff","t":"Đọc tiếp","z":19,"l":27,"font":"BeVietnamPro_700Bold"},
  {"n":"Lặn ngắm san hô an toàn","x":20,"y":480,"w":350,"h":95,"to":"s84"},
  {"n":"Pexels / 13085897","x":20,"y":488,"w":80,"h":79,"image":"68cf9a6488d0","r":12},
  {"x":114,"y":502.5,"w":186,"h":21,"c":"#103f43ff","t":"Lặn ngắm san hô an toàn","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":114,"y":530.5,"w":144,"h":17,"c":"#51696bff","t":"Hướng dẫn   ·   Phần 2 / 3","z":12,"l":17,"font":"BeVietnamPro_500Medium"},
  {"n":"Lucide / chevron-right","x":352,"y":518.5,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":20,"y":587,"w":350,"h":1,"c":"#d8e3ddff"},
  {"n":"Cẩm nang đại dương","x":20,"y":602,"w":350,"h":95,"to":"s81"},
  {"n":"Pexels / 4777690","x":20,"y":610,"w":80,"h":79,"image":"1d2a477f764c","r":12},
  {"x":114,"y":624.5,"w":155,"h":21,"c":"#103f43ff","t":"Cẩm nang đại dương","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":114,"y":652.5,"w":129,"h":17,"c":"#51696bff","t":"Bộ sưu tập và bài đọc","z":12,"l":17,"font":"BeVietnamPro_500Medium"},
  {"n":"Lucide / chevron-right","x":352,"y":640.5,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Tiếp tục đọc","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s83"},
  {"x":147.5,"y":762,"w":95,"h":21,"c":"#ffffffff","t":"Tiếp tục đọc","z":15,"l":21,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / arrow-right","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"ArrowRight"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"BACK"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#1c2e31ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

export default function S88Screen() {
  return <DesignScreen id="S88" layers={layers} tone="dark" />;
}
