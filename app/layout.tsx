import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ALIENS AI · CRM Inteligente",
  description: "La tripulación inteligente de tu CRM",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
