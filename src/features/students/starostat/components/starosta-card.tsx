import Image from "next/image";
import type { Starostat } from "@/generated/prisma/client";

type Props = {
  starosta: Starostat;
};

export function StarostaCard({ starosta }: Props) {
  return (
    <article className="overflow-hidden rounded-xl border bg-card">
      {starosta.photoUrl && (
        <div className="relative aspect-3/4">
          <Image
            src={starosta.photoUrl}
            alt={starosta.name ?? "Представник студентського самоврядування"}
            fill
            loading="eager"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover object-top"
          />
        </div>
      )}
      {(starosta.name || starosta.group) && (
        <div className="space-y-2 p-5">
          {starosta.name && (
            <h3 className="text-lg font-semibold">{starosta.name}</h3>
          )}

          {starosta.group && (
            <p className="font-medium text-primary">{starosta.group}</p>
          )}
        </div>
      )}
    </article>
  );
}
