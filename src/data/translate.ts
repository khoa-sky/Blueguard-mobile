import { state } from './prototype';
import { englishEarly } from './englishEarly';
import { englishReports } from './englishReports';
import { englishLate } from './englishLate';
import { englishPanels } from './englishPanels';

const english: Record<string, string> = { ...englishPanels, ...englishEarly, ...englishReports, ...englishLate };

export function translate(text: string): string {
  if (!state['4084:72']) return text;
  if (Object.prototype.hasOwnProperty.call(english, text)) return english[text];
  const countdown = text.match(/^Gửi lại mã sau (\d+) giây$/);
  if (countdown) return 'Resend in ' + countdown[1] + 's';
  if (/^(Nhựa|Lưới|Kim loại\/kính|Khác)(, | \+)/.test(text)) {
    return text.replace(/Nhựa|Lưới|Kim loại\/kính|Khác/g, part => english[part] || part);
  }
  return text;
}
