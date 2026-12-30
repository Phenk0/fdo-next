import {
  googleAcademy,
  orcid,
  rGate,
  scopusID,
  WoSRID,
} from "@/features/departments/config/academic-logos";

type Props = {
  googleAcademy?: string | null;
  orcid?: string | null;
  WoSRID?: string | null;
  scopusID?: string | null;
  rGate?: string | null;
};

const profiles = [
  {
    key: "googleAcademy",
    label: "Google академія",
    logo: googleAcademy,
  },
  {
    key: "orcid",
    label: "ORCID",
    logo: orcid,
  },
  {
    key: "WoSRID",
    label: "Web of Science™",
    logo: WoSRID,
  },
  {
    key: "scopusID",
    label: "Scopus",
    logo: scopusID,
  },
  {
    key: "rGate",
    label: "ResearchGate",
    logo: rGate,
  },
] as const;

export function AcademicProfiles({
  googleAcademy,
  orcid,
  WoSRID,
  scopusID,
  rGate,
}: Props) {
  const urls = {
    googleAcademy,
    orcid,
    WoSRID,
    scopusID,
    rGate,
  };

  const availableProfiles = profiles.filter(({ key }) => urls[key]);

  if (!availableProfiles.length) return null;

  return (
    <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {availableProfiles.map(({ key, label, logo }) => (
        <a
          key={key}
          href={urls[key]!}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          title={label}
          className="group flex min-h-20 flex-col items-center justify-center gap-2 rounded-lg border bg-card p-3 text-center transition-colors hover:border-primary/50 hover:bg-secondary dark:hover:bg-primary dark:hover:border-secondary-foreground/50"
        >
          <div className="size-11 [&>svg]:size-full [&>svg]:object-contain">
            {logo}
          </div>

          <span className="text-xs font-medium text-muted-foreground transition-colors group-hover:text-foreground md:text-sm">
            {label}
          </span>
        </a>
      ))}
    </div>
  );
}
