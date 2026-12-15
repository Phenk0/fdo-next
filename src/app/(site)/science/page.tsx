import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { BranchLinks } from "@/components/shared/branch-links";
import { routes } from "@/config/routes";
import {
  LucideFlaskConical,
  LucideGlobe2,
  LucideHandshake,
} from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";

const branchItems = [
  {
    title: "Науково-дослідні лабораторії",
    href: routes.science.research.index,
    icon: LucideFlaskConical,
  },
  {
    title: "Міжнародна діяльність",
    href: routes.science.international.index,
    icon: LucideGlobe2,
  },
  {
    title: "Співпраця з громадськими організаціями. Реалізація проєктів",
    href: routes.science.projectImplementation,
    icon: LucideHandshake,
  },
];

export default function SciencePage() {
  return (
    <PageContainer>
      <PageHeading title="Наука" />
      <BranchLinks items={branchItems} />
    </PageContainer>
  );
}
