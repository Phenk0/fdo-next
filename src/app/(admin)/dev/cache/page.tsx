import { notFound } from "next/navigation";
import { CacheDashboard } from "@/features/cache/components/cache-dashboard";

export default function CachePage() {
  if (process.env.ENABLE_CACHE_DASHBOARD !== "true") {
    notFound();
  }

  return <CacheDashboard />;
}
