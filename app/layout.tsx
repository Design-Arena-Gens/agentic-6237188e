import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Agentic Landing",
  description: "Atualiza??es de c?digo e design modernas",
  metadataBase: new URL("https://agentic-6237188e.vercel.app"),
  openGraph: {
    title: "Agentic Landing",
    description: "Atualiza??es de c?digo e design modernas",
    url: "/",
    siteName: "Agentic Landing",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Agentic Landing",
    description: "Atualiza??es de c?digo e design modernas",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-br" className="scroll-smooth">
      <body>
        {children}
      </body>
    </html>
  );
}
