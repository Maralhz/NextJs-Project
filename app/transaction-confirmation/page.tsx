"use client";

import ActionButton from "@/components/ActionButton/ActionButton";
import CustomModal from "@/components/CustomModal/CustomModal";
import InfoItemList from "@/components/InfoItemsList/InfoItemsList";
import { Card, useDisclosure } from "@heroui/react";
import { List } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export default function TransactionConfirm() {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  return (
    <main className="transacton-confirm main-container justify-around">
      <div className="flex flex-col flex-1">
        <section className="header mt-10 px-4">
          <h1 className="font-extrabold text-2xl">تایید معامله</h1>
          <Card className="success-card my-4 p-4">
            <Image
              src="/logo/success.png"
              alt="success"
              width={150}
              height={150}
              className="mx-auto py-4"
            />
            <span className="congrats text-cyan">تبریک!</span>
            <p className="py-4 font-semibold">
              برای کالا شما یک خریدار جدید وجود داره!
            </p>
            <div className="px-4 py-10 flex gap-4 flex-col">
              <div className="flex flex-row justify-between font-bold text-secondary-foreground">
                <span>شماره موبایل خریدار:</span>
                <span>09113295168</span>
              </div>
              <div className="flex flex-row justify-between text-blue-title font-bold">
                <span>مقدار پیشنهاد شده برای پرداخت:</span>
                <span>18,000,000تومان</span>
              </div>
            </div>
            <div className="flex flex-row justify-center text-secondary-foreground">
              <p className="font-semibold">معامله از طریق دیوار</p>
              <Image
                src="/logo/verify.png"
                alt="verify"
                width={20}
                height={20}
              />
            </div>
          </Card>
        </section>
        <section className="mt-10 pt-10">
          <p className="text-lg font-bold">سه تخته فرش ۱۲ متری ۵۰۰ شانه</p>
          <hr className="w-1/2 mx-auto mt-4" />
        </section>
      </div>
      <section className="sticky-footer">
        {/* <CustomModal
          // setShowError={setShowError}
          onOpenChange={onOpenChange}
          isOpen={isOpen}
          fetch={fetch}
          // userError={userError}
          title="تایید هویت"
          topMessage="برای تأیید شماره تلفن، لازم است کد ملی خود را وارد کنید."
        /> */}
        <ActionButton
          buttons={[
            {
              text: "لغو معامله",
              isCancelButton: true,
              //   onClick: () => router.push("/price-confirm/"),
            },
            {
              text: "تایید معامله",
              //   onClick: () => router.push("/price-confirm/"),
            },
          ]}
        />
      </section>
    </main>
  );
}
