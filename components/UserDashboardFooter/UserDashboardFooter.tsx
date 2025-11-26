"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

interface NavItem {
  name: string;
  icon: React.ReactNode;
  href: string;
}

interface UserDashboardFooterProps {
  navItems: NavItem[];
}

export default function UserDashboardFooter({ navItems }: UserDashboardFooterProps) {
  const pathname = usePathname();

  return (
    <footer className="fixed bottom-10 left-1/2 transform -translate-x-1/2 pointer-events-none z-50">
      <div className="max-w-full min-w-[400px] bg-white rounded-2xl shadow-md mx-auto flex justify-around px-4 py-2 pointer-events-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`group flex items-center gap-2 py-2 px-4 transition-all duration-500 ease-in-out 
                ${isActive ? "primary-gradient rounded-2xl" : "hover:text-primary"}`}
            >
              <span
                className={`transition-all duration-500 ease-in-out flex-shrink-0 ${
                  isActive ? "translate-x-0.5 text-white" : "text-secondary-foreground group-hover:text-primary"
                }`}
              >
                {item.icon}
              </span>

              <span
                className={`text-sm overflow-hidden whitespace-nowrap transition-all duration-500 ease-in-out font-bold mt-1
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
  );
}
