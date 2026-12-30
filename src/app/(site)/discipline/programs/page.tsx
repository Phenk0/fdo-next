import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { PageHeading2 } from "@/components/shared/page-heading-2";
import { BranchLinks } from "@/components/shared/branch-links";
import { PageHeading3 } from "@/components/shared/page-heading-3";
import { routes } from "@/config/routes";
import { LucideExternalLink } from "lucide-react";
import { PageHeading4 } from "@/components/shared/page-heading-4";

const programGroups = {
  preschool: {
    bachelor: {
      title: "ОС Бакалавр",
      programs: [
        {
          title: "Дошкільна освіта та мова і література (англійська)",
          href: routes.discipline.programs.preschool.english,
        },
        {
          title: "Дошкільна освіта та психолого-педагогічний супровід",
          href: routes.discipline.programs.preschool.psychology,
        },
        {
          title: "Дошкільна освіта та фізична культура",
          href: routes.discipline.programs.preschool.physical,
        },
        {
          title: "Дошкільна освіта",
          href: routes.discipline.programs.preschool.bachelor,
        },
        {
          title: "Дошкільна освіта та початкова освіта",
          href: routes.discipline.programs.preschool.primary,
        },
      ],
    },
    master: {
      title: "ОС Магістр",
      programs: [
        {
          title: "Дошкільна освіта",
          href: routes.discipline.programs.preschool.master,
        },
      ],
    },
    phd: {
      title: "ОС Доктор філософії",
      programs: [
        {
          title: "Дошкільна освіта",
          href: routes.discipline.programs.preschool.phd,
        },
      ],
    },
  },
  physical: {
    bachelor: {
      title: "ОС Бакалавр",
      programs: [
        {
          title:
            "Середня освіта (Фізична культура та організація спортивно масової і туристичної роботи)",
          href: routes.discipline.programs.physical.bachelor,
        },
      ],
    },
    master: {
      title: "ОС Магістр",
      programs: [
        {
          title: "Фізична культура",
          href: routes.discipline.programs.physical.master,
        },
      ],
    },
  },
};

const pollsList = [
  {
    href: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/aside%2Fquality-questionnaries%2Fquestionnaires-for-bachelors-masters.pdf?alt=media",
    title: "Анкети для ОС Бакалавр, ОС Магістр (пройти опитування)",
  },
  {
    href: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/aside%2Fquality-questionnaries%2Fquestionnaires-for-phd.pdf?alt=media",
    title: "Анкети для ОС Доктор філософії (пройти опитування)",
  },
  { href: "#", title: "Опитування НПП (пройти опитування)" },
  {
    href: "https://docs.google.com/forms/d/e/1FAIpQLSd5I5La3vz_gtox3-TakLfqywpCeolvNXZJPvM1odIOdwmPYg/viewform",
    title: "Опитування  стейкхолдерів (пройти опитування)",
  },
  {
    href: "https://docs.google.com/forms/d/e/1FAIpQLSf8YBVHQHNn54jQulIDn3qses-_6V1uhn6R0FI5jJ8M3ICRQA/viewform?pli=1",
    title: "Опитування випускників ОПП (пройти опитування)",
  },
];

export default function ProgramsPage() {
  return (
    <PageContainer>
      <PageHeading title="Освітні програми" />

      <section className="space-y-5">
        <PageHeading2 title="Спеціальність А2 Дошкільна освіта" />

        {Object.values(programGroups.preschool).map(({ title, programs }) => (
          <div key={title} className="space-y-3">
            <PageHeading3 title={title} />
            <BranchLinks items={programs} />
          </div>
        ))}
      </section>

      <hr />

      <section className="space-y-5">
        <PageHeading2 title="Предметна спеціальність А4.11 Середня освіта (Фізична культура)" />

        {Object.values(programGroups.physical).map(({ title, programs }) => (
          <div key={title} className="space-y-3">
            <PageHeading3 title={title} />
            <BranchLinks items={programs} />
          </div>
        ))}
      </section>

      <hr />

      <section className="space-y-5">
        <PageHeading2 title="Опитування" />
        <ul className="space-y-3">
          {pollsList.map(({ title, href }) => (
            <li key={href}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-w-0 items-center gap-4 rounded-xl border bg-card p-4 transition-colors hover:bg-muted/50 sm:p-5"
              >
                <div className="min-w-0 flex-1 space-y-1">
                  <PageHeading4 title={title} />
                </div>

                <LucideExternalLink className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </PageContainer>
  );
}
