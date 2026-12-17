import { parseAsInteger, parseAsString, parseAsStringEnum } from "nuqs/server";

export const alumniSearchParams = {
  department: parseAsStringEnum([
    "preschool",
    "physical-education",
  ]).withDefault("preschool"),

  search: parseAsString.withDefault(""),

  page: parseAsInteger.withDefault(1),

  sort: parseAsStringEnum(["name", "year"]).withDefault("name"),

  order: parseAsStringEnum(["asc", "desc"]).withDefault("asc"),
};
