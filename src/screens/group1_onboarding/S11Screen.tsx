import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:3673 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"Journal · S11","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"n":"Quay lại","x":19,"y":49,"w":44,"h":44,"c":"#ffffffff","b":"#d1e1d9ff","bw":1,"r":22},
  {"n":"Icon / ChevronLeft","x":31,"y":61,"w":20,"h":20,"c":"#344b52ff","icon":"ChevronLeft"},
  {"x":162,"y":60,"w":66,"h":23,"c":"#103f43ff","t":"Sở thích","z":16,"l":23,"align":"CENTER","font":"BeVietnamPro_600SemiBold"},
  {"n":"Bỏ qua","x":287,"y":48,"w":87,"h":44},
  {"x":319,"y":60,"w":49,"h":21,"c":"#006e69ff","t":"Bỏ qua","z":14,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":22,"y":120,"w":330,"h":37,"c":"#103f43ff","t":"Bạn thích hoạt động gì?","z":29,"l":37,"sp":-0.87,"font":"BeVietnamPro_700Bold"},
  {"x":23,"y":173,"w":255,"h":22,"c":"#526b6aff","t":"Chọn chủ đề để xem gợi ý phù hợp.","z":15,"l":22,"font":"BeVietnamPro_400Regular"},
  {"n":"Pexels / 9034660 · cleanup","x":20,"y":232,"w":169,"h":188,"r":17,"image":"2cb734bd5a7a"},
  {"n":"Sélection","x":149,"y":244,"w":28,"h":28,"c":"#ffffffff","r":14,"visible":"2607:3512"},
  {"n":"Lucide / check · 0.468.0","x":154.5,"y":249.5,"w":17,"h":17,"c":"#176b65ff","icon":"Check"},
  {"x":21,"y":430,"w":66,"h":22,"c":"#103f43ff","t":"Dọn biển","z":15,"l":22,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Pexels / 13085897 · fish","x":201,"y":232,"w":169,"h":188,"r":17,"image":"68cf9a6488d0"},
  {"n":"Sélection","x":330,"y":244,"w":28,"h":28,"c":"#ffffffff","r":14,"visible":"2607:3515"},
  {"n":"Lucide / check · 0.468.0","x":335.5,"y":249.5,"w":17,"h":17,"c":"#176b65ff","icon":"Check"},
  {"x":202,"y":430,"w":96,"h":22,"c":"#103f43ff","t":"Sinh vật biển","z":15,"l":22,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Pexels / 4767913 · diver","x":20,"y":467,"w":169,"h":188,"r":17,"image":"e62944fcf555"},
  {"n":"Sélection","x":149,"y":479,"w":28,"h":28,"c":"#ffffffff","r":14,"visible":"2607:3518"},
  {"n":"Lucide / check · 0.468.0","x":154.5,"y":484.5,"w":17,"h":17,"c":"#176b65ff","icon":"Check"},
  {"x":21,"y":665,"w":111,"h":22,"c":"#103f43ff","t":"Khám phá biển","z":15,"l":22,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Pexels / 19852482 · net","x":201,"y":467,"w":169,"h":188,"r":17,"image":"9f74c1e5640f"},
  {"n":"Chưa chọn","x":331,"y":479,"w":27,"h":27,"b":"#ffffffff","bw":2,"r":14,"visible":"2607:3521"},
  {"x":202,"y":665,"w":109,"h":22,"c":"#103f43ff","t":"Giảm rác nhựa","z":15,"l":22,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Tiếp tục với 3 chủ đề","x":20,"y":745,"w":350,"h":54,"c":"#103f43ff","r":16},
  {"x":150,"y":761,"w":91,"h":22,"c":"#ffffffff","t":"Lưu sở thích","z":15,"l":22,"align":"CENTER","font":"BeVietnamPro_600SemiBold","sp":0},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#1c2e3133","r":99},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Vector","bw":1.5,"x":157,"y":254,"w":11,"h":8,"visible":"2607:3512","icon":"Check","c":"#176b65ff"},
  {"n":"Vector","bw":1.5,"x":338,"y":254,"w":11,"h":8,"visible":"2607:3515","icon":"Check","c":"#176b65ff"},
  {"n":"Vector","bw":1.5,"x":157,"y":489,"w":11,"h":8,"visible":"2607:3518","icon":"Check","c":"#176b65ff"},
  {"n":"Vector","bw":1.5,"x":338,"y":489,"w":11,"h":8,"visible":"2607:3521","icon":"Check","c":"#176b65ff"},
];

export default function S11Screen() {
  return <DesignScreen id="S11" layers={layers} tone="dark" />;
}
