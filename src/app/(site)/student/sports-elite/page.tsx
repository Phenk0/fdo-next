import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { SportsmanGroup } from "@/generated/prisma/enums";

import { getSportsmenList } from "@/features/sportsmen/queries/get-sportsmen-list";
import { SportsmenList } from "@/features/sportsmen/components/sportsmen-list";

export default async function SportsmenPage() {
  const sportsmen = await getSportsmenList(SportsmanGroup.elite);

  return (
    <PageContainer>
      <PageHeading title="Спортивна еліта університету" />
      <SportsmenList sportsmen={sportsmen} />
    </PageContainer>
  );
}
