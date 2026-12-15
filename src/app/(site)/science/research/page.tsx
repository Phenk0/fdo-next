import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { BranchLinks } from "@/components/shared/branch-links";
import { routes } from "@/config/routes";
import { LucideDumbbell, LucideHeartPulse } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";

const branchItems = [
  {
    title: "Здоров'я дитини",
    href: routes.science.research.childHealth.index,
    icon: LucideHeartPulse,
  },
  {
    title: "Інноваційні спортивно-педагогічні технології",
    href: routes.science.research.sportLab.index,
    icon: LucideDumbbell,
  },
];

export default function ResearchPage() {
  return (
    <PageContainer>
      <Breadcrumbs items={[{ label: "Наука", href: routes.science.index }]} />
      <PageHeading title="Науково-дослідні лабораторії" />

      <BranchLinks items={branchItems} />
    </PageContainer>
  );
}
