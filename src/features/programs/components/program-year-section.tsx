import { PageHeading2 } from "@/components/shared/page-heading-2";
import { ProgramDocuments } from "./program-documents";
import { PublicDiscussionSection } from "./public-discussion-section";
import { CurriculumSection } from "./curriculum-section";
import { ReviewsSection } from "./reviews-section";
import { DiscussionGroupsSection } from "./discussion-groups-section";
import { AccreditationSection } from "./accreditation-section";
import type { AcademicYear } from "@/app/(site)/discipline/programs/preschool-bachelor/data";

type Props = {
  academicYear: AcademicYear;
};

export function ProgramYearSection({ academicYear }: Props) {
  return (
    <section className="p-2.5 space-y-5 bg-muted border rounded shadow lg:p-5">
      <PageHeading2 title={`${academicYear.year} навчальний рік`} />

      {academicYear.programs && (
        <ProgramDocuments programs={academicYear.programs} />
      )}

      {academicYear.publicDiscussion && (
        <PublicDiscussionSection discussion={academicYear.publicDiscussion} />
      )}

      {academicYear.curriculum && (
        <CurriculumSection curriculum={academicYear.curriculum} />
      )}

      {academicYear.reviews && academicYear.reviews.length > 0 && (
        <ReviewsSection reviews={academicYear.reviews} />
      )}

      {academicYear.discussions && academicYear.discussions.length > 0 && (
        <DiscussionGroupsSection discussions={academicYear.discussions} />
      )}

      {academicYear.accreditation && academicYear.accreditation.length > 0 && (
        <AccreditationSection documents={academicYear.accreditation} />
      )}
    </section>
  );
}
