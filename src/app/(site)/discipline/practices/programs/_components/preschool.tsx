import { PageHeading2 } from "@/components/shared/page-heading-2";
import { PageExternalLink } from "@/components/shared/page-external-link";
import { preschoolPrograms } from "@/app/(site)/discipline/practices/programs/_data/data";

export function Preschool() {
  return (
    <section className="space-y-4">
      <PageHeading2 title="Програми педагогічних практик спеціальності 012 Дошкільна освіта на 2024–25 навчальний рік" />

      <ul className="list-inside list-disc space-y-3">
        {preschoolPrograms.map(({ title, href }) => (
          <li key={href}>
            <PageExternalLink href={href}>{title}</PageExternalLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
