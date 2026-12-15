import { ReactNode, Suspense } from "react";

export function SuspenseRectangle({ children }: { children: ReactNode }) {
  return (
    <Suspense
      fallback={<div className="min-h-96 animate-pulse rounded-xl bg-muted" />}
    >
      {children}
    </Suspense>
  );
}
