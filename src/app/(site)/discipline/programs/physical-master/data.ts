import { Department } from "@/generated/prisma/enums";
import { createProgramDocument } from "@/features/programs/lib/utils";
import { routes } from "@/config/routes";
import type {
  AcademicYear,
  ProgramInfo,
} from "@/features/programs/types/types";

// Mini utilities
const storageFolder = "accreditation-physical-secondary-master";

const document = (title: string, filename: string) =>
  createProgramDocument(storageFolder, title, filename);

// Program data
export const programInfo: ProgramInfo = {
  title: "Середня освіта (Фізична культура)",
  degree: "Магістр",
  kind: "Освітньо-професійна",
  field: "А Освіта",
  specialty: "А4 Середня освіта",
  subject: "А4.11 Середня освіта (Фізична культура)",
  qualificationEducational: "Магістр із середньої освіти (Фізична культура)",
  qualificationProfessional: "Вчитель-магістр фізичної культури",
  guarantor: {
    name: "Кузюра Геннадій Миколайович",
    href: routes.about.departments.employee(
      Department.KTMFV,
      "kuzyura-gennadii",
    ),
    description:
      "кандидат педагогічних наук, доцент кафедри теорії і методики фізичного виховання факультету дошкільної освіти Глухівського національного педагогічного університету імені Олександра Довженка",
  },
};

export const academicYears: AcademicYear[] = [
  {
    year: "2026–2027",
    programs: {
      current: [
        document(
          "ОПП «Середня освіта (Фізична культура)» 2026-2027 н.р.",
          "2026-2027-opp-physical-secondary-master.pdf",
        ),
      ],
    },
    curriculum: {
      fullTime: document(
        "для денної форми здобуття освіти",
        "2026-2027-plan-full_time-physical-secondary-master.pdf",
      ),
      partTime: document(
        "для заочної форми здобуття освіти",
        "2026-2027-plan-part_time-physical-secondary-master.pdf",
      ),
    },
    publicDiscussion: {
      description: [
        "Пропонується до обговорення проєкт ОПП «Середня освіта (Фізична культура)» зі спеціальності А4 Середня освіта, предметної спеціальності А4.11 Середня освіта (Фізична культура).",
        "Пропозиції та зауваження просимо надсилати керівнику проєктної групи з розробки освітньо-професійної програми.",
      ],
      projectGroupHead: {
        name: "Кузюра Геннадій Миколайович",
        href: routes.about.departments.employee(
          Department.KTMFV,
          "kuzyura-gennadii",
        ),
        email: "kuzyuragm@gnpu.edu.ua",
        description:
          "кандидат педагогічних наук, доцент кафедри теорії і методики фізичного виховання Глухівського національного педагогічного університету імені Олександра Довженка",
      },
      project: document(
        "ПРОЄКТ ОПП «Середня освіта (Фізична культура)» 2026-2027 н.р.",
        "opp-physical-secondary-master-2026--project.pdf",
      ),
    },
    discussions: [
      {
        title: "Результати опитування стейкхолдерів",
        documents: [
          document(
            "",
            "2026-2027-discussions-stakeholders-results-diagrams.pdf",
          ),
        ],
      },
      {
        title:
          "Обговорення освітньої програми зі стейкхолдерами та академічною спільнотою",
        documents: [
          document("", "2026-2027-discussions-stakeholders-expanded.pdf"),
        ],
      },
      {
        title: "Обговорення освітньої програми зі здобувачами освіти",
        documents: [document("", "")],
      },
      {
        title:
          "Результати громадського обговорення ОПП, матриця відповідності змісту ОПП трудовим функціям і компетентностям",
        documents: [
          document("", "2026-2027-discussion-changes-opp.pdf"),
          document(
            "",
            "2026-2027-discussion-table-correspondence-to-job-functions.pdf",
          ),
        ],
      },
    ],
    reviews: [
      {
        reviewer: "ТОМЕНКО Олександр Анатолійович",
        description:
          "доктор наук з фізичного виховання і спорту, професор, професор кафедри теорії і методики фізичної культури Сумського державного педагогічного університету імені А. С. Макаренка.",
        document: document("Рецензія", "2026-2027-review-tomenko_o.pdf"),
      },
      {
        reviewer: "РЯБУХА Алла Петрівна",
        description:
          "начальник управління Державної служби якості освіти у Сумській області.",
        document: document("Рецензія", "2026-2027-review-riabukha_a.pdf"),
      },
      {
        reviewer: "САХНЮК Віталій Григорович",
        description:
          "директор Кролевецької гімназії №6 Кролевецької міської ради Сумській області.",
        document: document("Рецензія", "2026-2027-review-sahniuk_v.pdf"),
      },
    ],
  },
  {
    year: "2025–2026",
    programs: {
      current: [
        document(
          "ОПП «Середня освіта (Фізична культура)» 2025-2026 н.р.",
          "2025-2026-opp-physical-secondary-master.pdf",
        ),
      ],
    },
    curriculum: {
      fullTime: document(
        "для денної форми здобуття освіти",
        "2025-2026-plan-full-time.pdf",
      ),
      partTime: document(
        "для заочної форми здобуття освіти",
        "2025-2026-plan-part-time.pdf",
      ),
    },
    publicDiscussion: {
      description: [
        "Пропонується до обговорення проєкт ОПП «Середня освіта (Фізична культура)» зі спеціальності А4 Середня освіта, предметної спеціальності А4.11 Середня освіта (Фізична культура).",
        "Пропозиції та зауваження просимо надсилати керівнику проєктної групи з розробки освітньо-професійної програми.",
      ],
      projectGroupHead: {
        name: "Кузюра Геннадій Миколайович",
        href: routes.about.departments.employee(
          Department.KTMFV,
          "kuzyura-gennadii",
        ),
        email: "kuzyuragm@gnpu.edu.ua",
        description:
          "кандидат педагогічних наук, старший викладач кафедри теорії і методики фізичного виховання Глухівського національного педагогічного університету імені Олександра Довженка",
      },
      project: document(
        "ПРОЄКТ ОПП «Середня освіта (Фізична культура)» 2025-2026 н.р.",
        "opp-physical-secondary-master-2025%20-%20project.pdf",
      ),
    },
    discussions: [
      {
        title: "Результати опитування здобувачів і випускників освіти",
        documents: [
          document(
            "",
            "2025-2026-discussion-students-analytic-report--physical-master.pdf",
          ),
          document(
            "",
            "2025-2026-discussion-students-diagrams--physical-master.pdf",
          ),
          document(
            "",
            "2025-2026-discussion-graduates-analytic-report--physical-master.pdf",
          ),
          document(
            "",
            "2025-2026-discussion-graduates-diagrams--physical-master.pdf",
          ),
        ],
      },
      {
        title: "Результати опитування стейкхолдерів",
        documents: [
          document(
            "",
            "2025-2026-discussions-stakeholders-results-diagrams.pdf",
          ),
        ],
      },
      {
        title:
          "Обговорення освітньої програми зі стейкхолдерами та академічною спільнотою",
        documents: [
          document("", "2025-2026-discussions-stakeholders-expanded.pdf"),
        ],
      },
      {
        title: "Обговорення освітньої програми зі здобувачами освіти",
        documents: [document("", "2025-2026-discussions-with-students.pdf")],
      },
      {
        title:
          "Результати громадського обговорення ОПП, матриця відповідності змісту ОПП трудовим функціям і компетентностям",
        documents: [
          document("", "2025-2026-discussion-changes-opp.pdf"),
          document(
            "",
            "2025-2026-discussion-table-correspondence-to-job-functions.pdf",
          ),
        ],
      },
    ],
    reviews: [
      {
        reviewer: "РИБАЛКО Петро",
        description:
          "доктор педагогічних наук, професор, завідувач кафедри теорії і методики фізичної культури Сумського державного педагогічного університету імені А. С. Макаренка.",
        document: document("Рецензія", "2025-2026-review-rybalko_p.pdf"),
      },
      {
        reviewer: "ОТРАВЕНКО Олена",
        description:
          "кандидат педагогічних наук, доцент, завідувач кафедри теорії та методики фізичного виховання Державного закладу «Луганський національний університет імені Тараса Шевченка».",
        document: document("Рецензія", "2025-2026-review-otravenko_o.pdf"),
      },
      {
        reviewer: "ДАВИДЕНКО Наталія",
        description:
          "директор Глухівської загальноосвітньої школи І-ІІІ ступенів № 2 Глухівської міської ради Сумської області.",
        document: document("Рецензія", "2025-2026-review-davydenko_v.pdf"),
      },
      {
        reviewer: "ВОЛОНЧУК Наталія",
        description:
          "директор Баницького навчально-виховного комплексу: дошкільний навчальний заклад-загальноосвітня школа І-ІІІ ступенів Глухівської міської ради Сумської області.",
        document: document("Рецензія", "2025-2026-review-volonchuk_n.pdf"),
      },
    ],
    accreditation: [
      document(
        "Відомості про самооцінювання освітньої програми",
        "2025-2026-information-about-self-assessment.pdf",
      ),
      document(
        "Наказ про проведення акредитації",
        "2025-2026-order-on-accreditation.pdf",
      ),
      document("Програма візиту експертів", "2024-2025-experts-program.pdf"),
    ],
  },
  {
    year: "2024–2025",
    programs: {
      current: [
        document(
          "ОПП «Середня освіта (Фізична культура)» 2024-2025 н.р.",
          "opp-physical-secondary-master-2024-2025.pdf",
        ),
      ],
    },
    publicDiscussion: {
      description: [
        "Пропонується до обговорення проєкт ОПП «Середня освіта (Фізична культура)» зі спеціальності 014 Середня освіта, предметної спеціальності 014.11 Середня освіта (Фізична культура).",
        "Пропозиції та зауваження просимо надсилати керівнику проєктної групи з розробки освітньо-професійної програми.",
      ],
      projectGroupHead: {
        name: "Кузюра Геннадій Миколайович",
        href: routes.about.departments.employee(
          Department.KTMFV,
          "kuzyura-gennadii",
        ),
        email: "kuzyuragm@gnpu.edu.ua",
        description:
          "кандидат педагогічних наук, старший викладач кафедри теорії і методики фізичного виховання Глухівського національного педагогічного університету імені Олександра Довженка",
      },
      project: document(
        "ПРОЄКТ ОПП «Середня освіта (Фізична культура)» 2024-2025 н.р.",
        "opp-physical-secondary-master-2024--project.pdf",
      ),
    },
    discussions: [
      {
        title: "Результати опитування здобувачів освіти",
        documents: [
          document("", "2024-diagrams(answers).pdf"),
          document("", "report-on-questionnaires-of-education-seekers.pdf"),
        ],
      },
    ],
    reviews: [
      {
        reviewer: "БАШТОВЕНКО Оксана",
        description:
          "кандидат біологічних наук, доцент, завідувач кафедри фізичного виховання, спорту та здоров’я людини Ізмаїльського державного гуманітарного університету.",
        document: document(
          "Рецензія",
          "2024-2025-review-bashtovenko-oksana.pdf",
        ),
      },
      {
        reviewer: "МАРИНЧЕНКО Едуард",
        description:
          "директор Глухівської загальноосвітньої школи І-ІІІ ступенів № 3 Глухівської міської ради Сумської області.",
        document: document(
          "Рецензія",
          "2024-2025-review-marinchenko-eduard.pdf",
        ),
      },
      {
        reviewer: "ГОВОРУХА Тетяна",
        description:
          "директор Глухівської загальноосвітньої школи І-ІІІ ступенів № 6 Глухівської міської ради Сумської області.",
        document: document(
          "Рецензія",
          "2024-2025-review-govorukha-tetyana.pdf",
        ),
      },
    ],
  },
  {
    year: "2023–2024",
    programs: {
      current: [
        {
          title: "ОПП «Середня освіта (Фізична культура)» 2023-2024 н.р.",
          href: "https://drive.google.com/file/d/1IWwzZfYmkXWCV4ZgQ-ZhN1-uzCryqMa5/view",
        },
      ],
    },
  },
];
