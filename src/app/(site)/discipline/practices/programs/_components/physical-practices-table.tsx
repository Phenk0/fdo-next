import { PageHeading3 } from "@/components/shared/page-heading-3";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { LucideExternalLink } from "lucide-react";

type PracticeType = {
  id: number;
  name: string;
  syllabus: string;
  program: string;
};

type PracticesTableProps = {
  title: string;
  programsList: PracticeType[];
};

export function PhysicalPracticesTable({
  title,
  programsList,
}: PracticesTableProps) {
  return (
    <section className="space-y-3">
      <PageHeading3 title={title} />

      <div className="overflow-x-auto rounded border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-fit px-1.5 text-center">№</TableHead>
              <TableHead>Назва практики</TableHead>
              <TableHead className="w-fit px-0 text-center">Силабус</TableHead>
              <TableHead className="w-fit px-0 text-center whitespace-pre-line">
                Робоча програма
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {programsList.map(({ id, name, syllabus, program }) => (
              <TableRow key={id}>
                <TableCell className="text-center tabular-nums">{id}</TableCell>
                <TableCell className="whitespace-pre-line">{name}</TableCell>
                <TableCell className="text-center group hover:p-1.5">
                  <a
                    href={syllabus}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-primary dark:text-sidebar-primary hover:underline"
                  >
                    <span className="hidden lg:inline-flex">Переглянути</span>
                    <LucideExternalLink className="size-3.5 group-hover:size-4" />
                  </a>
                </TableCell>
                <TableCell className="text-center group hover:p-1.5">
                  <a
                    href={program}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-primary dark:text-sidebar-primary hover:underline"
                  >
                    <span className="hidden lg:inline-flex">Переглянути</span>
                    <LucideExternalLink className="size-3.5 group-hover:size-4" />
                  </a>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </section>
  );
}
