import Image from "next/image";
import type { LocalGovernment } from "@/generated/prisma/client";

type Props = {
  localGovernor: LocalGovernment;
};

export function LocalGovernmentCard({ localGovernor }: Props) {
  return (
    <article className="overflow-hidden rounded-xl border bg-card">
      {localGovernor.photoUrl && (
        <div className="relative aspect-3/4">
          <Image
            src={localGovernor.photoUrl}
            alt={
              localGovernor.name ?? "Представник студентського самоврядування"
            }
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover object-top"
          />
        </div>
      )}
      {(localGovernor.name || localGovernor.role || localGovernor.status) && (
        <div className="space-y-2 p-5">
          {localGovernor.name && (
            <h3 className="text-lg font-semibold">{localGovernor.name}</h3>
          )}

          {localGovernor.role && (
            <p className="font-medium text-primary">{localGovernor.role}</p>
          )}

          {localGovernor.status && (
            <p className="text-sm text-muted-foreground">
              {localGovernor.status}
            </p>
          )}
        </div>
      )}
    </article>
  );
}
