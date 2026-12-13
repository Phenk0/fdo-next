"use server";

import { updateTag } from "next/cache";

export async function revalidateNews() {
  // <- Verify administrator authorization here
  updateTag("news");
}
