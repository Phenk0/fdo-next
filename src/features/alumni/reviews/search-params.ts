import { parseAsInteger, parseAsStringEnum } from "nuqs/server";

export const alumniReviewsSearchParams = {
  department: parseAsStringEnum([
    "preschool-education",
    "physical-education",
  ]).withDefault("preschool-education"),
  page: parseAsInteger.withDefault(1),
};
