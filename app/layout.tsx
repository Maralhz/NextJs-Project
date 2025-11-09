"use client";

import "./globals.css";
import localFont from "next/font/local";

const myFont = localFont({
  src: [
    {
      path: "./fonts/Dana-Thin.woff2",
      weight: "100",
      style: "normal",
    },
    {
      path: "./fonts/Dana-UltraLight.woff2",
      weight: "200",
      style: "normal",
    },
    {
      path: "./fonts/Dana-Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "./fonts/Dana-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/Dana-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/Dana-Bold.woff2",
      weight: "700",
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
        <div className="flex justify-center w-full">
          <div className="w-full max-w-[430px] min-w-[320px] mx-auto bg-background">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
