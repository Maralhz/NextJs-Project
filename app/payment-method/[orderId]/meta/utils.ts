import { INFO_ITEM_LABELS } from "./constants";

export const buildInfoItems = (data: {
    productTitle?: string;
    phoneNumber?: string;
    paymentAmount?: number;
    fee?: number;
}) => [
        { label: INFO_ITEM_LABELS.PRODUCT, value: data.productTitle },
        { label: INFO_ITEM_LABELS.PHONE, value: data.phoneNumber },
        { label: INFO_ITEM_LABELS.BASE_PRICE, value: data.paymentAmount },
        { label: INFO_ITEM_LABELS.FEE, value: data.fee },
    ];