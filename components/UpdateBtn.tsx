'use client';

import { useTransition } from 'react';
import updateData from '@/app/actions';

export default function UpdateBtn({ id }: { id: number }) {
  const [isPending, startTransition] = useTransition()

  const handleClick = () => {
    startTransition(async () => {
      const result = await updateData(id)
      if (result.success) {
        // Handle success case
        alert('更新が成功しました')
      } else {
        // Handle error case
        console.error(result.error)
      }
    })
  }
  return (
    <button
      disabled={isPending}
      onClick={handleClick}
      className='px-4 py-2 bg-blue-500 text-white rounded disabled:bg-gray-400'
    >
      {isPending ? 'Updating...' : 'Update'}
    </button>
  )
}
