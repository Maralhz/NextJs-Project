"use client";

import CoinIcon from "@/components/Icons/CoinIcon";
import HomeIcon from "@/components/Icons/HomeIcon";
import ProfileIcon from "@/components/Icons/ProfileIcon";
import UserDashboardFooter from "@/components/UserDashboardFooter/UserDashboardFooter";
import Image from "next/image";
import React from "react";

export default function UserDashboardLayout({ children }: { children: React.ReactNode }) {
  const navItems = [
    { name: "خانه", icon: <HomeIcon className="" />, href: "/user-dashboard" },
    { name: "معاملات", icon: <CoinIcon />, href: "/user-dashboard/trades" },
    { name: "پروفایل", icon: <ProfileIcon />, href: "/user-dashboard/profile" },
  ];

  return (
    <div className="main-container flex flex-col px-8 overflow-x-hidden">
      {/* Header */}
      <header>
        <Image src="/logo/PishPal.png" alt="logo" width={120} height={120} className="mx-auto" />
      </header>
      {/* Main Content */}
      <main className="user-dashboard flex-1 flex flex-col pb-32">{children}</main>
      {/* Footer / Bottom Navigation */}
      <UserDashboardFooter navItems={navItems} />
    </div>
  );
}
