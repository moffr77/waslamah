import { arDigits } from './prayer';

/* الصفر لوحده بيتكتب «صفر»: النقطة الصغيرة بتتقرا عيب في الواجهة */
export const arCount = (value: number): string => (value === 0 ? 'صفر' : arDigits(value));
