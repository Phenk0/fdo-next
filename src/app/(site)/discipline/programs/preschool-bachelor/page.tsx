import { ProgramPage } from "@/features/programs/components/program-page";

import { academicYears, programInfo } from "./data";

export default function ProgramPreschoolBachelorPage() {
  return (
    <ProgramPage programInfo={programInfo} academicYears={academicYears} />
  );
}
