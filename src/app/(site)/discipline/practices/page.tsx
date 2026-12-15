import { routes } from "@/config/routes";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { BranchLinks } from "@/components/shared/branch-links";
import {
  LucideClipboardList,
  LucideHandshake,
  LucideNewspaper,
} from "lucide-react";

const branchItems = [
  {
    title: "Новини педагогічної практики",
    href: routes.discipline.practices.news,
    icon: LucideNewspaper,
  },
  {
    title: "Програми педагогічних практик",
    href: routes.discipline.practices.programs,
    icon: LucideClipboardList,
  },
  {
    title: "Угоди з базами практик",
    href: routes.discipline.practices.agreements,
    icon: LucideHandshake,
  },
];

export default function ExaminationPage() {
  return (
    <PageContainer>
      <PageHeading title="Розклад атестації здобувачів освіти" />

      <BranchLinks items={branchItems} />
    </PageContainer>
  );
}
