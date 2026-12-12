import Image from "next/image";
import Link from "next/link";
import { LucideUserRound } from "lucide-react";
import type { Department } from "@/generated/prisma/enums";
import { routes } from "@/config/routes";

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
      className="group flex items-center gap-4 rounded-xl border p-4 transition-colors hover:border-primary/50 dark:hover:border-secondary-foreground/50"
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
        <h3 className="font-semibold group-hover:text-primary dark:group-hover:text-secondary-foreground">
          {employee.name}
        </h3>
        {employee.academicTitle && (
          <p className="text-sm text-muted-foreground">
            {employee.academicTitle}
          </p>
        )}
        <p className="text-sm">{employee.jobTitle}</p>
      </div>
    </Link>
  );
}
