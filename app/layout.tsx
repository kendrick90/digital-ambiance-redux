import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const ibmPlex = IBM_Plex_Sans({
  variable: "--font-ibm-plex",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Digital Ambiance – Innovative digital experiences at the intersection of art, architecture and technology",
  description: "Digital Ambiance is a design-build studio that transforms spaces into immersive experiences by blending architecture, technology, and storytelling.",
  icons: {
    icon: '/favicon.webp',
    apple: '/favicon.webp',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${ibmPlex.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
