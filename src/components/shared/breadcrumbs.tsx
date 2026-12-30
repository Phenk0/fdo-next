import Link from "next/link";

type Props = {
  items: {
    label: string;
    href?: string;
  }[];
};

export function Breadcrumbs({ items }: Props) {
  return (
    <nav aria-label="Хлібні крихти" className="-mt-4 mb-6 md:-mt-6">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground lg:text-base">
        {items.map((item, index) => (
          <li key={item.href ?? item.label} className="flex items-center gap-2">
            {index > 0 && <span aria-hidden="true">/</span>}

            {item.href ? (
              <Link href={item.href} className="hover:text-foreground">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="font-medium text-foreground">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
