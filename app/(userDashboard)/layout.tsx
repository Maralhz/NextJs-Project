"use client";

import CoinIcon from "@/components/Icons/CoinIcon";
import HomeIcon from "@/components/Icons/HomeIcon";
import ProfileIcon from "@/components/Icons/ProfileIcon";
import UserDashboardFooter from "@/components/UserDashboardFooter/UserDashboardFooter";
import Image from "next/image";
import { usePathname } from "next/navigation";
import React from "react";

export default function UserDashboardLayout({ children }: { children: React.ReactNode }) {
  const navItems = [
    { name: "خانه", icon: <HomeIcon className="" />, href: "/user-dashboard" },
    { name: "معاملات", icon: <CoinIcon />, href: "/user-dashboard/trades" },
    { name: "پروفایل", icon: <ProfileIcon />, href: "/user-dashboard/profile" },
  ];

  const pathname = usePathname();
  const showFooter = !pathname?.includes("/user-dashboard/order-details");

  return (
    <div className="main-container flex flex-col px-8 overflow-x-hidden">
      {/* Header */}
      <header>
        <Image src="/logo/PishPal.png" alt="logo" width={120} height={120} className="mx-auto" />
      </header>
      {/* Main Content */}
      <main className={`user-dashboard flex-1 flex flex-col ${showFooter ? "pb-32" : "pb-8"}`}>{children}</main>
      {/* Footer / Bottom Navigation */}
      {showFooter && <UserDashboardFooter navItems={navItems} />}
    </div>
  );
}
