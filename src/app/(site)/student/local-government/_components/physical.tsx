import { PageHeading2 } from "@/components/shared/page-heading-2";
import { LocalGovernmentCard } from "@/app/(site)/student/local-government/_components/local-government-card";
import type { LocalGovernment } from "@/generated/prisma/client";

type Props = {
  localGovernors: LocalGovernment[];
};

export function Physical({ localGovernors }: Props) {
  return (
    <>
      <PageHeading2 title="Спеціальність А4.11 Середня освіта (Фізична культура)" />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {localGovernors.map((governor) => (
          <LocalGovernmentCard key={governor.id} localGovernor={governor} />
        ))}
      </div>
    </>
  );
}
