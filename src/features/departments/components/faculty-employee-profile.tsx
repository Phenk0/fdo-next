import { notFound } from "next/navigation";
import { getFacultyEmployee } from "@/features/departments/queries/get-faculty-employee";
import { PdfDocument } from "@/components/shared/media/pdf-document";
import { LucideExternalLink } from "lucide-react";
import { ImageGallery } from "@/components/shared/media/image-gallery";
import { AcademicProfiles } from "@/features/departments/components/academic-profiles";
import Image from "next/image";

type InfoSectionProps = {
  title: string;
  items: string[];
};

function InfoSection({ title, items }: InfoSectionProps) {
  if (!items.length) return null;

  return (
    <section className="space-y-3">
      <h2 className="text-xl font-semibold">{title}</h2>
      <ul className="list-inside list-disc space-y-2 text-muted-foreground">
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

type Props = {
  department: Parameters<typeof getFacultyEmployee>[0];
  slug: string;
};

export async function FacultyEmployeeProfile({ department, slug }: Props) {
  const profile = await getFacultyEmployee(department, slug);

  if (!profile) notFound();

  const { employee } = profile;

  return (
    <article className="space-y-10">
      <header className="flex flex-col gap-6 sm:flex-row">
        {employee.photoUrl && (
          <div className="relative aspect-3/4 w-40 shrink-0 overflow-hidden rounded-xl bg-muted">
            <Image
              src={employee.photoUrl}
              alt={employee.name}
              className="size-full object-cover"
              fill
              unoptimized
            />
          </div>
        )}

        <div className="space-y-3">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold tracking-tight lg:text-3xl">
              {employee.name}
            </h1>
            {employee.academicTitle && (
              <p className="text-muted-foreground">{employee.academicTitle}</p>
            )}
            <p>{profile.jobTitle}</p>
          </div>

          {employee.emails.length > 0 && (
            <div className="space-y-2 text-sm">
              {employee.emails.map((email) => (
                <p key={email}>
                  <a href={`mailto:${email}`} className="hover:underline">
                    {email}
                  </a>
                </p>
              ))}
            </div>
          )}
        </div>
      </header>
      <div className="space-y-10">
        <InfoSection title="Освіта" items={profile.educationInfo} />
        <InfoSection title="Науковий ступінь" items={profile.degreeInfo} />
        <InfoSection
          title="Теми дисертацій"
          items={profile.dissertationTopic}
        />
        <InfoSection title="Вчене звання" items={profile.academicTitleInfo} />
        <InfoSection
          title="Нагороди та відзнаки"
          items={profile.awardsAndHonors}
        />
        <InfoSection title="Наукове керівництво" items={profile.supervisions} />
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Наукометричні профілі</h2>
          <AcademicProfiles
            googleAcademy={profile.googleAcademy}
            WoSRID={profile.WoSRID}
            scopusID={profile.scopusID}
            orcid={profile.orcid}
            rGate={profile.rGate}
          />
        </section>
        {(profile.scientificWorksPDF || profile.scientificWorksUrl) && (
          <section className="space-y-4">
            <h2 className="text-xl font-semibold">Наукові праці</h2>

            {profile.scientificWorksPDF && (
              <PdfDocument url={profile.scientificWorksPDF} />
            )}

            {profile.scientificWorksUrl && (
              <a
                href={profile.scientificWorksUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-primary hover:underline dark:text-secondary-foreground"
              >
                Переглянути наукові праці
                <LucideExternalLink className="size-4" />
              </a>
            )}
          </section>
        )}
        {profile.professionalActivities && (
          <section className="space-y-4">
            <h2 className="text-xl font-semibold">Професійна активність</h2>

            {profile.professionalActivities && (
              <PdfDocument url={profile.professionalActivities} />
            )}
          </section>
        )}

        {profile.professionalDevelopment.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-xl font-semibold">
              Професійний розвиток та досвід експертної діяльності
            </h2>

            {profile.professionalDevelopment.map((paragraph, index) => (
              <p key={index} className="leading-relaxed text-muted-foreground">
                {paragraph}
              </p>
            ))}
          </section>
        )}
        {(profile.certificationInfo || profile.certificates.length > 0) && (
          <section className="space-y-4">
            <h2 className="text-xl font-semibold">Підвищення кваліфікації</h2>

            {profile.certificationInfo && (
              <PdfDocument url={profile.certificationInfo} />
            )}

            {profile.certificates.length > 0 && (
              <ImageGallery
                images={profile.certificates.map((url) => ({
                  url,
                  alt: `Сертифікат — ${employee.name}`,
                }))}
              />
            )}
          </section>
        )}
      </div>
    </article>
  );
}
