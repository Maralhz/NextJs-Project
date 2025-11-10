"use client";

import ActionButton from "@/components/Buttons/ActionButton";
import { Input } from "@/components/ui/input";
import { RadioGroup } from "@/components/ui/radio";
import { Label } from "@radix-ui/react-label";
import { RadioGroupItem } from "@radix-ui/react-radio-group";
import Link from "next/link";

const PaymentMethod = () => {
  return (
    <main className="flex flex-col min-h-screen">
      <form className="flex flex-col flex-1">
        <div className="flex-1 px-6">
          <div className="mt-6 flex gap-2 flex-col p-2 font-bold text-secondary-foreground">
            <div className="flex flex-row justify-between px-4 text">
              <p>شماره موبایل شما:</p>
              <p>09113295168</p>
            </div>
            <hr className="text-hr" />
            <div className="flex flex-row justify-between px-4">
              <p>محصول موردنظر:</p>
              <p>سه تخته فرش 12 متری</p>
            </div>
            <hr className="text-hr" />
            <div className="flex flex-row justify-between px-4">
              <p>مبلغ توافق شده:</p>
              <p>1,800,000 تومان</p>
            </div>
            <hr className="text-hr" />
            <div className="flex flex-row justify-between px-4">
              <p>کارمزد پیش‌پال:</p>
              <p>27‌,000 تومان</p>
            </div>
            <hr className="text-hr" />
            <div className="flex flex-row justify-between  pr-4 items-center">
              <p>کد تخفیف:</p>
              <Input className="w-2/3" />
            </div>
          </div>
          <div className="flex mt-10 flex-col">
            <p className="font-bold text-lg">مبلغ قابل پرداخت:</p>
            <p className="font-extrabold text-4xl mt-4">30,000 تومان</p>
          </div>
        </div>
        <div className="px-6 mb-10">
          {/* <Link href="/payment-method"> */}
          <ActionButton
            buttons={[
              {
                text: "تایید",
                type: "submit",
              },
            ]}
          />
          {/* </Link> */}
        </div>
      </form>
    </main>
  );
};

export default PaymentMethod;
