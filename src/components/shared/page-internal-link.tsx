import { ReactNode } from "react";
import Link from "next/link";
import { LucideArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ExternalLinkProps = {
  href: string;
  children?: ReactNode;
  className?: string;
};

export function PageInternalLink({
  href,
  children,
  className,
  ...props
}: ExternalLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-baseline gap-0.5 text-primary dark:text-sidebar-primary underline-offset-4 hover:underline",
        className,
      )}
      {...props}
    >
      <span>{children}</span>
      <LucideArrowUpRight
        aria-hidden="true"
        className="ml-1 size-4 inline-block transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </Link>
  );
}
