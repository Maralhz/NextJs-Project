"use client";

import Image from "next/image";
import React from "react";

export default function UserDashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="main-container flex flex-col px-8 overflow-x-hidden">
      {/* Header */}
      <header>
        <Image src="/logo/PishPal.png" alt="logo" width={120} height={120} className="mx-auto" />
      </header>
      {/* Main Content */}
      <main className="user-dashboard flex-1 flex flex-col pb-32">{children}</main>
      {/* Footer / Bottom Navigation */}
      <footer>sadahdskj</footer>
    </div>
  );
}
