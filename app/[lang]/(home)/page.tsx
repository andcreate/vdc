import Link from 'next/link';
import { Jua } from 'next/font/google';
import { ArrowRight } from 'lucide-react';
import { basePath } from '@/lib/shared';

const jua = Jua({ weight: '400', subsets: ['latin'] });

// 旧トップページのカード（文言は旧サイトと同じく日本語のまま）
// Cards from the old home page (text stays Japanese, as on the old site)
const features = [
  {
    title: 'ドキュメント',
    icon: 'book-svgrepo-com.svg',
    description: '各アセットの使い方はこちら。',
    label: 'Documents',
    href: (lang: string) => `/${lang}/docs`,
  },
  {
    title: 'Booth',
    icon: 'download-svgrepo-com.svg',
    description: 'デジタルコンテンツはこちら',
    label: 'Booth',
    href: () => 'https://andcreate.booth.pm/',
    external: true,
  },
];

export default async function HomePage({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params;
  return (
    <main className="flex flex-1 flex-col items-center px-8 py-16 text-center">
      <h1 className={`${jua.className} text-4xl font-bold md:text-6xl`}>#StudioLouie Documents</h1>
      <div className="mt-12 flex flex-col gap-12 lg:flex-row">
        {features.map((f) => (
          <div key={f.title} className="flex flex-col items-center gap-4">
            <img src={`${basePath}/img/${f.icon}`} alt="" className="size-20" />
            <h2 className="text-2xl font-bold">{f.title}</h2>
            <p>{f.description}</p>
            <Link
              href={f.href(lang)}
              target={f.external ? '_blank' : undefined}
              className="inline-flex h-12 items-center gap-1 rounded-md bg-fd-primary px-6 font-medium text-fd-primary-foreground"
            >
              {f.label}
              <ArrowRight className="size-5" />
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}
