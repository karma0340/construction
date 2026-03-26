import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { CartProvider } from "@/lib/cart-context";

export const metadata: Metadata = {
  title: "Buy Building & Construction Materials Online in Hyderabad | Thai-builder",
  description:
    "Buy building & construction materials online at best price in Hyderabad — Cement, TMT Steel Bars, Red Bricks, Sand & Aggregates. Fast delivery from top brands like Ultratech, ACC, JSPL.",
  keywords:
    "construction materials hyderabad, buy cement online, tmt steel bars, red bricks, river sand aggregates, ultratech cement, acc cement",
  openGraph: {
    title: "Buy Building & Construction Materials Online in Hyderabad | Thai-builder",
    description:
      "Hyderabad's most trusted online marketplace for construction materials. Order Cement, Steel, Bricks & Sand at best prices.",
    type: "website",
    url: "https://thai-builder.com",
    siteName: "Thai-builder",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Poppins:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <CartProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
