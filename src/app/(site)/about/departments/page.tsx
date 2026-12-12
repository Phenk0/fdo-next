import { DepartmentsList } from "@/features/departments/components/departments-list";
import { Suspense } from "react";

export default function DepartmentsPage() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl font-bold tracking-tight lg:text-3xl uppercase text-center">
          Кафедри факультету
        </h1>
      </header>

      <Suspense
        fallback={
          <div className="min-h-96 animate-pulse rounded-xl bg-muted" />
        }
      >
        <DepartmentsList />
      </Suspense>
    </div>
  );
}
