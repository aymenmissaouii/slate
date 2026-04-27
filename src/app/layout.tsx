import "../styles/globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import { TRPCReactProvider } from "@//lib/trpc/react";
import { StagewiseToolbar } from "@stagewise/toolbar-next";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Slate - Professional Proposal Management",
  description:
    "Transform your proposal process from a chore into a strategic advantage.",
};

const stagewiseConfig = {
  plugins: [],
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale();
  return (
    <html lang={locale}>
      <body className={cn(inter.className, "")}>
        <NextIntlClientProvider locale={locale}>
          <TRPCReactProvider>{children}</TRPCReactProvider>
        </NextIntlClientProvider>
        {process.env.NODE_ENV === "development" && (
          <StagewiseToolbar config={stagewiseConfig} />
        )}
      </body>
    </html>
  );
}
