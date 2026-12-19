import { Department } from "@/generated/prisma/enums";
import { createProgramDocument } from "@/features/programs/lib/utils";
import { routes } from "@/config/routes";
import type {
  AcademicYear,
  ProgramInfo,
} from "@/features/programs/types/types";

// Mini utilities
const storageFolder = "accreditation-preschool-master";

const document = (title: string, filename: string) =>
  createProgramDocument(storageFolder, title, filename);

// Program data
export const programInfo: ProgramInfo = {
  title: "Дошкільна освіта та початкова освіта",
  degree: "Магістр",
  kind: "Освітньо-професійна",
  field: "А Освіта",
  specialty: "А2 Дошкільна освіта",
  qualificationEducational: "Магістр з дошкільної освіти",
  qualificationProfessional:
    "Вихователь закладу дошкільної освіти. Вихователь-методист закладу дошкільної освіти",
  guarantor: {
    name: "Куліш Інна Дмитрівна",
    href: routes.about.departments.employee(Department.KTMDO, "kylish-inna"),
    description:
      "кандидат педагогічних наук, доцент, доцент кафедри теорії і методики дошкільної освіти Глухівського національного педагогічного університету імені Олександра Довженка",
  },
};

export const academicYears: AcademicYear[] = [
  {
    year: "2026 - 2027",
    programs: {
      current: [
        document(
          "ОПП «Дошкільна освіта» 2026-2027 н.р.",
          "opp-012-master-2026-2027.pdf",
        ),
      ],
    },
    publicDiscussion: {
      description: [
        "Пропонується до обговорення проєкт ОПП «Дошкільна освіта» зі спеціальності А2 Дошкільна освіта.",
        "Пропозиції та зауваження просимо надсилати керівнику проєктної групи з розробки освітньо-професійної програми.",
      ],
      projectGroupHead: {
        name: "Куліш Інна Дмитрівна",
        href: routes.about.departments.employee(
          Department.KTMDO,
          "kylish-inna",
        ),
        email: "kulish@gnpu.edu.ua",
        description:
          "кандидат педагогічних наук, доцент кафедри теорії і методики дошкільної освіти Глухівського національного педагогічного університету імені Олександра Довженка.",
      },
      project: document(
        "ПРОЄКТ ОПП «Дошкільна освіта» 2026-2027 н.р.",
        "opp-012-master-2026-2027--project.pdf",
      ),
    },
    discussions: [
      {
        title: "Обговорення освітньої програми зі стейкхолдерами",
        documents: [document("", "")],
      },
      {
        title: "Обговорення освітньої програми зі здобувачами освіти",
        documents: [
          {
            title: "",
            href: "/news/anno-20260302-217",
          },
        ],
      },
      {
        title: "Обговорення освітньої програми з академічною спільнотою",
        documents: [
          {
            title: "",
            href: "/news/anno-20260407-232",
          },
          {
            title: "",
            href: "/news/anno-20260603-254",
          },
        ],
      },
      {
        title: "Аналітичний звіт за результатами опитування стейкхолдерів",
        documents: [document("", "")],
      },
      {
        title: "Результати опитування здобувачів освіти",
        documents: [
          document(
            "",
            "accreditation-2025_analytical_report-preschool_master.pdf",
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
          "ОПП «Дошкільна освіта» 2025-2026 н.р.",
          "opp-preschool-master-2025.pdf",
        ),
      ],
    },
    publicDiscussion: {
      description: [
        "Пропонується до обговорення проєкт ОПП «Дошкільна освіта» зі спеціальності 012 Дошкільна освіта.",
        "Пропозиції та зауваження просимо надсилати керівнику проєктної групи з розробки освітньо-професійної програми.",
      ],
      projectGroupHead: {
        name: "Куліш Інна Дмитрівна",
        email: "kulish@gnpu.edu.ua",
        description:
          "кандидат педагогічних наук, доцент кафедри теорії і методики дошкільної освіти Глухівського національного педагогічного університету імені Олександра Довженка.",
      },
      project: document(
        "ПРОЄКТ ОПП «Дошкільна освіта» 2025-2026 н.р.",
        "opp-preschool-master-2025-project.pdf",
      ),
    },
    discussions: [
      {
        title: "Обговорення освітньої програми зі здобувачами освіти",
        documents: [
          {
            title: "",
            href: "/news/anno-20250219-147",
          },
        ],
      },
      {
        title:
          "Обговорення освітньої програми з академічною спільнотою та стейкхолдерами",
        documents: [
          {
            title: "",
            href: "/news/anno-20250214-143",
          },
        ],
      },
      {
        title: "Аналітичний звіт за результатами опитування стейкхолдерів",
        documents: [
          document(
            "",
            "accreditation-2025-stakeholders-survey-preschool-master.pdf",
          ),
        ],
      },
      {
        title: "Результати опитування здобувачів освіти",
        documents: [
          document("", "24_diagrams_answers-preschool_master.pdf"),
          document("", "24_analytical_report-preschool_master.pdf"),
        ],
      },
      {
        title: "Результати опитування випускників ОПП",
        documents: [
          document("", "accreditation-2025-alumni-survey-preschool-master.pdf"),
        ],
      },
    ],
  },
  {
    year: "2024 - 2025",
    programs: {
      current: [
        document(
          "ОПП «Дошкільна освіта» 2024-2025 н.р.",
          "opp-preschool-master-2024.pdf",
        ),
      ],
    },
    publicDiscussion: {
      description: [
        "Пропонується до обговорення проєкт ОПП «Дошкільна освіта» зі спеціальності 012 Дошкільна освіта.",
        "Пропозиції та зауваження просимо надсилати керівнику проєктної групи з розробки освітньо-професійної програми.",
      ],
      projectGroupHead: {
        name: "Загородня Людмила Петрівна",
        email: "zagorodnya@gnpu.edu.ua",
        description:
          "доктор педагогічних наук, професор кафедри дошкільної педагогіки і психології Глухівського НПУ ім. О. Довженка.",
      },
      project: document(
        "ПРОЄКТ ОПП «Дошкільна освіта» 2024-2025 н.р.",
        "%D0%9E%D0%9F%D0%9F-%D0%BC%D0%B0%D0%B3%D1%96%D1%81%D1%82%D1%80-%D0%94%D0%9E-2024--%D0%BF%D1%80%D0%BE%D1%94%D0%BA%D1%82.pdf",
      ),
    },
  },
  {
    year: "2023 - 2024",
    programs: {
      current: [
        {
          title: "ОПП «Дошкільна освіта» 2023-2024 н.р.",
          href: "https://drive.google.com/file/d/1H7LLVg2F5pk4KkcbDMUby18iFx5ViMQD/view",
        },
      ],
    },
  },
];
