import { routes } from "@/config/routes";
import { Department } from "@/generated/prisma/enums";

export type ProgramDocument = {
  title: string;
  href: string;
};

export type ProgramPerson = {
  name: string;
  href?: string;
  email?: string;
  description?: string;
};

export type ProgramInfo = {
  title: string;
  degree: "Бакалавр" | "Магістр" | "Доктор філософії";
  kind: "Освітньо-професійна" | "Освітньо-наукова";
  field: "А Освіта";
  specialty: "А2 Дошкільна освіта" | "А4 Середня освіта";
  subject?: "А4.11 Середня освіта (Фізична культура)" | undefined;
  qualification?: string;
  qualificationEducational?: string;
  qualificationProfessional?: string;
  guarantor: ProgramPerson;
};

export type PublicDiscussion = {
  description: string[];
  projectGroupHead?: ProgramPerson;
  project?: ProgramDocument;
};

export type ProgramReview = {
  reviewer: string;
  description?: string;
  document: ProgramDocument;
};

export type DiscussionGroup = {
  title: string;
  documents: ProgramDocument[];
};

export type Curriculum = {
  fullTime?: ProgramDocument;
  partTime?: ProgramDocument;
};

export type AcademicYear = {
  year: string;
  programs?: {
    current?: ProgramDocument[];
    projects?: ProgramDocument[];
  };
  publicDiscussion?: PublicDiscussion;
  curriculum?: Curriculum;
  reviews?: ProgramReview[];
  discussions?: DiscussionGroup[];
  accreditation?: ProgramDocument[];
};

const storageBase =
  "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fprograms%2Faccreditation-preschool-speech-therapy%2F";

const getDocumentUrl = (filename: string) =>
  `${storageBase}${filename}?alt=media`;

const document = (title: string, filename: string): ProgramDocument => ({
  title,
  href: getDocumentUrl(filename),
});

export const programInfo: ProgramInfo = {
  title: "Дошкільна освіта",
  degree: "Бакалавр",
  kind: "Освітньо-професійна",
  field: "А Освіта",
  specialty: "А2 Дошкільна освіта",
  qualification:
    "Бакалавр дошкільної освіти. Вихователь закладу дошкільної освіти.",
  guarantor: {
    name: "Марєєва Тетяна Вікторівна",
    href: routes.about.departments.employee(
      Department.KDPP,
      "marieieva-tetiana",
    ),
    description:
      "кандидат педагогічних наук, доцент, доцент кафедри дошкільної педагогіки і психології Глухівського національного педагогічного університету імені Олександра Довженка.",
  },
};

export const academicYears: AcademicYear[] = [
  {
    year: "2026–2027",

    programs: {
      current: [
        document(
          "ОПП «Дошкільна освіта» 2026-2027 н.р.",
          "opp-a4-preschool-2026-2027.pdf",
        ),
      ],
    },

    publicDiscussion: {
      description: [
        "Пропонується до обговорення проєкт ОПП «Дошкільна освіта» зі спеціальності А2 Дошкільна освіта.",
        "Пропозиції та зауваження просимо надсилати керівнику проєктної групи з розробки освітньо-професійної програми.",
      ],
      projectGroupHead: {
        name: "Марєєва Тетяна Вікторівна",
        href: routes.about.departments.employee(
          Department.KDPP,
          "marieieva-tetiana",
        ),
        email: "dfdo@gnpu.edu.ua",
        description:
          "керівник проєктної групи з розробки освітньо-професійної програми, кандидат педагогічних наук, доцент кафедри дошкільної педагогіки і психології",
      },
      project: document(
        "ПРОЄКТ ОПП «Дошкільна освіта» 2026-2027 н.р.",
        "opp-preschool-bachelor-2026-2027--project.pdf",
      ),
    },

    discussions: [
      {
        title: "Результати опитування здобувачів освіти",
        documents: [
          document("", "accreditation-2025_analytical_report-preschool.pdf"),
        ],
      },
    ],
  },

  {
    year: "2025–2026",

    publicDiscussion: {
      description: [
        "Пропонується до обговорення проєкт ОПП Дошкільна освіта та логопедичний супровід освітнього процесу зі спеціальності 012 Дошкільна освіта.",
        "Пропозиції та зауваження просимо надсилати керівнику проєктної групи з розробки освітньо-професійної програми.",
      ],
      projectGroupHead: {
        name: "Марєєва Тетяна Вікторівна",
        email: "dfdo@gnpu.edu.ua",
        description:
          "керівник проєктної групи з розробки освітньо-професійної програми, кандидат педагогічних наук, доцент кафедри дошкільної педагогіки і психології",
      },
      project: document(
        "ПРОЄКТ ОПП «Дошкільна освіта та логопедичний супровід освітнього процесу» 2025-2026 н.р.",
        "opp-2025-speech_therapy-project.pdf",
      ),
    },

    discussions: [
      {
        title: "Обговорення освітньої програми з академічною спільнотою",
        documents: [document("", "2025_academic-discussion.pdf")],
      },
    ],
  },

  {
    year: "2024–2025",

    programs: {
      projects: [
        document(
          "ПРОЄКТ ОПП «Дошкільна освіта та логопедія»",
          "opp-2024-speech_therapy-project.pdf",
        ),
      ],
      current: [
        document(
          "ОПП «Дошкільна освіта та логопедія»",
          "opp-2024-speech-therapy.pdf",
        ),
      ],
    },

    curriculum: {
      fullTime: document("для денної форми навчання", "plan-2024-online.pdf"),
      partTime: document("для заочної форми навчання", "plan-2024-offline.pdf"),
    },

    reviews: [
      {
        reviewer: "ЛЯПУНОВА Валентина Анатоліївна",
        description:
          "доктор педагогічних наук, професор кафедри дошкільної освіти і соціальної роботи Мелітопольського державного педагогічного університету імені Богдана Хмельницького.",
        document: document("Рецензія", "review-2024-liapunova.pdf"),
      },
      {
        reviewer: "Шулигіна Раїса Андріївна",
        description:
          "кандидат педагогічних наук, доцент, доцент кафедри дошкільної освіти Українського державного університету імені Михайла Драгоманова.",
        document: document("Рецензія", "review-2024-shulyhina.pdf"),
      },
      {
        reviewer: "Перепелюк Інна Романівна",
        description:
          "кандидат педагогічних наук, доцент, доцент кафедри педагогіки і психології дошкільної та спеціальної освіти Чернівецького національного університету імені Юрія Федьковича.",
        document: document("Рецензія", "review-2024-perepeliuk.pdf"),
      },
      {
        reviewer: "АНДРУШКО Мар’яна Дмитрівна",
        description:
          "директор Коломийського закладу дошкільної освіти (ясла-садок) №14 «Світанок» Коломийської міської ради Івано-Франківської області.",
        document: document("Рецензія", "review-2024-andrushko.pdf"),
      },
    ],

    discussions: [
      {
        title: "Обговорення освітньої програми зі здобувачами освіти",
        documents: [
          document("Переглянути", "2024_students-discussion.pdf"),
          document("Переглянути", "2024_students-discussion_2.pdf"),
        ],
      },
      {
        title: "Обговорення освітньої програми з академічною спільнотою",
        documents: [
          document("Переглянути", "2024_academic-discussion.pdf"),
          document("Переглянути", "2024_academic-discussion_2.pdf"),
        ],
      },
      {
        title: "Аналітичний звіт за результатами опитування стейкхолдерів",
        documents: [
          document(
            "Переглянути",
            "discussion-2024-diagrams_answers-stackholders.pdf",
          ),
        ],
      },
      {
        title: "Результати опитування здобувачів освіти",
        documents: [
          document("", "2024%20diagrams%20(answers)-speechTherapy.pdf"),
          document("", "24%20analysis%20of%20questionnaires-speechTherapy.pdf"),
        ],
      },
      {
        title: "Результати опитування випускників",
        documents: [
          document("", "discussion-2024-diagrams_answers-alumni.pdf"),
          document("", "discussion-2024-questionnaries-analysis-alumni.pdf"),
        ],
      },
      {
        title: "Результати громадського обговорення ОПП",
        documents: [
          document("Переглянути", "2024_public-discussion-results.pdf"),
        ],
      },
    ],

    accreditation: [
      document(
        "Відомості про самооцінювання освітньої програми",
        "information-about-self-assessment-speech_therapy-2025.pdf",
      ),
      document(
        "Наказ про проведення акредитації",
        "order-on-accreditation-2025.pdf",
      ),
      document(
        "Програма візиту експертів",
        "accreditation-2024-experts-program.pdf",
      ),
      document(
        "Звіт експертної групи",
        "accreditation-2025-experts-report-speech_therapy.pdf",
      ),
      document(
        "Висновки ГЕР",
        "accreditation-2025-g_e_r-conclusion-speech_therapy.pdf",
      ),
      document(
        "Сертифікат про акредитацію ОП",
        "accreditation-2025-certificate-speech_therapy.pdf",
      ),
    ],
  },

  {
    year: "2023–2024",

    publicDiscussion: {
      description: [
        "Пропонується до обговорення проєкт ОПП Дошкільна освіта та логопедія зі спеціальності 012 Дошкільна освіта.",
        "Пропозиції та зауваження просимо надсилати керівнику проєктної групи з розробки освітньо-професійної програми.",
      ],
      projectGroupHead: {
        name: "Марєєва Тетяна Вікторівна",
        email: "dfdo@gnpu.edu.ua",
        description:
          "керівник проєктної групи з розробки освітньо-професійної програми, кандидат педагогічних наук, доцент кафедри дошкільної педагогіки і психології",
      },
      project: document(
        "ПРОЄКТ ОПП «Дошкільна освіта та логопедія» 2023-2024 н.р.",
        "opp-2023-speech_therapy-project.pdf",
      ),
    },

    programs: {
      current: [
        document(
          "ОПП «Дошкільна освіта та логопедія» 2023-2024 н.р.",
          "opp-2023-speech-therapy.pdf",
        ),
      ],
    },

    curriculum: {
      fullTime: document("для денної форми навчання", "plan-2023-online.pdf"),
      partTime: document("для заочної форми навчання", "plan-2023-offline.pdf"),
    },

    reviews: [
      {
        reviewer: "КОТ Надія Андріївна",
        description:
          "кандидат педагогічних наук, доцент, заступник декана з виховної роботи факультету дошкільної, спеціальної та соціальної освіти Бердянського державного педагогічного університету.",
        document: document("Рецензія", "review-2023-Kot.pdf"),
      },
      {
        reviewer: "КОШЕЛЬ Анна Петрівна",
        description:
          "кандидат педагогічних наук, доцент кафедри дошкільної та початкової освіти Національного університету «Чернігівський колегіум» імені Т. Г. Шевченка.",
        document: document("Рецензія", "review-2023-Koshel.pdf"),
      },
      {
        reviewer: "КАТЕРИННИК-СОКОЛОВА Любов Григорівна",
        description:
          "директор Полтавського дошкільного навчального закладу (ясла-садок) № 83 «Дзвіночок» Полтавської міської ради Полтавської області.",
        document: document("Рецензія", "review-2023-Katerynnyk-Sokolova.pdf"),
      },
      {
        reviewer: "МАКСИМОВА Ірина Іванівна",
        description:
          "завідувач Глухівського дошкільного навчального закладу (ясла-садок) «Чебурашка» Глухівської міської ради Сумської області.",
        document: document("Рецензія", "review-2023-Maksymova.pdf"),
      },
    ],
  },

  {
    year: "2022–2023",

    programs: {
      current: [
        document(
          "ОПП «Дошкільна освіта та логопедія» 2022-2023 н.р.",
          "opp-2022-speech_therapy.pdf",
        ),
      ],
    },

    curriculum: {
      fullTime: document("для денної форми навчання", "plan-2022-online.pdf"),
      partTime: document("для заочної форми навчання", "plan-2022-offline.pdf"),
    },

    reviews: [
      {
        reviewer: "КОРЖ В.",
        document: document("Рецензія", "review-2022-korzsh.pdf"),
      },
      {
        reviewer: "ШАПОЧКА К.",
        document: document("Рецензія", "review-2022-shapochka.pdf"),
      },
    ],
  },

  {
    year: "2021–2022",

    programs: {
      current: [
        document(
          "ОПП «Дошкільна освіта та логопедія» 2021-2022 н.р.",
          "opp-2021-speech_therapy.pdf",
        ),
      ],
    },

    curriculum: {
      fullTime: document("для денної форми навчання", "plan-2021-online.pdf"),
      partTime: document("для заочної форми навчання", "plan-2021-offline.pdf"),
    },

    reviews: [
      {
        reviewer: "СЛЄПКО В.",
        document: document("Рецензія", "review-2021-sliepko.pdf"),
      },
      {
        reviewer: "КАРНАУХ Л.",
        document: document("Рецензія", "review-2021-karnauh.pdf"),
      },
    ],
  },
];
