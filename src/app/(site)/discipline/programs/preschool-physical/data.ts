import { createProgramDocument } from "@/features/programs/lib/utils";
import type {
  AcademicYear,
  ProgramInfo,
} from "@/features/programs/types/types";
import { routes } from "@/config/routes";
import { Department } from "@/generated/prisma/enums";

// Mini utilities
const storageFolder = "accreditation-preschool-physical";

const document = (title: string, filename: string) =>
  createProgramDocument(storageFolder, title, filename);

// Program data
export const programInfo: ProgramInfo = {
  title: "Дошкільна освіта",
  degree: "Бакалавр",
  kind: "Освітньо-професійна",
  field: "А Освіта",
  specialty: "А2 Дошкільна освіта",
  qualification:
    "Бакалавр дошкільної освіти. Вихователь закладу дошкільної освіти. Методист з фізичної культури",

  guarantor: {
    name: "Хлус Наталія Олександрівна",
    href: routes.about.departments.employee(Department.KTMFV, "khlus-natalia"),
    description:
      "кандидат наук з фізичного виховання і спорту, доцент, завідувач кафедри теорії і методики фізичного виховання факультету дошкільної освіти Глухівського національного педагогічного університету імені Олександра Довженка",
  },
};

export const academicYears: AcademicYear[] = [
  {
    year: "2026 - 2027",
    programs: {
      current: [
        document(
          "ОПП «Дошкільна освіта та фізична культура» 2026-2027 н.р.",
          "opp-a4-physical-2026-2027.pdf",
        ),
      ],
    },
    publicDiscussion: {
      description: [
        'Пропонується до обговорення проєкт ОПП "Дошкільна освіта та фізична культура" зі спеціальності А2 Дошкільна освіта.',
        "Пропозиції та зауваження просимо надсилати керівнику проєктної групи з розробки освітньо-професійної програми.",
      ],
      projectGroupHead: {
        name: "Хлус Наталія Олександрівна",
        href: routes.about.departments.employee(
          Department.KTMFV,
          "khlus-natalia",
        ),
        email: "dfdo@gnpu.edu.ua",
        description:
          "кандидат наук з фізичного виховання і спорту, доцент кафедри теорії і методики дошкільної освіти.",
      },
      project: document(
        "ПРОЄКТ ОПП «Дошкільна освіта та фізична культура» 2026-2027 н.р.",
        "opp-012-physical-2026-2027--project.pdf",
      ),
    },
    discussions: [
      {
        title: "Результати опитування здобувачів освіти",
        documents: [
          document(
            "",
            "accreditation-2026_analytical_report-preschool_physical.pdf",
          ),
        ],
      },
    ],
  },
  {
    year: "2025 - 2026",
    publicDiscussion: {
      description: [
        "Пропонується до обговорення проєкт ОПП Дошкільна освіта та фізична культура зі спеціальності 012 Дошкільна освіта.",
        "Пропозиції та зауваження просимо надсилати керівнику проєктної групи з розробки освітньо-професійної програми.",
      ],
      projectGroupHead: {
        name: "Хлус Наталія Олександрівна",
        href: routes.about.departments.employee(
          Department.KTMFV,
          "khlus-natalia",
        ),
        email: "dfdo@gnpu.edu.ua",
        description:
          "кандидат наук з фізичного виховання і спорту, доцент кафедри теорії і методики дошкільної освіти.",
      },
      project: document(
        "ПРОЄКТ ОПП «Дошкільна освіта та фізична культура» 2025-2026 н.р.",
        "opp-012-physical-2025-2026%20-%20project.pdf",
      ),
    },
  },
  {
    year: "2024 - 2025",
    programs: {
      current: [
        document(
          "ОПП Дошкільна освіта та фізична культура 2024-2025 н.р.",
          "opp-2024-physical.pdf",
        ),
        {
          title:
            'Національне агентство кваліфікацій погодило присвоєння професійної кваліфікації "Інструктор фізичної культури" здобувачам, що здобувають вищу освіту за ОПП Дошкільна освіта та фізична культура',
          href: "/news/anno-20250415-162",
        },
      ],
    },
    publicDiscussion: {
      description: [
        "Пропонується до обговорення проєкт ОПП Дошкільна освіта та фізична культура зі спеціальності 012 Дошкільна освіта.",
        "Пропозиції та зауваження просимо надсилати керівнику проєктної групи з розробки освітньо-професійної програми.",
      ],
      projectGroupHead: {
        name: "Хлус Наталія Олександрівна",
        href: routes.about.departments.employee(
          Department.KTMFV,
          "khlus-natalia",
        ),
        email: "dfdo@gnpu.edu.ua",
        description:
          "кандидат наук з фізичного виховання і спорту, доцент кафедри теорії і методики дошкільної освіти.",
      },
      project: document(
        "ПРОЄКТ ОПП «Дошкільна освіта та фізична культура» 2024-2025 н.р.",
        "opp-012-2024-2025--project.pdf",
      ),
    },
    discussions: [
      {
        title: "Результати опитування здобувачів освіти",
        documents: [
          document(
            "",
            "2024_Analytical_report_OP_Preschool_education_and_physical_culture.docx",
          ),
          document(
            "",
            "2024_Answers_of_diagrams_OP_Preschool_education_and_physical_culture.docx",
          ),
        ],
      },
    ],
  },
  {
    year: "2023 - 2024",
    programs: {
      current: [
        document(
          "ОПП «Дошкільна освіта та фізична культура»",
          "opp-012-physical-2023.pdf",
        ),
        document(
          "Нова редакція ОПП «Дошкільна освіта та фізична культура»",
          "opp-012-physical-2023-new.pdf",
        ),
      ],
      projects: [
        document(
          "ПРОЄКТ ОПП «Дошкільна освіта та фізична культура» 2023-2024 н.р.",
          "%D0%9E%D0%9F%D0%9F%20%D0%94%D0%BE%D1%88%D0%BA%D1%96%D0%BB%D1%8C%D0%BD%D0%B0%20%D1%82%D0%B0%20%D1%84%D1%96%D0%B7%D0%B8%D1%87%D0%BD%D0%B0%20%D0%BA%D1%83%D0%BB%D1%8C%D1%82..pdf",
        ),
      ],
    },
    curriculum: {
      fullTime: document(
        "для денної форми навчання",
        "opp-012-physical-plan-online-2023.pdf",
      ),
      partTime: document(
        "для заочної форми навчання",
        "opp-012-physical-plan-offline-2023.pdf",
      ),
      documents: [
        document(
          "для денної форми навчання (Нова редакція)",
          "opp-012-physical-plan-online-2023-new.pdf",
        ),
        document(
          "для заочної форми навчання (Нова редакція)",
          "opp-012-physical-plan-offline-2023-new.pdf",
        ),
      ],
    },
    reviews: [
      {
        reviewer: "ВОЛОНЧУК Наталія Миколаївна",
        description:
          "директор Баницького навчально-виховного комплексу: дошкільний навчальний заклад-загальноосвітня школа І-ІІІ ступенів Глухівської міської ради Сумської області.",
        document: document(
          "Рецензія",
          "review-opp-012-physical-23-24--volonchuk.pdf",
        ),
      },
      {
        reviewer: "КЛАДІЄНКО Євдокія Іванівна",
        description:
          "завідувач Краснопільського закладу дошкільної освіти (ясла-садок) №2 «Колосок» Краснопільської селищної ради Сумської області.",
        document: document(
          "Рецензія",
          "review-opp-012-physical-23-24--kladienko.pdf",
        ),
      },
      {
        reviewer: "ФЕСЕНКО Наталія Іванівна",
        description:
          "завідувач Глухівського дошкільного навчального закладу (ясла-садок) «Фіалка» Глухівської міської ради Сумської області.",
        document: document(
          "Рецензія",
          "review-opp-012-physical-23-24--fesenko.pdf",
        ),
      },
      {
        reviewer: "КОТ Надія Андріївна",
        description:
          "кандидат педагогічних наук, доцент, заступник декана з виховної роботи факультету дошкільної, спеціальної та соціальної освіти Бердянського державного педагогічного університету.",
        document: document(
          "Рецензія",
          "review-opp-012-physical-23-24--kot-n.pdf",
        ),
      },
      {
        reviewer: "КОШЕЛЬ Анна Петрівна",
        description:
          "кандидат педагогічних наук, доцент кафедри дошкільної та початкової освіти Національного університету «Чернігівський колегіум» імені Т. Г. Шевченка.",
        document: document(
          "Рецензія",
          "review-opp-012-physical-23-24--koshel-anna.pdf",
        ),
      },
    ],
    discussions: [
      {
        title: "Обговорення освітньої програми зі стейкхолдерами",
        documents: [
          document(
            "",
            "%D0%97%D0%B0%D1%96%D0%B4%D0%B0%D0%BD%D0%BD%D1%8F%20%D0%B3%D0%B0%D1%80%D0%B0%D0%BD%D1%82%D1%96%D0%B2%20%D0%9E%D0%9F%D0%9F.pdf",
          ),
          document(
            "",
            "%D0%97%D1%83%D1%81%D1%82%D1%80%D1%96%D1%87_%D1%80%D0%BE%D0%B1%D0%BE%D1%87%D0%BE%D1%97_%D0%B3%D1%80%D1%83%D0%BF%D0%B8_%D0%9E%D0%9F%D0%9F_%D0%94%D0%BE%D1%88%D0%BA%D1%96%D0%BB%D1%8C%D0%BD%D0%B0_%D0%BE%D1%81%D0%B2%D1%96%D1%82%D0%B0_%D1%82%D0%B0_%D1%84%D1%96%D0%B7%D0%B8%D1%87%D0%BD%D0%B0_%D0%BA%D1%83%D0%BB%D1%8C%D1%82%D1%83%D1%80%D0%B0.pdf",
          ),
        ],
      },
      {
        title: "Обговорення освітньої програми зі здобувачами освіти",
        documents: [
          document(
            "",
            "%D0%9E%D0%B1%D0%B3%D0%BE%D0%B2%D0%BE%D1%80%D0%B5%D0%BD%D0%BD%D1%8F%20%D0%9E%D0%9F%D0%9F%20%D0%B7%D1%96%20%D0%B7%D0%B4%D0%BE%D0%B1%D1%83%D0%B2%D0%B0%D1%87%D0%B0%D0%BC%D0%B8.pdf",
          ),
          document(
            "",
            "%D0%9E%D0%B1%D0%B3%D0%BE%D0%B2%D0%BE%D1%80%D0%B5%D0%BD%D0%BD%D1%8F%20%D0%9E%D0%9F%D0%9F%20%20%D0%94%2B%D0%A4%D0%BA%20%D1%82%D1%80%D0%B0%D0%B2%D0%B5%D0%BD%D1%8C%202023.pdf",
          ),
          document(
            "",
            "%D0%9E%D0%B1%D0%B3%D0%BE%D0%B2%D0%BE%D1%80%D0%B5%D0%BD%D0%BD%D1%8F_%D0%A4%D0%BE%D1%82%D0%BE_%D0%94%D0%BE%D1%88_%D1%84%D1%96%D0%B7_%D0%BA%D1%83%D0%BB%D1%8C%D1%82%D1%83%D1%80%D0%B0_%D0%9F%D1%80%D0%B5%D0%B4%D1%81%D1%82%D0%B0%D0%B2%D0%BB%D0%B5%D0%BD%D0%BD%D1%8F_1_%D0%BA%D1%83%D1%80%D1%81%D1%83.pdf",
          ),
        ],
      },
      {
        title: "Обговорення освітньої програми з академічною спільнотою",
        documents: [
          document(
            "",
            "%D0%97%D1%83%D1%81%D1%82%D1%80%D1%96%D1%87_%D0%B7_%D0%B0%D0%BA%D0%B0%D0%B4%D0%B5%D0%BC%D1%96%D1%87%D0%BD%D0%BE%D1%8E_%D1%81%D0%BF%D1%96%D0%BB%D1%8C%D0%BD%D0%BE%D1%82%D0%BE%D1%8E.pdf",
          ),
          document(
            "",
            "%D0%9E%D0%B1%D0%B3%D0%BE%D0%B2%D0%BE%D1%80%D0%B5%D0%BD%D0%BD%D1%8F_%D0%9E%D0%9F%D0%9F_%D0%B7%D1%96_%D0%B0%D0%BA%D0%B0%D0%B4%D0%B5%D0%BC%D1%96%D1%87%D0%BD%D0%BE%D1%8E_%D1%81%D0%BF%D1%96%D0%BB%D1%8C%D0%BD%D0%BE%D1%82%D0%BE%D1%8E-.pdf",
          ),
        ],
      },
      {
        title: "Аналітичний звіт за результатами опитування стейкхолдерів",
        documents: [
          {
            title: "",
            href: "https://drive.google.com/file/d/16WUOhxbL0KeYhksm5qI0xWZJFPWgRik-/view",
          },
        ],
      },
      {
        title: "Результати опитування здобувачів освіти",
        documents: [
          document(
            "",
            "2023-24%20%20%D0%94%D1%96%D0%B0%D0%B3%D1%80%D0%B0%D0%BC%D0%B8%20(%D0%B2%D1%96%D0%B4%D0%BF%D0%BE%D0%B2%D1%96%D0%B4%D1%96)%20%D0%94%D0%9E%D0%A4%D0%9A.pdf",
          ),
          document(
            "",
            "2023_24_%D0%90%D0%BD%D0%B0%D0%BB%D1%96%D0%B7_%D0%B0%D0%BD%D0%BA%D0%B5%D1%82_%D0%B7%D0%B4%D0%BE%D0%B1%D1%83%D0%B2%D0%B0%D1%87%D1%96%D0%B2_%D0%BE%D1%81%D0%B2%D1%96%D1%82%D0%B8_%D0%94%D0%9E%D0%A4%D0%9A.pdf",
          ),
        ],
      },
      {
        title: "Результати громадського обговорення ОПП",
        documents: [document("", "opp-discussion-results-public-2023.pdf")],
      },
    ],
    accreditation: [
      document(
        "Відомості про самооцінювання освітньої програми",
        "Information_about_self-assessment_OPP_Preschool_education_and_physical_culture--23-24.pdf",
      ),
      document(
        "Наказ про проведення акредитації",
        "EG_OPP_Preschool_education_and_physical_culture.pdf",
      ),
      document("Програма візиту експертів", "program-visit-experts--23-24.pdf"),
      {
        title:
          "Відкрита зустріч з експертами 16.04.2024 о 14:40 — долучитися до конференції Zoom",
        href: "https://us04web.zoom.us/j/72222376991?pwd=3XZafbrmJKDgk8kDuVpsgk0nrrM4YF.1",
      },
      document("Сертифікат про акредитацію ОП", "certificat-do-fk.pdf"),
    ],
  },
  {
    year: "2022 - 2023",
    programs: {
      current: [
        document(
          "ОПП «Дошкільна освіта та фізична культура»",
          "opp-012-physical-2022.pdf",
        ),
      ],
    },
    curriculum: {
      fullTime: document(
        "для денної форми навчання",
        "opp-012-physical-plan-online-2022.pdf",
      ),
      partTime: document(
        "для заочної форми навчання",
        "opp-012-physical-plan-offline-2022.pdf",
      ),
    },
    reviews: [
      {
        reviewer: "Кондратюк Світлана Миколаївна",
        description:
          "професор, кандидат педагогічних наук, директор навчально-наукового інституту педагогіки і психології Сумського державного педагогічного університету ім. А.С.Макаренко.",
        document: document(
          "Рецензія",
          "review-opp-012-physical-22-23--kondratiuk.pdf",
        ),
      },
      {
        reviewer: "Кошель Віталій Миколайович",
        description:
          "кандидат педагогічних наук, доцент, доцент кафедри дошкільної та початкової освіти Національного університету «Чернігівський колегіум» ім.Т.Г.Шевченка.",
        document: document(
          "Рецензія",
          "review-opp-012-physical-22-23--koshel-vitalii.pdf",
        ),
      },
      {
        reviewer: "Катеринник-Соколова Любов Григорівна",
        description:
          "директор Полтавського дошкільного навчального закладу (ясла-садок) № 83 «Дзвіночок» Полтавської міської ради Полтавської області.",
        document: document(
          "Рецензія",
          "review-opp-012-physical-22-23--katerinnik-sokolova.pdf",
        ),
      },
      {
        reviewer: "Коваленко Ірина Володимирівна",
        description: "директор Кременчуцького ЗДО № 73 Полтавської області.",
        document: document(
          "Рецензія",
          "review-opp-012-physical-22-23--kovalenko.pdf",
        ),
      },
    ],
  },
  {
    year: "2021 - 2022",
    programs: {
      current: [
        document(
          "ОПП «Дошкільна освіта та фізична культура»",
          "opp-2021-physical.pdf",
        ),
      ],
    },
  },
];
