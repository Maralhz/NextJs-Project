'use server'
import { cookies } from 'next/headers'

export async function cookieAction(key: string, value?: string) {
    const cookieStore = await cookies()

    // SET TOKEN
    if (value) {
        cookieStore.set(key, value, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'development',
            sameSite: 'strict',
            path: '/',
            maxAge: 60 * 60 * 24
        })
        return;
    }

    // GET TOKEN
    return cookieStore.get(key)?.value ?? null
}
