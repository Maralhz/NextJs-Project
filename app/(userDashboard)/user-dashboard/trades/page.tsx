"use client";

import FilterModal from "@/components/FilterModal/FilterModal";
import FilterIcon from "@/components/Icons/FilterIcon";
import TradeCard, { Trade } from "@/components/TradeCard/TradeCard";
import { useDataGetter } from "@/hooks/useDataGetter";
import { useAuthStore } from "@/stores/useAuthStore";
import { useDisclosure } from "@heroui/modal";
import { useEffect, useState } from "react";
import { TRADES_ENDPOINTS } from "./meta/constants";
import { addToast } from "@heroui/react";
import LoadingPage from "./loading";

export default function UserDashboardTrades() {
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

  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  // const [filteredTrades, setFilteredTrades] = useState(trades);

  const handleFilterApply = (filters: { search1: string; search2: string; status: string }) => {
    const { search1, search2, status } = filters;

    //   const result = trades.filter((trade) => {
    //     const matchesSearch1 = search1 ? trade.item.includes(search1) : true;
    //     const matchesSearch2 = search2 ? trade.code.includes(search2) : true;
    //     const matchesStatus = status ? trade.status === status : true;

    //     return matchesSearch1 && matchesSearch2 && matchesStatus;
    //   });

    //   // setFilteredTrades(result);
  };

  const { loading, loadToken, accessToken } = useAuthStore();

  useEffect(() => {
    loadToken();
  }, [loadToken]);

  const {
    fetch: ordersFetch,
    data: ordersData,
    loading: ordersLoading,
  } = useDataGetter({
    url: TRADES_ENDPOINTS.getOrders,
    token: accessToken,
  });

  useEffect(() => {
    if (loading) return;
    const fetchData = async () => {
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

  console.log({ ordersData });

  return (
    <>
      {loading || ordersLoading ? (
        <LoadingPage />
      ) : (
        <div className="flex flex-col flex-1">
          {/* Top content stays at top */}
          <div className="flex flex-col">
            <header className="flex flex-row justify-between mb-4">
              <h1 className="font-extrabold text-lg text-right">معاملات</h1>
              <button onClick={onOpen} className="bg-button-gray p-1 rounded-lg hover:bg-dark-gray cursor-pointer">
                <FilterIcon />
              </button>
              <FilterModal isOpen={isOpen} onOpenChange={onOpenChange} onApply={handleFilterApply} />
            </header>
            {ordersData?.data?.data.map((order: any) => (
              <TradeCard key={order.id} trade={mapBackendToTrade(order)} />
            ))}
          </div>
        </div>
      )}
    </>
  );
}
