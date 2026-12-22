import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

import { state } from '@/data/prototype';

// Figma 2590:5362 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"Mỹ Khê / 41","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"x":156,"y":59,"w":78,"h":21,"c":"#103f43ff","t":"Bước 5 / 5","z":15,"l":21,"align":"CENTER","sp":-0.09,"font":"BeVietnamPro_700Bold"},
  {"n":"Lưu nháp","x":289,"y":50,"w":83,"h":44},
  {"x":311,"y":62,"w":59,"h":18,"c":"#006e69ff","t":"Lưu nháp","z":13,"l":18,"align":"RIGHT","sp":-0.078,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Divider","x":20,"y":103,"w":65,"h":4,"c":"#006e69ff","r":2},
  {"n":"Divider","x":91,"y":103,"w":65,"h":4,"c":"#006e69ff","r":2},
  {"n":"Divider","x":162,"y":103,"w":65,"h":4,"c":"#006e69ff","r":2},
  {"n":"Divider","x":233,"y":103,"w":65,"h":4,"c":"#006e69ff","r":2},
  {"n":"Divider","x":304,"y":103,"w":65,"h":4,"c":"#006e69ff","r":2},
  {"x":20,"y":132,"w":201,"h":36,"c":"#103f43ff","t":"Xem lại báo cáo","z":26,"l":36,"sp":-0.78,"font":"BeVietnamPro_700Bold"},
  {"n":"Pexels · Ron Lach / 9034663","x":20,"y":186,"w":350,"h":152,"r":21,"image":"059d9ac1b100"},
  {"n":"Divider","x":20,"y":186,"w":350,"h":152,"gradient":[[0,"#00283208"],[1,"#002832db"]],"r":21},
  {"n":"Sửa ảnh","x":35,"y":201,"w":70,"h":27,"c":"#f9f8f2ff","r":14},
  {"x":46,"y":206,"w":48,"h":17,"c":"#103f43ff","t":"Sửa ảnh","z":12,"l":17,"sp":-0.072,"font":"BeVietnamPro_600SemiBold"},
  {"x":37,"y":262,"w":118,"h":29,"c":"#ffffffff","t":"Bắc Mỹ Khê","z":21,"l":29,"sp":-0.63,"font":"BeVietnamPro_700Bold"},
  {"x":38,"y":296,"w":275,"h":18,"c":"#ffffffff","t":"Chòi cứu hộ số 2   ·   2 ảnh","z":13,"l":18,"sp":-0.078,"font":"BeVietnamPro_500Medium"},
  {"n":"Lucide / arrow-right","x":330,"y":288,"w":20,"h":20,"c":"#ffffffff","icon":"ArrowRight"},
  {"n":"Phân loại","x":20,"y":358,"w":350,"h":58},
  {"x":20,"y":376.5,"w":69,"h":21,"c":"#103f43ff","t":"Phân loại","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_600SemiBold"},
  {"x":122,"y":378,"w":223,"h":18,"c":"#006e69ff","t":"Nhựa","z":12,"l":18,"align":"RIGHT","sp":-0.07200000286102295,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Lucide / chevron-right","x":353,"y":378.5,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Divider","x":20,"y":416,"w":350,"h":1,"c":"#d6e1dbff"},
  {"n":"Ước tính","x":20,"y":417,"w":350,"h":58},
  {"x":20,"y":435.5,"w":62,"h":21,"c":"#103f43ff","t":"Ước tính","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_600SemiBold"},
  {"x":175,"y":437,"w":170,"h":24,"c":"#006e69ff","t":"2 – 10 kg","z":13,"l":18,"align":"RIGHT","sp":-0.07800000309944152,"font":"BeVietnamPro_600SemiBold","bind":"2607:3263"},
  {"n":"Lucide / chevron-right","x":353,"y":437.5,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Divider","x":20,"y":475,"w":350,"h":1,"c":"#d6e1dbff"},
  {"n":"Vị trí","x":20,"y":476,"w":350,"h":58},
  {"x":20,"y":494.5,"w":90,"h":21,"c":"#103f43ff","t":"Vị trí","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_600SemiBold"},
  {"x":269,"y":495.5,"w":76,"h":18,"c":"#006e69ff","t":"Bắc Mỹ Khê","z":13,"l":18,"align":"RIGHT","sp":-0.078,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Lucide / chevron-right","x":353,"y":496.5,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Divider","x":20,"y":534,"w":350,"h":1,"c":"#d6e1dbff"},
  {"n":"An toàn","x":20,"y":535,"w":350,"h":58},
  {"x":20,"y":553.5,"w":58,"h":21,"c":"#103f43ff","t":"An toàn","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_600SemiBold"},
  {"x":200,"y":555,"w":145,"h":18,"c":"#006e69ff","t":"Không có vật sắc nhọn","z":13,"l":18,"align":"RIGHT","sp":-0.07800000309944152,"font":"BeVietnamPro_600SemiBold","bind":"2607:3316"},
  {"n":"Lucide / chevron-right","x":353,"y":555.5,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Divider","x":20,"y":593,"w":350,"h":1,"c":"#d6e1dbff"},
  {"n":"Hiển thị","x":20,"y":594,"w":350,"h":58},
  {"x":20,"y":612.5,"w":56,"h":21,"c":"#103f43ff","t":"Hiển thị","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_600SemiBold"},
  {"x":265,"y":613.5,"w":80,"h":18,"c":"#006e69ff","t":"Ẩn danh","z":13,"l":18,"align":"RIGHT","sp":-0.078,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Lucide / chevron-right","x":353,"y":614.5,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Divider","x":20,"y":652,"w":350,"h":1,"c":"#d6e1dbff"},
  {"n":"Ghi chú","x":20,"y":653,"w":350,"h":58},
  {"x":20,"y":671.5,"w":56,"h":21,"c":"#103f43ff","t":"Ghi chú","z":15,"l":21,"sp":-0.09,"font":"BeVietnamPro_600SemiBold"},
  {"x":217,"y":672.5,"w":128,"h":18,"c":"#006e69ff","t":"Rác dọc mép triều…","z":13,"l":18,"align":"RIGHT","sp":-0.078,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Lucide / chevron-right","x":353,"y":673.5,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Divider","x":20,"y":711,"w":350,"h":1,"c":"#d6e1dbff"},
  {"n":"Gửi báo cáo","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16},
  {"x":149.5,"y":762,"w":91,"h":21,"c":"#ffffffff","t":"Gửi báo cáo","z":15,"l":21,"align":"CENTER","sp":-0.09,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Lucide / send","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"Send"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#344b52ff","icon":"ChevronLeft"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
];

const categories = [
  ['2607:3490', 'Nhựa'],
  ['2607:3494', 'Lưới'],
  ['2607:3498', 'Kim loại/kính'],
  ['2607:3505', 'Khác'],
];

function resolveLayers(items: Layer[]): Layer[] {
  const selected = categories.filter(([key]) => state[key]).map(([, label]) => label);
  const summary = selected.length > 2
    ? selected.slice(0, 2).join(', ') + ' +' + (selected.length - 2)
    : selected.join(', ') || 'Chưa chọn';
  return items.map(o => o.t === 'Nhựa' ? { ...o, t: summary } : o);
}

export default function S41Screen() {
  return <DesignScreen id="S41" layers={layers} resolveLayers={resolveLayers} tone="dark" />;
}
