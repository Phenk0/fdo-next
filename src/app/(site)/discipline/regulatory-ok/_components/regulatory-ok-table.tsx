import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { LucideExternalLink } from "lucide-react";
import { Fragment } from "react";

type SyllabusListType = {
  trainingCategory: string;
  trainingComponents: {
    code: string;
    component: string;
    syllabus?: string;
    program?: string;
  }[];
};

type RegulatoryOkTableProps = {
  syllabusList: SyllabusListType[];
};

export function RegulatoryOkTable({ syllabusList }: RegulatoryOkTableProps) {
  return (
    <div className="overflow-x-auto rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow className=" xl:text-base">
            <TableHead className="w-fit px-1.5 text-center">Код</TableHead>
            <TableHead>Освітній компонент</TableHead>
            <TableHead className="w-fit px-0 text-center">Силабус</TableHead>
            <TableHead className="w-fit px-0 text-center whitespace-pre-line">
              Робоча програма
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {syllabusList.map(({ trainingCategory, trainingComponents }) => (
            <Fragment key={trainingCategory}>
              <TableRow key={trainingCategory}>
                <TableCell
                  colSpan={4}
                  className="bg-muted/50 py-2 font-semibold whitespace-pre-line xl:text-base"
                >
                  {trainingCategory}
                </TableCell>
              </TableRow>

              {trainingComponents.map(
                ({ code, component, syllabus, program }) => (
                  <TableRow key={`${trainingCategory}-${code}`}>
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
                          <span className="hidden lg:inline-flex">
                            Переглянути
                          </span>
                          <LucideExternalLink className="size-3.5 group-hover:size-4" />
                        </a>
                      )}
                    </TableCell>

                    <TableCell className="text-center group hover:p-1.5">
                      {program && (
                        <a
                          href={program}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Робоча програма: ${component}`}
                          className="inline-flex items-center gap-1 text-primary dark:text-secondary-foreground hover:underline"
                        >
                          <span className="hidden lg:inline-flex">
                            Переглянути
                          </span>
                          <LucideExternalLink className="size-3.5 group-hover:size-4" />
                        </a>
                      )}
                    </TableCell>
                  </TableRow>
                ),
              )}
            </Fragment>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
