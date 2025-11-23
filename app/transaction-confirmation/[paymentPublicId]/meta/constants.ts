export const TRANSACTION_CONFIRMATION_ENDPOINTS = {
    get: (paymentId: any) => `payment/v1/divar/get-payment-data-for-supply/${paymentId}`,
    approveOrder: "notify/v1/divar/approve-order-by-supply-for-paid"
}