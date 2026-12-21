import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:3577 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S06 — Tạo tài khoản thành công","x":0,"y":0,"w":390,"h":844,"c":"#f7f4eeff"},
  {"n":"Journal · S06","x":0,"y":0,"w":390,"h":844,"c":"#fcfdfbff"},
  {"n":"Pexels / 5008467","x":20,"y":61,"w":350,"h":353,"image":"8b8eec011d20","r":176},
  {"x":105.5,"y":449,"w":179,"h":43,"c":"#103f43ff","t":"Chào Alex!","z":34,"l":43,"sp":-1.02,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"x":54.5,"y":511,"w":281,"h":66,"c":"#526b6aff","t":"Tài khoản đã sẵn sàng. Bạn có thể vào\ntrang chủ ngay hoặc chọn bãi biển và\ncác hoạt động mình quan tâm.","z":15,"l":22,"align":"CENTER","font":"BeVietnamPro_400Regular"},
  {"n":"Vào trang chủ","x":20,"y":680,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s21"},
  {"x":142.5,"y":696,"w":105,"h":22,"c":"#ffffffff","t":"Vào trang chủ","z":15,"l":22,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Thiết lập theo sở thích","x":20,"y":751,"w":350,"h":46,"to":"s08"},
  {"x":117,"y":763,"w":156,"h":21,"c":"#006e69ff","t":"Thiết lập theo sở thích","z":14,"l":21,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#1c2e3133","r":99},
];

export default function S06Screen() {
  return <DesignScreen id="S06" layers={layers} tone="dark" />;
}
