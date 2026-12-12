import { Department } from "@/generated/prisma/enums";

export const departments = [
  {
    value: Department.KDPP,
    label: "Кафедра дошкільної педагогіки і психології",
  },
  {
    value: Department.KTMDO,
    label: "Кафедра теорії та методики дошкільної освіти",
  },
  {
    value: Department.KTMFV,
    label: "Кафедра теорії та методики фізичного виховання",
  },
] as const;

export const departmentLabels = Object.fromEntries(
  departments.map(({ value, label }) => [value, label]),
) as Record<Department, string>;
