import Image from "next/image";
import Link from "next/link";
import { type Article, formatDate, kindLabels, readingMinutes } from "@/data/mediazona";
import { cn, IMAGE_BLUR_DATA_URL } from "@/lib/utils";

// The kind label + title carry the card; the cover is an optional extra. No
// placeholder box for articles without one.
export function ArticleCard({
  article,
  tone = "light",
}: {
  article: Article;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <Link
      href={`/mediazona/${article.slug}`}
      className={cn(
        "group flex h-full flex-col border transition-colors",
        dark
          ? "border-paper/15 hover:border-brand"
          : "border-slate/15 bg-paper hover:border-brand"
      )}
    >
      {article.cover && (
        <div className="relative aspect-[1200/630] w-full overflow-hidden bg-paper-dim">
          <Image
            src={article.cover.src}
            alt=""
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 480px"
            placeholder="blur"
            blurDataURL={IMAGE_BLUR_DATA_URL}
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6 md:p-8">
      <div className="mb-5 flex items-center gap-3 font-label-md text-xs uppercase tracking-[0.14em]">
        <span className={dark ? "text-brand" : "text-brand-deep"}>{kindLabels[article.kind]}</span>
        <span className={dark ? "text-paper/40" : "text-slate/50"} aria-hidden="true">
          /
        </span>
        <span className={dark ? "text-paper/60" : "text-slate"}>{readingMinutes(article)} min čtení</span>
      </div>
      <h3
        className={cn(
          "mb-4 font-display-lg text-xl font-bold leading-snug md:text-2xl",
          dark ? "text-paper" : "text-ink"
        )}
        style={{ textWrap: "balance" }}
      >
        {article.title}
      </h3>
      <p
        className={cn("mb-6 line-clamp-3 text-sm leading-relaxed md:text-base", dark ? "text-paper/65" : "text-slate")}
      >
        {article.answer}
      </p>
      <div
        className={cn(
          "mt-auto flex items-center justify-between font-label-md text-label-md uppercase tracking-wider",
          dark ? "text-paper/60" : "text-slate"
        )}
      >
        <time dateTime={article.published}>{formatDate(article.published)}</time>
        <span
          className={cn(
            "transition-transform group-hover:translate-x-1",
            dark ? "text-paper" : "text-ink"
          )}
          aria-hidden="true"
        >
          →
        </span>
      </div>
      </div>
    </Link>
  );
}
