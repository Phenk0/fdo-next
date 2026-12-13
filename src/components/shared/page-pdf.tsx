import { LucideExternalLink } from "lucide-react";

type Props = {
  url: string;
  title?: string;
};

export function PagePdf({ url, title = "PDF документ" }: Props) {
  return (
    <section className="flex min-w-0 flex-col gap-3">
      <iframe
        src={`${url}#view=FitH`}
        title={title}
        className="h-[calc(100dvh-14rem)] min-h-125 w-full rounded-lg border"
      />

      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 text-sm text-primary hover:underline dark:text-secondary-foreground"
      >
        {title}
        <LucideExternalLink className="size-3.5" />
      </a>
    </section>
  );
}
