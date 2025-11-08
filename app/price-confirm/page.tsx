"use client";

import ActionButton from "@/components/Buttons/ActionButton";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useDataGetter } from "@/hooks/useDataGetter";
import { useUserStore } from "@/stores/useStore";
import { AnchorIcon } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const PriceConfirmPage = () => {
  const [value, setValue] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const onlyNumbers = e.target.value.replace(/\D/g, "");
    const formatted =
      onlyNumbers === "" ? "" : Number(onlyNumbers).toLocaleString("en-US");
    setValue(formatted);
  };

  const { fetch, error, data } = useDataGetter({
    url: "https://open-api.divar.ir/v1/open-platform/finder/post/",
    method: "POST",
    params: { token: 1 },
  });

  const userData = useUserStore((state) => state.userData);

  console.log("userData", userData);

  useEffect(() => {
    if (userData) {
      fetch({
        headers: {
          // "x-api-key": userData?.data?.user?.userId,
        },
      });
    }
  }, [userData]);

  return (
    <main className="flex flex-col min-h-screen">
      <div className="flex-1">
        <h1 className="flex flex-row p-4 w-full justify-around items-center text-lg font-semibold text-secondary ">
          سه تخته فرش ۱۲ متری ۵۰۰ شانه
        </h1>
        <hr className="rounded mx-auto w-1/3"></hr>
        <div className="flex flex-row text-center justify-between p-4 text-md gap-4 font-bold text-secondary-foreground">
          <p>مبلغ ذکر شده در آگهی</p>
          <p>۱۸,۰۰۰,۰۰۰ تومان</p>
        </div>
        <div className="px-6 mb-10">
          <ActionButton
            smallSize
            buttons={[
              {
                text: "پرداخت کامل",
                // icon=<AnchorIcon />,
                iconPosition: "right",
              },
            ]}
          />
        </div>
        <div className="flex flex-col p-4 w-full justify-between gap-2 text-gray">
          <Label htmlFor="message">مبلغ توافق شده</Label>
          <div className="relative w-full">
            <span className="absolute left-4 top-1/2 -translate-y-1/2">
              ریال
            </span>
            <Input
              id="amount"
              className="bg-card text-gray p-6"
              onChange={handleChange}
              value={value}
            />
          </div>
          <p className="text-muted-foreground text-sm mt-0">
            حداقل 1,000 تومان - حداکثر 18,000,000 تومان
          </p>
        </div>
        <div className="flex flex-col p-4 mb-10 w-full justify-between gap-2 text-gray">
          <Label htmlFor="message">توضیحات</Label>
          <Textarea className="bg-card text-gray p-4" />
        </div>
      </div>

      {/* --- Fixed confirm button --- */}
      <div className="px-6 mb-10">
        <Link href="/payment-method">
          <ActionButton
            buttons={[
              {
                text: "تایید و ادامه",
              },
            ]}
          />
        </Link>
      </div>
    </main>
  );
};

export default PriceConfirmPage;
