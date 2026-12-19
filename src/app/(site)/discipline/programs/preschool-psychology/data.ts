import { Department } from "@/generated/prisma/enums";
import { createProgramDocument } from "@/features/programs/lib/utils";
import { routes } from "@/config/routes";
import type {
  AcademicYear,
  ProgramInfo,
} from "@/features/programs/types/types";

// Mini utilities
const storageFolder = "accreditation-preschool-psychology";

const document = (title: string, filename: string) =>
  createProgramDocument(storageFolder, title, filename);

// Program data
export const programInfo: ProgramInfo = {
  title: "Дошкільна освіта та психолого-педагогічний супровід",
  degree: "Бакалавр",
  kind: "Освітньо-професійна",
  field: "А Освіта",
  specialty: "А2 Дошкільна освіта",
  qualification:
    "Бакалавр дошкільної освіти. Вихователь закладу дошкільної освіти",
  guarantor: {
    name: "Тітаренко Світлана Анатоліївна",
    href: routes.about.departments.employee(
      Department.KDPP,
      "titarenko-svitlana",
    ),
    description:
      "кандидат педагогічних наук, доцент, доцент кафедри дошкільної педагогіки і психології Глухівського національного педагогічного університету імені Олександра Довженка",
  },
};

export const academicYears: AcademicYear[] = [
  {
    year: "2026 - 2027",
    programs: {
      current: [
        document(
          "ОПП «Дошкільна освіта та психологічний супровід освітнього процесу» 2026-2027 н.р.",
          "opp-a4-psychology-2026-2027.pdf",
        ),
      ],
    },
    publicDiscussion: {
      description: [
        'Пропонується до обговорення проєкт ОПП "Дошкільна освіта та психологічний супровід освітнього процесу" зі спеціальності А2 Дошкільна освіта.',
        "Пропозиції та зауваження просимо надсилати керівнику проєктної групи з розробки освітньо-професійної програми.",
      ],
      projectGroupHead: {
        name: "Тітаренко Світлана Анатоліївна",
        href: routes.about.departments.employee(
          Department.KDPP,
          "titarenko-svitlana",
        ),
        email: "dfdo@gnpu.edu.ua",
        description:
          "кандидат педагогічних наук, доцент кафедри дошкільної педагогіки і психології.",
      },
      project: document(
        "ПРОЄКТ ОПП «Дошкільна освіта та психологічний супровід освітнього процесу» 2026-2027 н.р.",
        "opp-preschool-psychology-2026-2027-project.pdf",
      ),
    },
    discussions: [
      {
        title: "Результати опитування здобувачів освіти",
        documents: [
          document(
            "",
            "accreditation-2025_analytical_report-preschool_psychology.docx",
          ),
        ],
      },
    ],
  },
  {
    year: "2025 - 2026",
    publicDiscussion: {
      description: [
        "Пропонується до обговорення проєкт ОПП Дошкільна освіта та психологічний супровід освітнього процесу зі спеціальності 012 Дошкільна освіта.",
        "Пропозиції та зауваження просимо надсилати керівнику проєктної групи з розробки освітньо-професійної програми.",
      ],
      projectGroupHead: {
        name: "Тітаренко Світлана Анатоліївна",
        href: routes.about.departments.employee(
          Department.KDPP,
          "titarenko-svitlana",
        ),
        email: "dfdo@gnpu.edu.ua",
        description:
          "кандидат педагогічних наук, доцент кафедри дошкільної педагогіки і психології.",
      },
      project: document(
        "ПРОЄКТ ОПП «Дошкільна освіта та психологічний супровід освітнього процесу» 2025-2026 н.р.",
        "opp-preschool-psychology-2025-project.pdf",
      ),
    },
    discussions: [
      {
        title: "Обговорення освітньої програми робочою групою",
        documents: [document("", "2025_work_group-discussion.pdf")],
      },
    ],
  },
  {
    year: "2024 - 2025",
    programs: {
      current: [
        document(
          "ОПП «Дошкільна освіта та психологія»",
          "opp-2024-psychology.pdf",
        ),
      ],
      projects: [
        document(
          "ПРОЄКТ ОПП «Дошкільна освіта та психологія»",
          "opp-2024-psychology-project.pdf",
        ),
      ],
    },
    curriculum: {
      fullTime: document("для денної форми навчання", "plan-2024-online.pdf"),
      partTime: document("для заочної форми навчання", "plan-2024-offline.pdf"),
    },
    reviews: [
      {
        reviewer: "ДУТКЕВИЧ Тетяна Вікторівна",
        description:
          "кандидат психологічних наук, професор кафедри психології освіти Кам’янець-Подільського національного університету ім. Івана Огієнка.",
        document: document("Рецензія", "review-2024-dutkevych.pdf"),
      },
      {
        reviewer: "ОСТОПОЛЕЦЬ Ірина Юріївна",
        description:
          "кандидат психологічних наук, доцент кафедри психології Мелітопольський державний педагогічний університет імені Богдана Хмельницького.",
        document: document("Рецензія", "review-2024-ostolopets.pdf"),
      },
      {
        reviewer: "ШПЕТНА Лариса Валеріївна",
        description:
          "директор ЗДО (ясла-садок) Зірочка Глухівської міської ради Сумської області.",
        document: document("Рецензія", "review-2024-shpetna.pdf"),
      },
      {
        reviewer: "ЛИСЕНКО Наталія Вікторівна",
        description:
          "директор закладу дошкільної освіти (дитячий садок) № 3 «Дзвіночок» Краснопільської селищної ради Сумської області.",
        document: document("Рецензія", "review-2024-lysenko.pdf"),
      },
    ],
    discussions: [
      {
        title: "Обговорення освітньої програми зі здобувачами освіти",
        documents: [
          document("", "2024_students-discussion.pdf"),
          document("", "2024_students-presentation.pdf"),
          document("", "2024_students-discussion_2.pdf"),
        ],
      },
      {
        title: "Обговорення освітньої програми з академічною спільнотою",
        documents: [
          document("", "2024_academic-discussion.pdf"),
          document("", "2024_academic-meeting.pdf"),
        ],
      },
      {
        title: "Аналітичний звіт за результатами опитування стейкхолдерів",
        documents: [document("", "2024_stackholders-diagrams.pdf")],
      },
      {
        title: "Результати опитування здобувачів освіти",
        documents: [
          document("", "2024%20diagrams%20(answers).pdf"),
          document(
            "",
            "2024%20Report%20on%20questionnaires%20of%20education%20seekers.pdf",
          ),
        ],
      },
      {
        title: "Результати опитування випускників",
        documents: [
          document("", "2024_alumni-diagrams_answers.pdf"),
          document("", "2024_alumni-questionnaires_report.pdf"),
        ],
      },
      {
        title: "Результати громадського обговорення ОПП",
        documents: [document("", "2024_public-discussion-results.pdf")],
      },
    ],
    accreditation: [
      document(
        "Відомості про самооцінювання освітньої програми",
        "information-about-self-assessment-psychology-2025.pdf",
      ),
      document(
        "Наказ про проведення акредитації",
        "order-on-accreditation-2025-psychology.pdf",
      ),
      {
        title: "Програма візиту експертів",
        href: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fprograms%2Faccreditation-preschool-speech-therapy%2Faccreditation-2024-experts-program.pdf?alt=media",
      },
      document(
        "Звіт експертної групи",
        "accreditation-2025-experts-report-psychology.pdf",
      ),
      document(
        "Висновки ГЕР",
        "accreditation-2025-g_e_r-conclusion-psychology.pdf",
      ),
      document(
        "Сертифікат про акредитацію ОП",
        "accreditation-2025-certificate-psychology.pdf",
      ),
    ],
  },
  {
    year: "2023 - 2024",
    programs: {
      current: [
        document(
          "ОПП «Дошкільна освіта та психологія» 2023-2024 н.р.",
          "opp-2023-psychology.pdf",
        ),
      ],
    },
    publicDiscussion: {
      description: [
        "Пропонується до обговорення проєкт ОПП Дошкільна освіта та психологія зі спеціальності 012 Дошкільна освіта.",
        "Пропозиції та зауваження просимо надсилати. керівнику проєктної групи з розробки освітньо-професійної програми",
      ],
      projectGroupHead: {
        name: "Тітаренко Світлана Анатоліївна",
        href: routes.about.departments.employee(
          Department.KDPP,
          "titarenko-svitlana",
        ),
        email: "dfdo@gnpu.edu.ua",
        description:
          "кандидат педагогічних наук, доцент кафедри дошкільної педагогіки і психології.",
      },
      project: {
        title: "ПРОЄКТ ОПП «Дошкільна освіта та психологія» 2023-2024 н.р.",
        href: "opp-2023-psychology-project.pdf",
      },
    },
    curriculum: {
      fullTime: document("для денної форми навчання", "plan-2023-online.pdf"),
      partTime: document("для заочної форми навчання", "plan-2023-offline.pdf"),
    },
    reviews: [
      {
        reviewer: "ІЩЕНКО Людмила Валентинівна",
        description:
          "доктор педагогічних наук, професор кафедри дошкільної освіти Вінницького державного педагогічного університету імені Михайла Коцюбинського.",
        document: document("Рецензія", "review-2023-ishchenko.pdf"),
      },
      {
        reviewer: "ВАХНЯК Надія Вікторівна",
        description:
          "кандидат педагогічних наук, доцент кафедри дошкільної та початкової освіти Запорізького національного університету.",
        document: document("Рецензія", "review-2023-vahniak.pdf"),
      },
      {
        reviewer: "КАТЕРИННИК-СОКОЛОВА Любов Григорівна",
        description:
          "директор комунального закладу «Полтавський дошкільний навчальний заклад» (ясла-садок) комбінованого типу № 83 «Дзвіночок» Полтавської міської ради, Полтавської області.",
        document: document("Рецензія", "review-2023-katerynnyk-sokolova.pdf"),
      },
    ],
  },
  {
    year: "2022 - 2023",
    programs: {
      current: [
        document(
          "ОПП «Дошкільна освіта та психологія» 2022-2023 н.р.",
          "opp-2022-psychology.pdf",
        ),
      ],
    },
    curriculum: {
      fullTime: document("для денної форми навчання", "plan-2022-online.pdf"),
      partTime: document("для заочної форми навчання", "plan-2022-offline.pdf"),
    },
    reviews: [
      {
        reviewer: "СКРИПНИК Н.",
        document: document("Рецензія", "review-2022-skrypnyk.pdf"),
      },
      {
        reviewer: "НЕВМЕРЖИЦЬКА О.",
        document: document("Рецензія", "review-2022-nevmerzshytska.pdf"),
      },
      {
        reviewer: "ХАРЧЕНКО Т.",
        document: document("Рецензія", "review-2022-harchenko.pdf"),
      },
    ],
  },
  {
    year: "2021 - 2022",
    programs: {
      current: [
        document(
          "ОПП «Дошкільна освіта та психологія» 2021-2022 н.р.",
          "opp-2021-psychology.pdf",
        ),
      ],
    },
    curriculum: {
      fullTime: document("для денної форми навчання", "plan-2021-online.pdf"),
      partTime: document("для заочної форми навчання", "plan-2021-offline.pdf"),
    },
    reviews: [
      {
        reviewer: "ОЛІЙНИК М.",
        document: document("Рецензія", "review-2021-oliynyk.pdf"),
      },
      {
        reviewer: "ЛИСТОПАД О.",
        document: document("Рецензія", "review-2021-lystopad.pdf"),
      },
      {
        reviewer: "ФЕСЕНКО Н.",
        document: document("Рецензія", "review-2021-fesenko.pdf"),
      },
    ],
  },
];
