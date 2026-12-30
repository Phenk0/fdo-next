import Image from "next/image";
import { Mail as LucideMail, Phone as LucidePhone } from "lucide-react";
import { PageHeading2 } from "@/components/shared/page-heading-2";

type Props = {
  name: string;
  photoUrl: string | null;
  academicTitle: string | null;
  deaneryRole: string;
  emails: string[];
  phones: string[];
};

export function DeaneryEmployeeCard({
  name,
  photoUrl,
  academicTitle,
  deaneryRole,
  emails,
  phones,
}: Props) {
  return (
    <article className="flex flex-col items-center gap-4 rounded-xl border bg-card p-6 text-center sm:flex-row sm:gap-6 sm:p-8 sm:text-left">
      {photoUrl && (
        <Image
          src={photoUrl}
          alt={name}
          width={128}
          height={160}
          loading={deaneryRole === "Декан факультету" ? "eager" : "lazy"}
          unoptimized
          className="size-32 h-auto w-auto shrink-0 rounded-lg object-cover sm:h-40 sm:w-32"
        />
      )}

      <div className="flex min-w-0 flex-col items-center gap-2 sm:items-start">
        <div className="space-y-1">
          <PageHeading2 title={name} />

          {academicTitle && (
            <p className="text-sm text-muted-foreground sm:text-base lg:text-lg">
              {academicTitle}
            </p>
          )}
        </div>

        <p className="font-medium text-primary dark:text-sidebar-primary text-sm sm:text-base lg:text-lg">
          {deaneryRole}
        </p>

        {(emails.length > 0 || phones.length > 0) && (
          <div className="mt-2 flex flex-col items-center gap-2 text-sm sm:items-start sm:text-base lg:text-lg">
            {emails.map((email) => (
              <a
                key={email}
                href={`mailto:${email}`}
                className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
              >
                <LucideMail className="size-4 shrink-0" />
                {email}
              </a>
            ))}

            {phones.map((phone) => (
              <a
                key={phone}
                href={`tel:${phone}`}
                className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
              >
                <LucidePhone className="size-4 shrink-0" />
                {phone}
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
