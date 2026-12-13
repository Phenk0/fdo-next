import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { BranchLinks } from "@/components/shared/branch-links";
import { routes } from "@/config/routes";

const branchItems = [
  {
    title: "Графік освітнього процесу",
    href: routes.discipline.educationalSchedule,
  },
  {
    title: "Розклад атестації здобувачів освіти",
    href: routes.discipline.examination.index,
  },
  {
    title: "Освітні програми",
    href: routes.discipline.programs.index,
  },
  {
    title: "Нормативні ОК",
    href: routes.discipline.regulatoryOk,
  },
  {
    title: "Вибіркові ОК",
    href: routes.discipline.selectiveOk,
  },
  {
    title: "Дуальна освіта",
    href: routes.discipline.dual,
  },
  {
    title: "Неформальна освіта",
    href: routes.discipline.nonFormalEducation,
  },
  {
    title: "Академічна мобільність",
    href: routes.discipline.academicMobility,
  },
  {
    title: "Практична підготовка",
    href: routes.discipline.practices.index,
  },
  {
    title: "Результати атестації",
    href: routes.discipline.resultsAttestation.index,
  },
];

export default function DisciplinePage() {
  return (
    <PageContainer>
      <PageHeading title="Навчання" />
      <BranchLinks items={branchItems} />
    </PageContainer>
  );
}
