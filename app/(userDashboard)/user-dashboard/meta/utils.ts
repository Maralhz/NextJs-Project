import { Trade } from "@/components/TradeCard/TradeCard";

export function mapBackendToTrade(item: any): Trade {
    return {
        dataId: item.id,
        type: item.userSide === "خرید" ? "BUY" : "SELL",
        item: item.productTitle,
        amount: item.paymentAmount,
        code: item.orderTransactionCode,
        status: item.status,
        statusFa: item.statusFa,
        publicId : item.publicId
    };
}