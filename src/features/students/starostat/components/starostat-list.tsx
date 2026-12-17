import { PageHeading2 } from "@/components/shared/page-heading-2";
import { StarostaCard } from "@/features/students/starostat/components/starosta-card";
import type { Specialty, Starostat } from "@/generated/prisma/client";

type Props = {
  starostat: Starostat[];
  specialty: Specialty;
};

export function StarostatList({ starostat, specialty }: Props) {
  const title =
    specialty === "physical"
      ? "Спеціальність А4.11 Середня освіта (Фізична культура)"
      : "Спеціальність A2 Дошкільна освіта";

  return (
    <>
      <PageHeading2 title={title} />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {starostat.map((starosta) => (
          <StarostaCard key={starosta.id} starosta={starosta} />
        ))}
      </div>
    </>
  );
}
