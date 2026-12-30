import Link from "next/link";
import { LucideArrowUpRight, type LucideIcon } from "lucide-react";
import { PageHeading4 } from "@/components/shared/page-heading-4";

export type BranchLinkItem = {
  title: string;
  href: string;
  description?: string;
  icon?: LucideIcon;
};

type Props = {
  items: BranchLinkItem[];
};

export function BranchLinks({ items }: Props) {
  return (
    <nav aria-label="Підрозділи">
      <ul className="space-y-3">
        {items.map(({ title, href, description, icon: Icon }) => (
          <li key={href}>
            <Link
              href={href}
              className="group flex min-w-0 items-center gap-4 rounded-xl border bg-card p-4 transition-colors hover:bg-muted/50 sm:p-5"
            >
              {Icon && (
                <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary dark:bg-primary/60 dark:text-primary-foreground/80">
                  <Icon className="size-5" />
                </div>
              )}

              <div className="min-w-0 flex-1 space-y-1">
                <PageHeading4 title={title} />

                {description && (
                  <p className="text-sm leading-relaxed text-muted-foreground lg:text-base">
                    {description}
                  </p>
                )}
              </div>

              <LucideArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
