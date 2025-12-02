"use client";

import { IDashboardOrdersData, IWalletData } from "@/.next/types/api";
import TradeCard, { Trade } from "@/components/TradeCard/TradeCard";
import { useDataGetter } from "@/hooks/useDataGetter";
import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";
import { useAuthStore } from "@/stores/useAuthStore";
import { addToast, Card, CardBody, Spinner } from "@heroui/react";
import Image from "next/image";
import { useCallback, useEffect } from "react";
import { USER_DASHBOARD_ENDPOINTS } from "./meta/constants";
import LoadingPage from "./loading";
import { mapBackendToTrade } from "./meta/utils";

export default function UserDashboardHome() {
  // -----------ACCESS TOKEN ---------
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

  const phoneNumber = walletData?.data?.phoneNumber;
  const balance = walletData?.data?.balance;

  const { fetch: ordersFetch } = useDataGetter<IDashboardOrdersData>({
    url: USER_DASHBOARD_ENDPOINTS.getInprogressOrders,
    token: accessToken,
    data: { size: 10 },
  });

  // -----------FETCHING ---------
  useEffect(() => {
    if (loading) return;

    const fetchWallet = async () => {
      const { error } = await walletFetch();
      if (error) addToast({ title: error, color: "danger" });
    };

    fetchWallet();
  }, [loading]);

  // -----------SHOW MORE SIZE---------
  const fetchOrders = useCallback(
    async (size: number) => {
      if (loading) return [];
      const { data, error } = await ordersFetch({ params: { size } });
      if (error) {
        addToast({ title: error, color: "danger" });
        return [];
      }
      return data?.data?.data?.map(mapBackendToTrade) || [];
    },
    [loading]
  );

  const {
    items: orders,
    isFetching,
    hasNext,
    lastElementRef,
  } = useInfiniteScroll<Trade>({
    fetcher: fetchOrders,
    initialSize: 10,
    step: 10,
  });

  return (
    <>
      {loading || walletLoading ? (
        <LoadingPage />
      ) : (
        <div className="flex flex-col flex-1">
          <section className="intro flex flex-col gap-4">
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
          </section>

          {/* Orders List */}
          {orders.length === 0 ? (
            <div className="flex-1 flex flex-col justify-center items-center text-center">
              <h2 className="font-extrabold text-xl mb-2">معامله بازی وجود ندارد!</h2>
              <p>با شروع معاملات جدید ، می‌توانید آخرین وضعیت معاملات خود را در اینجا مشاهده کنید.</p>
            </div>
          ) : (
            <>
              {orders.map((trade, i) => (
                <div ref={i === orders.length - 1 ? lastElementRef : null}>
                  <TradeCard trade={trade} key={trade.dataId} />
                </div>
              ))}

              {/* Loading spinner */}
              {isFetching && (
                <div className="flex items-center justify-center h-24">
                  <Spinner className="w-12 h-12 animate-spin text-primary" />
                </div>
              )}

              {/* End message */}
              {!hasNext && <p className="text-center text-sm text-muted-foreground py-8">همه معاملات لود شدند</p>}
            </>
          )}
        </div>
      )}
    </>
  );
}
