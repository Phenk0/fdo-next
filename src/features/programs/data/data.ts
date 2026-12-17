import { routes } from "@/config/routes";

export const programGroups = {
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
