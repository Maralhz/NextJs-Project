"use server"

import { ApiRequest } from "@/utils/apiRequest";
import { setAccessTokenAction } from "../../access-token/setAccessTokenAction";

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
        })
        console.log("response",response)
        const access_token = response?.data?.access_token;

        if (access_token) {
            await setAccessTokenAction(access_token);
        }
        return { data: response };
    } catch (err: any) {
        console.log("responsecatch",err)

        return { error: err.response?.message || "خطای نامشخصی رخ داده است" };
    }
}
