import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { cn } from "@/lib/utils";
import { scrollbarStyles } from "@/lib/styles/scrollbar";
import "./globals.css";
import { GoToTop } from "@/components/shared/go-to-top";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
});

export const metadata: Metadata = {
  title: {
    default: "Факультет Дошкільної Освіти ГНПУ",
    template: "%s | ФДО ГНПУ",
  },
  description:
    "Офіційний сайт факультету дошкільної освіти ГНПУ ім. О.Довженка",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="uk"
      suppressHydrationWarning
      className={cn(inter.variable, lora.variable, "h-full antialiased")}
    >
      <body
        className={cn("min-h-full flex flex-col 4xl:bg-muted", scrollbarStyles)}
      >
        <a
          href="#main-content"
          className="sr-only z-50 rounded-md bg-background p-3 text-foreground focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          Перейти до основного вмісту
        </a>
        <NuqsAdapter>
          <ThemeProvider>{children}</ThemeProvider>
        </NuqsAdapter>

        <GoToTop />
      </body>
    </html>
  );
}
