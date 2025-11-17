'use server'
import { cookies } from 'next/headers'

export async function getAccessTokenAction() {
  const cookieStore = await cookies()     
  const cookie = cookieStore.get('access_token')
  return cookie?.value ?? null
}
