import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:8452 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S92 — Chi tiết báo cáo của tôi","x":0,"y":0,"w":390,"h":844,"c":"#f7f4eeff"},
  {"n":"Mỹ Khê / 92","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"x":127,"y":59,"w":136,"h":24,"c":"#103f43ff","t":"Báo cáo của tôi","z":17,"l":24,"font":"BeVietnamPro_700Bold"},
  {"x":323,"y":62,"w":46,"h":18,"c":"#006e69ff","t":"Bản đồ","z":13,"l":18,"to":"s33","font":"BeVietnamPro_700Bold"},
  {"n":"Photo / map","x":16,"y":108,"w":358,"h":222,"image":"c1cf433258c6","r":21,"to":"s33"},
  {"n":"Mở bản đồ  ↗","x":32,"y":285,"w":96,"h":26,"c":"#ffffffff","r":13},
  {"x":43,"y":290,"w":74,"h":15,"c":"#103f43ff","t":"Mở bản đồ  ↗","z":11,"l":15,"font":"BeVietnamPro_700Bold"},
  {"x":21,"y":354,"w":112,"h":32,"c":"#103f43ff","t":"3 báo cáo","z":23,"l":32,"sp":-0.69,"font":"BeVietnamPro_700Bold"},
  {"x":244,"y":362,"w":125,"h":18,"c":"#51696bff","t":"2 điểm đã xác minh","z":13,"l":18,"font":"BeVietnamPro_500Medium"},
  {"n":"Biển Mỹ Khê","x":20,"y":402,"w":350,"h":98,"to":"s48"},
  {"n":"Photo / trash · Dexter Fernandes · Pexels 2635064","x":20,"y":407,"w":77,"h":79,"image":"04e34e1a2a9a","r":13},
  {"x":112,"y":405,"w":91,"h":21,"c":"#103f43ff","t":"Biển Mỹ Khê","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":112,"y":429,"w":159,"h":17,"c":"#51696bff","t":"BG-001  ·  12/12  ·  Rác nhựa","z":12,"l":17,"font":"BeVietnamPro_400Regular"},
  {"n":"Đã tiếp nhận","x":112,"y":453,"w":92,"h":26,"c":"#fae8c9ff","r":13},
  {"x":123,"y":458,"w":70,"h":15,"c":"#855020ff","t":"Đã tiếp nhận","z":11,"l":15,"font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / chevron-right · 0.468.0","x":352,"y":438,"w":16,"h":16,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":112,"y":496,"w":256,"h":1,"c":"#d7e4deff"},
  {"n":"Đường Võ Nguyên Giáp","x":20,"y":506,"w":350,"h":98,"to":"s47"},
  {"n":"Photo / rock · Nhi Tran · Pexels 19852482","x":20,"y":511,"w":77,"h":79,"image":"9f74c1e5640f","r":13},
  {"x":112,"y":509,"w":172,"h":21,"c":"#103f43ff","t":"Đường Võ Nguyên Giáp","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":112,"y":533,"w":155,"h":17,"c":"#51696bff","t":"BG-002  ·  05/12  ·  Lưới cá","z":12,"l":17,"font":"BeVietnamPro_400Regular"},
  {"n":"Đã xác minh","x":112,"y":557,"w":90,"h":26,"c":"#cdede2ff","r":13},
  {"x":123,"y":562,"w":68,"h":15,"c":"#103f43ff","t":"Đã xác minh","z":11,"l":15,"font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / chevron-right · 0.468.0","x":352,"y":542,"w":16,"h":16,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":112,"y":600,"w":256,"h":1,"c":"#d7e4deff"},
  {"n":"Lối xuống biển số 4","x":20,"y":610,"w":350,"h":98,"to":"s49"},
  {"n":"Photo / beach · Pham Huynh Tuan Vy · Pexels 38190183","x":20,"y":615,"w":77,"h":79,"image":"641c5f33c9fb","r":13},
  {"x":112,"y":613,"w":144,"h":21,"c":"#103f43ff","t":"Lối xuống biển số 4","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":112,"y":637,"w":170,"h":17,"c":"#51696bff","t":"BG-003  ·  28/11  ·  4,5 kg xốp","z":12,"l":17,"font":"BeVietnamPro_400Regular"},
  {"n":"Đã dọn sạch","x":112,"y":661,"w":91,"h":26,"c":"#dbefe0ff","r":13},
  {"x":123,"y":666,"w":69,"h":15,"c":"#266349ff","t":"Đã dọn sạch","z":11,"l":15,"font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / chevron-right · 0.468.0","x":352,"y":646,"w":16,"h":16,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Tạo báo cáo mới","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s36"},
  {"x":132.5,"y":762,"w":125,"h":21,"c":"#ffffffff","t":"Tạo báo cáo mới","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / plus · 0.468.0","x":328,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"Plus"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"BACK"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#1c2e31ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

export default function S92Screen() {
  return <DesignScreen id="S92" layers={layers} tone="dark" />;
}
