"use client";

import ActionButton from "@/components/Buttons/ActionButton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
// import { Input } from "@heroui/react";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";

const priceConfirmPage = () => {
  return (
    <main className="flex flex-col min-h-screen">
      {/* --- Header  --- */}
      <header className="header-details w-full rounded-b-2xl shadow-sm p-4 flex items-center text-right justify-between [direction:ltr]">
        <div className="flex items-center gap-2">
          <button onClick={() => console.log("object")}>
            <ArrowLeft className="w-5 h-5 text-gray" />
          </button>
          <span className="text-sm text-gray">جزئیات</span>
        </div>
        <div className="text-right">
          <h2 className="text-sm font-semibold">
            سه تخته فرش ۱۲ متری ۵۰۰ شانه
          </h2>
          <p className="text-xs text-gray">معامله امن از آگهی دیوار</p>
        </div>
      </header>

      {/* --- Main content  --- */}
      <div className="flex-1">
        <div className="flex flex-row p-6 my-10 w-full justify-around items-center gap-4">
          <Input
            placeholder="مبلغ ذکر شده در اگهی"
            className="bg-card focus:bg-secondary text-black h-10"
            disabled
          />
          <Button
            className="rounded-md bg-card !px-1 !py-2"
            onClick={() => console.log("object")}
          >
            <Image
              src="/Logo/receive-square-2.png"
              alt="transfer"
              width={30}
              height={30}
              className="mx-auto "
            />
          </Button>
        </div>
        <div className="flex flex-col items-start p-6 mb-2 w-full justify-start gap-1">
          <Label
            htmlFor="price"
            className="text-sm font-medium text-gray-600 px-2"
          >
            مبلغ ذکر شده در آگهی
          </Label>
          <Input
            placeholder="مبلغ ذکر شده در اگهی"
            className="bg-card focus:bg-secondary !py-6"
          />
        </div>
      </div>

      {/* --- Fixed confirm button --- */}
      <div className="px-6 mb-10">
        <ActionButton goNextText="تایید و ادامه" />
      </div>
    </main>
  );
};

export default priceConfirmPage;
