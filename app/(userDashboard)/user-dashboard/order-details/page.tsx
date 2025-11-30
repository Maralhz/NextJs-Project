"use client";

import InfoItemList from "@/components/InfoItemsList/InfoItemsList";
import { DEAL_ITEM_LABELS } from "./meta/constants";
import ActionButton from "@/components/ActionButton/ActionButton";
import Image from "next/image";
import TransferIcon from "@/components/Icons/TransterIcon";
import ConfirmModal from "@/components/ConfimModal/ConfirmModal";
import { useDisclosure } from "@heroui/modal";

export default function OrderDetails() {
  const inforitem = [
    { label: DEAL_ITEM_LABELS.PHONE_NUMBER, value: " data.productTitl" },
    { label: DEAL_ITEM_LABELS.CODING, value: " data.phoneNumber " },
    { label: DEAL_ITEM_LABELS.BASE_PRICE, value: "sadsad" },
    { label: DEAL_ITEM_LABELS.FEE, value: "sdsad" },
  ];

  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  return (
    <div className="flex flex-col flex-1">
      <section className="deal-information">
        <InfoItemList items={inforitem} showDiscountCode={false} />
      </section>
      <section className="status flex-1 px-6 mt-10">
        <div className="border border-border rounded-md flex flex-col gap-2 p-4 text-card-info">
          <div className="flex flex-row justify-center gap-2">
            <TransferIcon />
            <h1 className="mb-4 font-bold text-lg text-secondary-foreground">ارسال شده</h1>
          </div>
          <p className="font-semibold">فروشنده کالا را در تاریخ 1404/08/26 ارسال کرده.</p>
          <div className="flex flex-row justify-between px-6 mb-4 font-semibold">
            <span>روش ارسال:</span>
            <span>تیپاکس</span>
          </div>
          <div className="mb-8 font-semibold">
            <span>
              کد پیگیری: <span className="text-cyan">189812578</span>
            </span>
          </div>
        </div>
      </section>
      <ConfirmModal isOpen={isOpen} onOpenChange={onOpenChange} isRecieved />
      <section className="footer">
        <ActionButton
          className="mb-2"
          buttons={[
            {
              text: "محصول به دستم رسید",
              onClick: () => onOpen(),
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
