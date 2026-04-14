'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getSessionToken } from '@/lib/session';

export type LoginState = { error: string | null };

export async function login(_: LoginState, formData: FormData): Promise<LoginState> {
  const password = formData.get('password') as string;
  const expected = process.env.APP_PASSWORD;

  if (!expected) {
    return { error: '環境変数 APP_PASSWORD を設定してください' };
  }

  if (password !== expected) {
    return { error: 'パスワードが正しくありません' };
  }

  const cookieStore = await cookies();
  cookieStore.set('gecko_session', getSessionToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 60 * 60 * 24 * 30, // 30日
    path: '/',
  });

  redirect('/');
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete('gecko_session');
  redirect('/login');
}
