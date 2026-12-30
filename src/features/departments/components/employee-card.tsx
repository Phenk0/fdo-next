import Image from "next/image";
import Link from "next/link";
import { LucideUserRound } from "lucide-react";
import type { Department } from "@/generated/prisma/enums";
import { routes } from "@/config/routes";
import { PageHeading3 } from "@/components/shared/page-heading-3";
import { PageParagraph } from "@/components/shared/page-paragraph";

type Props = {
  employee: {
    name: string;
    slug: string;
    photoUrl: string | null;
    academicTitle: string | null;
    jobTitle: string;
  };
  department: Department;
};

export function EmployeeCard({ employee, department }: Props) {
  return (
    <Link
      href={routes.about.departments.employee(department, employee.slug)}
      className="group flex items-center gap-4 rounded-xl border p-4 transition-colors hover:border-primary/50 dark:hover:border-sidebar-primary/50"
    >
      <div className="relative size-20 shrink-0 overflow-hidden rounded-full bg-muted">
        {employee.photoUrl ? (
          <Image
            src={employee.photoUrl}
            alt={employee.name}
            fill
            sizes="80px"
            className="object-cover"
            unoptimized
          />
        ) : (
          <LucideUserRound className="size-full p-5 text-muted-foreground" />
        )}
      </div>

      <div className="min-w-0 space-y-1">
        <PageHeading3
          className="group-hover:text-primary dark:group-hover:text-sidebar-primary"
          title={employee.name}
        />
        {employee.academicTitle && (
          <PageParagraph className="text-muted-foreground">
            {employee.academicTitle}
          </PageParagraph>
        )}
        <PageParagraph>{employee.jobTitle}</PageParagraph>
      </div>
    </Link>
  );
}
