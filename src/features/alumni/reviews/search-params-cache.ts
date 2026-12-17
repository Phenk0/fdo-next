import { createSearchParamsCache } from "nuqs/server";
import { alumniReviewsSearchParams } from "./search-params";

export const alumniReviewsSearchParamsCache = createSearchParamsCache(
  alumniReviewsSearchParams,
);
