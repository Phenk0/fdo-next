import {
  LucideClipboardPenLine,
  LucideFileText,
  LucideListChecks,
} from "lucide-react";
import { BranchLinks } from "@/components/shared/branch-links";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";

import { routes } from "@/config/routes";

const branchItems = [
  {
    title: "Положення про конкурс, оголошення",
    href: routes.student.scienceProjectContestZdzn.newsRegulation,
    icon: LucideFileText,
  },
  {
    title: "Реєстрація учасників конкурсу",
    href: routes.student.scienceProjectContestZdzn.registration,
    icon: LucideClipboardPenLine,
  },
  {
    title: "Перебіг конкурсного відбору",
    href: routes.student.scienceProjectContestZdzn.flow,
    icon: LucideListChecks,
  },
];

export default function ScienceProjectContestZdznPage() {
  return (
    <PageContainer>
      <Breadcrumbs
        items={[{ label: "Здобувачам освіти", href: routes.student.index }]}
      />
      <PageHeading title="Всеукраїнський конкурс наукових робіт для студентської молоді «Здорова дитина – здорова нація»" />
      <BranchLinks items={branchItems} />
    </PageContainer>
  );
}
