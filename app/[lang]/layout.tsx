import { Noto_Sans_JP } from 'next/font/google';
import type { Metadata } from 'next';
import { Provider } from '@/components/provider';
import { i18n } from '@/lib/i18n';
import { basePath } from '@/lib/shared';
import '../global.css';

const noto = Noto_Sans_JP({
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://andcreate.github.io'),
  title: { default: '#StudioLouie Documents', template: '%s | #StudioLouie' },
  description: 'アセットの使い方や小ネタ',
  icons: `${basePath}/img/favicon.ico`,
  openGraph: { images: `${basePath}/img/booth_header_2.png` },
};

export default async function Layout({ params, children }: LayoutProps<'/[lang]'>) {
  const { lang } = await params;
  return (
    <html lang={lang} className={noto.className} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <Provider lang={lang}>{children}</Provider>
      </body>
    </html>
  );
}

// 静的書き出しで全言語のページを生成する
// Generate every locale for the static export
export function generateStaticParams() {
  return i18n.languages.map((lang) => ({ lang }));
}
