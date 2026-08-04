import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/context/language";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Pedro Alves — Full Stack Software Engineer",
  description:
    "Full Stack Software Engineer specializing in React, Angular, TypeScript, and AWS. 10+ years of experience building performant web applications.",
  openGraph: {
    title: "Pedro Alves — Full Stack Software Engineer",
    description:
      "Full Stack Software Engineer specializing in React, Angular, TypeScript, and AWS.",
    type: "website",
    locale: "pt_BR",
    alternateLocale: "en_US",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className="dark">
      <body className="antialiased">
        <LanguageProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
