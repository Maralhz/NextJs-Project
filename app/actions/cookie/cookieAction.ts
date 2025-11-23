'use server'
import { cookies } from 'next/headers'

export async function cookieAction(access_token?: string) {
    const cookieStore = await cookies()

    // SET TOKEN
    if (access_token) {
        cookieStore.set('access_token', access_token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'development',
            sameSite: 'strict',
            path: '/',
            maxAge: 60 * 60 * 24
        })
        return;
    }

    // GET TOKEN
    return cookieStore.get('access_token')?.value ?? null
}
