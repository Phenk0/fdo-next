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
    title: "Результати проміжної атестації",
    href: routes.discipline.resultsAttestation.intermediate,
    icon: LucideCalendarDays,
  },
  {
    title: "Результати семестрової атестації",
    href: routes.discipline.resultsAttestation.semester,
    icon: LucideCalendarCheck,
  },
  {
    title: "Результати підсумкової атестації",
    href: routes.discipline.resultsAttestation.final,
    icon: LucideClipboardCheck,
  },
];

export default function ResultsAttestationPage() {
  return (
    <PageContainer>
      <PageHeading title="Результати атестації" />

      <BranchLinks items={branchItems} />
    </PageContainer>
  );
}
