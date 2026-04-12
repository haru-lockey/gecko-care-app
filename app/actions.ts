'use server';

import { revalidatePath } from 'next/cache'
import prisma from '@/lib/prisma';

export default async function updateDate(id: number) {
  try {
    await prisma.gecko.update({
      where: {
        id: id,
      },
      data: {
        lastFedDate: new Date(),
      }
    })

    revalidatePath('/');

    return { success: true }
  } catch (error) {
    console.error(error);
    return { success: false, error: '更新に失敗しました' }
  }
}
