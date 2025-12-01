export const DEAL_ITEM_LABELS = {
    PHONE_NUMBER: "شماره فروشنده:",
    CODING: "کدپیگیری:",
    BASE_PRICE: "مبلغ معامله:",
    FEE: "کارمزد پیش‌پال:",
}

export const ORDER_DETAILS_ENDPOINTS = {
    get: (paymentPublicId: any) => `orders/v1/panel/order-detail/${paymentPublicId}`
}