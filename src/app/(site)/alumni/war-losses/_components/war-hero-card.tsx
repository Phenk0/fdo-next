import Image from "next/image";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { markdownComponents } from "@/features/news/components/markdown-components";

type WarHeroData = {
  name: string;
  photoUrl: string;
  content: string[];
};

type Props = {
  hero: WarHeroData;
};

export function WarHeroCard({ hero }: Props) {
  return (
    <article className="flow-root rounded bg-linear-to-br from-card to-muted p-4 shadow-lg md:p-6">
      {hero.photoUrl && (
        <div className="float-left mb-3 mr-4 max-w-[45%] md:max-w-[40%]">
          <Image
            src={hero.photoUrl}
            alt={hero.name}
            width={1200}
            height={1200}
            sizes="(max-width: 768px) 45vw, 40vw"
            className="h-auto max-h-[75vh] min-w-[40%] w-auto max-w-full border-8 rounded border-black object-contain grayscale transition-[filter] duration-700 hover:grayscale-0 md:border-10"
          />
        </div>
      )}
      <h2 className="mb-4 text-xl font-bold tracking-tight">{hero.name}</h2>

      {hero.content.map((block, index) => (
        <div
          key={index}
          className="leading-relaxed text-justify text-foreground/80 space-y-2"
        >
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={markdownComponents}
          >
            {block}
          </ReactMarkdown>
        </div>
      ))}
      <p className="mt-5 font-bold">
        Слава ГЕРОЯМ!
        <br />
        Вічна пам’ять!
      </p>
    </article>
  );
}
