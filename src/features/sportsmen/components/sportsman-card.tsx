import Image from "next/image";
import type { Sportsman } from "@/generated/prisma/client";

type Props = {
  sportsman: Sportsman;
};

export function SportsmanCard({ sportsman }: Props) {
  return (
    <article className="overflow-hidden rounded-xl border bg-card">
      {sportsman.photoUrl ? (
        <div className="relative aspect-3/4">
          <Image
            src={sportsman.photoUrl}
            alt={sportsman.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover object-top"
          />
        </div>
      ) : null}

      <div className="space-y-3 p-5">
        <div className="space-y-1">
          <h3 className="text-xl font-semibold">{sportsman.name}</h3>
          <p className="text-sm font-medium text-primary dark:text-sidebar-primary">
            {sportsman.sportTitle}
          </p>
        </div>

        <p className="text-sm leading-relaxed text-muted-foreground">
          {sportsman.achievements}
        </p>
      </div>
    </article>
  );
}
