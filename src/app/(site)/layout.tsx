import type { ReactNode } from "react";

import { SiteHeader } from "@/components/layout/site-header/site-header";
import { SiteFooter } from "@/components/layout/site-footer/site-footer";
import { SiteContentLayout } from "@/components/layout/site-content/site-content-layout";
import { CompactHeader } from "@/components/layout/site-header/compact-header";
import { NavigationProvider } from "@/components/layout/navigation/navigation-provider";
import { AsideProvider } from "@/components/layout/site-content/site-aside/aside-provider";

export default function SiteLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <NavigationProvider>
      <AsideProvider>
        <div className="mx-auto flex min-h-screen w-full max-w-480 flex-col bg-background shadow-2xl dark:shadow-border">
          <SiteHeader />
          <CompactHeader />
          <SiteContentLayout>{children}</SiteContentLayout>
          <SiteFooter />
        </div>
      </AsideProvider>
    </NavigationProvider>
  );
}
