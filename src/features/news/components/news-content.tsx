import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import {
  type NewsContent,
  newsContentSchema,
} from "@/features/news/schemas/news-content.schema";
import { ImageGallery } from "@/components/shared/media/image-gallery";
import { Suspense } from "react";
import { markdownComponents } from "@/features/news/components/markdown-components";
import { PdfDocument } from "@/components/shared/media/pdf-document";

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
    <div className="space-y-4 lg:space-y-8">
      {result.data.map((block, index) => {
        switch (block.type) {
          case "paragraph":
            return (
              <div
                key={index}
                className="leading-relaxed text-justify lg:text-lg"
              >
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
                <ImageGallery images={block.images} />
              </Suspense>
            );

          case "pdf":
            return (
              <PdfDocument
                key={index}
                url={block.url}
                title={block.title ?? "Відкрити PDF документ"}
              />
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
