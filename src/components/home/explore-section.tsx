import Link from "next/link";
import {
  LucideArrowUpRight,
  LucideBookOpen,
  LucideFlaskConical,
  LucideUsers,
  LucideUserRound,
} from "lucide-react";

import { PageHeading2 } from "@/components/shared/page-heading-2";
import { PageHeading4 } from "@/components/shared/page-heading-4";
import { PageParagraph } from "@/components/shared/page-paragraph";
import { routes } from "@/config/routes";

const exploreItems = [
  {
    title: "Освітня діяльність",
    description: "Освітні програми, спеціальності та навчання.",
    href: routes.discipline.index,
    icon: LucideBookOpen,
  },
  {
    title: "Наукова діяльність",
    description: "Дослідження, наукові проєкти та публікації.",
    href: routes.science.index,
    icon: LucideFlaskConical,
  },
  {
    title: "Студентське життя",
    description: "Ініціативи, події, спорт і самоврядування.",
    href: routes.student.index,
    icon: LucideUsers,
  },
  {
    title: "Наша команда",
    description: "Викладачі, кафедри та науково-педагогічний колектив.",
    href: routes.about.departments.index,
    icon: LucideUserRound,
  },
];

export function ExploreSection() {
  return (
    <section aria-labelledby="explore-title" className="space-y-5">
      <PageHeading2 title="Відкрийте для себе факультет" />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {exploreItems.map(({ title, description, href, icon: Icon }) => (
          <Link
            key={title}
            href={href}
            className="group flex min-w-0 items-start gap-4 rounded-xl border bg-card p-4 transition-colors hover:bg-muted/50 sm:p-5"
          >
            <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary dark:bg-primary/60 dark:text-primary-foreground/80">
              <Icon className="size-5" />
            </div>

            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <PageHeading4 className="leading-snug" title={title} />

                <LucideArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
              </div>

              <PageParagraph className="leading-relaxed text-muted-foreground text-start">
                {description}
              </PageParagraph>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
