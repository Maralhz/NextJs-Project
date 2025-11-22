
export const radioOptions = [
    {
        value: "direct",
        label: "پرداخت مستقیم",
        description:
            "در این حالت مبلغی که وارد کردید را پرداخت می‌کنید. پس از پرداخت، وجه به‌صورت امن نزد پیش‌پال امانت می‌ماند تا فروشنده معامله را تأیید و کالا را ارسال کند.",
    },
    {
        value: "confirm",
        label: "تایید برای پرداخت",
        description:
            "در این روش ابتدا مبلغ پیشنهادی خود را برای فروشنده ثبت می‌کنی. در صورت تأیید فروشنده، پرداخت برای همان مبلغ انجام می‌شود و معامله قطعی است. پس از تأیید، امکان لغو معامله به دلیل مبلغ وجود ندارد.",
    },
];

export const INFO_ITEM_LABELS = {
    PRODUCT: "محصول موردنظر:",
    PHONE: "شماره موبایل شما:",
    BASE_PRICE: "مبلغ توافق شده:",
    FEE: "کارمزد پیش‌پال:",
}

export const API_ENDPOINTS_PAYMENT = {
    getPayment: (paymentId: any) => `payment/v1/divar/get-payment-data/${paymentId}`,
    paymentNotify: "notify/v1/divar/send-payment-notification-chat",
    checkNationalCoding: "users/v1/identity/has-national-code",
    initilizeZarinpal: "payment/v1/deposit-payment/initialize-invoice-from-zarinpal",
    sendNotificationChat: "notify/v1/divar/send-payment-notification-chat-by-supply"
};