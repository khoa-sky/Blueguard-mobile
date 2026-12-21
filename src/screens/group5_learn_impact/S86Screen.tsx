import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 30:1100 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"Mỹ Khê / 86","x":0,"y":0,"w":390,"h":844,"c":"#f1f6faff"},
  {"n":"Bờ biển · Pexels 7001712","x":0,"y":98,"w":390,"h":186,"image":"e79667a5b408","gradient":[[0,"#04242cc7"],[1,"#05263296"]]},
  {"x":142,"y":59,"w":106,"h":24,"c":"#103f43ff","t":"Trắc nghiệm","z":17,"l":24,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Đã lưu","x":300,"y":50,"w":74,"h":44,"to":"s88"},
  {"x":329,"y":62,"w":42,"h":19,"c":"#006e69ff","t":"Đã lưu","z":13,"l":19,"align":"RIGHT","font":"BeVietnamPro_600SemiBold"},
  {"x":20,"y":119,"w":69,"h":21,"c":"#ffffffff","t":"Câu 3 / 3","z":15,"l":21,"font":"BeVietnamPro_600SemiBold"},
  {"x":302,"y":117,"w":67,"h":20,"c":"#ffffffff","t":"+30 điểm","z":14,"l":20,"align":"RIGHT","font":"BeVietnamPro_600SemiBold"},
  {"n":"Detail","x":20,"y":155,"w":350,"h":7,"c":"#d0e2dbff","r":4},
  {"n":"Detail","x":20,"y":155,"w":350,"h":7,"c":"#006e69ff","r":4},
  {"x":20,"y":183,"w":349,"h":1,"c":"#ffffffff","t":"Khi bơi gần rạn, cách nào giúp bảo vệ san hô?","z":23,"l":33,"sp":-0.69,"font":"BeVietnamPro_700Bold"},
  {"n":"Lựa chọn A","x":20,"y":307,"w":350,"h":94,"c":"#daeee5ff","b":"#006e69ff","bw":1,"r":16,"to":"s81"},
  {"x":38,"y":339,"w":14,"h":26,"c":"#006e69ff","t":"A","z":18,"l":26,"font":"BeVietnamPro_700Bold"},
  {"x":75,"y":330,"w":270,"h":1,"c":"#103f43ff","t":"Giữ người nổi ngang và tránh để chân vịt chạm rạn.","z":15,"l":21,"font":"BeVietnamPro_500Medium"},
  {"n":"Lựa chọn B","x":20,"y":417,"w":350,"h":94,"c":"#ffffffff","b":"#d8e3ddff","bw":1,"r":16,"to":"s84"},
  {"x":38,"y":449,"w":13,"h":26,"c":"#006e69ff","t":"B","z":18,"l":26,"font":"BeVietnamPro_700Bold"},
  {"x":75,"y":440,"w":270,"h":1,"c":"#103f43ff","t":"Đứng nghỉ trên một nhánh san hô cứng.","z":15,"l":21,"font":"BeVietnamPro_500Medium"},
  {"n":"Lựa chọn C","x":20,"y":527,"w":350,"h":94,"c":"#ffffffff","b":"#d8e3ddff","bw":1,"r":16,"to":"s84"},
  {"x":38,"y":559,"w":15,"h":26,"c":"#006e69ff","t":"C","z":18,"l":26,"font":"BeVietnamPro_700Bold"},
  {"x":75,"y":550,"w":270,"h":1,"c":"#103f43ff","t":"Nhặt vài mảnh san hô nhỏ để mang về.","z":15,"l":21,"font":"BeVietnamPro_500Medium"},
  {"x":118,"y":668,"w":154,"h":20,"c":"#006e69ff","t":"Xem lại bài hướng dẫn","z":14,"l":20,"align":"CENTER","to":"s84","font":"BeVietnamPro_600SemiBold"},
  {"n":"Kiểm tra đáp án","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s81"},
  {"x":135.5,"y":762,"w":119,"h":21,"c":"#ffffffff","t":"Kiểm tra đáp án","z":15,"l":21,"align":"CENTER","font":"BeVietnamPro_600SemiBold"},
  {"n":"Lucide / check","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"Check"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999,"to":"s84"},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#344b52ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

export default function S86Screen() {
  return <DesignScreen id="S86" layers={layers} tone="dark" />;
}
