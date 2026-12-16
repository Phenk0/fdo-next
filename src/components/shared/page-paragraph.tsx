import { ReactNode } from "react";
import { cn } from "@/lib/utils";

type PageParagraphProps = {
  children: ReactNode;
  className?: string;
};
export function PageParagraph({ children, className }: PageParagraphProps) {
  return (
    <p
      className={cn("text-justify text-sm sm:text-base lg:text-lg", className)}
    >
      {children}
    </p>
  );
}
