"use client";

import { CreditCardIcon, HomeIcon, WalletIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

export default function UserDashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const navItems = [
    { name: "خانه", icon: <HomeIcon className="w-6 h-6" />, href: "/user-dashboard" },
    { name: "معاملات", icon: <CreditCardIcon className="w-6 h-6" />, href: "/user-dashboard/trades" },
    { name: "کیف پول", icon: <WalletIcon className="w-6 h-6" />, href: "/user-dashboard/wallet" },
  ];

  return (
    <div className="flex flex-col px-8 overflow-x-hidden">
      {/* Header */}
      <header>
        <Image src="/logo/PishPal.png" alt="logo" width={120} height={120} className="mx-auto" />
      </header>
      {/* Main Content */}
      <main className="main-container user-dashboard">{children}</main>
      {/* Footer / Bottom Navigation */}
      <footer className="fixed bottom-10 left-1/2 transform -translate-x-1/2">
        <div className="max-w-full min-w-[400px] bg-white rounded-2xl shadow-md mx-auto flex justify-around px-4 py-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group flex items-center gap-2 py-2 px-4 transition-all duration-500 ease-in-out
            ${isActive ? "primary-gradient rounded-2xl" : "hover:text-primary"}
          `}
              >
                <span
                  className={`transition-all duration-500 ease-in-out flex-shrink-0
              ${isActive ? "translate-x-0.5" : "group-hover:translate-x-1.5"}
            `}
                >
                  {item.icon}
                </span>

                <span
                  className={`text-sm overflow-hidden whitespace-nowrap transition-all duration-500 ease-in-out font-bold
              ${
                isActive
                  ? "max-w-[80px] opacity-100 translate-x-0"
                  : "max-w-0 opacity-0 translate-x-1 group-hover:max-w-[80px] group-hover:opacity-100 group-hover:translate-x-0"
              }
            `}
                >
                  {item.name}
                </span>
              </Link>
            );
          })}
        </div>
      </footer>
    </div>
  );
}
