import { cn } from "@/lib/utils";

type Props = {
  title: string;
  className?: string;
};

export function PageHeading2({ title, className }: Props) {
  return (
    <h2
      className={cn(
        "text-xl font-semibold tracking-tight sm:text-2xl lg:text-3xl",
        className,
      )}
    >
      {title}
    </h2>
  );
}
