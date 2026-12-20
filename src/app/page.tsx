import { JournalIndex } from "@/components/blog/JournalIndex";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ContactLink } from "@/components/home/ContactLink";
import { Masthead } from "@/components/home/Masthead";
import { WorksBand } from "@/components/home/WorksBand";
import { Container } from "@/components/layout/Container";
import { ProfileSummary } from "@/components/profile/ProfileSummary";
import { homeProjects } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";
import { getAllPosts } from "@/lib/posts";

export const metadata = pageMetadata({ path: "/" });

// トップページに表示する最新記事の件数
const LATEST_POST_COUNT = 5;

// トップページ（/）
// 上から順に、大きなロゴとキャンプの景色、記事一覧、制作実績、プロフィール、お問い合わせを並べる。
export default function Home() {
  const posts = getAllPosts();
  // 記事一覧は新しい順に並んでいるので、先頭から5件を取り出す
  const latest = posts.slice(0, LATEST_POST_COUNT);

  return (
    <>
      <Masthead />

      {/* 上の紹介文との間は詰める（PCは上の余白を小さめに、スマートフォンはさらに小さく） */}
      <section className="pt-16 pb-28 max-sm:pt-8 max-sm:pb-20">
        <Container>
          <SectionHeading
            title="Journal"
            ja="記事"
            more={{ href: "/blog", label: "すべての記事" }}
            className="reveal"
          />
          <JournalIndex posts={latest} />
        </Container>
      </section>

      {/* 制作実績はカルーセルで切り替える。featured: true の実績が最初に表示される */}
      {homeProjects.length > 0 && <WorksBand projects={homeProjects} />}

      <section className="py-28 max-sm:py-20">
        <Container>
          <SectionHeading title="About" ja="プロフィール" className="reveal" />
          <div className="reveal">
            <ProfileSummary showLink />
          </div>
        </Container>
      </section>

      <section className="pb-28 max-sm:pb-20">
        <Container className="reveal">
          <ContactLink />
        </Container>
      </section>
    </>
  );
}
