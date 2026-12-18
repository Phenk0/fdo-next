import Link from "next/link";
import { PageHeading2 } from "@/components/shared/page-heading-2";
import type { ProgramInfo } from "@/app/(site)/discipline/programs/preschool-bachelor/data";

type Props = {
  programInfo: ProgramInfo;
};

export function ProgramMainInfo({ programInfo }: Props) {
  const { guarantor } = programInfo;

  return (
    <section className="space-y-4">
      <PageHeading2 title={programInfo.title} />

      <dl className="grid gap-3 sm:grid-cols-[160px_1fr]">
        <dt className="font-semibold">Освітній ступінь</dt>
        <dd>{programInfo.degree}</dd>

        <dt className="font-semibold">Спеціальність</dt>
        <dd>{programInfo.specialty}</dd>

        <dt className="font-semibold">Кваліфікація</dt>
        <dd>{programInfo.qualification}</dd>

        <dt className="font-semibold">Гарант освітньої програми</dt>
        <dd>
          <div className="space-y-1">
            {guarantor.href ? (
              <Link
                href={guarantor.href}
                className="text-primary underline underline-offset-4 hover:text-primary/80"
              >
                {guarantor.name}
              </Link>
            ) : (
              <span className="font-medium">{guarantor.name}</span>
            )}

            {guarantor.description && (
              <p className="text-sm text-muted-foreground">
                {guarantor.description}
              </p>
            )}
          </div>
        </dd>
      </dl>
    </section>
  );
}
