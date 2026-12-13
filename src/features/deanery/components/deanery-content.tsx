import { getDeaneryEmployees } from "@/features/deanery/queries/get-deanery-employees";
import { DeaneryEmployeeCard } from "@/features/deanery/components/deanery-employee-card";
import { DeaneryWorkingSchedule } from "@/features/deanery/components/deanery-working-schedule";

export async function DeaneryContent() {
  const employees = await getDeaneryEmployees();

  return (
    <>
      <section className="space-y-5">
        <h2 className="text-2xl font-semibold">Склад деканату</h2>

        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-5">
          {employees.map(({ employee, deaneryRole }) => (
            <DeaneryEmployeeCard
              key={employee.id}
              {...employee}
              deaneryRole={deaneryRole}
            />
          ))}
        </div>
      </section>

      <DeaneryWorkingSchedule />
    </>
  );
}
