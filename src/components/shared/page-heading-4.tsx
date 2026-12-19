import { cn } from "@/lib/utils";

type Props = {
  title: string;
  className?: string;
};

export function PageHeading4({ title, className }: Props) {
  return (
    <h4
      className={cn(
        "text-base font-medium tracking-tight text-foreground/85 sm:text-lg lg:text-xl",
        className,
      )}
    >
      {title}
    </h4>
  );
}
