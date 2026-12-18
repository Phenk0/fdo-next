import { ProgramDocument } from "@/app/(site)/discipline/programs/preschool-bachelor/data";

type Props = {
  document: ProgramDocument;
};

export function DocumentLink({ document }: Props) {
  return (
    <a
      href={document.href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-primary underline underline-offset-4 hover:text-primary/80"
    >
      {document.title}
    </a>
  );
}
