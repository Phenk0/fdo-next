import { notFound } from "next/navigation";
import { departments } from "@/features/departments/config/departments";
import { FacultyEmployeeProfile } from "@/features/departments/components/faculty-employee-profile";
import { routes } from "@/config/routes";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { SuspenseRectangle } from "@/components/shared/suspense-rectangle";

type Props = {
  params: Promise<{
    department: string;
    slug: string;
  }>;
};

export default function EmployeePage({ params }: Props) {
  return (
    <SuspenseRectangle>
      <EmployeeContent params={params} />
    </SuspenseRectangle>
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
