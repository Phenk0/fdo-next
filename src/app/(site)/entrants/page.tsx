import { redirect } from "next/navigation";
import { routes } from "@/config/routes";

export default function EntrantsPage() {
  redirect(routes.entrants.introduction);
}
