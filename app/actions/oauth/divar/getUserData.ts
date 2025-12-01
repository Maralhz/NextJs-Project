"use server"

import { ApiRequest } from "@/utils/apiRequest";
import { cookieAction } from "../../cookie/cookieAction";

interface GetUserDataParams {
    userId: string;
    phoneNumber: string;
    orderId: string;
}

export async function getUserData({ userId, phoneNumber, orderId }: GetUserDataParams) {
    try {
        const response = await ApiRequest({
            url: `orders/v1/divar/divar-order-update-user`,
            method: "POST",
            data: { userId, phoneNumber, orderId },
        })
        const access_token = response?.data?.access_token;

        if (access_token) {
            await cookieAction("access_token", access_token);
        }
        return { data: response };
    } catch (err: any) {
        return { error: err.response?.message || "خطای نامشخصی رخ داده است" };
    }
}
