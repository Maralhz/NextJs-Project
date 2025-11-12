export const API_ENDPOINTS = {
    getProductData: (productId: string) => `/orders/v1/divar/get-product-data/${productId}`, // data product title
    create: "/payment/v1/divar/create-payment",
    update: "/payment/v1/divar/update-payment",
    get: (paymentId: any) => `payment//v1/divar/get-payment-data/${paymentId}`
};