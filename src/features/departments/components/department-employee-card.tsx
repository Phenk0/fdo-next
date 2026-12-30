import Image from "next/image";
import Link from "next/link";
import { LucideArrowUpRight, LucideMail, LucideUserRound } from "lucide-react";
import type { Department } from "@/generated/prisma/enums";
import { routes } from "@/config/routes";
import { cn } from "@/lib/utils";
import { PageHeading3 } from "@/components/shared/page-heading-3";
import { PageParagraph } from "@/components/shared/page-paragraph";

type Props = {
  department: Department;
  employee: {
    id: string;
    name: string;
    slug: string;
    photoUrl: string | null;
    academicTitle: string | null;
    emails: string[];
    jobTitle: string;
  };
  isDepartmentHead?: boolean;
};

export function DepartmentEmployeeCard({
  department,
  employee,
  isDepartmentHead = false,
}: Props) {
  return (
    <article
      className={cn(
        "flex flex-col overflow-hidden rounded-xl border bg-card transition-colors",
        isDepartmentHead && "border-primary/50 dark:border-sidebar-primary/50",
      )}
    >
      <Link
        href={routes.about.departments.employee(department, employee.slug)}
        className="group flex flex-1 flex-col p-5"
      >
        <div className="flex gap-5">
          <div className="relative aspect-3/4 w-28 shrink-0 overflow-hidden rounded-lg bg-muted">
            {employee.photoUrl ? (
              <Image
                src={employee.photoUrl}
                alt={employee.name}
                fill
                sizes="112px"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                unoptimized
              />
            ) : (
              <LucideUserRound className="size-full p-7 text-muted-foreground" />
            )}
          </div>

          <div className="min-w-0 space-y-2">
            <PageHeading3
              className="leading-snug group-hover:text-primary dark:group-hover:text-sidebar-primary"
              title={employee.name}
            />

            {employee.academicTitle && (
              <PageParagraph className="text-muted-foreground">
                {employee.academicTitle}
              </PageParagraph>
            )}

            <PageParagraph>{employee.jobTitle}</PageParagraph>
          </div>
        </div>

        <div className="mt-auto flex items-center justify-end gap-1 pt-4 text-sm font-medium text-muted-foreground transition-colors group-hover:text-foreground">
          Переглянути профіль
          <LucideArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </Link>

      {employee.emails.length > 0 && (
        <div className="space-y-2 border-t bg-muted/30 px-5 py-4">
          {employee.emails.map((email) => (
            <div key={email} className="flex items-start gap-2 text-sm">
              <LucideMail className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
              <a
                href={`mailto:${email}`}
                className="break-all hover:text-primary hover:underline dark:hover:text-sidebar-primary"
              >
                {email}
              </a>
            </div>
          ))}
        </div>
      )}
    </article>
  );
}
