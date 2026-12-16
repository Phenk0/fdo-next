import type { Sportsman } from "@/generated/prisma/client";

import { SportsmanCard } from "./sportsman-card";

type Props = {
  sportsmen: Sportsman[];
};

export function SportsmenList({ sportsmen }: Props) {
  if (!sportsmen.length) return null;

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {sportsmen.map((sportsman) => (
        <SportsmanCard key={sportsman.id} sportsman={sportsman} />
      ))}
    </div>
  );
}
