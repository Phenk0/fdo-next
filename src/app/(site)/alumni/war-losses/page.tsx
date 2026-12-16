import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { WarHeroCard } from "@/app/(site)/alumni/war-losses/_components/war-hero-card";
import { warHeroes } from "@/app/(site)/alumni/war-losses/_data/war-heroes";

export default function WarLossesPage() {
  return (
    <PageContainer>
      <PageHeading title="Вони здобували перемогу" />

      {warHeroes.map((hero) => (
        <WarHeroCard key={hero.name} hero={hero} />
      ))}
    </PageContainer>
  );
}
