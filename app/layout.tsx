import type { Metadata } from "next";
import { Lato, Open_Sans } from "next/font/google";
import "./globals.css";

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
});

export const metadata: Metadata = {
  title: {
    default: "Novaelp | Instructional Videos & Digital Learning Materials",
    template: "%s | Novaelp",
  },
  description:
    "Novaelp provides curriculum-aligned instructional videos and digital learning materials for schools, libraries, and resource centers. Request a demo or custom content for your institution.",
  applicationName: "Novaelp",
  metadataBase: new URL("https://novaelp.com"),
  openGraph: {
    type: "website",
    siteName: "Novaelp",
    title: "Novaelp | Instructional Videos & Digital Learning Materials",
    description:
      "Curriculum-aligned instructional videos and digital learning materials for schools, libraries, and resource centers. Request a demo or custom content.",
    url: "https://novaelp.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "Novaelp | Instructional Videos & Digital Learning Materials",
    description:
      "Curriculum-aligned instructional videos and digital learning materials for schools, libraries, and resource centers.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${openSans.variable} ${lato.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
