"use client";
// ↑ 矢印ボタンでの切り替えや、今どの実績を見ているかの表示はブラウザで動くため、クライアントコンポーネントにしている。

import { useRef, useState, type ReactNode } from "react";
import styles from "./WorksCarousel.module.css";

type WorksCarouselProps = {
  slides: { key: string; label: string; content: ReactNode }[]; // 1枚ずつの中身と、読み上げ用の名前
};

// 制作実績を1件ずつ横に切り替えて見せるカルーセル。
// 横スクロールの仕組み（scroll-snap）で作っているので、スマートフォンでは指でスワイプでき、
// PCでは矢印ボタンと下の点で切り替えられる。
export function WorksCarousel({ slides }: WorksCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const count = slides.length;

  // 指定した番号の実績まで横にスクロールする
  const goTo = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const next = Math.max(0, Math.min(count - 1, index));
    track.scrollTo({ left: next * track.clientWidth });
  };

  // スクロールした位置から、今どの実績を見ているかを計算する
  const onScroll = () => {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    setActive(Math.round(track.scrollLeft / track.clientWidth));
  };

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div role="region" aria-roledescription="カルーセル" aria-label="制作実績">
      <div
        ref={trackRef}
        className={styles.track}
        onScroll={onScroll}
        // キーボードでもこの部分を選んで、左右の矢印キーでスクロールできるようにする
        tabIndex={0}
      >
        {slides.map((slide, index) => (
          <div
            key={slide.key}
            className={styles.slide}
            role="group"
            aria-roledescription="スライド"
            aria-label={`${index + 1} / ${count}：${slide.label}`}
            // 画面の外にある実績のリンクには、Tab キーで移動しないようにする
            inert={index !== active}
          >
            {slide.content}
          </div>
        ))}
      </div>

      {count > 1 && (
        <div className={styles.controls}>
          <div className={styles.position}>
            <span className={styles.counter}>
              <b>{pad(active + 1)}</b> / {pad(count)}
            </span>
            <div className={styles.dots}>
              {slides.map((slide, index) => (
                <button
                  key={slide.key}
                  type="button"
                  className={styles.dot}
                  aria-label={`${slide.label}を見る`}
                  aria-current={index === active ? "true" : undefined}
                  onClick={() => goTo(index)}
                />
              ))}
            </div>
          </div>
          <div className={styles.arrows}>
            <button
              type="button"
              className={styles.arrow}
              aria-label="前の実績"
              disabled={active === 0}
              onClick={() => goTo(active - 1)}
            >
              <ArrowIcon direction="left" />
            </button>
            <button
              type="button"
              className={styles.arrow}
              aria-label="次の実績"
              disabled={active === count - 1}
              onClick={() => goTo(active + 1)}
            >
              <ArrowIcon direction="right" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function ArrowIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {direction === "left" ? <path d="M19 12H5M11 6l-6 6 6 6" /> : <path d="M5 12h14M13 6l6 6-6 6" />}
    </svg>
  );
}
