import type { ProgramInfo } from "@/features/programs/types/types";
import { PageInternalLink } from "@/components/shared/page-internal-link";

type Props = {
  programInfo: ProgramInfo;
};

export function ProgramMainInfo({ programInfo }: Props) {
  const { guarantor } = programInfo;

  return (
    <section className="-mt-2 p-2 space-y-4 bg-muted border rounded shadow text-justify text-sm sm:text-base lg:text-lg lg:p-4">
      <dl className="grid gap-3 sm:grid-cols-[260px_1fr]">
        <dt className="font-semibold">Освітньо-професійна програма</dt>
        <dd>{programInfo.title}</dd>
        <dt className="font-semibold">Освітній ступінь</dt>
        <dd>{programInfo.degree}</dd>
        <dt className="font-semibold">Тип освітньої програми</dt>
        <dd>{programInfo.kind}</dd>
        <dt className="font-semibold">Галузь знань</dt>
        <dd>{programInfo.field}</dd>
        <dt className="font-semibold">Спеціальність</dt>
        <dd>{programInfo.specialty}</dd>
        {programInfo.subject && (
          <>
            <dt className="font-semibold">Предметна спеціальність</dt>
            <dd>{programInfo.subject}</dd>
          </>
        )}
        {programInfo.qualification && (
          <>
            <dt className="font-semibold">Кваліфікація</dt>
            <dd>{programInfo.qualification}</dd>
          </>
        )}
        {programInfo.qualificationEducational && (
          <>
            <dt className="font-semibold">Освітня кваліфікація</dt>
            <dd>{programInfo.qualificationEducational}</dd>
          </>
        )}
        {programInfo.qualificationProfessional && (
          <>
            <dt className="font-semibold">Професійна кваліфікація</dt>
            <dd>{programInfo.qualificationProfessional}</dd>
          </>
        )}
        <dt className="font-semibold">Гарант освітньої програми</dt>
        <dd>
          <div className="space-y-1">
            {guarantor.href ? (
              <PageInternalLink href={guarantor.href}>
                {guarantor.name}
              </PageInternalLink>
            ) : (
              <span className="font-medium">{guarantor.name}</span>
            )}

            {guarantor.description && (
              <p className="text-muted-foreground">{guarantor.description}</p>
            )}
          </div>
        </dd>
      </dl>
    </section>
  );
}
