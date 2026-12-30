import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { LucideArrowRight } from "lucide-react";
import { PageHeading2 } from "@/components/shared/page-heading-2";
import { PageParagraph } from "@/components/shared/page-paragraph";
import { cn } from "@/lib/utils";
import { routes } from "@/config/routes";

const dean = {
  name: "Аліна Дмитренко",
  role: "Декан факультету",
  photo:
    "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/about%2Fktmdo%2Fdmitrenko-alina.webp?alt=media",
};

export function AboutShortSection() {
  return (
    <section
      aria-labelledby="about-short-title"
      className={cn(
        "grid gap-6 rounded-xl border bg-card p-5",
        "sm:grid-cols-[minmax(220px,0.8fr)_minmax(0,1.5fr)] sm:gap-8 sm:p-8",
        "md:grid-cols-1",
        "lg:grid-cols-[minmax(220px,0.8fr)_minmax(0,1.5fr)] lg:gap-10",
      )}
    >
      <div className="space-y-3">
        <div className="relative mx-auto aspect-3/4 w-full max-w-70 overflow-hidden rounded-xl sm:mx-0 md:mx-auto lg:mx-0">
          <Image
            src={dean.photo}
            alt={dean.name}
            fill
            loading="eager"
            unoptimized
            sizes="(min-width: 640px) 280px, 100vw"
            className="object-cover"
          />
        </div>

        <div className="text-center sm:text-left md:text-center lg:text-left">
          <PageParagraph className="font-semibold">{dean.name}</PageParagraph>
          <PageParagraph className="text-muted-foreground">
            {dean.role}
          </PageParagraph>
        </div>
      </div>

      <div className="flex flex-col justify-center gap-5">
        <div className="space-y-2">
          <PageParagraph className="text-end text-muted-foreground/80 font-medium leading-relaxed">
            Вітальне слово декана
          </PageParagraph>
          <PageHeading2 title="Шановні студенти, колеги, випускники та гості нашого сайту!" />
        </div>

        <div className="space-y-4 leading-relaxed text-muted-foreground">
          <PageParagraph>
            Щиро вітаю вас на сайті факультету! Для нас факультет — це не лише
            освітній простір, а передусім спільнота людей, яких об&apos;єднують
            прагнення до знань, професійного зростання, творчості та постійного
            самовдосконалення.
          </PageParagraph>

          <PageParagraph>
            Ми переконані, що якісна освіта починається з поваги до особистості,
            відкритості до нового та любові до своєї справи. Саме тому прагнемо
            створювати середовище, у якому кожен студент може розкрити свій
            потенціал, здобути ґрунтовні знання, реалізувати власні ідеї та
            впевнено будувати професійне майбутнє.
          </PageParagraph>

          <PageParagraph>
            Запрошую вас ближче познайомитися з нашим факультетом, його
            освітніми програмами, науковими здобутками, викладачами та
            студентським життям.
          </PageParagraph>
        </div>
        <PageParagraph className="font-medium">
          Будемо раді бачити вас частиною нашої спільноти!
        </PageParagraph>

        <div>
          <Button
            variant="secondary"
            nativeButton={false}
            render={
              <Link href={routes.about.index}>
                Більше про факультет <LucideArrowRight className="size-4" />
              </Link>
            }
          />
        </div>
      </div>
    </section>
  );
}
