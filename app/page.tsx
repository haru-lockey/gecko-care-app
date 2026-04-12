import prisma from '@/lib/prisma';
import Link from 'next/link';

export default async function Home() {
  const geckos = await prisma.gecko.findMany();
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <h1 className="text-4xl font-bold mb-8 text-[#333333]">
        Gecko App
      </h1>
      <ol className="list-decimal list-inside">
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
