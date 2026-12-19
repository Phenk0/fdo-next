import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { regulationList } from "@/app/(site)/about/regulations/_regulation-list";
import { PageExternalLink } from "@/components/shared/page-external-link";

export default function RegulationsPage() {
  return (
    <PageContainer>
      <PageHeading title="Нормативні документи" />
      {regulationList.map((regulation) => (
        <p key={regulation.text}>
          <PageExternalLink href={regulation.url}>
            {regulation.text}
          </PageExternalLink>
        </p>
      ))}
    </PageContainer>
  );
}
