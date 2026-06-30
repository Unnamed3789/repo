import { useTranslations } from "next-intl";
import { useLocale } from "next-intl";
import { getPosts } from "@/lib/mock";
import { BlogCard } from "@/components/sections/BlogCard";
import FadeIn from "@/components/motion/FadeIn";
import StaggerContainer from "@/components/motion/StaggerContainer";

export default function BlogPage() {
  const t = useTranslations("blogPage");
  const locale = useLocale();
  const posts = getPosts(locale);

  return (
    <section className="bg-canvas px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <FadeIn>
          <span className="mb-4 inline-block tracking-[0.2em] text-amber-600 text-xs font-medium uppercase">
            BLOG & NEWS
          </span>
          <h1 className="mb-4 font-display text-4xl font-light tracking-tight text-primary md:text-5xl">
            Latest from Mongolia
          </h1>
          <p className="mb-12 max-w-2xl text-lg text-secondary">
            {t("subtitle")}
          </p>
        </FadeIn>

        <StaggerContainer className="grid gap-8 sm:grid-cols-2">
          {posts.map((post, i) => (
            <FadeIn key={post._id} delay={i * 0.08}>
              <BlogCard post={post} />
            </FadeIn>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
