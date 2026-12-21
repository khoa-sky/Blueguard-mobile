import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:8305 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S89 — Sổ tay sinh vật biển","x":0,"y":0,"w":390,"h":844,"c":"#f7f4eeff"},
  {"n":"Mỹ Khê / 89","x":0,"y":0,"w":390,"h":844,"c":"#f1f6faff"},
  {"x":132,"y":59,"w":126,"h":24,"c":"#103f43ff","t":"Sổ tay sinh vật","z":17,"l":24,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Thử thách","x":300,"y":50,"w":74,"h":44,"to":"s71"},
  {"x":305,"y":62,"w":66,"h":19,"c":"#006e69ff","t":"Thử thách","z":13,"l":19,"align":"RIGHT","font":"BeVietnamPro_700Bold"},
  {"x":20,"y":112,"w":187,"h":38,"c":"#103f43ff","t":"Dưới mặt nước","z":27,"l":38,"sp":-0.81,"font":"BeVietnamPro_700Bold"},
  {"x":22,"y":161,"w":346,"h":1,"c":"#51696bff","t":"Nhận diện 4 sinh vật qua ảnh.","z":14,"l":20,"font":"BeVietnamPro_400Regular"},
  {"n":"Rùa biển xanh","x":20,"y":218,"w":169,"h":210,"to":"s85"},
  {"n":"Pexels / 20443161","x":20,"y":218,"w":169,"h":143,"image":"6f95614a9994","r":17},
  {"x":21,"y":372,"w":104,"h":21,"c":"#103f43ff","t":"Rùa biển xanh","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":21,"y":398,"w":94,"h":19,"c":"#51696bff","t":"Chelonia mydas","z":13,"l":19,"font":"Lora_400Regular_Italic"},
  {"n":"Cá bướm","x":201,"y":218,"w":169,"h":210,"to":"s82"},
  {"n":"Pexels / 10213691","x":201,"y":218,"w":169,"h":143,"image":"ddac9748f0bf","r":17},
  {"x":202,"y":372,"w":68,"h":21,"c":"#103f43ff","t":"Cá bướm","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":202,"y":398,"w":93,"h":19,"c":"#51696bff","t":"Chaetodontidae","z":13,"l":19,"font":"Lora_400Regular_Italic"},
  {"n":"San hô sừng hươu","x":20,"y":435,"w":169,"h":210,"to":"s82"},
  {"n":"Pexels / 39926830","x":20,"y":435,"w":169,"h":143,"image":"e665deb84d16","r":17},
  {"x":21,"y":589,"w":131,"h":21,"c":"#103f43ff","t":"San hô sừng hươu","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":21,"y":615,"w":54,"h":19,"c":"#51696bff","t":"Acropora","z":13,"l":19,"font":"Lora_400Regular_Italic"},
  {"n":"Sao biển","x":201,"y":435,"w":169,"h":210,"to":"s82"},
  {"n":"Pexels / 10106421","x":201,"y":435,"w":169,"h":143,"image":"35dd979af6de","r":17},
  {"x":202,"y":589,"w":66,"h":21,"c":"#103f43ff","t":"Sao biển","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":202,"y":615,"w":62,"h":19,"c":"#51696bff","t":"Asteroidea","z":13,"l":19,"font":"Lora_400Regular_Italic"},
  {"n":"Chuyên đề sinh thái rạn san hô","x":20,"y":653,"w":350,"h":63,"to":"s82"},
  {"n":"Lucide / book-open","x":21,"y":674,"w":22,"h":22,"c":"#344b52ff","icon":"BookOpen"},
  {"x":57,"y":673.5,"w":226,"h":21,"c":"#103f43ff","t":"Chuyên đề sinh thái rạn san hô","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / chevron-right","x":351,"y":675.5,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":57,"y":715,"w":313,"h":1,"c":"#d8e3ddff"},
  {"n":"Xem hồ sơ rùa biển xanh","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s85"},
  {"x":104.5,"y":762,"w":181,"h":21,"c":"#ffffffff","t":"Xem hồ sơ rùa biển xanh","z":15,"l":21,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / arrow-right","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"ArrowRight"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"s81"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#1c2e31ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

export default function S89Screen() {
  return <DesignScreen id="S89" layers={layers} tone="dark" />;
}
