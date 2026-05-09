import type { Shiori } from '@/types/shiori';

const now = Date.now();
const day = 24 * 60 * 60 * 1000;

// Inline base64 placeholder (1x1 transparent PNG). React Native では本来は require アセットだが、
// Web/Expo Go の挙動を統一するため small data URI を使用
const PAPER_GRADIENT =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 600 800">
       <defs>
         <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
           <stop offset="0%" stop-color="#F8F1DF"/>
           <stop offset="100%" stop-color="#E5DAB8"/>
         </linearGradient>
       </defs>
       <rect width="600" height="800" fill="url(#g)"/>
       <text x="50" y="180" font-family="serif" font-size="22" fill="#5C4F38">第三章</text>
       <text x="50" y="240" font-family="serif" font-size="18" fill="#5C4F38">朝の光が部屋に射し込んで、</text>
       <text x="50" y="270" font-family="serif" font-size="18" fill="#5C4F38">古い本のページを優しく</text>
       <text x="50" y="300" font-family="serif" font-size="18" fill="#5C4F38">照らしていた。</text>
       <text x="50" y="380" font-family="serif" font-size="18" fill="#5C4F38">「忘れたくない言葉が</text>
       <text x="50" y="410" font-family="serif" font-size="18" fill="#5C4F38">  そこにあった。」</text>
     </svg>`,
  );

const PAPER_GRADIENT_2 =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 600 800">
       <rect width="600" height="800" fill="#EFE6CF"/>
       <rect x="40" y="120" width="520" height="2" fill="#7E6B43"/>
       <text x="50" y="200" font-family="serif" font-size="22" fill="#3D2E0E">夜の歌</text>
       <text x="50" y="280" font-family="serif" font-size="18" fill="#3D2E0E">月の光は静かに、</text>
       <text x="50" y="310" font-family="serif" font-size="18" fill="#3D2E0E">川の水面を撫でていた。</text>
       <text x="50" y="370" font-family="serif" font-size="18" fill="#3D2E0E">私たちはまだ知らない、</text>
       <text x="50" y="400" font-family="serif" font-size="18" fill="#3D2E0E">明日の自分が何を選ぶかを。</text>
     </svg>`,
  );

const PAPER_GRADIENT_3 =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 600 800">
       <rect width="600" height="800" fill="#F5EBD3"/>
       <text x="60" y="200" font-family="serif" font-size="20" fill="#5A4218">「本を読むことは、</text>
       <text x="60" y="240" font-family="serif" font-size="20" fill="#5A4218"> 過去から未来への手紙を</text>
       <text x="60" y="280" font-family="serif" font-size="20" fill="#5A4218"> 受け取ることだ。」</text>
       <text x="60" y="380" font-family="serif" font-size="14" fill="#8A7B53">— エッセイ集より</text>
     </svg>`,
  );

export const SAMPLE_SHIORIS: Shiori[] = [
  {
    id: 'sample-1',
    imageUri: PAPER_GRADIENT,
    isSample: true,
    comment: '朝の光と本のページに、忘れたくない時間があった',
    bookTitle: '朝の光と本（サンプル）',
    createdAt: now - 1 * day,
  },
  {
    id: 'sample-2',
    imageUri: PAPER_GRADIENT_2,
    isSample: true,
    comment: '明日の自分が何を選ぶか、誰にも分からない',
    bookTitle: '夜の歌（サンプル）',
    createdAt: now - 4 * day,
  },
  {
    id: 'sample-3',
    imageUri: PAPER_GRADIENT_3,
    isSample: true,
    comment: '本は過去から未来への手紙',
    bookTitle: 'エッセイ集（サンプル）',
    createdAt: now - 12 * day,
  },
];
