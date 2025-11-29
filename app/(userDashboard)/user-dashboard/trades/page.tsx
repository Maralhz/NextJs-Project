"use client";

import FilterModal from "@/components/FilterModal/FilterModal";
import FilterIcon from "@/components/Icons/FilterIcon";
import TradeCard, { Trade } from "@/components/TradeCard/TradeCard";
import { useDataGetter } from "@/hooks/useDataGetter";
import { useAuthStore } from "@/stores/useAuthStore";
import { useDisclosure } from "@heroui/modal";
import { useCallback, useEffect, useState } from "react";
import { TRADES_ENDPOINTS } from "./meta/constants";
import { addToast, Spinner } from "@heroui/react";
import LoadingPage from "./loading";
import { mapBackendToTrade } from "../../meta/utils";
import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";

export default function UserDashboardTrades() {
  const { loading, loadToken, accessToken } = useAuthStore();
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  const [filtersPayload, setFiltersPayload] = useState<{ productTitle?: string; orderTransactionCode?: string; status?: string }>({});

  const [activeFilterCount, setActiveFilterCount] = useState(0);

  const handleFilterApply = (filters: { productTitle: string; orderTransactionCode: string; status: string }, count?: number) => {
    setFiltersPayload(filters);
    setActiveFilterCount(count ?? 0);
  };

  useEffect(() => {
    loadToken();
  }, [loadToken]);

  const { fetch: ordersFetch, error: orderError } = useDataGetter({
    url: TRADES_ENDPOINTS.getOrders,
    token: accessToken,
    data: filtersPayload,
  });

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
    [loading, filtersPayload]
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
      {loading ? (
        <LoadingPage />
      ) : (
        <div className="flex flex-col flex-1">
          <div className="flex flex-col">
            <header className="flex flex-row justify-between mb-4">
              <h1 className="font-extrabold text-lg text-right">معاملات</h1>
              <button onClick={onOpen} className="relative bg-button-gray p-1 rounded-lg hover:bg-dark-gray cursor-pointer">
                <FilterIcon />
                {activeFilterCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-white text-xs rounded-full flex items-center justify-center">
                    {activeFilterCount}
                  </span>
                )}
              </button>
              <FilterModal isOpen={isOpen} onOpenChange={onOpenChange} onApply={handleFilterApply} />
            </header>
            {orders.map((trade, i) => (
              <div ref={i === orders.length - 1 ? lastElementRef : null}>
                <TradeCard key={trade.dataId} trade={trade} />
              </div>
            ))}
            {/* Loading spinner */}
            {isFetching && (
              <div className="flex items-center justify-center h-24">
                <Spinner className="w-12 h-12 animate-spin text-primary" />
              </div>
            )}

            {/* End message */}
            {!hasNext && !orderError && <p className="text-center text-sm text-muted-foreground py-8">همه معاملات لود شدند</p>}
          </div>
        </div>
      )}
    </>
  );
}
