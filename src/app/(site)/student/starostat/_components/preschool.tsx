import { PageHeading2 } from "@/components/shared/page-heading-2";
import type { Starostat } from "@/generated/prisma/client";
import { StarostaCard } from "@/app/(site)/student/starostat/_components/starosta-card";

type Props = {
  starostat: Starostat[];
};

export function Preschool({ starostat }: Props) {
  return (
    <>
      <PageHeading2 title="Спеціальність 012 Дошкільна освіта" />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {starostat.map((starosta) => (
          <StarostaCard key={starosta.id} starosta={starosta} />
        ))}
      </div>
    </>
  );
}
