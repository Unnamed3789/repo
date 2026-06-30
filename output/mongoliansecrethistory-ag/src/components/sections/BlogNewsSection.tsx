import { useTranslations } from "next-intl";
import FadeIn from "@/components/motion/FadeIn";
import { getPosts } from "@/lib/mock/posts";
import { BlogCard } from "@/components/sections/BlogCard";

export default function BlogNewsSection() {
  const t = useTranslations("blog");
  const posts = getPosts().slice(0, 3);

  return (
    <section className="bg-surface py-24">
      <div className="mx-auto max-w-7xl px-8">
        <FadeIn>
          <p className="mb-4 text-xs tracking-widest text-[#c084fc] uppercase">
            {t("sectionLabel")}
          </p>
          <h2 className="mb-16 text-4xl font-light font-display text-primary">
            {t("sectionTitle")}
          </h2>
        </FadeIn>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <FadeIn key={post._id} delay={i * 0.1}>
              <BlogCard post={post} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

