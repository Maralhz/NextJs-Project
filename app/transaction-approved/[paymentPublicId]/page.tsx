"use client";

import ActionButton from "@/components/ActionButton/ActionButton";
import { useDataGetter } from "@/hooks/useDataGetter";
import { addToast, Card, CardHeader } from "@heroui/react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { TRANSACTION_APPROVED_ENDPOINTS } from "./meta/constants";
import { useEffect } from "react";
import { useAuthStore } from "@/stores/useAuthStore";

export default function TransactionApproved() {
  const { paymentPublicId } = useParams();

  const { loading, loadToken, accessToken } = useAuthStore();

  useEffect(() => {
    loadToken();
  }, [loadToken]);

  const { fetch, error: errorMsg } = useDataGetter({
    url: TRANSACTION_APPROVED_ENDPOINTS.get(paymentPublicId),
    token: accessToken,
  });
  const router = useRouter();
  useEffect(() => {
    if (loading) return;
    const fetchData = async () => {
      const { error } = await fetch();
      if (error) {
        addToast({
          title: errorMsg,
          color: "danger",
        });
        return;
      }
    };
    fetchData();
  }, [loading]);

  const handleBackToMainSite = () => {
    const externalUrl = new URL("https://open-platform-redirect.divar.ir/completion");
    window.location.href = externalUrl.toString();
  };

  return (
    <main className="transacton-approved main-container justify-around">
      <section className="header mt-10 px-8">
        <h1 className="font-extrabold text-2xl">تایید معامله</h1>
      </section>
      <section className="flex flex-1 justify-center items-center px-8">
        <Card className="success-card my-4 p-4">
          <CardHeader className="flex flex-col">
            <Image src="/logo/tick-square.png" alt="success" width={100} height={100} className="mx-auto py-4" />
            <span className="congrats text-cyan">تایید برای پرداخت</span>
          </CardHeader>
          <p className="px-8 py-4 font-semibold text-gray">معامله تایید شد.منتظر بمونید تا خریدار مبلغ رو پرداخت کنه.</p>
        </Card>
      </section>
      <section className="sticky-footer">
        <ActionButton
          buttons={[
            {
              text: "برگشت به دیوار",
              onClick: () => router.push("/userDashboard"),
            },
          ]}
        />
      </section>
    </main>
  );
}
