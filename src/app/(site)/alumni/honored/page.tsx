import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { SportsmanGroup } from "@/generated/prisma/client";

import { getSportsmenList } from "@/features/sportsmen/queries/get-sportsmen-list";
import { SportsmenList } from "@/features/sportsmen/components/sportsmen-list";

export default async function HonoredPage() {
  const sportsmen = await getSportsmenList(SportsmanGroup.pride);

  return (
    <PageContainer>
      <PageHeading title="Наша гордість" />
      <SportsmenList sportsmen={sportsmen} />
    </PageContainer>
  );
}
