import type { AccessibilityProps } from 'react-native';
import { state, type Event } from '@/data/prototype';

// Figma contains separate hotspots for the on and off layers of the same control.
export function controlState(page: number, event: Event): AccessibilityProps | null {
  const { n, actions, visible } = event;
  const action = actions[0];
  const setting = action?.[0] === 'set' ? action : undefined;
  const toggle = action?.[0] === 'if' ? action[1][0] : undefined;
  const variable = Array.isArray(toggle) && toggle[0] === 'var' ? String(toggle[1]) : undefined;
  const checked = (role: 'checkbox' | 'radio' | 'switch', value: unknown, label = n) => ({
    accessibilityRole: role, accessibilityLabel: label, accessibilityState: { checked: !!value },
  });
  if (page === 2 && setting) return checked('radio', state[n === 'English' ? '4084:72' : '4084:71']);
  if (page === 4 && variable === '2607:3695' && n !== 'Đăng ký')
    return checked('checkbox', state[variable], 'Tôi đồng ý với điều khoản và chính sách bảo mật.');
  if (page === 11 && variable) {
    const labels: Record<string,string> = {'2607:3512':'Dọn biển','2607:3515':'Sinh vật biển','2607:3518':'Khám phá biển','2607:3521':'Giảm rác nhựa'};
    return checked('checkbox', state[variable], labels[variable]);
  }
  if (page === 14 && setting) {
    const choice = actions.find(a => a[0] === 'set' && a[2] === true);
    if (choice?.[0] === 'set') return checked('radio', state[choice[1]]);
  }
  if (variable && (page === 17 || (page === 14 && (n === 'Tăng độ tương phản' || n === 'Giảm chuyển động'))))
    return checked('switch', state[variable]);
  if ((page === 30 || page === 35) && setting && n !== 'Đặt lại') {
    const key = setting[1];
    if (!visible && state[key]) return null;
    const labels: Record<string,string> = {
      '2304:3468':'Điểm rác gần bạn','2304:3477':'Chiến dịch sắp tới','2304:3486':'Tác động của tôi',
      '2304:3495':'Thử thách xanh','2304:3504':'Khám phá đại dương',
      '2304:3516':'Chờ xác minh','2304:3525':'Đã xác minh','2304:3534':'Đã dọn sạch',
    };
    return checked(page === 30 ? 'switch' : 'checkbox', state[key], labels[key]);
  }
  if (page === 38 && variable) return checked('checkbox', state[variable]);
  if (page === 39 && setting?.[1] === '2607:3263') {
    if (visible) return null;
    return checked('radio', state[setting[1]] === setting[2]);
  }
  if (page === 39 && variable === '2607:3315') return checked('checkbox', state[variable]);
  if ((page === 44 || page === 45) && setting)
    return checked('radio', state[page === 44 ? '2607:3588' : '2607:3595'] && state[setting[1]] === setting[2]);
  if (page === 54 && setting) return { accessibilityState: { expanded: n.startsWith('Thu gọn') } };
  if (page === 73 && action?.[0] === 'if') return checked('switch', state['4073:9']);
  if ((page === 97 || page === 98) && setting) {
    const active = actions.some(a => a[0] === 'set' && a[2] === '#103f43ff' &&
      ['4066:17','4066:20','4066:23','4066:40','4066:43','4066:46'].includes(a[1]) && state[a[1]] === a[2]);
    return {accessibilityRole: 'tab', accessibilityState: { selected: active }};
  }
  if (page === 100 && action?.[0] === 'if') {
    const key = n.startsWith('Toggle Hit') ? '4066:57' : n.startsWith('Điểm rác') ? '4066:60' : '4066:63';
    return checked('switch', state[key], key === '4066:57' ? 'Báo cáo ẩn danh' : n);
  }
  return {};
}
