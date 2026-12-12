import type { Department } from "@/generated/prisma/enums";
import { getDepartmentEmployees } from "@/features/departments/queries/get-department-employees";
import { DepartmentEmployeeCard } from "./department-employee-card";

type Props = {
  department: Department;
};

export async function DepartmentContent({ department }: Props) {
  const employees = await getDepartmentEmployees(department);

  if (!employees.length) {
    return (
      <p className="rounded-xl border p-8 text-center text-muted-foreground">
        Інформація про працівників кафедри наразі відсутня.
      </p>
    );
  }

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {employees.map((item) => (
        <DepartmentEmployeeCard
          key={item.employee.id}
          employee={{
            ...item.employee,
            jobTitle: item.jobTitle,
          }}
          department={item.department}
          isDepartmentHead={/завідувач кафедри/i.test(item.jobTitle)}
        />
      ))}
    </div>
  );
}
