import type { Metadata } from "next";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://huemousse.com"),
  title: "HueMousse — Your Personal Style, Considered",
  description: "HueMousse brings your colours, wardrobe and personal style together. Join the waitlist for early access.",
  openGraph: { title: "HueMousse — Your Personal Style, Considered", description: "HueMousse brings your colours, wardrobe and personal style together.", images: ["/images/og-huemousse.jpg"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
