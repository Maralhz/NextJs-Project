export const TRANSACTION_APPROVED_ENDPOINTS = {
    get: (paymentPublicId: any) => `orders/v1/divar/get-order-status-in-approved-page-supply/${paymentPublicId}`
}