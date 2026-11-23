// サイトのアイコン（「R.」の文字）の絵柄（SVG）。
// ブラウザのタブ、iPhone・Android のホーム画面のアイコンは、すべてこの絵柄から作る（src/app/icon.tsx、apple-icon.tsx）。
// ロゴ「RYO TECH.」の頭文字と、山吹色の点を組み合わせている。文字はフォントを使わず、太い線で描く。
// Android で丸く切り抜かれても欠けないよう、図形は中心から半径 72 の円の中に収める。

const APP_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2f6ca6"/>
      <stop offset="1" stop-color="#12304f"/>
    </linearGradient>
    <linearGradient id="dot" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffd978"/>
      <stop offset="1" stop-color="#e09a2b"/>
    </linearGradient>
  </defs>
  <rect width="180" height="180" fill="url(#bg)"/>
  <!-- 文字と点をまとめて中央に置き、少しだけ縮める -->
  <g transform="translate(90 90) scale(0.96) translate(-97.5 -92)">
    <path d="M54 134 V50 H92 A25 25 0 0 1 92 100 H54 M86 100 L110 134" fill="none" stroke="#ffffff" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="140" cy="133" r="11" fill="url(#dot)"/>
  </g>
</svg>`;

// 画像として読み込めるように、SVG を data URI（文字列で表した画像）に変換したもの
export const APP_ICON_DATA_URI = `data:image/svg+xml;base64,${Buffer.from(APP_ICON_SVG).toString("base64")}`;

// アイコンの背景に近い色（ホーム画面から開いたときの起動画面の色に使う）
export const APP_ICON_BACKGROUND = "#12304f";
