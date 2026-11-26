import type { Metadata } from "next";
import Script from "next/script";
import { Menu, SITE_NAME } from "@/components/menu";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    template: `%s · ${SITE_NAME}`,
    default: `Home · ${SITE_NAME}`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        {process.env.NODE_ENV === "development" && (
          <Script
            src="//unpkg.com/react-grab/dist/index.global.js"
            crossOrigin="anonymous"
            strategy="beforeInteractive"
          />
        )}
      </head>
      <body>
        <Menu />
        <div id="content">{children}</div>
      </body>
    </html>
  );
}
