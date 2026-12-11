import type { Components } from "react-markdown";
import { LucideExternalLink, LucideLink } from "lucide-react";

export const markdownComponents: Components = {
  a: ({ href, children, ...props }) => {
    const isExternal = /^https?:\/\//i.test(href ?? "");

    return (
      <a
        href={href}
        {...props}
        className="inline-flex items-baseline gap-0.5 text-primary dark:text-secondary-foreground underline-offset-4 hover:underline"
        {...(isExternal
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        <span>{children}</span>
        {isExternal ? (
          <LucideExternalLink
            className="relative size-3.5 shrink-0 opacity-80"
            aria-hidden="true"
          />
        ) : (
          <LucideLink
            className="relative size-3.5 shrink-0 opacity-80"
            aria-hidden="true"
          />
        )}
      </a>
    );
  },
};
