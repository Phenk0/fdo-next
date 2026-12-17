import { Suspense } from "react";

import { getAlumniReviews } from "@/features/alumni/reviews/queries/get-alumni-reviews";

import { DepartmentSwitcher } from "@/components/shared/department-switcher";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { SuspenseRectangle } from "@/components/shared/suspense-rectangle";
import { YouTubeEmbed } from "@/components/shared/media/youtube-embed";

import { Physical } from "./_components/physical";
import { Preschool } from "./_components/preschool";
import { Specialty } from "@/generated/prisma/enums";

type Props = {
  searchParams: Promise<{ department?: string }>;
};

export default function AlumniReviewsPage({ searchParams }: Props) {
  return (
    <PageContainer>
      <PageHeading title="Студенти і випускники про факультет" />

      <Suspense fallback={null}>
        <DepartmentSwitcher />
      </Suspense>

      <SuspenseRectangle>
        <PageContent searchParams={searchParams} />
      </SuspenseRectangle>

      <section>
        <YouTubeEmbed
          videoId="BgF5TCt0JuY"
          title="З Всеукраїнським Днем Дошкілля !!!"
        />
      </section>
    </PageContainer>
  );
}

async function PageContent({ searchParams }: Props) {
  const { department } = await searchParams;

  const isModePhysical = department === "physical-education";
  const { alumniReviews } = await getAlumniReviews({
    specialty: isModePhysical ? Specialty.physical : Specialty.preschool,
  });

  return isModePhysical ? (
    <Physical alumniReviews={alumniReviews} />
  ) : (
    <Preschool alumniReviews={alumniReviews} />
  );
}
