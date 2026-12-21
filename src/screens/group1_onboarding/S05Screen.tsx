import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 6:193 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"Journal · S05","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"n":"Quay lại","x":19,"y":49,"w":44,"h":44,"c":"#ffffffff","b":"#d1e1d9ff","bw":1,"r":22,"to":"BACK"},
  {"n":"Icon / ChevronLeft","x":31,"y":61,"w":20,"h":20,"c":"#344b52ff","icon":"ChevronLeft"},
  {"x":134.5,"y":60,"w":121,"h":23,"c":"#103f43ff","t":"Xác minh email","z":16,"l":23,"align":"CENTER","font":"BeVietnamPro_600SemiBold"},
  {"x":22,"y":129,"w":254,"h":37,"c":"#103f43ff","t":"Nhập mã xác minh","z":29,"l":37,"sp":-0.87,"font":"BeVietnamPro_700Bold"},
  {"x":23,"y":182,"w":217,"h":22,"c":"#526b6aff","t":"Mã gồm 4 số đã được gửi đến","z":15,"l":22,"font":"BeVietnamPro_400Regular"},
  {"x":23,"y":209,"w":155,"h":23,"c":"#006e69ff","t":"alex@blueguard.vn","z":16,"l":23,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Mã 1","x":21,"y":264,"w":77,"h":74,"c":"#ffffffff","b":"#d1e1d9ff","bw":1,"r":14},
  {"x":49.5,"y":282,"w":20,"h":37,"c":"#103f43ff","t":"2","z":29,"l":37,"align":"CENTER","sp":-0.87,"font":"BeVietnamPro_700Bold"},
  {"n":"Mã 2","x":111,"y":264,"w":77,"h":74,"c":"#ffffffff","b":"#d1e1d9ff","bw":1,"r":14},
  {"x":139.5,"y":282,"w":20,"h":37,"c":"#103f43ff","t":"3","z":29,"l":37,"align":"CENTER","sp":-0.87,"font":"BeVietnamPro_700Bold"},
  {"n":"Mã 3","x":201,"y":264,"w":77,"h":74,"c":"#ffffffff","b":"#d1e1d9ff","bw":1,"r":14},
  {"x":229,"y":282,"w":21,"h":37,"c":"#103f43ff","t":"4","z":29,"l":37,"align":"CENTER","sp":-0.87,"font":"BeVietnamPro_700Bold"},
  {"n":"Mã 4","x":291,"y":264,"w":77,"h":74,"c":"#ffffffff","b":"#006e69ff","bw":2,"r":14},
  {"n":"Surface","x":329,"y":286,"w":2,"h":30,"c":"#006e69ff"},
  {"x":118.5,"y":367,"w":153,"h":21,"c":"#526b6aff","t":"Gửi lại mã sau 45 giây","z":14,"l":21,"align":"CENTER","font":"BeVietnamPro_500Medium"},
  {"n":"Xác minh","x":20,"y":434,"w":350,"h":54,"c":"#103f43ff","r":16,"to":"s06"},
  {"x":160,"y":450,"w":70,"h":22,"c":"#ffffffff","t":"Xác minh","z":15,"l":22,"align":"CENTER","font":"BeVietnamPro_600SemiBold"},
  {"n":"Numeric Keypad","x":0,"y":532,"w":390,"h":312,"c":"#efebe2ff"},
  {"n":"Frame","x":12,"y":546,"w":116,"h":54,"c":"#ffffffff","r":10},
  {"x":65,"y":560,"w":10,"h":25,"c":"#244a50ff","t":"1","z":21,"font":"Inter_500Medium"},
  {"n":"Frame","x":137,"y":546,"w":116,"h":54,"c":"#ffffffff","r":10},
  {"x":189,"y":560,"w":13,"h":25,"c":"#244a50ff","t":"2","z":21,"font":"Inter_500Medium"},
  {"n":"Frame","x":262,"y":546,"w":116,"h":54,"c":"#ffffffff","r":10},
  {"x":313,"y":560,"w":14,"h":25,"c":"#244a50ff","t":"3","z":21,"font":"Inter_500Medium"},
  {"n":"Frame","x":12,"y":610,"w":116,"h":54,"c":"#ffffffff","r":10},
  {"x":63,"y":624,"w":14,"h":25,"c":"#244a50ff","t":"4","z":21,"font":"Inter_500Medium"},
  {"n":"Frame","x":137,"y":610,"w":116,"h":54,"c":"#ffffffff","r":10},
  {"x":188,"y":624,"w":14,"h":25,"c":"#244a50ff","t":"5","z":21,"font":"Inter_500Medium"},
  {"n":"Frame","x":262,"y":610,"w":116,"h":54,"c":"#ffffffff","r":10},
  {"x":313,"y":624,"w":14,"h":25,"c":"#244a50ff","t":"6","z":21,"font":"Inter_500Medium"},
  {"n":"Frame","x":12,"y":674,"w":116,"h":54,"c":"#ffffffff","r":10},
  {"x":64,"y":688,"w":13,"h":25,"c":"#244a50ff","t":"7","z":21,"font":"Inter_500Medium"},
  {"n":"Frame","x":137,"y":674,"w":116,"h":54,"c":"#ffffffff","r":10},
  {"x":188,"y":688,"w":14,"h":25,"c":"#244a50ff","t":"8","z":21,"font":"Inter_500Medium"},
  {"n":"Frame","x":262,"y":674,"w":116,"h":54,"c":"#ffffffff","r":10},
  {"x":313,"y":688,"w":14,"h":25,"c":"#244a50ff","t":"9","z":21,"font":"Inter_500Medium"},
  {"n":"Frame","x":137,"y":738,"w":116,"h":54,"c":"#ffffffff","r":10},
  {"x":188,"y":752,"w":14,"h":25,"c":"#244a50ff","t":"0","z":21,"font":"Inter_500Medium"},
  {"n":"Frame","x":262,"y":738,"w":116,"h":54,"c":"#e6e0d5ff","r":10},
  {"x":307,"y":752,"w":26,"h":25,"c":"#244a50ff","t":"⌫","z":21,"font":"Inter_500Medium"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#1c2e3133","r":99},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
];

export default function S05Screen() {
  return <DesignScreen id="S05" layers={layers} tone="dark" />;
}
