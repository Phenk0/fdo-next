import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { LucideExternalLink } from "lucide-react";

type SyllabusListType = {
  code: string;
  component: string;
  syllabus?: string;
};

type SelectiveOkTableProps = {
  syllabusList: SyllabusListType[];
};

export function SelectiveOkTable({ syllabusList }: SelectiveOkTableProps) {
  return (
    <div className="overflow-x-auto rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow className=" xl:text-base">
            <TableHead className="w-fit px-1.5 text-center">Код</TableHead>
            <TableHead>Освітній компонент</TableHead>
            <TableHead className="w-fit px-1.5 text-center">Силабус</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {syllabusList.map(({ code, component, syllabus }) => (
            <TableRow key={code}>
              <TableCell className="text-center px-0.5 font-medium tabular-nums">
                {code}
              </TableCell>

              <TableCell className="whitespace-pre-line xl:text-base">
                {component}
              </TableCell>

              <TableCell className="text-center group hover:p-1.5">
                {syllabus && (
                  <a
                    href={syllabus}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Силабус: ${component}`}
                    className="inline-flex items-center gap-1 text-primary dark:text-secondary-foreground hover:underline"
                  >
                    <span className="hidden lg:inline-flex">Переглянути</span>
                    <LucideExternalLink className="size-3.5 group-hover:size-4" />
                  </a>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
