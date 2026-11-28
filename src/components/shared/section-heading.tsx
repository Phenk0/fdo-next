import type { ReactNode } from "react";

type SectionHeadingProps = {
  id: string;
  title: string;
  action?: ReactNode;
};

export function SectionHeading({ id, title, action }: SectionHeadingProps) {
  return (
    <header className="flex items-center justify-between gap-3">
      <h2 id={id} className="text-2xl font-bold tracking-tight lg:text-3xl">
        {title}
      </h2>

      {action}
    </header>
  );
}
