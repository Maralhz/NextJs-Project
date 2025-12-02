"use client";

import ActionButton from "@/components/ActionButton/ActionButton";
import ConfirmModal from "@/components/ConfimModal/ConfirmModal";
import TransferIcon from "@/components/Icons/TransterIcon";
import InfoItemList from "@/components/InfoItemsList/InfoItemsList";
import { useDisclosure } from "@heroui/modal";
import { DEAL_ITEM_LABELS, ORDER_DETAILS_ENDPOINTS } from "./meta/constants";
import { useDataGetter } from "@/hooks/useDataGetter";
import { useAuthStore } from "@/stores/useAuthStore";
import { useEffect } from "react";
import { addToast } from "@heroui/react";
import { useParams } from "next/navigation";
import Image from "next/image";
import LoadingPage from "./loading";

export default function OrderDetails() {
  const { publicId } = useParams();

  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  // -----------ACCESS TOKEN ---------
  const { loading, loadToken, accessToken } = useAuthStore();

  useEffect(() => {
    loadToken();
  }, [loadToken]);

  // -----------FETCHING ---------

  const {
    fetch,
    data,
    loading: loadingFetch,
  } = useDataGetter({
    url: ORDER_DETAILS_ENDPOINTS.get,
    token: accessToken,
  });

  useEffect(() => {
    if (loading) return;

    const getFetch = async () => {
      const { error } = await fetch({
        urlParams: publicId,
      });
      if (error) addToast({ title: error, color: "danger" });
    };

    getFetch();
  }, [loading]);

  const { statusFa, transactionCode, paymentAmount, paymentFee } = data?.data ?? {};
  const { code, deliveryData, deliveryNote, deliveryWay } = data?.data?.delivery ?? {};

  const infoitem = [
    { label: DEAL_ITEM_LABELS.CODING, value: transactionCode },
    { label: DEAL_ITEM_LABELS.BASE_PRICE, value: paymentAmount !== undefined ? `${paymentAmount.toLocaleString()} ریال` : undefined },
    { label: DEAL_ITEM_LABELS.FEE, value: paymentFee !== undefined ? `${paymentFee.toLocaleString()} ریال` : undefined },
  ];

  return (
    <>
      {loading || loadingFetch ? (
        <LoadingPage />
      ) : (
        <main className="main-container order-details">
          <div className="flex flex-col flex-1 px-6 justify-between">
            <header>
              <Image src="/logo/PishPal.png" alt="logo" width={120} height={120} className="mx-auto" />
            </header>
            <section className="deal-information">
              <InfoItemList items={infoitem} showDiscountCode={false} />
            </section>
            <section className="status flex-1 px-6 mt-10">
              <div className="border border-border rounded-md flex flex-col gap-2 p-4 text-card-info">
                <div className="flex flex-row justify-center gap-2">
                  <TransferIcon />
                  <h1 className="mb-4 font-bold text-lg text-secondary-foreground">{statusFa}</h1>
                </div>
                <p className="font-semibold">
                  فروشنده کالا را در تاریخ <span>{deliveryData}</span> ارسال کرده.
                </p>
                <div className="flex flex-row justify-between px-6 mb-4 font-semibold">
                  <span>روش ارسال:</span>
                  <span>{deliveryWay || deliveryNote}</span>
                </div>
                <div className="mb-8 font-semibold">
                  <span>
                    کد ارسال: <span className="text-cyan">{code}</span>
                  </span>
                </div>
              </div>
            </section>
            <ConfirmModal isOpen={isOpen} onOpenChange={onOpenChange} isRecieved />
          </div>
          <section className="sticky-footer">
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
        </main>
      )}
    </>
  );
}
