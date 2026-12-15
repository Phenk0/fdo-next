import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { routes } from "@/config/routes";
import { PageHeading } from "@/components/shared/page-heading";
import { PageContainer } from "@/components/shared/page-container";
import { BranchLinks } from "@/components/shared/branch-links";
import { LucideGlobe, LucideGraduationCap } from "lucide-react";

const branchItems = [
  {
    title: "Еразмус+, модуль Жан Моне",
    href: routes.science.international.jeanMonnet,
    icon: LucideGlobe,
  },
  {
    title: "Стажування",
    href: routes.science.international.internship,
    icon: LucideGraduationCap,
  },
];
export default function InternationalPage() {
  return (
    <PageContainer>
      <Breadcrumbs items={[{ label: "Наука", href: routes.science.index }]} />
      <PageHeading title="Міжнародна діяльність" />

      <BranchLinks items={branchItems} />
    </PageContainer>
  );
}
