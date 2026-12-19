import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { FacultyEmployeeProfile } from "@/features/departments/components/faculty-employee-profile";
import { PageContainer } from "@/components/shared/page-container";
import { SuspenseRectangle } from "@/components/shared/suspense-rectangle";
import { departments } from "@/features/departments/config/departments";
import { routes } from "@/config/routes";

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
    <PageContainer>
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
    </PageContainer>
  );
}
