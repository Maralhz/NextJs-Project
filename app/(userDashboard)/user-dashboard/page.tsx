"use client";

import { Card, CardBody } from "@heroui/react";
import Image from "next/image";

export default function UserDashboardHome() {
  return (
    <div className="flex flex-col justify-between gap-10">
      <header>
        <h1 className="font-extrabold text-xl text-right">کاربر گرامی خوش ‌آمدی!</h1>
      </header>
      <Card className="wallet min-h-[90px] bg-wallet-bg">
        <CardBody className="flex flex-row items-center gap-2">
          <Image src="/logo/wallet.png" alt="truck" width={24} height={24} className="shrink-0" />

          <div className="flex flex-col flex-1 text-right gap-1">
            <p className="text-secondary-foreground font-semibold text-sm">09991955168</p>
            <p className="text-card-info text-sm">کیف پول شخصی</p>
          </div>
          <span>18,000,000 تومان</span>
        </CardBody>
      </Card>
    </div>
  );
}
