import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:3749 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S14 — Tùy chọn trợ năng","x":0,"y":0,"w":390,"h":844,"c":"#f7f4eeff"},
  {"n":"Journal · S14","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"n":"Quay lại","x":19,"y":49,"w":44,"h":44,"c":"#ffffffff","b":"#d1e1d9ff","bw":1,"r":22},
  {"n":"Icon / ChevronLeft","x":31,"y":61,"w":20,"h":20,"c":"#1c2e31ff","icon":"ChevronLeft"},
  {"x":125,"y":60,"w":140,"h":23,"c":"#103f43ff","t":"Trợ năng","z":16,"l":23,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"x":319,"y":60,"w":49,"h":21,"c":"#006e69ff","t":"Bỏ qua","z":14,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":22,"y":119,"w":207,"h":37,"c":"#103f43ff","t":"Hiển thị dễ đọc","z":29,"l":37,"sp":-0.87,"font":"BeVietnamPro_700Bold"},
  {"x":23,"y":174,"w":292,"h":22,"c":"#526b6aff","t":"Chọn cách xem phù hợp khi ở ngoài trời.","z":15,"l":22,"font":"BeVietnamPro_400Regular"},
  {"n":"Bản xem trước","x":20,"y":229,"w":350,"h":157,"c":"#103f43ff","r":19,"bg":"4084:102"},
  {"x":38,"y":248,"w":69,"h":16,"c":"#ffffffff","t":"XEM TRƯỚC","z":11,"l":16,"font":"BeVietnamPro_700Bold","bg":"4084:103"},
  {"x":38,"y":281,"w":310,"h":30,"c":"#ffffffff","t":"Dọn biển Mỹ Khê","z":24,"l":30,"sp":-0.72,"font":"BeVietnamPro_700Bold","bg":"4084:103","sizeVar":"4084:91"},
  {"x":38,"y":334,"w":310,"h":21,"c":"#ffffffff","t":"21/12  ·  07:30  ·  Chòi cứu hộ số 2","z":14,"l":21,"font":"BeVietnamPro_500Medium","sp":0,"bg":"4084:103","align":"LEFT","sizeVar":"4084:93"},
  {"x":22,"y":413,"w":96,"h":22,"c":"#103f43ff","t":"Cỡ chữ","z":15,"l":22,"font":"BeVietnamPro_700Bold"},
  {"x":177,"y":413,"w":190,"h":24,"c":"#006e69ff","t":"Chuẩn  ·  100%","z":14,"l":21,"align":"RIGHT","font":"BeVietnamPro_600SemiBold","sp":0,"bind":"4084:95"},
  {"n":"Surface","x":59,"y":480,"w":270,"h":1,"c":"#d1e1d9ff"},
  {"x":24,"y":468,"w":11,"h":21,"c":"#103f43ff","t":"A","z":14,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":348,"y":461,"w":18,"h":29,"c":"#103f43ff","t":"A","z":23,"l":29,"sp":-0.69,"font":"BeVietnamPro_700Bold"},
  {"n":"Surface","x":58,"y":478,"w":139,"h":4,"c":"#006e69ff","r":2,"widthVar":"4084:97"},
  {"n":"Surface","x":184,"y":469,"w":23,"h":23,"c":"#006e69ff","r":12,"visible":"4084:88"},
  {"n":"Lucide / waves · 0.468.0","x":22,"y":550,"w":22,"h":22,"c":"#344b52ff","icon":"Waves"},
  {"x":59,"y":537,"w":150,"h":22,"c":"#103f43ff","t":"Tăng độ tương phản","z":15,"l":22,"font":"BeVietnamPro_700Bold"},
  {"x":59,"y":562,"w":165,"h":19,"c":"#526b6aff","t":"Giúp chữ rõ hơn dưới nắng","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Interrupteur","x":319,"y":546,"w":47,"h":28,"c":"#006e69ff","r":14,"bg":"4084:106"},
  {"n":"Surface","x":341,"y":549,"w":22,"h":22,"c":"#ffffffff","r":11,"visible":"4084:99"},
  {"n":"Surface","x":59,"y":600,"w":309,"h":1,"c":"#d1e1d9ff"},
  {"n":"Lucide / shield-check · 0.468.0","x":22,"y":634,"w":22,"h":22,"c":"#344b52ff","icon":"ShieldCheck"},
  {"x":59,"y":621,"w":139,"h":22,"c":"#103f43ff","t":"Giảm chuyển động","z":15,"l":22,"font":"BeVietnamPro_700Bold"},
  {"x":59,"y":646,"w":191,"h":19,"c":"#526b6aff","t":"Hạn chế hiệu ứng chuyển cảnh","z":13,"l":19,"font":"BeVietnamPro_400Regular"},
  {"n":"Interrupteur","x":319,"y":630,"w":47,"h":28,"c":"#a8b9b4ff","r":14,"bg":"4084:110"},
  {"n":"Surface","x":322,"y":633,"w":22,"h":22,"c":"#ffffffff","r":11,"visible":"4084:108"},
  {"n":"Surface","x":59,"y":684,"w":309,"h":1,"c":"#d1e1d9ff"},
  {"n":"Tiếp tục","x":20,"y":745,"w":350,"h":54,"c":"#103f43ff","r":16},
  {"x":164,"y":761,"w":62,"h":22,"c":"#ffffffff","t":"Tiếp tục","z":15,"l":22,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#1c2e3133","r":99},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Surface","x":58,"y":469,"w":23,"h":23,"visible":"4084:86","c":"#006e69ff","r":12},
  {"n":"Surface","x":306,"y":469,"w":23,"h":23,"visible":"4084:89","c":"#006e69ff","r":12},
  {"n":"Surface","x":322,"y":549,"w":22,"h":22,"visible":"4084:104","c":"#ffffffff","r":11},
  {"n":"Surface","x":341,"y":633,"w":22,"h":22,"visible":"4084:100","c":"#ffffffff","r":11},
];

export default function S14Screen() {
  return <DesignScreen id="S14" layers={layers} tone="dark" />;
}
