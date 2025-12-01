"use client";

import React from "react";

export default function LoginPage({ children }: { children: React.ReactNode }) {
  return (
    <div className="main-container flex flex-col px-8 overflow-x-hidden">
      {/* Header */}
      <header>
        <p className="text-secondary-foreground text-lg mt-10 font-semibold">ورود / ثبت نام در پیش‌پال</p>
      </header>
      {/* Main Content */}
      <main className=" flex-1 flex flex-col">{children}</main>
    </div>
  );
}
