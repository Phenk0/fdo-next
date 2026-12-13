"use client";

import { useState, useTransition } from "react";
import { revalidateContent } from "@/features/cache/actions/revalidate-content";
import { Button } from "@/components/ui/button";

const actions = [
  { scope: "all", label: "Refresh all content" },
  { scope: "news", label: "Refresh news" },
  { scope: "employees", label: "Refresh all employees" },
  { scope: "deanery", label: "Refresh deanery" },
] as const;

export function CacheDashboard() {
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState("");

  function handleRefresh(scope: (typeof actions)[number]["scope"]) {
    setMessage("");

    startTransition(async () => {
      try {
        await revalidateContent(scope);
        setMessage("Cache invalidated successfully.");
      } catch {
        setMessage("Cache invalidation failed.");
      }
    });
  }

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold">Cache dashboard</h1>

      <div className="flex flex-wrap gap-3">
        {actions.map(({ scope, label }) => (
          <Button
            key={scope}
            variant="outline"
            size="lg"
            disabled={isPending}
            onClick={() => handleRefresh(scope)}
            className="disabled:opacity-50"
          >
            {label}
          </Button>
        ))}
      </div>

      <p aria-live="polite">{message}</p>
    </section>
  );
}
