import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";

import {
  Users as LucideUsers,
  ClipboardList as LucideClipboardList,
  FileBarChart as LucideFileBarChart,
} from "lucide-react";
import { BranchLinks } from "@/components/shared/branch-links";
import { routes } from "@/config/routes";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";

const branchItems = [
  {
    title: "Професорсько-викладацький склад лабораторії",
    href: routes.science.research.sportLab.personnel,
    icon: LucideUsers,
  },
  {
    title: "План роботи лабораторії",
    href: routes.science.research.sportLab.plan,
    icon: LucideClipboardList,
  },
  {
    title: "Звіт про діяльність науково-дослідної лабораторії за минулий рік",
    href: routes.science.research.sportLab.report,
    icon: LucideFileBarChart,
  },
];

export default function SportLabPage() {
  return (
    <PageContainer>
      <Breadcrumbs
        items={[
          { label: "Наука", href: routes.science.index },
          {
            label: "Науково-дослідні лабораторії",
            href: routes.science.research.index,
          },
        ]}
      />
      <PageHeading title="Науково-дослідна лабораторія: Інноваційні спортивно-педагогічні технології" />

      <BranchLinks items={branchItems} />
    </PageContainer>
  );
}
