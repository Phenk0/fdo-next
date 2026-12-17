import { Suspense } from "react";

import { getAlumniReviews } from "@/features/alumni/reviews/queries/get-alumni-reviews";

import { DepartmentSwitcher } from "@/components/shared/department-switcher";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { PageHeading2 } from "@/components/shared/page-heading-2";
import { SuspenseRectangle } from "@/components/shared/suspense-rectangle";
import { VideoPlayer } from "@/components/shared/media/video-player";
import { YouTubeEmbed } from "@/components/shared/media/youtube-embed";

import { AlumniReviewsList } from "@/features/alumni/reviews/components/alumni-reviews-list";

import { Specialty } from "@/generated/prisma/enums";
import { alumniReviewsSearchParamsCache } from "@/features/alumni/reviews/search-params-cache";

type Props = {
  searchParams: Promise<{ department?: string; page?: number }>;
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
      <hr />
      <section className="space-y-3">
        <PageHeading2
          title="Привітання вихователів та викладачів зі Всеукраїнським Днем Дошкілля
          від студентів факультету дошкільної освіти ГНПУ ім. О. Довженка"
        />
        <YouTubeEmbed
          videoId="BgF5TCt0JuY"
          title="З Всеукраїнським Днем Дошкілля !!!"
          poster="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/aside%2Fcomments%2FBgF5TCt0JuY.jpg?alt=media"
        />
      </section>
      <hr />
      <section className="space-y-3">
        <PageHeading2 title="Відео-привітання із 148-річчам університету" />
        <VideoPlayer
          src="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/aside%2Fcomments%2Fgreetings-yaschenko-k.webm?alt=media"
          poster="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/aside%2Fcomments%2Fthumbnail-comments-yaschenko.webp?alt=media"
          title="Відео-привітання із 148-річчам університету"
        />
      </section>
    </PageContainer>
  );
}

async function PageContent({ searchParams }: Props) {
  const { department, page } =
    await alumniReviewsSearchParamsCache.parse(searchParams);

  const specialty =
    department === "physical-education"
      ? Specialty.physical
      : Specialty.preschool;
  const results = await getAlumniReviews({
    specialty,
    page,
  });

  return <AlumniReviewsList specialty={specialty} {...results} />;
}
