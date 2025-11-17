'use server'
import { cookies } from 'next/headers'

export async function setAccessTokenAction(access_token: string) {
  console.log("access_token", access_token)
  if (!access_token) return
  
  const cookieStore = await cookies()
  cookieStore.set('access_token', access_token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'development',
    sameSite: 'strict',
    path: '/',
    maxAge: 60 * 60 * 24
  })
}