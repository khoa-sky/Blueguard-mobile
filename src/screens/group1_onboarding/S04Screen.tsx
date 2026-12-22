import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:3491 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"Journal · S04","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"n":"Quay lại","x":19,"y":49,"w":44,"h":44,"c":"#ffffffff","b":"#d1e1d9ff","bw":1,"r":22},
  {"n":"Icon / ChevronLeft","x":31,"y":61,"w":20,"h":20,"c":"#344b52ff","icon":"ChevronLeft"},
  {"x":143.5,"y":60,"w":103,"h":23,"c":"#103f43ff","t":"BLUEGUARD","z":16,"l":23,"align":"CENTER","font":"BeVietnamPro_600SemiBold"},
  {"x":22,"y":111,"w":190,"h":37,"c":"#103f43ff","t":"Tạo tài khoản","z":29,"l":37,"sp":-0.87,"font":"BeVietnamPro_700Bold"},
  {"x":23,"y":158,"w":291,"h":22,"c":"#526b6aff","t":"Dùng email để lưu lại những lần góp sức.","z":15,"l":22,"font":"BeVietnamPro_400Regular"},
  {"x":22,"y":210,"w":66,"h":21,"c":"#103f43ff","t":"Họ và tên","z":14,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Họ và tên","x":20,"y":239,"w":350,"h":56,"c":"#ffffffff","b":"#d1e1d9ff","bw":1,"r":13},
  {"x":36,"y":255,"w":92,"h":22,"c":"#526b6aff","t":"Alex Nguyễn","z":15,"l":22,"font":"BeVietnamPro_500Medium","input":true},
  {"x":22,"y":308,"w":39,"h":21,"c":"#103f43ff","t":"Email","z":14,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Email","x":20,"y":337,"w":350,"h":56,"c":"#ffffffff","b":"#d1e1d9ff","bw":1,"r":13},
  {"x":36,"y":353,"w":143,"h":22,"c":"#526b6aff","t":"alex@blueguard.vn","z":15,"l":22,"font":"BeVietnamPro_500Medium","input":true},
  {"x":22,"y":406,"w":65,"h":21,"c":"#103f43ff","t":"Mật khẩu","z":14,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Mật khẩu","x":20,"y":435,"w":350,"h":56,"c":"#ffffffff","b":"#d1e1d9ff","bw":1,"r":13},
  {"x":36,"y":451,"w":84,"h":22,"c":"#526b6aff","t":"••••••••••","z":15,"l":22,"font":"BeVietnamPro_500Medium","input":true,"sp":0,"bind":"2607:3699","align":"LEFT"},
  {"x":324,"y":452,"w":29,"h":19,"c":"#006e69ff","t":"Hiện","z":13,"l":19,"font":"BeVietnamPro_600SemiBold","sp":0,"bind":"2607:3701","align":"LEFT"},
  {"x":23,"y":501,"w":194,"h":18,"c":"#526b6aff","t":"Ít nhất 8 ký tự, gồm cả chữ và số.","z":12,"l":18,"font":"BeVietnamPro_500Medium","sp":0,"bind":"2607:3696","align":"LEFT"},
  {"n":"Sélection","x":20,"y":538,"w":23,"h":23,"c":"#ffffffff","r":11.5},
  {"n":"Lucide / check · 0.468.0","x":23,"y":541,"w":17,"h":17,"c":"#176b65ff","icon":"Check"},
  {"x":51,"y":540,"w":290,"h":18,"c":"#103f43ff","t":"Tôi đồng ý với điều khoản và chính sách bảo mật.","z":12,"l":18,"font":"BeVietnamPro_500Medium"},
  {"n":"Đăng ký","x":20,"y":585,"w":350,"h":54,"c":"#103f43ff","r":16},
  {"x":164,"y":601,"w":62,"h":22,"c":"#ffffffff","t":"Đăng ký","z":15,"l":22,"align":"CENTER","font":"BeVietnamPro_600SemiBold"},
  {"n":"Surface","x":22,"y":670,"w":346,"h":1,"c":"#d1e1d9ff"},
  {"n":"Tài khoản liên kết","x":119,"y":658,"w":152,"h":26,"c":"#f9f8f2ff"},
  {"x":140,"y":661,"w":110,"h":19,"c":"#526b6aff","t":"Hoặc tiếp tục với","z":13,"l":19,"align":"CENTER","font":"BeVietnamPro_500Medium"},
  {"n":"Google","x":20,"y":701,"w":170,"h":51,"c":"#ffffffff","b":"#d1e1d9ff","bw":1,"r":14},
  {"n":"Icon / Google","x":60,"y":716,"w":20,"h":20,"c":"#ffc107ff"},
  {"x":90,"y":716,"w":51,"h":21,"c":"#103f43ff","t":"Google","z":14,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Apple","x":200,"y":701,"w":170,"h":51,"c":"#ffffffff","b":"#d1e1d9ff","bw":1,"r":14},
  {"n":"Icon / Apple","x":240,"y":716,"w":20,"h":20,"c":"#1c2e31ff"},
  {"x":270,"y":716,"w":42,"h":21,"c":"#103f43ff","t":"Apple","z":14,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Đã có tài khoản?  Đăng nhập","x":20,"y":767,"w":350,"h":46},
  {"x":94,"y":779,"w":202,"h":21,"c":"#006e69ff","t":"Đã có tài khoản?  Đăng nhập","z":14,"l":21,"align":"CENTER","font":"BeVietnamPro_600SemiBold"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#1c2e3133","r":99},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Vector","bw":1.5,"x":26,"y":545,"w":11,"h":8,"visible":"2607:3695","icon":"Check","c":"#176b65ff"},
];

export default function S04Screen() {
  return <DesignScreen id="S04" layers={layers} tone="dark" />;
}
