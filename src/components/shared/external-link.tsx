import { LucideExternalLink } from "lucide-react";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ExternalLinkProps = {
  href: string;
  children?: ReactNode;
  className?: string;
};

export function ExternalLink({
  href,
  children,
  className,
  ...props
}: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      {...props}
      className={cn(
        " group inline-flex items-baseline gap-0.5 text-primary dark:text-secondary-foreground underline-offset-4 hover:underline",
        className,
      )}
    >
      <span>{children}</span>
      <LucideExternalLink
        className="relative size-3.5 shrink-0 opacity-80 group-hover:size-4"
        aria-hidden="true"
      />
    </a>
  );
}
