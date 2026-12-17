import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export function PageContainer({ children }: Props) {
  return (
    <div className="min-w-0 space-y-8 py-4 md:py-6 3xl:py-8">{children}</div>
  );
}
