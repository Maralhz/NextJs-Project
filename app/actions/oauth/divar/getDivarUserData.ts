"use server"

import { ApiRequest } from "@/utils/apiRequest";

interface GetDivarUserDataParams {
    userId: string;
    phoneNumber: string;
    orderId: string;
}

export async function getDivarUserData({ userId, phoneNumber, orderId }: GetDivarUserDataParams) {
    try {
        const response = await ApiRequest({
            url: `orders/v1/divar/divar-order-update-user`,
            method: "POST",
            data: { userId, phoneNumber, orderId },
        });

        return { data: response };
    } catch (err: any) {
        return { error: err.response?.data?.message || "خطای نامشخصی رخ داده است" };
    }
}
