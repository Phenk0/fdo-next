import { PageHeading2 } from "@/components/shared/page-heading-2";
import { RegulatoryOkTable } from "./regulatory-ok-table";
import { ExternalLink } from "@/components/shared/external-link";
import { ROKPreschool2024, ROKPreschool2023 } from "./regulatory-ok-syllabus";

export function Preschool() {
  return (
    <>
      <section className="space-y-3">
        <PageHeading2 title="2024 рік вступу" />
        <RegulatoryOkTable syllabusList={ROKPreschool2024} />
      </section>
      <hr />
      <section>
        <ExternalLink
          href="https://drive.google.com/drive/folders/1gEcI7Y1iZk_xtp-tpRKWfPBFWgzSfTrO?usp=sharing"
          className="text-lg"
        >
          Нормативні ОК ОПП Дошкільна освіта та фізична культура, Дошкільна
          освіта та мова і література (англійська)
        </ExternalLink>
      </section>
      <hr />
      <section className="space-y-3">
        <ExternalLink
          href="https://drive.google.com/file/d/11-q_AtFBshzB3aUDM3_WyJJzMKIoGqsD/view"
          className="text-lg"
        >
          Методичні рекомендації до написання курсових робіт зі спеціальності
          012 Дошкільна освіта
        </ExternalLink>
        <ExternalLink href="#" className="text-lg">
          Методичні рекомендації до написання кваліфікаційних робіт зі
          спеціальності 012 Дошкільна освіта
        </ExternalLink>
      </section>
      <hr />
      <section className="space-y-3">
        <PageHeading2 title="2023 рік вступу" />
        <RegulatoryOkTable syllabusList={ROKPreschool2023} />
      </section>
      <hr />
      <section>
        <PageHeading2 title="2022 рік вступу" />
        <ExternalLink
          href="https://drive.google.com/drive/folders/1SynAkkdx5c9ybOQUUGWawa_VlONw2wbL"
          className="text-lg"
        >
          Силабуси ОК
        </ExternalLink>
      </section>
      <hr />
      <section>
        <PageHeading2 title="2021 рік вступу" />
        <ExternalLink
          href="https://drive.google.com/drive/folders/1JjS7CRwHtt5QCJPiFJ0dz28sXttHxy9X"
          className="text-lg"
        >
          Силабуси ОК
        </ExternalLink>{" "}
      </section>
    </>
  );
}
