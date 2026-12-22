import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:3460 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"Journal · S03","x":0,"y":0,"w":390,"h":844,"c":"#fcfdfbff"},
  {"n":"Bờ biển · Pexels 5560869","x":0,"y":96,"w":390,"h":128,"image":"4016d430e07d","gradient":[[0,"#04242cc7"],[1,"#05263252"]]},
  {"n":"Quay lại","x":19,"y":49,"w":44,"h":44,"c":"#ffffffff","b":"#d1e1d9ff","bw":1,"r":22},
  {"n":"Icon / ChevronLeft","x":31,"y":61,"w":20,"h":20,"c":"#344b52ff","icon":"ChevronLeft"},
  {"x":143.5,"y":60,"w":103,"h":23,"c":"#103f43ff","t":"BLUEGUARD","z":16,"l":23,"align":"CENTER","font":"BeVietnamPro_600SemiBold"},
  {"x":22,"y":126,"w":224,"h":37,"c":"#ffffffff","t":"Mừng bạn trở lại","z":29,"l":37,"sp":-0.87,"font":"BeVietnamPro_700Bold"},
  {"x":23,"y":179,"w":284,"h":22,"c":"#ffffffff","t":"Đăng nhập để xem hoạt động của bạn.","z":15,"l":22,"font":"BeVietnamPro_400Regular"},
  {"x":22,"y":244,"w":39,"h":21,"c":"#103f43ff","t":"Email","z":14,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Email","x":20,"y":273,"w":350,"h":56,"c":"#ffffffff","b":"#d1e1d9ff","bw":1,"r":13},
  {"x":36,"y":289,"w":143,"h":22,"c":"#526b6aff","t":"alex@blueguard.vn","z":15,"l":22,"font":"BeVietnamPro_500Medium","input":true},
  {"x":22,"y":354,"w":65,"h":21,"c":"#103f43ff","t":"Mật khẩu","z":14,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Mật khẩu","x":20,"y":383,"w":350,"h":56,"c":"#ffffffff","b":"#d1e1d9ff","bw":1,"r":13},
  {"x":36,"y":399,"w":84,"h":22,"c":"#526b6aff","t":"••••••••••","z":15,"l":22,"font":"BeVietnamPro_500Medium","input":true,"sp":0,"bind":"2607:3243","align":"LEFT"},
  {"x":324,"y":400,"w":29,"h":19,"c":"#006e69ff","t":"Hiện","z":13,"l":19,"font":"BeVietnamPro_600SemiBold","sp":0,"bind":"2607:3245","align":"LEFT"},
  {"x":230,"y":463,"w":137,"h":21,"c":"#006e69ff","t":"Quên mật khẩu?","z":14,"l":21,"font":"BeVietnamPro_600SemiBold","sp":0,"align":"RIGHT"},
  {"n":"Đăng nhập","x":20,"y":517,"w":350,"h":54,"c":"#103f43ff","r":16},
  {"x":154,"y":533,"w":82,"h":22,"c":"#ffffffff","t":"Đăng nhập","z":15,"l":22,"align":"CENTER","font":"BeVietnamPro_600SemiBold"},
  {"n":"Surface","x":22,"y":621,"w":346,"h":1,"c":"#d1e1d9ff"},
  {"n":"Tài khoản liên kết","x":119,"y":609,"w":152,"h":26,"c":"#f9f8f2ff"},
  {"x":140,"y":612,"w":110,"h":19,"c":"#526b6aff","t":"Hoặc tiếp tục với","z":13,"l":19,"align":"CENTER","font":"BeVietnamPro_500Medium"},
  {"n":"Google","x":20,"y":652,"w":170,"h":51,"c":"#ffffffff","b":"#d1e1d9ff","bw":1,"r":14},
  {"n":"Icon / Google","x":60,"y":667,"w":20,"h":20,"c":"#ffc107ff"},
  {"x":90,"y":667,"w":51,"h":21,"c":"#103f43ff","t":"Google","z":14,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Apple","x":200,"y":652,"w":170,"h":51,"c":"#ffffffff","b":"#d1e1d9ff","bw":1,"r":14},
  {"n":"Icon / Apple","x":240,"y":667,"w":20,"h":20,"c":"#1c2e31ff"},
  {"x":270,"y":667,"w":42,"h":21,"c":"#103f43ff","t":"Apple","z":14,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Chưa có tài khoản?  Đăng ký","x":20,"y":754,"w":350,"h":46},
  {"x":95.5,"y":766,"w":199,"h":21,"c":"#006e69ff","t":"Chưa có tài khoản?  Đăng ký","z":14,"l":21,"align":"CENTER","font":"BeVietnamPro_600SemiBold"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#1c2e3133","r":99},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
];

export default function S03Screen() {
  return <DesignScreen id="S03" layers={layers} tone="dark" />;
}
