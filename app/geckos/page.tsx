import prisma from '@/lib/prisma';
import Link from 'next/link';

export default async function Geckos() {
  const geckos = await prisma.gecko.findMany();
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center -mt-16">
      <h1 className="text-4xl font-bold mb-8 font-[family-name:var(--font-geist-sans)] text-[#333333]">
        Gecko App
      </h1>
      <ol className="list-decimal list-inside font-[family-name:var(--font-geist-sans)]">
        {geckos.map((gecko) => (
          <li key={gecko.id} className="mb-2">
            <Link
              href={`/geckos/${gecko.id}`}
              className="text-blue-600 hover:underline font-medium"
            >
              {gecko.name}
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
