import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:8907 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"Mỹ Khê / 98","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"x":122.5,"y":59,"w":145,"h":24,"c":"#103f43ff","t":"Chia sẻ tác động","z":17,"l":24,"font":"BeVietnamPro_700Bold"},
  {"n":"Photo / foam · Marina Zvada · Pexels 39337597","x":19,"y":111,"w":352,"h":440,"r":18,"image":"0bf62e100bfa"},
  {"n":"Detail","x":19,"y":111,"w":352,"h":440,"gradient":[[0,"#002d345c"],[1,"#00262cc2"]],"r":18},
  {"x":94,"y":133,"w":85,"h":18,"c":"#ffffffff","t":"BLUEGUARD","z":13,"l":18,"font":"BeVietnamPro_800ExtraBold"},
  {"x":189,"y":135,"w":160,"h":15,"c":"#ffffffff","t":"QUÝ IV   /   2026","z":11,"l":15,"font":"BeVietnamPro_600SemiBold","sp":0,"bind":"4066:34","align":"RIGHT"},
  {"x":38,"y":336,"w":105,"h":44,"c":"#ffffffff","t":"Mỹ Khê","z":32,"l":44,"sp":-0.96,"font":"Lora_400Regular_Italic"},
  {"x":34,"y":375,"w":310,"h":90,"c":"#ffffffff","t":"12 kg","z":66,"l":90,"sp":-1.98,"font":"BeVietnamPro_800ExtraBold","bind":"4066:37","align":"LEFT"},
  {"x":40,"y":467,"w":230,"h":22,"c":"#ffffffff","t":"rác đã được đưa khỏi bờ biển","z":16,"l":22,"font":"BeVietnamPro_500Medium"},
  {"n":"Detail","x":40,"y":508,"w":310,"h":1,"c":"#ffffffff","a":0.5},
  {"x":40,"y":519,"w":75,"h":17,"c":"#ffffffff","t":"Alex Nguyễn","z":12,"l":17,"font":"BeVietnamPro_600SemiBold"},
  {"x":297,"y":520,"w":53,"h":15,"c":"#ffffffff","t":"ĐÀ NẴNG","z":11,"l":15,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Lucide / waves · 0.468.0","x":50.5,"y":131.175,"w":24,"h":24,"c":"#ffffffff","icon":"Waves"},
  {"x":22,"y":584,"w":75,"h":22,"c":"#103f43ff","t":"Thời gian","z":16,"l":22,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Kỳ chia sẻ","x":20,"y":621,"w":350,"h":48,"c":"#e5ece6ff","r":15},
  {"n":"Tháng 12","x":24,"y":625,"w":114,"h":40,"r":12,"bg":"4066:40"},
  {"x":33,"y":636,"w":96,"h":18,"c":"#103f43ff","t":"Tháng 12","z":13,"l":18,"font":"BeVietnamPro_600SemiBold","bg":"4066:49","align":"CENTER"},
  {"n":"Quý 4/2026","x":138,"y":625,"w":114,"h":40,"c":"#103f43ff","r":12,"bg":"4066:43"},
  {"x":147,"y":636,"w":96,"h":18,"c":"#ffffffff","t":"Quý 4/2026","z":13,"l":18,"font":"BeVietnamPro_600SemiBold","bg":"4066:51","align":"CENTER"},
  {"n":"Cả năm","x":252,"y":625,"w":114,"h":40,"r":12,"bg":"4066:46"},
  {"x":261,"y":636,"w":96,"h":18,"c":"#103f43ff","t":"Cả năm","z":13,"l":18,"font":"BeVietnamPro_600SemiBold","bg":"4066:54","align":"CENTER"},
  {"x":71.5,"y":693,"w":247,"h":18,"c":"#51696bff","t":"Thẻ chỉ hiển thị tên và kết quả thu gom.","z":13,"l":18,"font":"BeVietnamPro_400Regular"},
  {"n":"Chia sẻ","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16},
  {"x":167,"y":762,"w":56,"h":21,"c":"#ffffffff","t":"Chia sẻ","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Lucide / share · 0.468.0","x":328,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"Share"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#344b52ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

export default function S98Screen() {
  return <DesignScreen id="S98" layers={layers} tone="dark" />;
}
