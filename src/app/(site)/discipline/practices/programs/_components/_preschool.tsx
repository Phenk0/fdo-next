import { PageHeading2 } from "@/components/shared/page-heading-2";
import { ExternalLink } from "@/components/shared/external-link";

const preschoolPrograms = [
  {
    title: "ОК 33 Навчальна практика в ЗДО (ознайомлювальна)",
    href: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fpractices%2Fprograms%2F012%2F%D0%9E%D0%9A_33_%D0%9D%D0%B0%D0%B2%D1%87%D0%B0%D0%BB%D1%8C%D0%BD%D0%B0_%D0%BF%D1%80%D0%B0%D0%BA%D1%82%D0%B8%D0%BA%D0%B0_%D0%B2_%D0%97%D0%94%D0%9E_%D0%BE%D0%B7%D0%BD%D0%B0%D0%B9%D0%BE%D0%BC%D0%BB%D1%8E%D0%B2%D0%B0%D0%BB%D1%8C%D0%BD%D0%B0_2024_2025%D0%BD_%D1%80__compressed.pdf?alt=media",
  },
  {
    title: "ОК 34 Педагогічна практика в групах дітей раннього віку",
    href: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fpractices%2Fprograms%2F012%2F%D0%9E%D0%9A_34_%D0%9F%D0%B5%D0%B4%D0%B0%D0%B3%D0%BE%D0%B3%D1%96%D1%87%D0%BD%D0%B0_%D0%BF%D1%80%D0%B0%D0%BA%D1%82%D0%B8%D0%BA%D0%B0_%D0%B2_%D0%B3%D1%80%D1%83%D0%BF%D0%B0%D1%85_%D0%B4%D1%96%D1%82%D0%B5%D0%B9_%D1%80%D0%B0%D0%BD%D0%BD%D1%8C%D0%BE%D0%B3%D0%BE_%D0%B2%D1%96%D0%BA%D1%83_2024_25_compressed.pdf?alt=media",
  },
  {
    title: "ОК 35 Літня оздоровча практика в ЗДО",
    href: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fpractices%2Fprograms%2F012%2F%D0%9E%D0%9A_35%20%D0%9B%D1%96%D1%82%D0%BD%D1%8F%20%D0%BE%D0%B7%D0%B4%D0%BE%D1%80%D0%B2%D1%87%D0%B0%20%D0%B2%20%D0%97%D0%94%D0%9E_compressed.pdf?alt=media",
  },
  {
    title: "ОК 36 Навчальна практика в групах дітей дошкільного віку",
    href: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fpractices%2Fprograms%2F012%2F%D0%9E%D0%9A_36%20%D0%BF%D1%80%D0%BE%D0%B3%D1%80%D0%B0%D0%BC%D0%B0%20%D0%BD%D0%B0%D0%B2%D1%87%20%D0%BF%D1%80%D0%B0%D0%BA%D1%82%D0%B8%D0%BA%D0%B8%202024_compressed.pdf?alt=media",
  },
  {
    title: "ОК 37 Виробнича практика в групах дітей дошкільного віку",
    href: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fpractices%2Fprograms%2F012%2F%D0%9E%D0%9A_37_%D0%92%D0%B8%D1%80%D0%BE%D0%B1%D0%BD%D0%B8%D1%87%D0%B0_%D0%BF%D1%80%D0%B0%D0%BA%D1%82%D0%B8%D0%BA%D0%B0_%D0%B2_%D0%B3%D1%80%D1%83%D0%BF%D0%B0%D1%85_%D0%B4%D1%96%D1%82%D0%B5%D0%B9_%D0%B4%D0%BE%D1%88%D0%BA%D1%96%D0%BB%D1%8C%D0%BD%D0%BE%D0%B3%D0%BE_%D0%B2%D1%96%D0%BA%D1%83_2024_compressed.pdf?alt=media",
  },
  {
    title: "ОК 38 Пс. Навчальна (психолого-педагогічна) практика в ЗДО",
    href: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fpractices%2Fprograms%2F012%2F%D0%9E%D0%9A_38_%D0%9F%D0%A1_%D0%9D%D0%B0%D0%B2%D1%87%D0%B0%D0%BB%D1%8C%D0%BD%D0%B0_%D0%BF%D1%81%D0%B8%D1%85%D0%BE%D0%BB%D0%BE%D0%B3%D0%BE_%D0%BF%D0%B5%D0%B4%D0%B0%D0%B3%D0%BE%D0%B3%D1%96%D1%87%D0%BD%D0%B0_%D0%B2_%D0%97%D0%94%D0%9E_2024_compressed.pdf?alt=media",
  },
  {
    title:
      "ОК 38Л Навчальна практика з логопедичного супроводу освітнього процесу в ЗДО",
    href: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fpractices%2Fprograms%2F012%2F%D0%9E%D0%9A_38_%D0%9B_%D0%A0%D0%9F_%D0%BD%D0%B0%D0%B2%D1%87_%D0%BF%D1%80%D0%B0%D0%BA%D1%82_%D0%B7_%D0%9B%D0%A1%D0%9E%D0%9F_2024_%D1%80_%D0%B2__compressed.pdf?alt=media",
  },
  {
    title: "ОК 39Пс Виробнича (психолого-педагогічна) практика в ЗДО",
    href: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fpractices%2Fprograms%2F012%2F%D0%9E%D0%9A_39_%D0%9F%D0%A1_%D0%92%D0%B8%D1%80%D0%BE%D0%B1%D0%BD%D0%B8%D1%87%D0%B0_%D0%BF%D1%81%D0%B8%D1%85%D0%BE%D0%BB%D0%BE%D0%B3%D0%BE_%D0%BF%D0%B5%D0%B4%D0%B0%D0%B3%D0%BE%D0%B3%D1%96%D1%87%D0%BD%D0%B0_%D0%B2_%D0%97%D0%94%D0%9E_2024_compressed.pdf?alt=media",
  },
  {
    title:
      "ОК 39Л Виробнича практика з логопедичного супроводу освітнього процесу в ЗДО",
    href: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fpractices%2Fprograms%2F012%2F%D0%9E%D0%9A_39_%D0%9B_%D0%A0%D0%9F_%D0%B2%D0%B8%D1%80%D0%BE%D0%B1%D0%BD_%D0%BF%D1%80_%D0%B7_%D0%9B%D0%A1%D0%9E%D0%9F_2024_%D1%80_%D0%B2__compressed.pdf?alt=media",
  },
];

export function Preschool() {
  return (
    <section className="space-y-4">
      <PageHeading2 title="Програми педагогічних практик спеціальності 012 Дошкільна освіта на 2024–25 навчальний рік" />

      <ul className="list-inside list-disc space-y-3">
        {preschoolPrograms.map(({ title, href }) => (
          <li key={href}>
            <ExternalLink href={href}>{title}</ExternalLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
