// サイトのアイコン（テントと焚き火）の絵柄（SVG）。
// ブラウザのタブ、iPhone・Android のホーム画面のアイコンは、すべてこの絵柄から作る（src/app/icon.tsx、apple-icon.tsx）。
// 藍色のグラデーションに、太い線1本のテント（プログラムの記号「^」にも見える形）と、山吹色の焚き火を置いている。
// Android で丸く切り抜かれても欠けないよう、図形は中心から半径 72 の円の中に収める。

const APP_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2f6ca6"/>
      <stop offset="1" stop-color="#12304f"/>
    </linearGradient>
    <linearGradient id="fire" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffd978"/>
      <stop offset="1" stop-color="#e09a2b"/>
    </linearGradient>
  </defs>
  <rect width="180" height="180" fill="url(#bg)"/>
  <!-- テント -->
  <path d="M42 128 L90 50 L138 128" fill="none" stroke="#ffffff" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>
  <!-- 焚き火 -->
  <path d="M90 91 C 99 103 107 111 106 122 C 105 133 98 138 90 138 C 82 138 75 133 74 122 C 73 111 81 103 90 91 Z" fill="url(#fire)"/>
</svg>`;

// 画像として読み込めるように、SVG を data URI（文字列で表した画像）に変換したもの
export const APP_ICON_DATA_URI = `data:image/svg+xml;base64,${Buffer.from(APP_ICON_SVG).toString("base64")}`;

// アイコンの背景に近い色（ホーム画面から開いたときの起動画面の色に使う）
export const APP_ICON_BACKGROUND = "#12304f";
