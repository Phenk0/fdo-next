import { Suspense } from "react";
import { notFound } from "next/navigation";
import { departments } from "@/features/departments/config/departments";
import { DepartmentContent } from "@/features/departments/components/department-content";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { routes } from "@/config/routes";
import { PageHeading } from "@/components/shared/page-heading";

type Props = {
  params: Promise<{ department: string }>;
};

export default async function DepartmentPage({ params }: Props) {
  return (
    <>
      <Breadcrumbs
        items={[{ label: "Кафедри", href: routes.about.departments.index }]}
      />
      <Suspense
        fallback={
          <div className="min-h-96 animate-pulse rounded-xl bg-muted" />
        }
      >
        <DepartmentPageContent params={params} />
      </Suspense>
    </>
  );
}

async function DepartmentPageContent({ params }: Props) {
  const { department: slug } = await params;

  const department = departments.find(
    (item) => item.value.toLowerCase() === slug,
  );

  if (!department) notFound();

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <PageHeading title={department.label} />

        <p className="text-muted-foreground">
          Науково-педагогічний склад кафедри
        </p>
      </header>

      <DepartmentContent department={department.value} />
    </div>
  );
}
