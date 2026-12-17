import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { cn } from "@/lib/utils";
import { scrollbarStyles } from "@/lib/styles/scrollbar";
import "./globals.css";
import { GoToTop } from "@/components/shared/go-to-top";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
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
      className={cn(
        geistSans.variable,
        geistMono.variable,
        "h-full antialiased",
      )}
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
