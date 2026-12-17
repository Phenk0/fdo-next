import { createSearchParamsCache } from "nuqs/server";
import { alumniSearchParams } from "./search-params";

export const alumniSearchParamsCache =
  createSearchParamsCache(alumniSearchParams);
