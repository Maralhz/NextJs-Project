'use server'
import { cookies } from 'next/headers'

export function useAccessToken() {
    const getAccessToken = async () => {
        const cookieStore = await cookies()
        const cookie = cookieStore.get('access_token')
        return cookie?.value
    }

    return { getAccessToken }
}