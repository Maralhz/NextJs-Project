"use client";

import ActionButton from "@/components/ActionButton/ActionButton";
import { Button } from "@/components/ui/button";
import { Card, CardBody, CardHeader } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";

export default function TransactionStarted() {
  return (
    <main className="transacton-started main-container justify-around">
      <div className="flex flex-col flex-1">
        <section className="header mt-10 px-8">
          <h1 className="font-extrabold text-2xl mb-10">تایید فروش</h1>
          <Card className="success-card my-4 p-4">
            <CardHeader className="flex flex-col">
              <Image
                src="/logo/tick-square.png"
                alt="success"
                width={100}
                height={100}
                className="mx-auto py-4"
              />
              <span className="congrats text-cyan">معامله تایید شد</span>
            </CardHeader>
            <p className="py-8 font-semibold">
              بعد از تحویل کالا به خریدار و تایید از کیف پول میتوانید مبلغ
              پرداخت شده را برداشت کنید
            </p>
          </Card>
        </section>
        <section className="submit-commodity-info mt-10 px-6">
          <Card className="submit-info min-h-[90px]">
            <CardBody className="flex flex-row items-center gap-2">
              <Image
                src="/logo/group.png"
                alt="truck"
                width={24}
                height={24}
                className="shrink-0"
              />

              <div className="flex flex-col flex-1 text-right gap-1">
                <p className="text-secondary-foreground font-semibold text-sm">
                  در انتظار ارسال کالا
                </p>
                <p className="text-card-info text-sm">
                  اطلاعات را بارگذاری کنید
                </p>
              </div>
              <Link href="./posting-method">
                <Button className="bg-cancel hover:bg-brown text-xs px-4 py-2">
                  ثبت اطلاعات مرسوله
                </Button>
              </Link>
            </CardBody>
          </Card>
        </section>
        <section className="wallet-card my-10 px-6">
          <Card className="wallet min-h-[90px]">
            <CardBody className="flex flex-row items-center gap-2">
              <Image
                src="/logo/wallet.png"
                alt="truck"
                width={24}
                height={24}
                className="shrink-0"
              />

              <div className="flex flex-col flex-1 text-right gap-1">
                <p className="text-secondary-foreground font-semibold text-sm">
                  09991955168
                </p>
                <p className="text-card-info text-sm">کیف پول شخصی </p>
              </div>
              <span className="font-semibold text-secondary-foreground px-4">
                18,000,000 تومان{" "}
              </span>
            </CardBody>
          </Card>
        </section>
      </div>
      <section className="sticky-footer">
        <ActionButton
          buttons={[
            {
              text: "برگشت به دیوار",
              //   onClick: () => router.push("/price-confirm/"),
            },
          ]}
        />
      </section>
    </main>
  );
}
