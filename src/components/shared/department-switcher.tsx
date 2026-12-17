"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";

const departments = [
  {
    value: "preschool-education",
    label: "Для Дошкільної освіти",
  },
  {
    value: "physical-education",
    label: "Для Середньої освіти (Фізична культура)",
  },
] as const;

export function DepartmentSwitcher() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  const selectedDepartment =
    searchParams.get("department") === "physical-education"
      ? "physical-education"
      : "preschool-education";

  function handleSelect(department: string) {
    const params = new URLSearchParams(searchParams.toString());

    params.set("department", department);
    params.delete("page");

    router.replace(`${pathname}?${params.toString()}`, {
      scroll: false,
    });
  }

  return (
    <div
      role="group"
      aria-label="Оберіть спеціальність"
      className="flex flex-wrap gap-2 justify-evenly"
    >
      {departments.map(({ value, label }) => (
        <Button
          key={value}
          variant={selectedDepartment === value ? "default" : "secondary"}
          size="lg"
          aria-pressed={selectedDepartment === value}
          onClick={() => handleSelect(value)}
          className="text-xs sm:text-sm md:text-xs lg:text-lg lg:h-10"
        >
          {label}
        </Button>
      ))}
    </div>
  );
}
