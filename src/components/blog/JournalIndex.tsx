"use client";
// ↑ カテゴリのボタンで絞り込む処理はブラウザで動くため、クライアントコンポーネントにしている。

import Link from "next/link";
import { useState } from "react";
import { formatDate } from "@/lib/date";
import type { Category, PostMeta } from "@/lib/posts";
import styles from "./JournalIndex.module.css";

type JournalIndexProps = {
  posts: PostMeta[];
  // 絞り込みボタンに並べるカテゴリと記事数。渡さなければボタンを出さない（トップページ）
  categories?: { category: Category; count: number }[];
};

// 記事一覧。画像を使わず、大きな文字の目次のように並べる。
// トップページと /blog の両方で使う。絞り込みボタンは /blog だけに出す。
export function JournalIndex({ posts, categories = [] }: JournalIndexProps) {
  // 選んでいるカテゴリ。null のときは「すべて」
  const [selected, setSelected] = useState<Category | null>(null);
  const shown = selected ? posts.filter((post) => post.category === selected) : posts;

  return (
    <>
      {categories.length > 1 && (
        <div className={styles.filters} role="group" aria-label="カテゴリで絞り込む">
          <button
            type="button"
            className={styles.filter}
            aria-pressed={selected === null}
            onClick={() => setSelected(null)}
          >
            すべて<sup>{posts.length}</sup>
          </button>
          {categories.map(({ category, count }) => (
            <button
              key={category}
              type="button"
              className={styles.filter}
              aria-pressed={selected === category}
              onClick={() => setSelected(category)}
            >
              {category}
              <sup>{count}</sup>
            </button>
          ))}
        </div>
      )}

      {shown.length === 0 ? (
        <p className={styles.empty}>まだ記事がありません。</p>
      ) : (
        <ul className={styles.list}>
          {shown.map((post) => (
            <li key={post.slug} className="reveal">
              <Link href={`/blog/${post.slug}`} className={styles.row}>
                <span className={styles.meta}>
                  <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.minutes} MIN
                </span>
                <div>
                  <h3 className={styles.title}>{post.title}</h3>
                  {post.description && <p className={styles.description}>{post.description}</p>}
                </div>
                <span className={styles.tags}>
                  <span>{post.category}</span>
                </span>
                <span className={styles.arrow} aria-hidden="true">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
