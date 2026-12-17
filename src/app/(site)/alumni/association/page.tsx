import { Suspense } from "react";

import { getAlumniAssociation } from "@/features/alumni/association/queries/get-alumni-association";
import { alumniSearchParamsCache } from "@/features/alumni/association/search-params-cache";

import { DepartmentSwitcher } from "@/components/shared/department-switcher";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { SuspenseRectangle } from "@/components/shared/suspense-rectangle";

import { AlumniList } from "@/features/alumni/association/components/alumni-list";
import { Specialty } from "@/generated/prisma/enums";

type Props = {
  searchParams: Promise<{ department?: string }>;
};

export default function AlumniAssociationPage({ searchParams }: Props) {
  return (
    <PageContainer>
      <PageHeading title="Спілка випускників факультету" />
      <Suspense fallback={null}>
        <DepartmentSwitcher />
      </Suspense>
      <SuspenseRectangle>
        <PageContent searchParams={searchParams} />
      </SuspenseRectangle>
    </PageContainer>
  );
}

async function PageContent({ searchParams }: Props) {
  const { department, search, page, sort, order } =
    await alumniSearchParamsCache.parse(searchParams);

  const specialty =
    department === "physical-education"
      ? Specialty.physical
      : Specialty.preschool;

  const results = await getAlumniAssociation({
    specialty,
    search,
    page,
    sort,
    order,
  });

  return <AlumniList {...results} />;
}
