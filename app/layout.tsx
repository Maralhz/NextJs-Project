"use client";

import { ToastProvider } from "@heroui/react";
import "./globals.css";
import localFont from "next/font/local";

const myFont = localFont({
  src: [
    {
      path: "./fonts/IRANSansXFaNum-Thin.ttf",
      weight: "100",
      style: "normal",
    },
    {
      path: "./fonts/IRANSansXFaNum-UltraLight.ttf",
      weight: "200",
      style: "normal",
    },
    {
      path: "./fonts/IRANSansXFaNum-Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "./fonts/IRANSansXFaNum-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/IRANSansXFaNum-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/IRANSansXFaNum-DemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/IRANSansXFaNum-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fonts/IRANSansXFaNum-ExtraBold.ttf",
      weight: "800",
      style: "normal",
    },
    {
      path: "./fonts/IRANSansXFaNum-Heavy.ttf",
      weight: "900",
      style: "normal",
    },
    {
      path: "./fonts/IRANSansXFaNum-Black.ttf",
      weight: "950",
      style: "normal",
    },
  ],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={myFont.className}>
        <div className="fixed z-100 w-full">
          <ToastProvider placement="top-center" toastOffset={20} />
        </div>
        <div className="flex justify-center w-full">
          <div className="w-full max-w-[430px] min-w-[320px] mx-auto bg-background">{children}</div>
        </div>
      </body>
    </html>
  );
}
