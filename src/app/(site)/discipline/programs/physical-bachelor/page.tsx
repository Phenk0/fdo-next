import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { routes } from "@/config/routes";

export default function PhysicalBachelorPage() {
  return (
    <PageContainer>
      <Breadcrumbs
        items={[
          { label: "Навчання", href: routes.discipline.index },
          { label: "Освітні програми", href: routes.discipline.programs.index },
        ]}
      />
      <PageHeading title="ОПП Середня освіта (Фізична культура та організація спортивно масової і туристичної роботи)" />
    </PageContainer>
  );
}
