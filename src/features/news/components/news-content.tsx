import Image from "next/image";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import {
  type NewsContent,
  newsContentSchema,
} from "@/features/news/schemas/news-content.schema";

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
              <div key={index} className="leading-relaxed">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {block.text}
                </ReactMarkdown>
              </div>
            );

          case "imageGallery":
            return (
              <div
                key={index}
                className="grid grid-cols-1 gap-4 sm:grid-cols-2"
              >
                {block.images.map((image, imageIndex) => (
                  <figure key={`${image.url}-${imageIndex}`}>
                    <Image
                      src={image.url}
                      alt={image.alt ?? ""}
                      width={1200}
                      height={800}
                      unoptimized
                      className="h-auto w-full rounded-lg object-contain"
                    />
                  </figure>
                ))}
              </div>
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
