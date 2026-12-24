import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:8202 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"Mỹ Khê / 86","x":0,"y":0,"w":390,"h":844,"c":"#f1f6faff"},
  {"n":"Bờ biển · Pexels 7001712","x":0,"y":98,"w":390,"h":186,"image":"e79667a5b408","gradient":[[0,"#04242cc7"],[1,"#05263296"]]},
  {"x":142,"y":59,"w":106,"h":24,"c":"#103f43ff","t":"Trắc nghiệm","z":17,"l":24,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Đã lưu","x":300,"y":50,"w":74,"h":44},
  {"x":329,"y":62,"w":42,"h":19,"c":"#006e69ff","t":"Đã lưu","z":13,"l":19,"align":"RIGHT","font":"BeVietnamPro_600SemiBold"},
  {"x":20,"y":119,"w":100,"h":21,"c":"#ffffffff","t":"Câu 1 / 3","z":15,"l":21,"font":"BeVietnamPro_600SemiBold","sp":0,"bind":"4084:9","align":"LEFT"},
  {"x":311,"y":117,"w":58,"h":20,"c":"#ffffffff","t":"30 điểm","z":14,"l":20,"align":"RIGHT","font":"BeVietnamPro_600SemiBold","sp":0},
  {"n":"Detail","x":20,"y":155,"w":350,"h":7,"c":"#d0e2dbff","r":4},
  {"n":"Detail","x":20,"y":155,"w":116.6667,"h":7,"c":"#006e69ff","r":4,"widthVar":"4084:19"},
  {"x":20,"y":183,"w":350,"h":66,"c":"#ffffffff","t":"Trước khi xuống nước ngắm san hô, bạn nên làm gì?","z":23,"l":33,"sp":-0.69,"font":"BeVietnamPro_700Bold","bind":"4084:11","align":"LEFT"},
  {"n":"Lựa chọn A","x":20,"y":307,"w":350,"h":94,"c":"#daeee5ff","b":"#006e69ff","bw":1,"r":16,"bg":"4084:30","stroke":"4084:31"},
  {"x":38,"y":339,"w":14,"h":26,"c":"#006e69ff","t":"A","z":18,"l":26,"font":"BeVietnamPro_700Bold"},
  {"x":75,"y":330,"w":272,"h":42,"c":"#103f43ff","t":"Bơi ngay khi thấy nước trong.","z":15,"l":21,"font":"BeVietnamPro_500Medium","sp":0,"bind":"4084:13","align":"LEFT"},
  {"n":"Lựa chọn B","x":20,"y":417,"w":350,"h":94,"c":"#ffffffff","b":"#d8e3ddff","bw":1,"r":16,"bg":"4065:8","stroke":"4065:16"},
  {"x":38,"y":449,"w":13,"h":26,"c":"#006e69ff","t":"B","z":18,"l":26,"font":"BeVietnamPro_700Bold"},
  {"x":75,"y":440,"w":272,"h":42,"c":"#103f43ff","t":"Tách khỏi nhóm để tự tìm rạn.","z":15,"l":21,"font":"BeVietnamPro_500Medium","sp":0,"bind":"4084:15","align":"LEFT"},
  {"n":"Lựa chọn C","x":20,"y":527,"w":350,"h":94,"c":"#ffffffff","b":"#d8e3ddff","bw":1,"r":16,"bg":"4065:10","stroke":"4065:19"},
  {"x":38,"y":559,"w":15,"h":26,"c":"#006e69ff","t":"C","z":18,"l":26,"font":"BeVietnamPro_700Bold"},
  {"x":75,"y":550,"w":272,"h":42,"c":"#103f43ff","t":"Xem điều kiện biển và nghe hướng dẫn an toàn.","z":15,"l":21,"font":"BeVietnamPro_500Medium","sp":0,"bind":"4084:17","align":"LEFT"},
  {"x":118,"y":668,"w":154,"h":20,"c":"#006e69ff","t":"Xem lại bài hướng dẫn","z":14,"l":20,"align":"CENTER","font":"BeVietnamPro_600SemiBold"},
  {"n":"Kiểm tra đáp án","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16,"bg":"4084:23"},
  {"n":"Lucide / check","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"Check"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#344b52ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
  {"sp":0,"x":55,"y":762,"w":280,"h":21,"t":"Chọn một đáp án","bind":"4084:21","c":"#ffffffff","z":15,"l":21,"align":"CENTER","font":"BeVietnamPro_600SemiBold"},
];

export default function S86Screen() {
  return <DesignScreen id="S86" layers={layers} tone="dark" />;
}
