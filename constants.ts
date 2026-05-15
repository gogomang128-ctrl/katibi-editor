import { PaperType, PaperSize, BorderStyleOption, FontOption } from './types';

export const PAPER_TYPES: PaperType[] = [
  { id: 'white', name: 'أبيض كلاسيكي', className: 'paper-white', preview: '#ffffff' },
  { id: 'cream', name: 'كريمي', className: 'paper-cream', preview: '#f5f0e1' },
  { id: 'aged', name: 'عتيق', className: 'paper-aged', preview: '#e8d5b7' },
  { id: 'yellow', name: 'أصفر فاتح', className: 'paper-yellow', preview: '#fffde0' },
  { id: 'light-blue', name: 'أزرق فاتح', className: 'paper-light-blue', preview: '#f0f7ff' },
  { id: 'light-green', name: 'أخضر فاتح', className: 'paper-light-green', preview: '#f0fff4' },
  { id: 'rose', name: 'وردي', className: 'paper-rose', preview: '#fff5f5' },
  { id: 'lavender', name: 'لافندر', className: 'paper-lavender', preview: '#f5f0ff' },
];

export const PAPER_SIZES: PaperSize[] = [
  { id: 'a4', name: 'A4', width: 210, height: 297, description: '210 × 297 مم' },
  { id: 'a5', name: 'A5', width: 148, height: 210, description: '148 × 210 مم' },
  { id: 'a3', name: 'A3', width: 297, height: 420, description: '297 × 420 مم' },
  { id: 'letter', name: 'Letter', width: 216, height: 279, description: '216 × 279 مم' },
  { id: 'legal', name: 'Legal', width: 216, height: 356, description: '216 × 356 مم' },
  { id: 'b5', name: 'B5', width: 176, height: 250, description: '176 × 250 مم' },
  { id: 'executive', name: 'Executive', width: 184, height: 267, description: '184 × 267 مم' },
];

export const BORDER_STYLES: BorderStyleOption[] = [
  { id: 'none', name: 'بدون إطار', className: 'border-style-none' },
  { id: 'simple', name: 'بسيط', className: 'border-style-simple' },
  { id: 'double', name: 'مزدوج', className: 'border-style-double' },
  { id: 'dashed', name: 'متقطع', className: 'border-style-dashed' },
  { id: 'dotted', name: 'منقط', className: 'border-style-dotted' },
  { id: 'ornate', name: 'مزخرف', className: 'border-style-ornate' },
  { id: 'elegant', name: 'أنيق', className: 'border-style-elegant' },
  { id: 'arabic', name: 'عربي', className: 'border-style-arabic' },
  { id: 'golden', name: 'ذهبي', className: 'border-style-golden' },
  { id: 'shadow', name: 'ظل', className: 'border-style-shadow' },
];

export const FONTS: FontOption[] = [
  // خطوط كوفية وتقليدية
  { id: 'amiri', name: 'أميري', family: "'Amiri', serif", category: 'كلاسيكي', preview: 'بسم الله الرحمن الرحيم' },
  { id: 'scheherazade', name: 'شهرزاد', family: "'Scheherazade New', serif", category: 'كلاسيكي', preview: 'بسم الله الرحمن الرحيم' },
  { id: 'lateef', name: 'لطيف', family: "'Lateef', serif", category: 'كلاسيكي', preview: 'بسم الله الرحمن الرحيم' },
  { id: 'aref-ruqaa', name: 'عارف رقعة', family: "'Aref Ruqaa', serif", category: 'رقعة', preview: 'بسم الله الرحمن الرحيم' },
  { id: 'noto-naskh', name: 'نوتو نسخ', family: "'Noto Naskh Arabic', serif", category: 'نسخ', preview: 'بسم الله الرحمن الرحيم' },
  { id: 'katibeh', name: 'كاتبة', family: "'Katibeh', serif", category: 'زخرفي', preview: 'بسم الله الرحمن الرحيم' },
  { id: 'mirza', name: 'ميرزا', family: "'Mirza', serif", category: 'زخرفي', preview: 'بسم الله الرحمن الرحيم' },
  // خطوط حديثة
  { id: 'cairo', name: 'القاهرة', family: "'Cairo', sans-serif", category: 'حديث', preview: 'بسم الله الرحمن الرحيم' },
  { id: 'tajawal', name: 'تجول', family: "'Tajawal', sans-serif", category: 'حديث', preview: 'بسم الله الرحمن الرحيم' },
  { id: 'reem-kufi', name: 'ريم كوفي', family: "'Reem Kufi', sans-serif", category: 'كوفي', preview: 'بسم الله الرحمن الرحيم' },
  { id: 'el-messiri', name: 'المسيري', family: "'El Messiri', sans-serif", category: 'حديث', preview: 'بسم الله الرحمن الرحيم' },
  { id: 'mada', name: 'مدى', family: "'Mada', sans-serif", category: 'حديث', preview: 'بسم الله الرحمن الرحيم' },
  { id: 'harmattan', name: 'هرمتان', family: "'Harmattan', sans-serif", category: 'حديث', preview: 'بسم الله الرحمن الرحيم' },
  { id: 'lemonada', name: 'ليمونادة', family: "'Lemonada', cursive", category: 'إبداعي', preview: 'بسم الله الرحمن الرحيم' },
  { id: 'markazi', name: 'مركزي', family: "'Markazi Text', serif", category: 'كلاسيكي', preview: 'بسم الله الرحمن الرحيم' },
];

export const FONT_SIZES = [8, 9, 10, 11, 12, 14, 16, 18, 20, 24, 28, 32, 36, 42, 48, 56, 64, 72];

export const COLORS = [
  '#000000', '#434343', '#666666', '#999999', '#b7b7b7', '#cccccc', '#d9d9d9', '#efefef', '#f3f3f3', '#ffffff',
  '#980000', '#ff0000', '#ff9900', '#ffff00', '#00ff00', '#00ffff', '#4a86e8', '#0000ff', '#9900ff', '#ff00ff',
  '#e6b8af', '#f4cccc', '#fce5cd', '#fff2cc', '#d9ead3', '#d0e0e3', '#c9daf8', '#cfe2f3', '#d9d2e9', '#ead1dc',
  '#dd7e6b', '#ea9999', '#f9cb9c', '#ffe599', '#b6d7a8', '#a2c4c9', '#a4c2f4', '#9fc5e8', '#b4a7d6', '#d5a6bd',
  '#cc4125', '#e06666', '#f6b26b', '#ffd966', '#93c47d', '#76a5af', '#6d9eeb', '#6fa8dc', '#8e7cc3', '#c27ba0',
];
