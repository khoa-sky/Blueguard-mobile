import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:3588 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S07 — Đặt lại mật khẩu","x":0,"y":0,"w":390,"h":844,"c":"#f7f4eeff"},
  {"n":"Journal · S07","x":0,"y":0,"w":390,"h":844,"c":"#fcfdfbff"},
  {"n":"Quay lại","x":19,"y":49,"w":44,"h":44,"c":"#ffffffff","b":"#d1e1d9ff","bw":1,"r":22},
  {"n":"Icon / ChevronLeft","x":31,"y":61,"w":20,"h":20,"c":"#344b52ff","icon":"ChevronLeft"},
  {"x":156,"y":60,"w":78,"h":23,"c":"#103f43ff","t":"Tài khoản","z":16,"l":23,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Pexels / 35166531","x":20,"y":116,"w":350,"h":191,"image":"ce9b4031474d","r":19},
  {"x":22,"y":341,"w":227,"h":37,"c":"#103f43ff","t":"Đặt lại mật khẩu","z":29,"l":37,"sp":-0.87,"font":"BeVietnamPro_700Bold"},
  {"x":23,"y":397,"w":306,"h":44,"c":"#526b6aff","t":"Nhập email đã đăng ký. Bạn sẽ nhận được\nliên kết để tạo mật khẩu mới.","z":15,"l":22,"font":"BeVietnamPro_400Regular"},
  {"x":22,"y":491,"w":39,"h":21,"c":"#103f43ff","t":"Email","z":14,"l":21,"font":"BeVietnamPro_700Bold"},
  {"n":"Email","x":20,"y":520,"w":350,"h":56,"c":"#ffffffff","b":"#d1e1d9ff","bw":1,"r":13},
  {"x":36,"y":523,"w":318,"h":50,"c":"#526b6aff","t":"alex@blueguard.vn","z":15,"l":22,"font":"BeVietnamPro_500Medium","sp":0,"bind":"4084:213","align":"LEFT"},
  {"n":"Gửi liên kết đặt lại","x":20,"y":680,"w":350,"h":54,"c":"#103f43ff","r":16},
  {"x":127,"y":696,"w":136,"h":22,"c":"#ffffffff","t":"Gửi liên kết đặt lại","z":15,"l":22,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Quay lại đăng nhập","x":20,"y":753,"w":350,"h":46},
  {"x":127,"y":765,"w":136,"h":21,"c":"#006e69ff","t":"Quay lại đăng nhập","z":14,"l":21,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"x":23,"y":580,"w":344,"h":42,"c":"#b95a48ff","t":" ","z":13,"l":18,"font":"BeVietnamPro_500Medium","sp":0,"bind":"4084:225","bg":"2266:5","align":"LEFT"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#1c2e3133","r":99},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"sp":0,"x":36,"y":523,"w":318,"h":50,"t":"Nhập địa chỉ email","bg":"2266:14","visible":"4084:229","c":"#627376ff","z":14,"l":19,"align":"LEFT","font":"BeVietnamPro_500Medium"},
];

export default function S07Screen() {
  return <DesignScreen id="S07" layers={layers} tone="dark" />;
}
