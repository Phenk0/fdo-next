import type { Alumni } from "@/generated/prisma/client";
import { AlumniCard } from "@/app/(site)/alumni/association/_components/alumni-card";

type Props = {
  alumniAssociation: Alumni[];
};

export function Preschool({ alumniAssociation }: Props) {
  return (
    <>
      {/*<PageHeading2 title='Відгуки випускників спеціальності "Дошкільна освіта"' />*/}
      <div className="grid grid-cols-1 gap-5">
        {alumniAssociation.map((alumni) => (
          <AlumniCard key={alumni.id} alumni={alumni} />
        ))}
      </div>
    </>
  );
}
