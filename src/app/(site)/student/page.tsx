import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { BranchLinks } from "@/components/shared/branch-links";
import { routes } from "@/config/routes";
import {
  LucideActivity,
  LucideChartNoAxesCombined,
  LucideDumbbell,
  LucideHeartHandshake,
  LucideMicroscope,
  LucideTrophy,
  LucideUserRoundCheck,
  LucideUsers,
} from "lucide-react";

const branchItems = [
  {
    title: "Студентське самоврядування",
    href: routes.student.localGovernment,
    icon: LucideUsers,
  },
  {
    title: "Старостат",
    href: routes.student.starostat,
    icon: LucideUserRoundCheck,
  },
  {
    title: "Рейтинг успішності",
    href: routes.student.rating,
    icon: LucideChartNoAxesCombined,
  },
  {
    title: "Студентська наука",
    href: routes.student.science,
    icon: LucideMicroscope,
  },
  {
    title: "«Здорова дитина – здорова нація»",
    href: routes.student.scienceProjectContestZdzn.index,
    icon: LucideHeartHandshake,
  },
  {
    title: "Позанавчальна робота",
    href: routes.student.extracurricular,
    icon: LucideActivity,
  },
  {
    title: "Наша гордість",
    href: routes.alumni.honored,
    icon: LucideTrophy,
  },
  {
    title: "Спортивна еліта університету",
    href: routes.student.sportsElite,
    icon: LucideDumbbell,
  },
];

export default function StudentPage() {
  return (
    <PageContainer>
      <PageHeading title="Здобувачам освіти" />
      <BranchLinks items={branchItems} />
    </PageContainer>
  );
}
