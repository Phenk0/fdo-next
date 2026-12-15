import { routes } from "@/config/routes";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { BranchLinks } from "@/components/shared/branch-links";
import {
  LucideCalendarCheck,
  LucideCalendarDays,
  LucideClipboardCheck,
} from "lucide-react";

const branchItems = [
  {
    title: "Розклад підсумкової атестації",
    href: routes.discipline.examination.attestationSchedule,
    icon: LucideClipboardCheck,
  },
  {
    title: "Розклад проміжної атестації",
    href: routes.discipline.examination.intermediateAttestationSchedule,
    icon: LucideCalendarCheck,
  },
  {
    title: "Розклад заліково-екзаменаційної сесії",
    href: routes.discipline.examination.sessionSchedule,
    icon: LucideCalendarDays,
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
