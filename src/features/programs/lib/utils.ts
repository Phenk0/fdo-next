import type { ProgramDocument } from "../types/types";

const storageBase =
  "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fprograms%2F";

export function createProgramDocument(
  folder: string,
  title: string,
  filename: string,
): ProgramDocument {
  return {
    title,
    href: `${storageBase}${folder}%2F${filename}?alt=media`,
  };
}
