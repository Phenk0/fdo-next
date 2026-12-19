import { cn } from "@/lib/utils";

type Props = {
  title: string;
  className?: string;
};

export function PageHeading3({ title, className }: Props) {
  return (
    <h3
      className={cn(
        "text-lg font-semibold tracking-tight sm:text-xl lg:text-2xl",
        className,
      )}
    >
      {title}
    </h3>
  );
}
