"use client";

import InfoItemList from "@/components/InfoItemsList/InfoItemsList";
import { DEAL_ITEM_LABELS } from "./meta/constants";
import ActionButton from "@/components/ActionButton/ActionButton";
import Image from "next/image";

export default function OrderDetails() {
  const inforitem = [
    { label: DEAL_ITEM_LABELS.PHONE_NUMBER, value: " data.productTitl" },
    { label: DEAL_ITEM_LABELS.CODING, value: " data.phoneNumber " },
    { label: DEAL_ITEM_LABELS.BASE_PRICE, value: "sadsad" },
    { label: DEAL_ITEM_LABELS.FEE, value: "sdsad" },
  ];
  return (
    <div className="flex flex-col flex-1">
      <section className="deal-information">
        <InfoItemList items={inforitem} showDiscountCode={false} />
      </section>
      <section className="status flex-1 px-6 mt-10">
        <div className="border border-border rounded-md flex flex-col gap-2 p-4 text-card-info">
          <div className="flex flex-row justify-center">
            <Image src="/logo/group.png" alt="truck" width={24} height={24} className="shrink-0" />
            <h1 className="mb-4 font-bold text-lg text-secondary-foreground">ارسال شده</h1>
          </div>
          <p>فروشنده کالا را در تاریخ 1404/08/26 ارسال کرده.</p>
          <div className="flex flex-row justify-between px-6 mb-4">
            <span>روش ارسال:</span>
            <span>تیپاکس</span>
          </div>
          <div className="mb-8">
            <span>
              کد پیگیری: <span className="text-cyan">189812578</span>
            </span>
          </div>
        </div>
      </section>
      <section className="footer">
        <ActionButton
          className="mb-2"
          buttons={[
            {
              text: "محصول به دستم رسید",
            },
          ]}
        />
        <ActionButton
          buttons={[
            {
              text: "ثبت شکایت",
              colorType: "cancel",
            },
          ]}
        />
      </section>
    </div>
  );
}
