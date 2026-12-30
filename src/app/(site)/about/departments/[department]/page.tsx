import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { DepartmentContent } from "@/features/departments/components/department-content";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { departments } from "@/features/departments/config/departments";
import { routes } from "@/config/routes";
import { PageParagraph } from "@/components/shared/page-paragraph";

type Props = {
  params: Promise<{ department: string }>;
};

export default async function DepartmentPage({ params }: Props) {
  return (
    <PageContainer>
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
    </PageContainer>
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

        <PageParagraph className="text-muted-foreground">
          Науково-педагогічний склад кафедри
        </PageParagraph>
      </header>

      <DepartmentContent department={department.value} />
    </div>
  );
}
