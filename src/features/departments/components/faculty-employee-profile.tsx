import { notFound } from "next/navigation";
import Image from "next/image";
import { AcademicProfiles } from "@/features/departments/components/academic-profiles";
import { ImageGallery } from "@/components/shared/media/image-gallery";
import { LucideExternalLink } from "lucide-react";
import { PageHeading2 } from "@/components/shared/page-heading-2";
import { PageHeading3 } from "@/components/shared/page-heading-3";
import { PageParagraph } from "@/components/shared/page-paragraph";
import { PdfDocument } from "@/components/shared/media/pdf-document";
import { getEmployeeProfile } from "@/features/departments/queries/get-employee-profile";

type InfoSectionProps = {
  title: string;
  items: string[];
};

function InfoSection({ title, items }: InfoSectionProps) {
  if (!items.length) return null;

  return (
    <section className="space-y-3">
      <PageHeading3 title={title} />{" "}
      <ul className="list-inside list-disc space-y-2 text-muted-foreground">
        {items.map((item, index) => (
          <li key={index}>
            <PageParagraph>{item}</PageParagraph>
          </li>
        ))}
      </ul>
    </section>
  );
}

type Props = {
  department: Parameters<typeof getEmployeeProfile>[0];
  slug: string;
};

export async function FacultyEmployeeProfile({ department, slug }: Props) {
  const profile = await getEmployeeProfile(department, slug);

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
            <PageHeading2 title={employee.name} />
            {employee.academicTitle && (
              <PageParagraph className="text-muted-foreground">
                {employee.academicTitle}
              </PageParagraph>
            )}
            <PageParagraph>{profile.jobTitle}</PageParagraph>
          </div>

          {employee.emails.length > 0 && (
            <div className="space-y-2 text-sm lg:text-base">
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
          <PageHeading3 title="Наукометричні профілі" />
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
            <PageHeading3 title="Наукові праці" />

            {profile.scientificWorksPDF && (
              <PdfDocument url={profile.scientificWorksPDF} />
            )}

            {profile.scientificWorksUrl && (
              <a
                href={profile.scientificWorksUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-primary hover:underline dark:text-sidebar-primary"
              >
                Переглянути наукові праці
                <LucideExternalLink className="size-4" />
              </a>
            )}
          </section>
        )}
        {profile.professionalActivities && (
          <section className="space-y-4">
            <PageHeading3 title="Професійна активність" />

            {profile.professionalActivities && (
              <PdfDocument url={profile.professionalActivities} />
            )}
          </section>
        )}

        {profile.professionalDevelopment.length > 0 && (
          <section className="space-y-4">
            <PageHeading3 title="Професійний розвиток та досвід експертної діяльності" />

            {profile.professionalDevelopment.map((paragraph, index) => (
              <PageParagraph
                key={index}
                className="leading-relaxed text-muted-foreground"
              >
                {paragraph}
              </PageParagraph>
            ))}
          </section>
        )}
        {(profile.certificationInfo || profile.certificates.length > 0) && (
          <section className="space-y-4">
            <PageHeading3 title="Підвищення кваліфікації" />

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
