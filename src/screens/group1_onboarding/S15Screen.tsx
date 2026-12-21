import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:3799 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S15 — Nguyên tắc cộng đồng","x":0,"y":0,"w":390,"h":844,"c":"#f7f4eeff"},
  {"n":"Journal · S15","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"n":"Quay lại","x":19,"y":49,"w":44,"h":44,"c":"#ffffffff","b":"#d1e1d9ff","bw":1,"r":22,"to":"BACK"},
  {"n":"Icon / ChevronLeft","x":31,"y":61,"w":20,"h":20,"c":"#1c2e31ff","icon":"ChevronLeft"},
  {"x":151,"y":60,"w":88,"h":23,"c":"#103f43ff","t":"Cộng đồng","z":16,"l":23,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"x":22,"y":119,"w":261,"h":37,"c":"#103f43ff","t":"Cùng giữ biển sạch","z":29,"l":37,"sp":-0.87,"font":"BeVietnamPro_700Bold"},
  {"x":23,"y":172,"w":300,"h":22,"c":"#526b6aff","t":"Ba nguyên tắc khi tham gia BLUEGUARD.","z":15,"l":22,"font":"BeVietnamPro_400Regular"},
  {"n":"Pexels / 9037603","x":20,"y":222,"w":350,"h":150,"image":"8b21de5936e8","r":18},
  {"x":22,"y":404,"w":20,"h":31,"c":"#006e69ff","t":"01","z":21,"l":31,"font":"Lora_400Regular_Italic"},
  {"x":68,"y":407,"w":208,"h":23,"c":"#103f43ff","t":"Ghi nhận đúng hiện trường","z":16,"l":23,"font":"BeVietnamPro_700Bold"},
  {"x":68,"y":436,"w":258,"h":19,"c":"#526b6aff","t":"Gửi ảnh thật, đúng thời gian và địa điểm.","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Surface","x":68,"y":472,"w":300,"h":1,"c":"#d1e1d9ff"},
  {"x":22,"y":490,"w":24,"h":31,"c":"#006e69ff","t":"02","z":21,"l":31,"font":"Lora_400Regular_Italic"},
  {"x":68,"y":493,"w":228,"h":23,"c":"#103f43ff","t":"Giữ khoảng cách với sinh vật","z":16,"l":23,"font":"BeVietnamPro_700Bold"},
  {"x":68,"y":522,"w":236,"h":19,"c":"#526b6aff","t":"Không chạm vào rùa biển hay san hô.","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Surface","x":68,"y":558,"w":300,"h":1,"c":"#d1e1d9ff"},
  {"x":22,"y":576,"w":24,"h":31,"c":"#006e69ff","t":"03","z":21,"l":31,"font":"Lora_400Regular_Italic"},
  {"x":68,"y":579,"w":242,"h":23,"c":"#103f43ff","t":"Tôn trọng người cùng tham gia","z":16,"l":23,"font":"BeVietnamPro_700Bold"},
  {"x":68,"y":608,"w":249,"h":19,"c":"#526b6aff","t":"Lắng nghe hướng dẫn của đội dọn biển.","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Sélection","x":21,"y":686,"w":25,"h":25,"c":"#ffffffff","r":12.5},
  {"n":"Lucide / check · 0.468.0","x":25,"y":690,"w":17,"h":17,"c":"#176b65ff","icon":"Check"},
  {"x":56,"y":687,"w":233,"h":21,"c":"#103f43ff","t":"Tôi đồng ý với quy tắc cộng đồng.","z":14,"l":21,"font":"BeVietnamPro_500Medium"},
  {"n":"Đồng ý và tiếp tục","x":20,"y":745,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s16"},
  {"x":127,"y":761,"w":136,"h":22,"c":"#ffffffff","t":"Đồng ý và tiếp tục","z":15,"l":22,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#1c2e3133","r":99},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
];

export default function S15Screen() {
  return <DesignScreen id="S15" layers={layers} tone="dark" />;
}
