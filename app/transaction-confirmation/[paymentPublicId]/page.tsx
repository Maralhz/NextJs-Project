"use client";

import { ITransactionConfim } from "@/.next/types/api";
import ActionButton from "@/components/ActionButton/ActionButton";
import ConfirmModal from "@/components/ConfimModal/ConfirmModal";
import { useDataGetter } from "@/hooks/useDataGetter";
import { useAuthStore } from "@/stores/useAuthStore";
import { addToast, Card, useDisclosure } from "@heroui/react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";
import LoadingPage from "./loading";
import { TRANSACTION_CONFIRMATION_ENDPOINTS } from "./meta/constants";
import CancelModal from "@/components/CancelModal/CancelModal";

export default function TransactionConfirm() {
  const { isOpen: isConfirmOpen, onOpen: onConfirmOpen, onOpenChange: onConfirmOpenChange } = useDisclosure();

  const { isOpen: isCancelOpen, onOpen: onCancelOpen, onOpenChange: onCancelOpenChange } = useDisclosure();

  const { paymentPublicId } = useParams();

  // -----------ACCESS TOKEN ---------
  const { loading, loadToken, accessToken } = useAuthStore();

  useEffect(() => {
    loadToken();
  }, [loadToken]);
  
  // -----------FETCHING---------
  const {
    fetch,
    error,
    data,
    loading: fetchLoading,
  } = useDataGetter<ITransactionConfim>({
    url: TRANSACTION_CONFIRMATION_ENDPOINTS.get(paymentPublicId),
    token: accessToken,
  });

  const { customerPhoneNumber, isPurchased, paymentAmount, productTitle } = data?.data || {};

  const pageTitle = !isPurchased ? "تایید معامله" : "تایید فروش";
  const text = !isPurchased ? "برای کالا شما یک خریدار جدید وجود داره!" : "کالا شما خریداری شد!";
  const amountText = !isPurchased ? "مقدار پیشنهاد شده برای پرداخت:" : "مقدار خریداری شده:";

  useEffect(() => {
    if (!loading) {
      fetch();
    }
  }, [loading]);

  useEffect(() => {
    if (error) {
      addToast({
        title: error,
        color: "danger",
      });
    }
  }, [error]);

  return (
    <>
      {loading || fetchLoading ? (
        <LoadingPage />
      ) : (
        <main className="transacton-confirm main-container justify-around">
          <div className="flex flex-col flex-1">
            <section className="header mt-10 px-8">
              <h1 className="font-extrabold text-2xl">{pageTitle}</h1>
              <Card className="success-card my-4 p-4">
                <Image src="/logo/success.png" alt="success" width={150} height={150} className="mx-auto py-4" />
                <span className="congrats text-cyan">تبریک!</span>
                <p className="py-4 font-semibold">{text}</p>
                <div className="px-4 py-10 flex gap-4 flex-col">
                  <div className="flex flex-row justify-between font-bold text-secondary-foreground">
                    <span>شماره موبایل خریدار:</span>
                    <span>{customerPhoneNumber}</span>
                  </div>
                  <div className="flex flex-row justify-between text-blue-title font-bold">
                    <span>{amountText}</span>
                    <span>{paymentAmount !== undefined ? `${paymentAmount.toLocaleString()} ریال` : ""}</span>
                  </div>
                </div>
                <div className="flex flex-row justify-center text-secondary-foreground">
                  <p className="font-semibold">معامله از طریق دیوار</p>
                  <Image src="/logo/verify.png" alt="verify" width={20} height={20} />
                </div>
              </Card>
            </section>
            <section className="mt-10 pt-10">
              <p className="text-lg font-bold">{productTitle}</p>
              <hr className="w-1/2 mx-auto mt-4" />
            </section>
          </div>
          <section className="sticky-footer">
            <ConfirmModal isOpen={isConfirmOpen} onOpenChange={onConfirmOpenChange} isPurchased={isPurchased} params={paymentPublicId} />
            <CancelModal isOpen={isCancelOpen} onOpenChange={onCancelOpenChange} params={paymentPublicId} />
            <ActionButton
              buttons={[
                {
                  text: "لغو معامله",
                  colorType: "cancel",
                  onClick: () => onCancelOpen(),
                },
                {
                  text: "تایید معامله",
                  onClick: () => onConfirmOpen(),
                },
              ]}
            />
          </section>
        </main>
      )}
    </>
  );
}
