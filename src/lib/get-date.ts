import { format } from "date-fns";
import { uk } from "date-fns/locale";

export function getDate(date: string | Date) {
  return format(new Date(date), "d MMMM y 'року'", { locale: uk });
}
