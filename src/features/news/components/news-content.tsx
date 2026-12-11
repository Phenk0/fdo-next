import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import {
  type NewsContent,
  newsContentSchema,
} from "@/features/news/schemas/news-content.schema";
import { NewsImageGallery } from "@/features/news/components/news-image-gallery";
import { Suspense } from "react";
import { markdownComponents } from "@/features/news/components/markdown-components";

type Props = {
  content: NewsContent;
};

export function NewsContent({ content }: Props) {
  const result = newsContentSchema.safeParse(content);

  if (!result.success) {
    return (
      <p className="text-sm text-destructive">
        Не вдалося відобразити вміст публікації.
      </p>
    );
  }

  return (
    <div className="space-y-8">
      {result.data.map((block, index) => {
        switch (block.type) {
          case "paragraph":
            return (
              <div key={index} className="leading-relaxed text-justify">
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={markdownComponents}
                >
                  {block.text}
                </ReactMarkdown>
              </div>
            );

          case "imageGallery":
            return (
              <Suspense key={index}>
                <NewsImageGallery images={block.images} />
              </Suspense>
            );

          case "pdf":
            return (
              <section key={index} className="space-y-3">
                <iframe
                  src={block.url}
                  title={block.title ?? "PDF документ"}
                  className="h-[70vh] min-h-100 w-full rounded-lg border"
                />
                <a
                  href={block.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-primary hover:underline"
                >
                  {block.title ?? "Відкрити PDF документ"}
                </a>
              </section>
            );

          case "video":
            return (
              <a
                key={index}
                href={block.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                {block.title ?? "Переглянути відео"}
              </a>
            );
        }
      })}
    </div>
  );
}
