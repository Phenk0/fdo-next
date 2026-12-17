import Image from "next/image";
import type { Alumni } from "@/generated/prisma/client";
import { PageHeading3 } from "@/components/shared/page-heading-3";
import { PageParagraph } from "@/components/shared/page-paragraph";

type Props = {
  alumni: Alumni;
};

export function AlumniCard({ alumni }: Props) {
  return (
    <article className="flex flex-col gap-5 rounded border bg-card p-5 shadow sm:flex-row sm:gap-6 sm:p-6">
      {alumni.photoUrl && (
        <div className="mx-auto w-full max-w-56 shrink-0 sm:mx-0 sm:w-[30%] sm:max-w-64">
          <Image
            src={alumni.photoUrl}
            alt={alumni.name}
            width={600}
            height={800}
            sizes="(max-width: 640px) 224px, 256px"
            className="mx-auto h-auto max-h-80 w-auto max-w-full rounded-lg shadow object-contain sm:mx-0 sm:w-full"
          />
        </div>
      )}

      <div className="min-w-0 flex-1 space-y-3">
        <PageHeading3 title={alumni.name} />

        <div className="space-y-1 text-sm leading-relaxed">
          <PageParagraph>
            <span className="font-medium">Рік закінчення:</span>{" "}
            {alumni.yearOfEducation}
          </PageParagraph>

          <PageParagraph>
            <span className="font-medium">Кафедра:</span> {alumni.department}
          </PageParagraph>

          {alumni.workplace && (
            <PageParagraph>
              <span className="font-medium">Місце роботи:</span>{" "}
              {alumni.workplace}
            </PageParagraph>
          )}

          {alumni.jobTitle && (
            <PageParagraph>
              <span className="font-medium">Посада:</span> {alumni.jobTitle}
            </PageParagraph>
          )}
        </div>

        {(alumni.phones.length > 0 || alumni.emails.length > 0) && (
          <div className="space-y-2 border-t pt-3 text-sm">
            {alumni.phones.map((phone) => (
              <PageParagraph key={phone}>
                <span className="font-medium">Телефон:</span>{" "}
                <a
                  href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                  className="text-primary hover:underline"
                >
                  {phone}
                </a>
              </PageParagraph>
            ))}

            {alumni.emails.map((email) => (
              <PageParagraph key={email}>
                <span className="font-medium">Email:</span>{" "}
                <a
                  href={`mailto:${email}`}
                  className="break-all text-primary hover:underline"
                >
                  {email}
                </a>
              </PageParagraph>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
