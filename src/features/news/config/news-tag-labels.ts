import { NewsTag } from "@/generated/prisma/enums";

export const newsTagLabels: Partial<Record<NewsTag, string>> = {
  [NewsTag.news]: "Новини",
  [NewsTag.guest_lecture]: "Гостьові лекції",
  [NewsTag.practices]: "Педагогічна практика",
  [NewsTag.student_science_preschool]: "Студентська наука: ДО",
  [NewsTag.extracurricular]: "Позанавчальна діяльність",
  [NewsTag.academic_mobility]: "Академічна мобільність",
  [NewsTag.accreditation]: "Акредитація освітніх програм",
  [NewsTag.student_science_physical]: "Студентська наука: ФК",
  [NewsTag.entrants]: "Вступникам",
  [NewsTag.zdzn_flow]: "Конкурс ЗД-ЗН",
  [NewsTag.dual]: "Дуальна освіта",
  [NewsTag.lego]: "LEGO",
  [NewsTag.pride]: "Гордість факультету",
  [NewsTag.vacancies]: "Вакансії",
  [NewsTag.science_internship]: "Міжнародне стажування",
};
