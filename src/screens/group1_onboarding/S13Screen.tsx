import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:3723 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S13 — Thông tin hồ sơ cơ bản","x":0,"y":0,"w":390,"h":844,"c":"#f7f4eeff"},
  {"n":"Journal · S13","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"n":"Quay lại","x":19,"y":49,"w":44,"h":44,"c":"#ffffffff","b":"#d1e1d9ff","bw":1,"r":22},
  {"n":"Icon / ChevronLeft","x":31,"y":61,"w":20,"h":20,"c":"#1c2e31ff","icon":"ChevronLeft"},
  {"x":172.5,"y":60,"w":45,"h":23,"c":"#103f43ff","t":"Hồ sơ","z":16,"l":23,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Bỏ qua","x":287,"y":48,"w":87,"h":44},
  {"x":319,"y":60,"w":49,"h":21,"c":"#006e69ff","t":"Bỏ qua","z":14,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":22,"y":120,"w":222,"h":37,"c":"#103f43ff","t":"Một chút về bạn","z":29,"l":37,"sp":-0.87,"font":"BeVietnamPro_700Bold"},
  {"n":"Pexels / 28942228 · avatar","x":22,"y":196,"w":94,"h":94,"image":"9ec69295932f","r":47},
  {"x":138,"y":211,"w":106,"h":25,"c":"#103f43ff","t":"Ảnh đại diện","z":17,"l":25,"font":"BeVietnamPro_700Bold"},
  {"x":138,"y":245,"w":101,"h":21,"c":"#006e69ff","t":"Ảnh hồ sơ mẫu","z":14,"l":21,"font":"BeVietnamPro_600SemiBold","sp":0,"align":"LEFT"},
  {"x":22,"y":334,"w":80,"h":21,"c":"#103f43ff","t":"Tên hiển thị","z":14,"l":21,"font":"BeVietnamPro_700Bold"},
  {"n":"Tên hiển thị","x":20,"y":363,"w":350,"h":56,"c":"#ffffffff","b":"#d1e1d9ff","bw":1,"r":13},
  {"x":36,"y":379,"w":92,"h":22,"c":"#526b6aff","t":"Alex Nguyễn","z":15,"l":22,"font":"BeVietnamPro_500Medium","input":true},
  {"x":22,"y":446,"w":233,"h":21,"c":"#103f43ff","t":"Giới thiệu ngắn  ·  Không bắt buộc","z":14,"l":21,"font":"BeVietnamPro_700Bold"},
  {"n":"Giới thiệu ngắn  ·  Không bắt buộc","x":20,"y":475,"w":350,"h":105,"c":"#ffffffff","b":"#d1e1d9ff","bw":1,"r":13},
  {"x":36,"y":491,"w":267,"h":44,"c":"#526b6aff","t":"Mình hay chạy bộ ở Mỹ Khê và\ndọn biển cùng bạn bè vào cuối tuần.","z":15,"l":22,"font":"BeVietnamPro_500Medium","input":true},
  {"n":"Surface","x":22,"y":615,"w":346,"h":1,"c":"#d1e1d9ff"},
  {"n":"Lucide / shield-check · 0.468.0","x":23,"y":645,"w":22,"h":22,"c":"#344b52ff","icon":"ShieldCheck"},
  {"x":58,"y":638,"w":228,"h":42,"c":"#526b6aff","t":"Bạn có thể ẩn tên khi gửi báo cáo\ntrong phần Quyền riêng tư.","z":14,"l":21,"font":"BeVietnamPro_400Regular"},
  {"n":"Tiếp tục","x":20,"y":745,"w":350,"h":54,"c":"#103f43ff","r":16},
  {"x":164,"y":761,"w":62,"h":22,"c":"#ffffffff","t":"Tiếp tục","z":15,"l":22,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#1c2e3133","r":99},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
];

export default function S13Screen() {
  return <DesignScreen id="S13" layers={layers} tone="dark" />;
}
