import { Department } from "@/generated/prisma/enums";
import { createProgramDocument } from "@/features/programs/lib/utils";
import { routes } from "@/config/routes";
import type {
  AcademicYear,
  ProgramInfo,
} from "@/features/programs/types/types";

// Mini utilities
const storageFolder = "accreditation-preschool-english";

const document = (title: string, filename: string) =>
  createProgramDocument(storageFolder, title, filename);

// Program data
export const programInfo: ProgramInfo = {
  title: "Дошкільна освіта та мова і література (англійська)",
  degree: "Бакалавр",
  kind: "Освітньо-професійна",
  field: "А Освіта",
  specialty: "А2 Дошкільна освіта",
  qualification:
    "Бакалавр з дошкільної освіти. Вихователь закладу дошкільної освіти з правом викладання англійської мови",
  guarantor: {
    name: "Любива Віталіна Вячеславівна",
    href: routes.about.departments.employee(
      Department.KTMDO,
      "liubyva-vitalina",
    ),
    description:
      "кандидат педагогічних наук, доцент кафедри теорії і методики дошкільної освіти факультету дошкільної освіти Глухівського національного педагогічного університету імені Олександра Довженка",
  },
};

export const academicYears: AcademicYear[] = [
  {
    year: "2026-2027",
    programs: {
      current: [
        document(
          "ОПП «Дошкільна освіта та мова і література (англійська)» 2026-2027 н.р.",
          "opp-a2-english-2026-2027.pdf",
        ),
      ],
    },
    publicDiscussion: {
      description: [
        'Пропонується до обговорення проєкт ОПП "Дошкільна освіта та мова і література (англійська)" зі спеціальності А2 Дошкільна освіта.',
        "Пропозиції та зауваження просимо надсилати керівнику проєктної групи з розробки освітньо-професійної програми.",
      ],
      projectGroupHead: {
        name: "Любива Віталіна Вячеславівна",
        href: routes.about.departments.employee(
          Department.KTMDO,
          "liubyva-vitalina",
        ),
        email: "dfdo@gnpu.edu.ua",
        description:
          "канд. пед. наук, доцент кафедри теорії і методики дошкільної освіти",
      },
      project: document(
        "ПРОЄКТ ОПП «Дошкільна освіта та мова і література (англійська)» 2026-2027 н.р.",
        "opp-012-english-2026-2027--project.pdf",
      ),
    },
    discussions: [
      {
        title: "Результати опитування здобувачів освіти",
        documents: [
          document(
            "",
            "25_analytical_report-preschool_english-december_guarantor_Lyubyva.pdf",
          ),
        ],
      },
    ],
  },
  {
    year: "2025-2026",
    publicDiscussion: {
      description: [
        "Пропонується до обговорення проєкт ОПП Дошкільна освіта та мова і література (англійська) зі спеціальності 012 Дошкільна освіта.",
        "Пропозиції та зауваження просимо надсилати керівнику проєктної групи з розробки освітньо-професійної програми.",
      ],
      projectGroupHead: {
        name: "Любива Віталіна Вячеславівна",
        href: routes.about.departments.employee(
          Department.KTMDO,
          "liubyva-vitalina",
        ),
        email: "dfdo@gnpu.edu.ua",
        description:
          "канд. пед. наук, доцент кафедри теорії і методики дошкільної освіти",
      },
      project: document(
        "ПРОЄКТ ОПП «Дошкільна освіта та мова і література (англійська)» 2025-2026 н.р.",
        "opp-2025-english-project.pdf",
      ),
    },
  },
  {
    year: "2024-2025",
    programs: {
      current: [
        document(
          "ОПП Дошкільна освіта та мова і література (англійська) 2024-2025 н.р.",
          "opp-2024-english.pdf",
        ),
      ],
    },
    monitoring: [
      document(
        "Інформація щодо постакредитаційного моніторингу освітньої програми",
        "Form%20_%20post-accreditation%20_%20monitoring%20_%20ZVO.pdf",
      ),
      document(
        "Наказ за результатами постакредитаційного моніторингу",
        "Order_for_monitoring_results.pdf",
      ),
    ],
    discussions: [
      {
        title: "Результати опитування здобувачів освіти",
        documents: [
          document(
            "Діаграми (відповіді)",
            "24_diagrams_answers-preschool_english-december.pdf",
          ),
          document(
            "Аналіз анкет",
            "24_analytical_report-preschool_english-december.pdf",
          ),
        ],
      },
    ],
  },
  {
    year: "2023-2024",
    programs: {
      current: [
        {
          title:
            "ОПП «Дошкільна освіта та мова і література (англійська)» 2023 - 2024 н.р.",
          href: "https://drive.google.com/file/d/10x5hlHa-0n5-b-4F8gxs97QlGtAKD5yI/view",
        },
      ],
    },
    curriculum: {
      fullTime: document(
        "для денної форми навчання",
        "opp-012-english-online-2023.pdf",
      ),
      partTime: document(
        "для заочної форми навчання",
        "opp-012-english-offline-2023.pdf",
      ),
    },
    publicDiscussion: {
      description: [
        "Пропонується до обговорення проєкт ОПП Дошкільна освіта та мова і література (англійська) зі спеціальності 012 Дошкільна освіта.",
        "Пропозиції та зауваження просимо надсилати до 30.04.2024 р. керівнику проєктної групи з розробки освітньо-професійної програми.",
      ],
      projectGroupHead: {
        name: "Любива Віталіна Вячеславівна",
        href: routes.about.departments.employee(
          Department.KTMDO,
          "liubyva-vitalina",
        ),
        email: "dfdo@gnpu.edu.ua",
        description:
          "канд. пед. наук, доцент кафедри теорії і методики дошкільної освіти",
      },
      project: document(
        "ПРОЄКТ ОПП «Дошкільна освіта та мова і література (англійська)» 2024-2025 н.р.",
        "%D0%9E%D0%9F%D0%9F_%D0%94%D0%BE%D1%88%D0%BA%D1%96%D0%BB%D1%8C%D0%BD%D0%B0_%D0%BE%D1%81%D0%B2%D1%96%D1%82%D0%B0_%D1%82%D0%B0_%D0%BC%D0%BE%D0%B2%D0%B0_%D1%96_%D0%BB%D1%96%D1%82%D0%B5%D1%80%D0%B0%D1%82%D1%83%D1%80%D0%B0_%D0%B0%D0%BD%D0%B3%D0%BB%D1%96%D0%B9%D1%81%D1%8C%D0%BA%D0%B0.pdf",
      ),
    },
    discussions: [
      {
        title: "Таблиця результатів громадського обговорення",
        documents: [document("", "the-table-results-of-public-discussion.pdf")],
      },
    ],
  },
  {
    year: "2022-2023",
    programs: {
      current: [
        {
          title:
            "«Дошкільна освіта та мова і література (англійська)» 2022 - 2023 н.р.",
          href: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fprograms%2F15_02_2022_preschool-education-and-language-and-literature-english-OS.pdf?alt=media",
        },
      ],
      projects: [
        {
          title:
            "ОПП «Дошкільна освіта та мова і література (англійська)» 2022 – 2023 н.р. (ПРОЄКТ)",
          href: "https://drive.google.com/file/d/14pwmC2NKNWRFyGijCd5VdGldysmlORBi/view",
        },
      ],
    },
    curriculum: {
      fullTime: {
        title: "для денної форми навчання",
        href: "https://drive.google.com/file/d/1td37yr0d2nowDFAgEf_DPClr1XTHp0sG/view",
      },
      partTime: {
        title: "для заочної форми навчання",
        href: "https://drive.google.com/file/d/1t01WJy0EvJqvWSs2By5srspA0cAgFPQ8/view",
      },
    },
    reviews: [
      {
        reviewer: "Іщенко Людмила Валентинівна",
        description:
          "доктор педагогічних наук, професор, завідувач кафедри психології та педагогіки розвитку дитини Уманського державного педагогічного університету ім. П. Тичини",
        document: {
          title: "",
          href: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fprograms%2Freview-ischenko-l.pdf?alt=media",
        },
      },
      {
        reviewer: "Кононко Олена Леонтіївна",
        description:
          "доктор психологічних наук, професор, завідувач кафедри дошкільної освіти Ніжинського державного університету імені М. Гоголя.",
        document: {
          title: "",
          href: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fprograms%2Freview-kononko-o.pdf?alt=media",
        },
      },
      {
        reviewer: "Катеринник-Соколова Любов Григорівна",
        description:
          "директор Полтавського дошкільного навчального закладу (ясла-садок) № 83 «Дзвіночок» Полтавської міської ради Полтавської області.",
        document: {
          title: "",
          href: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fprograms%2Freview-%D0%9A%D0%B0%D1%82%D0%B5%D1%80%D0%B8%D0%BD%D0%BD%D0%B8%D0%BA-%D0%A1%D0%BE%D0%BA%D0%BE%D0%BB%D0%BE%D0%B2%D0%B0%20%D0%9B.%D0%93..pdf?alt=media",
        },
      },
      {
        reviewer: "Самощенко Віталія Олегівна",
        description:
          "консультант Центру професійного розвитку педагогічних працівників Глухівської міської ради Сумської області.",
        document: {
          title: "",
          href: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fprograms%2Freview-%D0%A1%D0%B0%D0%BC%D0%BE%D1%89%D0%B5%D0%BD%D0%BA%D0%BE%20%D0%92.%D0%9E..pdf?alt=media",
        },
      },
    ],
    discussions: [
      {
        title: "11.01.2022 Обговорення освітньої програми зі стейкхолдерами",
        documents: [
          {
            title: "",
            href: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fprograms%2F11_%D1%81%D1%96%D1%87%D0%BD%D1%8F_2022_%D1%80%D0%BE%D0%BA%D1%83_%D0%A2%D1%80%D0%B8%D0%B2%D0%B0%D1%94_%D0%BE%D0%B1%D0%B3%D0%BE%D0%B2%D0%BE%D1%80%D0%B5%D0%BD%D0%BD%D1%8F_%D0%BE%D1%81%D0%B2%D1%96%D1%82%D0%BD%D1%8C%D0%BE%D1%97_%D0%BF%D1%80%D0%BE%D0%B3%D1%80%D0%B0%D0%BC%D0%B8_%D0%97%D1%83%D1%81%D1%82%D1%80%D1%96%D1%87.pdf?alt=media",
          },
        ],
      },
      {
        title: "15.02.2022 Співпраця зі стейкхолдерами",
        documents: [
          {
            title: "",
            href: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fprograms%2F15_02_2022%D1%80_%D0%A1%D0%BF%D1%96%D0%B2%D0%BF%D1%80%D0%B0%D1%86%D1%8F_%D0%B7%D1%96_%D1%81%D1%82%D0%B5%D0%B9%D0%BA%D1%85%D0%BE%D0%BB%D0%B4%D0%B5%D1%80%D0%B0%D0%BC%D0%B8.pdf?alt=media",
          },
        ],
      },
      {
        title:
          "18.02.2022 Обговорення освітньої програми зі здобувачами освіти",
        documents: [
          {
            title: "",
            href: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fprograms%2F18_%D0%BB%D1%8E%D1%82%D0%BE%D0%B3%D0%BE_2022_%D1%80%D0%BE%D0%BA%D1%83_%D0%9E%D0%B1%D0%B3%D0%BE%D0%B2%D0%BE%D1%80%D0%B5%D0%BD%D0%BD%D1%8F_%D0%BE%D1%81%D0%B2%D1%96%D1%82%D0%BD%D1%8C%D0%BE%D1%97_%D0%BF%D1%80%D0%BE%D0%B3%D1%80%D0%B0%D0%BC%D0%B8_%D1%96%D0%B7_%D0%B7%D0%B4%D0%BE%D0%B1%D1%83%D0%B2%D0%B0%D1%87%D0%B0%D0%BC%D0%B8.pdf?alt=media",
          },
        ],
      },
      {
        title: "19.10.2022 Регіональний круглий стіл",
        documents: [
          {
            title: "",
            href: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fprograms%2F19_10_2022%D1%80_%D0%A0%D0%B5%D0%B3%D1%96%D0%BE%D0%BD%D0%B0%D0%BB%D1%8C%D0%BD%D0%B8%D0%B9_%D0%BA%D1%80%D1%83%D0%B3%D0%BB%D0%B8%D0%B9_%D1%81%D1%82%D1%96%D0%BB.pdf?alt=media",
          },
        ],
      },
      {
        title: "Практика в групах дітей раннього віку",
        documents: [
          {
            title: "",
            href: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fprograms%2F%D0%9F%D1%80%D0%B0%D0%BA%D1%82%D0%B8%D0%BA%D0%B0_%D0%B2_%D0%B3%D1%80%D1%83%D0%BF%D0%B0%D1%85_%D0%B4%D1%96%D1%82%D0%B5%D0%B9_%D1%80%D0%B0%D0%BD%D0%BD%D1%8C%D0%BE%D0%B3%D0%BE_%D0%B2%D1%96%D0%BA%D1%83.pdf?alt=media",
          },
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
          {
            title: "",
            href: "https://drive.google.com/file/d/1fb6dX4WUTiDnxnHFiDbqypqigyWGT6rH/view",
          },
        ],
      },
      {
        title: "Методичні рекомендації до написання курсових робіт",
        documents: [
          {
            title: "",
            href: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fprograms%2Fmethodical-recommendations.pdf?alt=media",
          },
        ],
      },
      {
        title: "Програми практичної підготовки здобувачів",
        documents: [
          {
            title: "Безвідривна практика (ознайомлювальна) в ЗДО",
            href: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fprograms%2Fok30_syllabus-inseparable-introductory-practice.pdf?alt=media",
          },
          {
            title: "Практика в групах дітей раннього віку",
            href: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fprograms%2F%D0%A1%D0%B8%D0%BB%D0%B0%D0%B1%D1%83%D1%81_%D0%9F%D1%80%D0%B0%D0%BA%D1%82%D0%B8%D0%BA%D0%B0_%D0%B2_%D0%B3%D1%80%D1%83%D0%BF%D0%B0%D1%85_%D0%B4%D1%96%D1%82%D0%B5%D0%B9_%D1%80%D0%B0%D0%BD%D0%BD%D1%8C%D0%BE%D0%B3%D0%BE_%D0%B2%D1%96%D0%BA%D1%83_ZRAZOK.pdf?alt=media",
          },
          {
            title: "Літня оздоровча практика в ЗДО",
            href: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fprograms%2Fok32_syllabus-summer-health-practice.pdf?alt=media",
          },
          {
            title: "Навчальна практика в ЗДО",
            href: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fprograms%2Fok33_syllabus-study-practice-in-zdo.pdf?alt=media",
          },
          {
            title: "Методична практика в ЗДО",
            href: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fprograms%2Fok34_syllabus-methodic-practice-in-zdo.pdf?alt=media",
          },
          {
            title:
              "Навчальна практика в ЗДО на робочому місці керівника гуртка іноземної мови (англійської)",
            href: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fprograms%2Fok35_syllabus-study-practice-in-zdo-at-workplace-of-english-group-head.pdf?alt=media",
          },
          {
            title:
              "Методична практика в ЗДО на робочому місці керівника гуртка іноземної мови (англійської)",
            href: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fprograms%2Fok36_syllabus-methodic-practice-in-zdo-at-workplace-of-english-group-head.pdf?alt=media",
          },
        ],
      },
      {
        title: "Програми кваліфікаційних екзаменів",
        documents: [
          {
            title:
              "Кваліфікаційний екзамен зі спеціальності 012 Дошкільна освіта",
            href: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fprograms%2Fok37_qualification-exam-specialty-012-preschool-education.pdf?alt=media",
          },
          {
            title: "Комплексний екзамен «Мова і література (англійська)»",
            href: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fprograms%2Fok38_complex-exam-English-language-and-literature.pdf?alt=media",
          },
        ],
      },
    ],
    publicDiscussion: {
      description: [
        "Пропонується до обговорення проєкт ОПП Дошкільна освіта та мова і література (англійська) зі спеціальності 012 Дошкільна освіта.",
        "Пропозиції та зауваження просимо надсилати до 30.04.2022 р. керівнику проєктної групи з розробки освітньо-професійної програми.",
      ],
      projectGroupHead: {
        name: "Любива Віталіна Вячеславівна",
        href: routes.about.departments.employee(
          Department.KTMDO,
          "liubyva-vitalina",
        ),
        email: "dfdo@gnpu.edu.ua",
        description:
          "канд. пед. наук, старший викладач кафедри теорії і методики дошкільної освіти",
      },
    },
    accreditation: [
      document(
        "Відомості про самооцінювання освітньої програми",
        "2022-2023-information-self-evaluation-of-the-educational-program.pdf",
      ),
      document(
        "Наказ про проведення акредитації",
        "2022-2023-order-on-accreditation.pdf",
      ),
      document(
        "Програма візиту експертів",
        "2022-2023-program-visit-experts-09.03.2023.pdf",
      ),
      document(
        "Сертифікат про акредитацію ОП",
        "2022-2023-ceritificate-op.pdf",
      ),
    ],
  },
  {
    year: "2021-2022",
    programs: {
      current: [
        {
          title:
            "ОПП «Дошкільна освіта та мова і література (англійська)» 2021 – 2022 н.р.",
          href: "https://drive.google.com/file/d/1_ZknihveUuTTZ5qX0tQNpZXR-idwiIj4/view",
        },
      ],
    },
    curriculum: {
      fullTime: {
        title: "для денної форми навчання",
        href: "https://drive.google.com/file/d/1r0_UFh2pqa6IS8Ffz63sJAPj4sbEdnfZ/view",
      },
      partTime: {
        title: "для заочної форми навчання",
        href: "https://drive.google.com/file/d/1CqK7pjTleb40BCiGNEgB12XdYFvab2N4/view",
      },
    },
    reviews: [
      {
        reviewer: "Листопад О.А",
        description:
          "доктор педагогічних наук, професор, завідувач кафедри дошкільної педагогіки Державного закладу «Південноукраїнський національний педагогічний університет ім. К.Д. Ушинського.",
        document: {
          title: "",
          href: "https://drive.google.com/file/d/1mLRlCZyJrorfD_T1YSta_ZgYYvPb8wwG/view",
        },
      },
      {
        reviewer: "Кладієнко Є.І.",
        description:
          "завідувач Краснопільського закладу дошкільної освіти (ясла-садок) №2 «Колосок» Краснопільської селищної ради Сумської області.",
        document: {
          title: "",
          href: "https://drive.google.com/file/d/1wMvFgzavPgaGZxJAg4zIQlQYSyHDg5N0/view",
        },
      },
      {
        reviewer: "Матюхіна О.В.",
        description:
          "завідувач Глухівського дошкільного навчального закладу (ясла-садок) «Ромашка» Глухівської міської ради Сумської області.",
        document: {
          title: "",
          href: "https://drive.google.com/file/d/1XXbzQ478QHPdh_TDiywsa5EdNzsL0KDv/view",
        },
      },
      {
        reviewer: "Лугова Ю.С.",
        description:
          "завідувач закладу дошкільної освіти (ясла-садок) «Барвінок» Котелевецької селищної ради Полтавської області.",
        document: {
          title: "",
          href: "https://drive.google.com/file/d/1QQ-GpVAKQIw8syhQUqUoItXG8fPGmxlh/view",
        },
      },
    ],
  },
];
