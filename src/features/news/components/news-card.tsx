import { getHomeNews } from "@/features/news/queries/get-home-news";
import Link from "next/link";
import { routes } from "@/config/routes";
import { cn } from "@/lib/utils";
import { newsContentSchema } from "@/features/news/schemas/news-content.schema";
import Image from "next/image";
import {
  LucideFileText,
  ImageIcon as LucideImageIcon,
  LucideVideo,
} from "lucide-react";
import { getDate } from "@/lib/get-date";

type NewsItem = Awaited<ReturnType<typeof getHomeNews>>[number];

function getPlainText(markdown: string) {
  return markdown
    .replace(/\\([\\`*_{}\[\]()#+\-.!>])/g, "$1") // <- unescape Markdown
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1") // <- images: keep alt text
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1") // <- links: keep link text
    .replace(/^#{1,6}\s+/gm, "") // <- headings
    .replace(/^\s*>\s?/gm, "") // <- blockquotes
    .replace(/^\s*[-*+]\s+/gm, "") // <- unordered lists
    .replace(/^\s*\d+\.\s+/gm, "") // <- ordered lists
    .replace(/(\*\*|__)(.*?)\1/g, "$2") // <- bold
    .replace(/(\*|_)(.*?)\1/g, "$2") // <- italic
    .replace(/~~(.*?)~~/g, "$1") // <- strikethrough
    .replace(/`([^`]+)`/g, "$1") // <- inline code
    .replace(/\s+/g, " ")
    .trim();
}

export function NewsCard({
  news,
  featured = false,
  className,
}: {
  news: NewsItem;
  featured?: boolean;
  className?: string;
}) {
  const parsedContent = newsContentSchema.safeParse(news.content);
  const blocks = parsedContent.success ? parsedContent.data : [];

  const image = blocks.find((block) => block.type === "imageGallery")
    ?.images[0];
  const pdf = blocks.find((block) => block.type === "pdf");
  const video = blocks.find((block) => block.type === "video");

  const previewUrl = image?.url ?? pdf?.preview ?? video?.preview;
  const previewAlt =
    image?.alt ?? pdf?.title ?? video?.title ?? news.title ?? "";

  const description = getPlainText(
    blocks.find((block) => block.type === "paragraph")?.text ?? "",
  );

  const cardContent = (
    <>
      <div
        className={cn(
          "relative overflow-hidden rounded-lg bg-muted",
          featured ? "aspect-16/9" : "aspect-16/7",
        )}
      >
        {previewUrl ? (
          <Image
            src={previewUrl}
            alt={previewAlt}
            fill
            loading="eager"
            unoptimized
            sizes={featured ? "(min-width: 1280px) 50vw, 100vw" : "40vw"}
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex size-full items-center justify-center">
            {pdf ? (
              <LucideFileText className="size-8 text-muted-foreground" /> // <- added
            ) : video ? (
              <LucideVideo className="size-8 text-muted-foreground" /> // <- added
            ) : (
              <LucideImageIcon className="size-8 text-muted-foreground" />
            )}
          </div>
        )}
      </div>

      <div className="space-y-1.5">
        <time
          dateTime={news.createdAt.toISOString()}
          className="text-xs text-muted-foreground"
        >
          {getDate(news.createdAt)}
        </time>

        {news.title && (
          <h3
            className={cn(
              "font-semibold leading-snug group-hover:text-primary dark:group-hover:text-secondary-foreground line-clamp-3",
              featured ? "text-lg sm:text-xl" : "text-sm",
            )}
            title={news.title}
          >
            {news.title}
          </h3>
        )}

        {featured && description && (
          <p className="line-clamp-2 text-sm text-muted-foreground">
            {description}
          </p>
        )}
      </div>
    </>
  );

  return (
    <article className={cn("min-w-0", className)}>
      <Link
        href={routes.news.article(news.slug)}
        className="group block space-y-2"
        prefetch={featured}
      >
        {cardContent}
      </Link>
    </article>
  );
}
