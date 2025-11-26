"use client";

import { IWalletData } from "@/.next/types/api";
import { useDataGetter } from "@/hooks/useDataGetter";
import { useAuthStore } from "@/stores/useAuthStore";
import { addToast, Card, CardBody } from "@heroui/react";
import Image from "next/image";
import { useEffect } from "react";
import { USER_DASHBOARD_ENDPOINTS } from "../meta/constants";
import LoadingPage from "./loading";
import TradeCard, { Trade } from "@/components/TradeCard/TradeCard";

export default function UserDashboardHome() {
  function mapBackendToTrade(item: any): Trade {
    return {
      type: item.userSide === "خرید" ? "BUY" : "SELL",
      item: item.productTitle,
      amount: item.paymentAmount,
      code: item.orderTransactionCode,
      status: item.status, // English value
      statusFa: item.statusFa, // Persian title (backend sends)
    };
  }
  const { loading, loadToken, accessToken } = useAuthStore();

  useEffect(() => {
    loadToken();
  }, [loadToken]);

  const {
    fetch: walletFetch,
    data: walletData,
    loading: walletLoading,
  } = useDataGetter<IWalletData>({
    url: USER_DASHBOARD_ENDPOINTS.getWallet,
    token: accessToken,
  });

  const {
    fetch: ordersFetch,
    data: ordersData,
    loading: ordersLoading,
  } = useDataGetter({
    url: USER_DASHBOARD_ENDPOINTS.getInprogressOrders,
    token: accessToken,
  });

  useEffect(() => {
    if (loading) return;
    const fetchData = async () => {
      const { error } = await walletFetch();
      console.log({ error });
      if (error) {
        addToast({
          title: error,
          color: "danger",
        });
        return;
      }
      const { error: ordersError } = await ordersFetch();
      if (ordersError) {
        addToast({
          title: ordersError,
          color: "danger",
        });
        return;
      }
    };
    fetchData();
  }, [loading]);

  const phoneNumber = walletData?.data?.phoneNumber;
  const balance = walletData?.data?.balance;
  return (
    <>
      {loading || walletLoading || ordersLoading ? (
        <LoadingPage />
      ) : (
        <div className="flex flex-col flex-1">
          {/* Top content stays at top */}
          <div className="flex flex-col gap-4">
            <header>
              <h1 className="font-extrabold text-lg text-right">کاربر گرامی خوش ‌آمدی!</h1>
            </header>
            <Card className="wallet min-h-[90px] bg-wallet-bg mt-4 mb-6">
              <CardBody className="flex flex-row items-center gap-2">
                <Image src="/logo/wallet.png" alt="wallet" width={24} height={24} className="shrink-0" />
                <div className="flex flex-col flex-1 text-right gap-1">
                  <p className="text-secondary-foreground font-semibold text-sm">{phoneNumber}</p>
                  <p className="text-card-info text-sm">کیف پول شخصی</p>
                </div>
                <span>{balance ? `${Number(balance).toLocaleString("en-US")} ریال` : "-"}</span>
              </CardBody>
            </Card>
          </div>
          {!ordersData ? (
            <div className="flex-1 flex flex-col justify-center items-center text-center">
              <h2 className="font-extrabold text-xl mb-2">معامله بازی وجود ندارد!</h2>
              <p>با شروع معاملات جدید ، می‌توانید آخرین وضعیت معاملات خود را در اینجا مشاهده کنید.</p>
            </div>
          ) : (
            <>
              {ordersData?.data?.data?.map((order: any) => (
                <TradeCard key={order.id} trade={mapBackendToTrade(order)} />
              ))}
            </>
          )}
        </div>
      )}
    </>
  );
}
