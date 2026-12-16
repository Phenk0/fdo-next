import { PageHeading2 } from "@/components/shared/page-heading-2";
import { StarostaCard } from "@/app/(site)/student/starostat/_components/starosta-card";
import type { Starostat } from "@/generated/prisma/client";

type Props = {
  starostat: Starostat[];
};

export function Physical({ starostat }: Props) {
  return (
    <>
      <PageHeading2 title="Спеціальність А4.11 Середня освіта (Фізична культура)" />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {starostat.map((starosta) => (
          <StarostaCard key={starosta.id} starosta={starosta} />
        ))}
      </div>
    </>
  );
}
