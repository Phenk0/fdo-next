import { LucideExternalLink } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

type ContestWork = {
  code: string;
  cipher: string;
  points: number;
  reviews: string;
  isRed: boolean;
};

type SelectiveOkTableProps = {
  contestWorks: ContestWork[];
};

export function ContestResultsTable({ contestWorks }: SelectiveOkTableProps) {
  return (
    <div className="overflow-x-auto rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow className=" xl:text-base">
            <TableHead className="w-fit px-1.5 text-center">№</TableHead>
            <TableHead className="w-fit px-1.5 text-center">Код</TableHead>
            <TableHead>Шифр</TableHead>
            <TableHead className="w-fit px-1.5 text-center whitespace-pre-line">
              Сума балів
            </TableHead>
            <TableHead className="w-fit px-1.5 text-center">Рецензії</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {contestWorks.map(
            ({ code, cipher, points, reviews, isRed }, index) => (
              <TableRow
                key={code}
                className={cn(
                  isRed
                    ? "text-primary dark:text-sidebar-primary"
                    : "text-foreground/80",
                )}
              >
                <TableCell className="text-center px-0.5 font-medium tabular-nums">
                  {index + 1}
                </TableCell>
                <TableCell className="text-center px-0.5 font-medium tabular-nums">
                  {code}
                </TableCell>
                <TableCell className="whitespace-pre-line xl:text-base">
                  {cipher}
                </TableCell>
                <TableCell className="text-center px-0.5 font-medium tabular-nums">
                  {points}
                </TableCell>
                <TableCell className="text-center group hover:p-1.5">
                  {reviews && (
                    <a
                      href={reviews}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Шифр: ${cipher}`}
                      className="inline-flex items-center gap-1 text-primary dark:text-secondary-foreground hover:underline"
                    >
                      <span className="hidden lg:inline-flex">Переглянути</span>
                      <LucideExternalLink className="size-3.5 group-hover:size-4" />
                    </a>
                  )}
                </TableCell>
              </TableRow>
            ),
          )}
        </TableBody>
      </Table>
    </div>
  );
}
