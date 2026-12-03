import { SectionHeading } from "@/components/common/SectionHeading";
import { Container } from "@/components/layout/Container";
import { ProjectFeature } from "@/components/projects/ProjectFeature";
import type { Project } from "@/data/projects";
import { treeLine } from "@/lib/trees";
import { Spotlight } from "./Spotlight";
import styles from "./WorksBand.module.css";
import { WorksCarousel } from "./WorksCarousel";

// 欄の下に並べる森の形（ビルド時に計算する）
const TREES = treeLine({ seed: 7, base: 392, amp: 10, hill: 300, minH: 110, maxH: 250, scale: 1.15 });

// トップページの制作実績の欄。藍色の背景に、実績を1件ずつ大きく表示し、カルーセルで切り替える。
// 並び順は呼び出し側（src/app/page.tsx）で決める（featured: true の実績が先頭）。
export function WorksBand({ projects }: { projects: Project[] }) {
  return (
    <Spotlight className={styles.band}>
      <svg className={styles.trees} viewBox="0 0 2000 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <path d={TREES} />
      </svg>
      <div className={styles.spot} aria-hidden="true" />
      <Container className={styles.inner}>
        <SectionHeading title="Works" ja="制作実績" more={{ href: "/projects", label: "すべての制作実績" }} onBand />
        <WorksCarousel
          slides={projects.map((project) => ({
            key: project.title,
            label: project.title,
            content: <ProjectFeature project={project} tone="band" />,
          }))}
        />
      </Container>
    </Spotlight>
  );
}
