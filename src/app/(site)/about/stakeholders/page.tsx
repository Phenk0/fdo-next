import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { BranchLinks } from "@/components/shared/branch-links";
import { routes } from "@/config/routes";
import { LucideBookOpen, LucideCalendarDays, LucideUsers } from "lucide-react";

const branchItems = [
  {
    title: "Склад ради стейкхолдерів",
    href: routes.about.stakeholders.personnel,
    icon: LucideUsers,
  },
  {
    title: "План роботи ради стейкхолдерів",
    href: routes.about.stakeholders.plan,
    icon: LucideCalendarDays,
  },
  {
    title: "Положення про раду стейкхолдерів",
    href: routes.about.stakeholders.provisions,
    icon: LucideBookOpen,
  },
];

export default function StakeholdersPage() {
  return (
    <PageContainer>
      <PageHeading title="Рада стейкхолдерів" />

      <BranchLinks items={branchItems} />
    </PageContainer>
  );
}
