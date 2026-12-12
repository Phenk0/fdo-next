import { NewsTag } from "@/generated/prisma/enums";

export const newsFilterOptions = [
  { value: NewsTag.news, label: "Новини" },
  { value: NewsTag.guest_lecture, label: "Гостьові лекції" },
  { value: NewsTag.practices, label: "Педагогічна практика" },
  { value: NewsTag.academic_mobility, label: "Академічна мобільність" },
  { value: NewsTag.extracurricular, label: "Позанавчальна робота" },
] as const;

export const publicNewsTags = newsFilterOptions.map((option) => option.value);
