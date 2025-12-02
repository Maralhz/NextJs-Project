"use client";

import ActionButton from "@/components/ActionButton/ActionButton";
import { useDataGetter } from "@/hooks/useDataGetter";
import { useAuthStore } from "@/stores/useAuthStore";
import { useDivarAuthStore } from "@/stores/useDivarAuthStore";
import { addToast, Card, CardBody, CardHeader } from "@heroui/react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import Loading from "./loading";

const paymentSuccess = () => {
  const searchParams = useSearchParams();
  const authority = searchParams.get("Authority");
  const status = searchParams.get("Status");

  // -----------ACCESS TOKEN ---------
  const { loading, loadToken, accessToken } = useAuthStore();
  const { accessToken: divarAccessToken, loadToken: loadDivarToken, loading: divarTokenLoading } = useDivarAuthStore();

  useEffect(() => {
    loadToken();
    loadDivarToken();
  }, [loadToken, loadDivarToken]);
  
  // ----------------- FETCH --------------
  const {
    fetch,
    error,
    data,
    loading: validateLoading,
  } = useDataGetter({
    url: "payment/v1/deposit-payment/validate-deposit-payment",
    token: accessToken,
    data: { authority, status, token: divarAccessToken },
  });
  useEffect(() => {
    if (!loading || !divarTokenLoading) {
      fetch();
    }
  }, [loading, divarTokenLoading]);

  const paymentAmount = data?.data?.paymentAmount;
  const phoneNumber = data?.data?.phoneNumber;
  const refId = data?.data?.refId;

  useEffect(() => {
    if (error) {
      addToast({
        title: error,
        color: "danger",
      });
    }
  }, [error]);

  const handleBackToMainSite = () => {
    const externalUrl = new URL("https://open-platform-redirect.divar.ir/completion");
    window.location.href = externalUrl.toString();
  };

  return (
    <>
      {loading || validateLoading ? (
        <Loading />
      ) : (
        <main className="payment-success main-container">
          <section className="flex flex-1 justify-center items-center px-8">
            {error ? (
              <Card className="success-card my-4 p-4">
                <CardHeader className="flex flex-col">
                  <Image src="/logo/frame.png" alt="error" width={100} height={100} className="mx-auto py-4" />
                  <span className="congrats text-cancel">پرداخت ناموفق</span>
                </CardHeader>
                <CardBody className="flex flex-col justify-between text-center font-semibold text-gray px-4 pb-4 gap-10">
                  <p>در پرداخت شما مشکلی پیش آمد</p>
                  <p>اگه از حساب شما مبلغ برداشته شده 3 تا 72 ساعت دیگه برمیگیردد.</p>
                </CardBody>
              </Card>
            ) : (
              <Card className="success-card my-4 p-4">
                <CardHeader className="flex flex-col">
                  <Image src="/logo/tick-square.png" alt="success" width={100} height={100} className="mx-auto py-4" />
                  <span className="congrats text-cyan">پرداخت موفق</span>
                </CardHeader>
                <p className="px-4 pb-4 font-semibold text-gray">تا رسیدن محصول به شما٬ پول نزد ما امانت می‌مونه.</p>
                <div className="px-4 py-10 flex gap-4 flex-col">
                  <div className="flex flex-row justify-between font-extrabold text-secondary-foreground">
                    <span>شماره موبایل خریدار:</span>
                    <span>{phoneNumber}</span>
                  </div>
                  <div className="flex flex-row justify-between text-secondary-foreground font-bold">
                    <span>مقدار پرداخت:</span>
                    <span>{paymentAmount ? `${paymentAmount.toLocaleString()}` : ""}</span>
                  </div>
                  <div className="flex flex-row justify-between text-secondary-foreground font-bold">
                    <span>شماره تراکنش</span>
                    <span>{refId}</span>
                  </div>
                </div>
              </Card>
            )}
          </section>
          <section className="sticky-footer">
            {!error && (
              <ActionButton
                className="mb-2"
                buttons={[
                  {
                    text: "رفتن به پنل کاربری",
                    colorType: "panel",
                    //   onClick: () => router.push("/price-confirm/"),
                  },
                ]}
              />
            )}
            <ActionButton
              buttons={[
                {
                  text: "برگشت به دیوار",
                  onClick: () => handleBackToMainSite(),
                },
              ]}
            />
          </section>
        </main>
      )}
    </>
  );
};

export default paymentSuccess;
