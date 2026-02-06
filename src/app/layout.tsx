import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "AromaCafe | Искусство кофе в центре Москвы",
  description: "Уютная кофейня с авторскими напитками и десертами. Свежеобжаренный кофе из лучших плантаций мира. Забронируйте столик онлайн.",
  keywords: "кофейня, кофе, москва, арбат, капучино, латте, десерты, бранч",
  openGraph: {
    title: "AromaCafe | Искусство кофе",
    description: "Погрузитесь в мир изысканного вкуса",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
