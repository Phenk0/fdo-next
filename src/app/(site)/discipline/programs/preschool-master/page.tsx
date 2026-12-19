import { ProgramPage } from "@/features/programs/components/program-page";
import { academicYears, programInfo } from "./data";

export default function PreschoolMasterPage() {
  return (
    <ProgramPage programInfo={programInfo} academicYears={academicYears} />
  );
}
