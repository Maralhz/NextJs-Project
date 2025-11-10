import { useCallback } from "react";

export const usePriceValidation = (maxPrice: number) => {
  return useCallback((value: number | string) => {
    const numericValue =
      typeof value === "number" ? value : Number(value.replace(/\D/g, ""));

    if (numericValue < 10000) {
      return "حداقل مبلغ باید 10,000 ریال باشد";
    }

    if (numericValue > maxPrice) {
      return `حداکثر مبلغ می‌تواند ${maxPrice.toLocaleString("en-US")} ریال باشد`;
    }

    return true;
  }, [maxPrice]);
};
