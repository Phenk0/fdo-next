import { PageHeading2 } from "@/components/shared/page-heading-2";
import { LocalGovernmentCard } from "@/features/students/local-government/components/local-government-card";
import type { LocalGovernment, Specialty } from "@/generated/prisma/client";

type Props = {
  localGovernors: LocalGovernment[];
  specialty: Specialty;
};

export function LocalGovernmentList({ localGovernors, specialty }: Props) {
  const title =
    specialty === "physical"
      ? "Спеціальність А4.11 Середня освіта (Фізична культура)"
      : "Спеціальність A2 Дошкільна освіта";

  return (
    <>
      <PageHeading2 title={title} />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {localGovernors.map((governor) => (
          <LocalGovernmentCard key={governor.id} localGovernor={governor} />
        ))}
      </div>
    </>
  );
}
