import { Suspense } from "react";
import { DeaneryContent } from "@/features/deanery/components/deanery-content";

export default function DeaneryPage() {
  return (
    <main className="space-y-10">
      <h1 className="text-3xl font-bold">Деканат факультету</h1>

      <Suspense
        fallback={
          <div className="min-h-96 animate-pulse rounded-xl bg-muted" />
        }
      >
        <DeaneryContent />
      </Suspense>
    </main>
  );
}
