import React from 'react';
import { DesignScreen, type Layer } from '@/components/DesignScreen';

// Figma 2590:7447 · Visible layers in paint order on the 390 × 844 artboard.
const layers: Layer[] = [
  {"n":"S70 — Tạo chiến dịch dọn biển","x":0,"y":0,"w":390,"h":844,"c":"#f7f4eeff"},
  {"n":"Mỹ Khê / 70","x":0,"y":0,"w":390,"h":844,"c":"#fcfdfbff"},
  {"n":"Bờ biển · Pexels 29275765","x":0,"y":98,"w":390,"h":108,"image":"de13d8e007d4","gradient":[[0,"#04242cc7"],[1,"#05263252"]]},
  {"x":132.5,"y":59,"w":125,"h":24,"c":"#103f43ff","t":"Tạo chiến dịch","z":17,"l":24,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"x":20,"y":111,"w":219,"h":37,"c":"#ffffffff","t":"Buổi dọn biển mới","z":26,"l":37,"sp":-0.78,"font":"BeVietnamPro_700Bold"},
  {"x":22,"y":158,"w":346,"h":20,"c":"#ffffffff","t":"Chuẩn bị điểm hẹn cho tình nguyện viên.","z":14,"l":20,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / flag","x":21,"y":246,"w":22,"h":22,"c":"#344b52ff","icon":"Flag"},
  {"x":57,"y":231,"w":107,"h":21,"c":"#103f43ff","t":"Tên chiến dịch","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":256,"w":105,"h":19,"c":"#51696bff","t":"Dọn biển Mỹ Khê","z":13,"l":19,"font":"BeVietnamPro_400Regular","sp":0,"bind":"4084:187","align":"LEFT"},
  {"n":"Lucide / chevron-right","x":351,"y":248,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":57,"y":294,"w":313,"h":1,"c":"#d8e3ddff"},
  {"n":"Lucide / map-pin","x":21,"y":326,"w":22,"h":22,"c":"#344b52ff","icon":"MapPin"},
  {"x":57,"y":311,"w":125,"h":21,"c":"#103f43ff","t":"Điểm rác liên kết","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":336,"w":176,"h":19,"c":"#51696bff","t":"BG-001   ·   Chòi cứu hộ số 2","z":13,"l":19,"font":"BeVietnamPro_400Regular","sp":0,"bind":"4084:189","align":"LEFT"},
  {"n":"Lucide / chevron-right","x":351,"y":328,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":57,"y":374,"w":313,"h":1,"c":"#d8e3ddff"},
  {"n":"Lucide / calendar-days","x":21,"y":406,"w":22,"h":22,"c":"#344b52ff","icon":"CalendarDays"},
  {"x":57,"y":391,"w":89,"h":21,"c":"#103f43ff","t":"Ngày và giờ","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":416,"w":150,"h":19,"c":"#51696bff","t":"21/12    ·    08:00 – 10:00","z":13,"l":19,"font":"BeVietnamPro_400Regular","sp":0,"bind":"4084:191","align":"LEFT"},
  {"n":"Lucide / chevron-right","x":351,"y":408,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":57,"y":454,"w":313,"h":1,"c":"#d8e3ddff"},
  {"n":"Lucide / users","x":21,"y":486,"w":22,"h":22,"c":"#344b52ff","icon":"Users"},
  {"x":57,"y":471,"w":100,"h":21,"c":"#103f43ff","t":"Quy mô","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":496,"w":238,"h":19,"c":"#51696bff","t":"Tối đa 40 người   ·   Đăng ký công khai","z":13,"l":19,"font":"BeVietnamPro_400Regular","sp":0,"bind":"4084:193","align":"LEFT"},
  {"n":"Lucide / chevron-right","x":351,"y":488,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":57,"y":534,"w":313,"h":1,"c":"#d8e3ddff"},
  {"n":"Lucide / backpack","x":21,"y":566,"w":22,"h":22,"c":"#344b52ff","icon":"Backpack"},
  {"x":57,"y":551,"w":156,"h":21,"c":"#103f43ff","t":"Dụng cụ tại điểm hẹn","z":15,"l":21,"font":"BeVietnamPro_700Bold"},
  {"x":57,"y":576,"w":179,"h":19,"c":"#51696bff","t":"Cấp sẵn găng tay và bao tải","z":13,"l":19,"font":"BeVietnamPro_400Regular","sp":0,"bind":"4084:195","align":"LEFT"},
  {"n":"Lucide / chevron-right","x":351,"y":568,"w":17,"h":17,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Detail","x":57,"y":614,"w":313,"h":1,"c":"#d8e3ddff"},
  {"n":"Trước khi mở đăng ký","x":20,"y":640,"w":350,"h":78,"c":"#daeee5ff","r":15},
  {"n":"Lucide / waves","x":35,"y":666,"w":21,"h":21,"c":"#344b52ff","icon":"Waves"},
  {"x":69,"y":654,"w":149,"h":20,"c":"#103f43ff","t":"Trước khi mở đăng ký","z":14,"l":20,"font":"BeVietnamPro_700Bold"},
  {"x":69,"y":679,"w":223,"h":17,"c":"#51696bff","t":"Ban tổ chức sẽ kiểm tra lịch thủy triều.","z":12,"l":17,"font":"BeVietnamPro_400Regular"},
  {"n":"Lucide / chevron-right","x":343,"y":670,"w":16,"h":16,"c":"#858e92ff","icon":"ChevronRight"},
  {"n":"Xem trước chiến dịch","x":20,"y":746,"w":350,"h":54,"c":"#103f43ff","r":16},
  {"x":116,"y":762,"w":158,"h":21,"c":"#ffffffff","t":"Xem trước chiến dịch","z":15,"l":21,"align":"CENTER","font":"BeVietnamPro_700Bold"},
  {"n":"Lucide / arrow-right","x":329,"y":763,"w":20,"h":20,"c":"#ffffffff","icon":"ArrowRight"},
  {"n":"Status Bar","x":0,"y":0,"w":390,"h":44},
  {"n":"Home Indicator","x":0,"y":820,"w":390,"h":24},
  {"n":"Rectangle","x":128,"y":829.5,"w":134,"h":5,"c":"#103f4333","r":99},
  {"n":"Button / Back","x":20,"y":50,"w":44,"h":44,"c":"#ffffffff","b":"#e6e0d5ff","bw":1,"r":999},
  {"n":"Icon / ChevronLeft","x":31,"y":62,"w":20,"h":20,"c":"#1c2e31ff","icon":"ChevronLeft"},
];

export default function S70Screen() {
  return <DesignScreen id="S70" layers={layers} tone="dark" />;
}
