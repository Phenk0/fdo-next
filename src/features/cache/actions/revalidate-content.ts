"use server";

import { updateTag } from "next/cache";

type CacheScope = "all" | "news" | "employees" | "deanery";

export async function revalidateContent(scope: CacheScope) {
  if (process.env.ENABLE_CACHE_DASHBOARD !== "true") {
    throw new Error("Cache dashboard is disabled");
  }

  switch (scope) {
    case "all":
      updateTag("news");
      updateTag("employees");
      break;

    case "news":
      updateTag("news");
      break;

    case "employees":
      updateTag("employees");
      break;

    case "deanery":
      updateTag("deanery");
      break;
  }

  return { success: true, scope };
}
