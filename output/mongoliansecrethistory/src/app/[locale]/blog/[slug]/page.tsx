import { notFound } from "next/navigation";
import { useLocale } from "next-intl";
import { getPostBySlug } from "@/lib/mock";
import { Link } from "@/i18n/routing";
import FadeIn from "@/components/motion/FadeIn";
import { ArrowLeft } from "lucide-react";

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const locale = useLocale();
  const { slug } = await params;
  const post = getPostBySlug(slug, locale);

  if (!post) notFound();

  const formattedDate = new Date(post.publishedDate ?? post.createdAt).toLocaleDateString(
    locale === "mn" ? "mn-MN" : "en-US",
    { year: "numeric", month: "long", day: "numeric" },
  );

  return (
    <section className="bg-canvas px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <FadeIn>
          <Link
            href="/blog"
            className="mb-8 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Blog
          </Link>

          <article>
            <span className="mb-4 inline-block tracking-[0.2em] text-amber-600 text-xs font-medium uppercase">
              BLOG & NEWS
            </span>
            <h1 className="mb-4 font-display text-3xl font-light tracking-tight text-primary md:text-4xl">
              {post.title}
            </h1>
            <time className="mb-8 block text-sm text-muted">{formattedDate}</time>

            <div
              className="prose-custom max-w-none font-body text-secondary leading-relaxed [&_h2]:mt-10 [&_h2]:mb-4 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-light [&_h2]:text-primary [&_p]:mb-5 [&_p]:leading-7"
              dangerouslySetInnerHTML={{ __html: post.content ?? "" }}
            />
          </article>
        </FadeIn>
      </div>
    </section>
  );
}
