import { createProgramDocument } from "@/features/programs/lib/utils";
import type {
  AcademicYear,
  ProgramInfo,
} from "@/features/programs/types/types";

// Mini utilities
const storageFolder = "accreditation-preschool-phd";

const document = (title: string, filename: string) =>
  createProgramDocument(storageFolder, title, filename);

// Program data
export const programInfo: ProgramInfo = {
  title: "Дошкільна освіта",
  degree: "Доктор філософії",
  kind: "Освітньо-наукова",
  field: "А Освіта",
  specialty: "А2 Дошкільна освіта",
  qualification: "Доктор філософії з дошкільної освіти",

  guarantor: {
    name: "Загородня Людмила Петрівна",
    description:
      "доктор педагогічних наук, професор, професор кафедри дошкільної педагогіки і психології Глухівського національного педагогічного університету імені Олександра Довженка",
  },
};

export const academicYears: AcademicYear[] = [
  {
    year: "2026 - 2027",
    programs: {
      current: [
        document(
          "ОНП «Дошкільна освіта» 2026-2027 н.р.",
          "onp-preschool-phd-2026-2027.pdf",
        ),
      ],
    },
    publicDiscussion: {
      description: [
        "Пропонується до обговорення проєкт ОНП «Дошкільна освіта» зі спеціальності А2 Дошкільна освіта.",
        "Пропозиції та зауваження просимо надсилати керівнику проєктної групи з розробки освітньо-професійної програми.",
      ],
      projectGroupHead: {
        name: "Загородня Людмила Петрівна",
        email: "zagorodnya@gnpu.edu.ua",
        description:
          "доктор педагогічних наук, професор кафедри дошкільної педагогіки і психології Глухівського НПУ ім. О. Довженка.",
      },
      project: document(
        "ПРОЄКТ ОНП «Дошкільна освіта» 2026-2027 н.р.",
        "opp-preschool-phd-2026-2027-project.pdf",
      ),
    },
    discussions: [
      {
        title: "Результати опитування здобувачів освіти",
        documents: [
          document(
            "",
            "accreditation-2026_analytical_report-preschool_phd-january.docx",
          ),
        ],
      },
    ],
  },
  {
    year: "2025 - 2026",
    programs: {
      current: [
        document(
          "ОНП «Дошкільна освіта» 2025-2026 н.р.",
          "onp-preschool-phd-2025.pdf",
        ),
      ],
    },
    curriculum: {
      fullTime: document(
        "для денної форми здобуття освіти",
        "plan-preschool-phd-2025-online.pdf",
      ),
      partTime: document(
        "для заочної форми здобуття освіти",
        "plan-preschool-phd-2025-offline.pdf",
      ),
    },
    discussions: [
      {
        title: "Результати опитування здобувачів освіти",
        documents: [
          document(
            "",
            "accreditation-2026_analytical_report-preschool_phd-january.docx",
          ),
        ],
      },
    ],
  },
  {
    year: "2024 - 2025",
    programs: {
      current: [
        document(
          "ОНП «Дошкільна освіта» 2024-2025 н.р.",
          "onp-preschool-phd-2024.pdf",
        ),
      ],
    },
    curriculum: {
      fullTime: document(
        "для денної форми здобуття освіти",
        "plan-preschool-phd-2024-online.pdf",
      ),
      partTime: document(
        "для заочної форми здобуття освіти",
        "plan-preschool-phd-2024-offline.pdf",
      ),
    },
    discussions: [
      {
        title: "Результати громадського обговорення ОНП",
        documents: [
          {
            title: "",
            href: "/news/anno-20250220-148",
          },
        ],
      },
    ],
  },
  {
    year: "2023 - 2024",
    programs: {
      current: [
        document(
          "ОНП «Дошкільна освіта» 2023-2024 н.р.",
          "onp-preschool-phd-2023.pdf",
        ),
      ],
    },
    curriculum: {
      fullTime: document(
        "для денної форми здобуття освіти",
        "plan-preschool-phd-2023-online.pdf",
      ),
      partTime: document(
        "для заочної форми здобуття освіти",
        "plan-preschool-phd-2023-offline.pdf",
      ),
    },
  },
  {
    year: "2022 - 2023",
    programs: {
      current: [
        document(
          "ОНП «Дошкільна освіта» 2022-2023 н.р.",
          "onp-preschool-phd-2022.pdf",
        ),
      ],
    },
    curriculum: {
      fullTime: document(
        "для денної форми здобуття освіти",
        "plan-preschool-phd-2022-online.pdf",
      ),
      partTime: document(
        "для заочної форми здобуття освіти",
        "plan-preschool-phd-2022-offline.pdf",
      ),
    },
  },
];
