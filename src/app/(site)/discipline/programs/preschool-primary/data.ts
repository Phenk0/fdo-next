import { Department } from "@/generated/prisma/enums";
import { createProgramDocument } from "@/features/programs/lib/utils";
import { routes } from "@/config/routes";
import type {
  AcademicYear,
  ProgramInfo,
} from "@/features/programs/types/types";

// Mini utilities
const storageFolder = "accreditation-preschool-primary-school";

const document = (title: string, filename: string) =>
  createProgramDocument(storageFolder, title, filename);

// Program data
export const programInfo: ProgramInfo = {
  title: "Дошкільна освіта та початкова освіта",
  degree: "Бакалавр",
  kind: "Освітньо-професійна",
  field: "А Освіта",
  specialty: "А2 Дошкільна освіта",
  qualification:
    "Бакалавр дошкільної освіти. Вихователь закладу дошкільної освіти. Вчитель початкових класів закладу загальної середньої освіти",
  guarantor: {
    name: "Аторіна Вікторія Миколаївна",
    href: routes.about.departments.employee(
      Department.KDPP,
      "atorina-viktoriia",
    ),
    description:
      "доктор філософії, старший викладач кафедри дошкільної педагогіки і психології Глухівського національного педагогічного університету імені Олександра Довженка",
  },
};

export const academicYears: AcademicYear[] = [
  {
    year: "2025 - 2026",
    programs: {
      current: [
        document("ОПП Дошкільна освіта та початкова освіта 2025-2026 н.р.", ""),
      ],
    },
    discussions: [
      {
        title: "Результати опитування здобувачів освіти",
        documents: [
          document(
            "",
            "25_analytical_report-preschool_primary_school-december.docx",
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
          "ОПП Дошкільна освіта та початкова освіта 2024-2025 н.р.",
          "opp-preschool-primary-school--2024-2025.pdf",
        ),
      ],
    },
    publicDiscussion: {
      description: [
        "Пропонується до обговорення проєкт ОПП Дошкільна освіта та початкова освіта зі спеціальності 012 Дошкільна освіта.",
        "Пропозиції та зауваження просимо надсилати керівнику проєктної групи з розробки освітньо-професійної програми.",
      ],
      projectGroupHead: {
        name: "Аторіна Вікторія Миколаївна",
        email: "atorina@gnpu.edu.ua",
        description:
          "доктор філософії, старший викладач кафедри дошкільної педагогіки і психології Глухівського НПУ ім. О. Довженка.",
      },
      project: document(
        "ПРОЄКТ ОПП «Дошкільна освіта та початкова освіта» 2024-2025 н.р.",
        "opp-preschool-primary-school--2024-2025--project.pdf",
      ),
    },
    discussions: [
      {
        title: "Обговорення освітньої програми зі стейкхолдерами",
        documents: [document("", "")],
      },
      {
        title: "Обговорення освітньої програми зі здобувачами освіти",
        documents: [document("", "")],
      },
      {
        title: "Обговорення освітньої програми з академічною спільнотою",
        documents: [document("", "")],
      },
      {
        title: "Аналітичний звіт за результатами опитування стейкхолдерів",
        documents: [document("", "")],
      },
      {
        title: "Результати опитування здобувачів освіти",
        documents: [
          document(
            "Переглянути (Червень 2023)",
            "23%20analysis%20of%20questionnaires%20DO-PO%20june.docx",
          ),
          document(
            "Переглянути (Червень 2023)",
            "23%20diagrams%20DO-PO%20june.docx",
          ),
          document(
            "Переглянути (Грудень 2023)",
            "23%20analysis%20of%20questionnaires%20DO-PO%20december.docx",
          ),
          document(
            "Переглянути (Грудень 2023)",
            "23%20diagrams%20DO-PO%20december.docx",
          ),
          document(
            "Переглянути (Грудень 2024)",
            "24%20analysis%20of%20questionnaires%20DO-PO%20december.pdf",
          ),
          document(
            "Переглянути (Грудень 2024)",
            "24%20diagrams%20DO-PO%20december.pdf",
          ),
        ],
      },
      {
        title: "Результати громадського обговорення ОПП",
        documents: [document("", "")],
      },
    ],
  },
  {
    year: "2023 - 2024",
    programs: {
      current: [
        document(
          "ОПП «Дошкільна освіта та початкова освіта» 2023-2024 н.р.",
          "opp-preschool-primary-school--2023-2024.pdf",
        ),
      ],
    },
  },
];
