import NextTopLoader from "nextjs-toploader";
import { Toaster } from "sonner";
import { sfProDisplay } from "@/fonts/sf-pro-display";
import { routing } from "@/i18n/routing";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";

import { Providers } from "../providers";
import { RouteGuard } from "../route-guard";
import "../globals.css";

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <html className={sfProDisplay.variable}>
      <body>
        <NextIntlClientProvider>
          <NextTopLoader color="#FE653B" showSpinner={false} />
          <Toaster />
          <Providers>
            <RouteGuard>{children}</RouteGuard>
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
