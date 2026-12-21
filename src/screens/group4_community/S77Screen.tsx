import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:7824 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S77 — Chi tiết huy hiệu","x":0,"y":0,"w":390,"h":844,"c":"#f7f4eeff"},
  {"n":"Mỹ Khê / 77","x":0,"y":0,"w":390,"h":844,"c":"#f1f6faff"},
  {"n":"Bờ biển · Pexels 10498907","x":0,"y":98,"w":390,"h":285,"image":"86f9de7db51c","gradient":[[0,"#04242c14"],[1,"#052632c7"]]},
  {"x":126,"y":59,"w":138,"h":24,"c":"#103f43ff","t":"Chi tiết huy hiệu","z":17,"l":24,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Hồ sơ","x":300,"y":50,"w":74,"h":44,"to":"s99"},
  {"x":334,"y":62,"w":37,"h":19,"c":"#006e69ff","t":"Hồ sơ","z":13,"l":19,"align":"RIGHT","font":"BeVietnamPro_700Bold"},
  {"n":"Mặt nạ ảnh","x":-0.581,"y":-15.899,"w":384.75,"h":384.75},
  {"n":"Vector","x":128.524,"y":112.774,"w":133.777,"h":165.097,"c":"#000000ff","vector":["M0 15.6079 C0 9.19536 5.34375 8.76786 9.8325 8.34036 L48.9487 4.49286 C57.3562 3.63786 65.4787 4.99161 73.3162 8.55411 C75.0262 4.84911 78.5887 2.85411 84.0037 2.56911 C88.7062 0.431611 92.7675 0.217861 96.1875 1.92786 L103.027 3.21036 C105.022 -0.0671393 107.944 -0.423389 111.791 2.14161 L118.845 2.56911 C126.397 -0.993389 130.744 -0.850889 131.884 2.99661 C132.169 5.70411 129.247 8.19786 123.12 10.4779 L96.8287 20.9516 L104.737 30.1429 C109.867 32.2804 113.715 32.7791 116.28 31.6391 C119.13 30.9266 121.695 31.7104 123.975 33.9904 C130.245 35.4154 133.095 38.0516 132.525 41.8991 C132.382 42.8966 130.957 43.3241 128.25 43.1816 L114.57 41.4716 C123.12 57.7166 126.397 75.4579 124.402 94.6954 C123.334 104.742 113.715 123.765 117.349 130.392 C124.83 141.079 137.869 154.759 132.525 164.164 C131.955 165.874 130.387 165.233 127.822 162.24 C121.837 161.67 116.85 160.032 112.86 157.324 L101.745 149.843 C93.765 152.978 87.1387 153.833 81.8662 152.408 C78.4462 151.695 74.955 152.194 71.3925 153.904 C69.3975 153.334 71.1075 149.914 76.5225 143.644 C79.8 140.509 88.5637 134.809 102.814 126.544 C106.875 108.162 98.5387 75.8854 73.3162 58.7854 L44.6737 39.7616 C41.6812 38.7641 37.905 38.1941 33.345 38.0516 C31.2075 37.7666 29.5687 36.6266 28.4287 34.6316 C10.9012 28.7891 1.425 22.4479 0 15.6079 Z"]},
  {"n":"Nguồn ảnh · Braw Paper Co. / Purple Leaf Collective","x":-0.581,"y":-15.899,"w":384.75,"h":384.75,"image":"dc57fca20201"},
  {"x":88,"y":302,"w":214,"h":35,"c":"#ffffffff","t":"Người bảo vệ biển","z":25,"l":35,"sp":-0.75,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"x":100,"y":348,"w":190,"h":20,"c":"#ffffffff","t":"Alex Nguyễn   ·   12/12/2026","z":14,"l":20,"align":"CENTER","font":"BeVietnamPro_500Medium"},
  {"n":"2 buổi dọn biển","x":20,"y":409,"w":350,"h":76,"to":"s93"},
  {"n":"Lucide / circle-check","x":21,"y":436,"w":22,"h":22,"c":"#176b65ff","icon":"CircleCheck"},
  {"x":57,"y":421,"w":114,"h":21,"c":"#103f43ff","t":"2 buổi dọn biển","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":446,"w":174,"h":19,"c":"#51696bff","t":"Được ban tổ chức xác nhận","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":351,"y":438,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":57,"y":484,"w":313,"h":1,"c":"#d8e3ddff"},
  {"n":"Hạng 4 tại Đà Nẵng","x":20,"y":492,"w":350,"h":76,"to":"s78"},
  {"n":"Lucide / trophy","x":21,"y":519,"w":22,"h":22,"c":"#344b52ff","icon":"Trophy"},
  {"x":57,"y":504,"w":146,"h":21,"c":"#103f43ff","t":"Hạng 4 tại Đà Nẵng","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":529,"w":185,"h":19,"c":"#51696bff","t":"Tháng 12   ·   12 kg đã thu gom","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":351,"y":521,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":57,"y":567,"w":313,"h":1,"c":"#d8e3ddff"},
  {"n":"Hiển thị trên hồ sơ","x":20,"y":575,"w":350,"h":76,"to":"s99"},
  {"n":"Lucide / medal","x":21,"y":602,"w":22,"h":22,"c":"#344b52ff","icon":"Medal"},
  {"x":57,"y":587,"w":134,"h":21,"c":"#103f43ff","t":"Hiển thị trên hồ sơ","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":612,"w":147,"h":19,"c":"#51696bff","t":"Xem danh hiệu của bạn","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":351,"y":604,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":57,"y":650,"w":313,"h":1,"c":"#d8e3ddff"},
  {"x":27.5,"y":689,"w":335,"h":1,"c":"#51696bff","t":"Mã chứng nhận   BG-DN-2026-0412","z":13,"l":19,"align":"CENTER","font":"BeVietnamPro_400Regular"},
  {"n":"Xem bảng xếp hạng","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s78"},
  {"x":121.5,"y":762,"w":147,"h":21,"c":"#ffffffff","t":"Xem bảng xếp hạng","z":15,"l":21,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / arrow-right","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"ArrowRight"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"BACK"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#1c2e31ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

export default function S77Screen() {
  return <DesignScreen id="S77" layers={layers} tone="light" />;
}
