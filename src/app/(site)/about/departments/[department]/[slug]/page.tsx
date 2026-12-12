import { Suspense } from "react";
import { notFound } from "next/navigation";
import { departments } from "@/features/departments/config/departments";
import { FacultyEmployeeProfile } from "@/features/departments/components/faculty-employee-profile";
import { routes } from "@/config/routes";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";

type Props = {
  params: Promise<{
    department: string;
    slug: string;
  }>;
};

export default function EmployeePage({ params }: Props) {
  return (
    <Suspense
      fallback={<div className="min-h-96 animate-pulse rounded-xl bg-muted" />}
    >
      <EmployeeContent params={params} />
    </Suspense>
  );
}

async function EmployeeContent({ params }: Props) {
  const { department: slug, slug: employeeSlug } = await params;

  const department = departments.find(
    (item) => item.value.toLowerCase() === slug,
  );

  if (!department) notFound();

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Кафедри", href: routes.about.departments.index },
          {
            label: department.label,
            href: routes.about.departments.department(department.value),
          },
        ]}
      />
      <FacultyEmployeeProfile
        department={department.value}
        slug={employeeSlug}
      />
    </>
  );
}
