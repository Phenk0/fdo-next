import type { Department } from "@/generated/prisma/enums";
import { departments } from "@/features/departments/config/departments";
import { getDepartmentEmployees } from "@/features/departments/queries/get-department-employees";
import { EmployeeCard } from "./employee-card";
import Link from "next/link";
import { routes } from "@/config/routes";

export async function DepartmentsList() {
  const employees = await getDepartmentEmployees();

  const employeesByDepartment = new Map<Department, typeof employees>();

  for (const employee of employees) {
    const group = employeesByDepartment.get(employee.department) ?? [];
    group.push(employee);
    employeesByDepartment.set(employee.department, group);
  }

  return (
    <div className="space-y-10">
      {departments.map((department) => {
        const departmentEmployees =
          employeesByDepartment.get(department.value) ?? [];

        return (
          <section key={department.value} className="space-y-5">
            <h2 className="text-xl font-semibold lg:text-2xl">
              <Link
                href={routes.about.departments.department(department.value)}
                className="transition-colors hover:text-primary dark:hover:text-secondary-foreground"
              >
                {department.label}
              </Link>
            </h2>

            {departmentEmployees.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2">
                {departmentEmployees.map((item) => (
                  <EmployeeCard
                    key={item.employee.id}
                    employee={{
                      ...item.employee,
                      jobTitle: item.jobTitle,
                    }}
                    department={department.value}
                  />
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                Інформація про працівників кафедри наразі відсутня.
              </p>
            )}
          </section>
        );
      })}
    </div>
  );
}
