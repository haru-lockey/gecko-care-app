import prisma from '@/lib/prisma';
import { notFound } from 'next/navigation';
import UpdateBtn from '@/components/UpdateBtn';

export default async function Gecko({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const gecko = await prisma.gecko.findUnique({
    where: { id: parseInt(id) }
  });

  if (!gecko) {
    notFound();
  }


  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center -mt-16">
      <h1 className="text-4xl font-bold mb-8 font-[family-name:var(--font-geist-sans)] text-[#333333]">
        {gecko.name}
      </h1>
      <div>
        <span>最終給餌日: </span>
        <span>{gecko.lastFedDate ? gecko.lastFedDate.toLocaleDateString() : '不明'}</span>
        <UpdateBtn id={gecko.id}></UpdateBtn>
      </div>
      <div>
        <span>食事間隔: </span>
        <span>{gecko.feedingInterval}</span>
      </div>
    </div >
  );
}
