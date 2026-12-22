import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:3434 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"Journal · S02","x":0,"y":0,"w":390,"h":844,"c":"#f9f8f2ff"},
  {"n":"Pexels / 39289566 · city","x":0,"y":0,"w":390,"h":338,"image":"74b10ccb84df"},
  {"n":"Surface","x":0,"y":0,"w":390,"h":338,"gradient":[[0,"#00283047"],[1,"#00272d59"]]},
  {"n":"Mỹ Khê  ·  Đà Nẵng","x":21,"y":278,"w":134,"h":29,"c":"#ffffffff","r":14},
  {"x":33,"y":284,"w":110,"h":18,"c":"#103f43ff","t":"Mỹ Khê  ·  Đà Nẵng","z":12,"l":18,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Quay lại","x":19,"y":49,"w":44,"h":44,"c":"#ffffffff","b":"#d1e1d9ff","bw":1,"r":22},
  {"n":"Icon / ChevronLeft","x":31,"y":61,"w":20,"h":20,"c":"#344b52ff","icon":"ChevronLeft"},
  {"x":22,"y":372,"w":206,"h":37,"c":"#103f43ff","t":"Chọn ngôn ngữ","z":29,"l":37,"sp":-0.87,"font":"BeVietnamPro_700Bold","bind":"4084:81","align":"LEFT"},
  {"x":23,"y":427,"w":274,"h":22,"c":"#526b6aff","t":"Bạn có thể đổi lại trong phần Cài đặt.","z":15,"l":22,"font":"BeVietnamPro_400Regular","sp":0,"bind":"4084:83","align":"LEFT"},
  {"n":"Tiếng Việt","x":20,"y":491,"w":350,"h":69,"c":"#dcefe6ff","b":"#006e69ff","bw":1,"r":16,"bg":"4084:74","stroke":"4084:77"},
  {"x":38,"y":513,"w":87,"h":25,"c":"#103f43ff","t":"Tiếng Việt","z":17,"l":25,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Sélection","x":325,"y":512,"w":27,"h":27,"c":"#ffffffff","r":13.5,"visible":"4084:71"},
  {"n":"Lucide / check · 0.468.0","x":330,"y":517,"w":17,"h":17,"c":"#176b65ff","icon":"Check"},
  {"n":"English","x":20,"y":574,"w":350,"h":69,"c":"#ffffffff","b":"#d1e1d9ff","bw":1,"r":16,"bg":"4084:75","stroke":"4084:79"},
  {"x":38,"y":596,"w":61,"h":25,"c":"#103f43ff","t":"English","z":17,"l":25,"font":"BeVietnamPro_600SemiBold"},
  {"n":"Radio","x":327,"y":598,"w":22,"h":22,"b":"#d1e1d9ff","bw":1,"r":11,"visible":"4084:71"},
  {"n":"Tiếp tục","x":20,"y":745,"w":350,"h":54,"c":"#103f43ff","r":16},
  {"x":45,"y":761,"w":300,"h":22,"c":"#ffffffff","t":"Tiếp tục","z":15,"l":22,"align":"CENTER","font":"BeVietnamPro_600SemiBold","sp":0,"bind":"4084:85"},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#1c2e3133","r":99},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Vector","bw":1.5,"x":333,"y":521,"w":11,"h":8,"visible":"4084:71","icon":"Check","c":"#176b65ff"},
  {"n":"Radio","bw":1,"x":327,"y":515,"w":22,"h":22,"visible":"4084:72","r":11,"b":"#d1e1d9ff"},
  {"n":"Sélection","x":325,"y":595,"w":27,"h":27,"visible":"4084:72","c":"#ffffffff","r":13.5},
  {"n":"Vector","bw":1.5,"x":333,"y":604,"w":11,"h":8,"visible":"4084:72","icon":"Check","c":"#176b65ff"},
];

export default function S02Screen() {
  return <DesignScreen id="S02" layers={layers} tone="light" />;
}
