import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export function PageContainer({ children }: Props) {
  return (
    <div className="min-w-0 space-y-8 pt-4 md:pt-6 lg:pt-8">{children}</div>
  );
}
