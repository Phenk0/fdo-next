"use client";

import { useSyncExternalStore } from "react"; // <- Changed
import { format, formatRelative, isAfter, subDays } from "date-fns";
import { uk } from "date-fns/locale";
import { getDate } from "@/lib/get-date";

type Props = {
  date: Date | string;
  className?: string;
};

const emptySubscribe = () => () => {};

export function NewsDate({ date, className }: Props) {
  const isHydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const targetDate = new Date(date);
  const now = new Date();

  const displayDate =
    isHydrated &&
    isAfter(targetDate, subDays(now, 7)) &&
    !isAfter(targetDate, now)
      ? formatRelative(targetDate, now, { locale: uk }).split(" о ")[0]
      : getDate(date);
  return (
    <time dateTime={targetDate.toISOString()} className={className}>
      {displayDate}
    </time>
  );
}
