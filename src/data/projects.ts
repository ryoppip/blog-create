// 制作実績のデータ。新しい実績はこの配列に1件ずつ追加する。
// 型（Project）を決めておくと、項目の書き忘れや書き間違いをエディタが教えてくれる。

export type Project = {
  title: string;
  description: string;
  kind: string; // 種類（例：個人ブログ兼ポートフォリオ）
  role: string; // 担当した範囲
  techs: string[]; // 使用技術
  year: number; // 制作した年
  host?: string; // 公開先（? は「書かなくてもよい」という意味）
  github?: string; // ソースコードのURL
  url?: string; // 公開先のURL
  featured?: boolean; // true にするとトップページにも表示する
};

export const projects: Project[] = [
  {
    title: "CAMP GUILD",
    description:
      "友達とのキャンプを、企画から日程調整、持ち物と買い出し、キャンプ場の予約、割り勘、写真の思い出までひとつにまとめる Web アプリです。仲間の集まりを「ギルド」、キャンプの募集を「クエスト」と呼ぶ冒険の世界観で作り、LINE の招待リンクからはログインなしでも参加できます。",
    kind: "キャンプ計画 Webアプリ（開発中）",
    role: "設計、デザイン、実装",
    techs: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Supabase"],
    year: 2026,
    host: "Vercel",
    // アプリの画面（/home）はログインが必要なので、誰でも見られる紹介ページ（トップ）にリンクする
    url: "https://camp-app-kappa.vercel.app/",
    github: "https://github.com/ryoppip/camp-app",
    featured: true,
  },
  {
    title: "Habit Quest",
    description:
      "目標を決めて習慣を記録すると、目標ごとの動物キャラクターがマッチョに育っていく習慣管理アプリです。タスク、習慣ごとのスタンプカード、育てたキャラクターのコレクションも備え、ログインと二段階認証で自分のデータを守ります。",
    kind: "習慣管理 Webアプリ",
    role: "設計、デザイン、実装",
    techs: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "Vitest"],
    year: 2026,
    host: "Vercel",
    // 本番用のURL。公開のたびに作られる専用のURL（〜-xxxxx-ryoya4.vercel.app）はログインが必要なので使わない
    url: "https://habit-quest-ashy-two.vercel.app/",
    github: "https://github.com/ryoppip/task-app",
    featured: true,
  },
  {
    title: "RYO TECH",
    description:
      "このサイトです。Web開発の学習記録と制作実績を発信する個人ブログとして、設計から公開まで自分で作りました。",
    kind: "個人ブログ兼ポートフォリオ",
    role: "設計、デザイン、実装、公開",
    techs: ["Next.js", "React", "TypeScript", "Tailwind CSS", "MDX"],
    year: 2026,
    host: "Vercel",
    url: "https://blog-create-seven.vercel.app/",
    github: "https://github.com/ryoppip/blog-create",
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

// トップページのカルーセルに並べる順番。featured: true の実績を先頭にし、残りをその後ろに並べる
export const homeProjects = [...featuredProjects, ...projects.filter((project) => !project.featured)];
