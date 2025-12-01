"use server";

import { ApiRequest } from "@/utils/apiRequest";
import { cookieAction } from "../../cookie/cookieAction";

interface divarDataParams {
    code: string;
    state: string;
}

export async function getOauth({ code, state }: divarDataParams) {
    try {
        // Call OAuth backend
        const response = await ApiRequest({
            url: `users/v1/divar/callback-oauth`,
            method: "POST",
            data: { code, state },
        });

        const access_token = response?.data?.access_token;

        // Save access_token in http-only cookie
        if (access_token) {
            await cookieAction("divar_access_token", access_token);
        }
        return { data: response };
    } catch (err: any) {
        return { error: err.response?.message || "خطای نامشخصی رخ داده است" };
    }
}
