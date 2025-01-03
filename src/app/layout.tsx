import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.scss";
import 'rsuite/dist/rsuite-no-reset.min.css';
// import { CustomProvider } from 'rsuite';
import { StoreProvider } from "./storeProvider";
import { DefaultWrapper } from "./defaultWrapper";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Tech Manzuman",
  description: "Created By Abir Hosen; abir71.hosen@gmail.com",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <StoreProvider>
          <DefaultWrapper>
            {children}
          </DefaultWrapper>
        </StoreProvider>
      </body>
    </html>
  );
}
