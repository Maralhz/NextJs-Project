"use client";

import ActionButton from "@/components/ActionButton/ActionButton";
import CheckShabaModal from "@/components/CheckShabaModal/CheckShabaModal";
import ArchiveIcon from "@/components/Icons/ArchiveIcon";
import ArrowLeftIcon from "@/components/Icons/ArrowLeftIcon";
import TimerIcon from "@/components/Icons/TimerIcon";
import WalletIcon from "@/components/Icons/WalletIcon";
import { WalletInfoCard } from "@/components/WalletInfoCard/WalletInfoCard";
import { useDisclosure } from "@heroui/modal";

export default function UserDashboardWallet() {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  return (
    <div className="flex flex-col flex-1">
      <div className="flex flex-col">
        <header className="my-5">
          <h1 className="font-extrabold text-2xl text-center text-secondary-foreground">1000000 ریال</h1>
        </header>
        <WalletInfoCard icon={<TimerIcon />} title="در انتظار تایید:" amount="0 تومان" className="mt-10" />
        <WalletInfoCard icon={<WalletIcon />} title="موجودی کل:" amount="1000000 تومان" className="mt-4 mb-6" />
        <ActionButton
          className="px-2"
          buttons={[
            {
              text: "ویرایش شبا",
              colorType: "back",
              onClick: () => onOpen(),
            },
            {
              text: "تسویه",
            },
          ]}
        />
      </div>
      <div className="flex  justify-between px-2 items-center mt-20 cursor-pointer">
        <div className="flex items-center justify-center w-8 h-8 rounded-sm bg-light-green shadow-[0px_4px_4px_0px_#0000001A]">
          <ArchiveIcon />
        </div>
        <span className="text-[16px] font-semibold text-card-info">تاریخچه برداشت‌ها</span>
        <ArrowLeftIcon />
      </div>
      <CheckShabaModal onOpenChange={onOpenChange} isOpen={isOpen} />
    </div>
  );
}
