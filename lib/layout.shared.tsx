import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { i18n } from '@/lib/i18n';
import { uiTranslations } from 'fumadocs-ui/i18n';
import { appName, basePath } from './shared';

export const translations = i18n
  .translations()
  .extend(uiTranslations())
  .add({
    ja: {
      displayName: '日本語',
      'Search(search trigger)': '検索',
      'Search(search dialog)': '検索',
      'No results found(search dialog)': '見つかりませんでした',
      'On this page(table of contents)': 'このページの内容',
      'Next Page(pagination)': '次のページ',
      'Previous Page(pagination)': '前のページ',
    },
    ko: {
      displayName: '한국어',
      'Search(search trigger)': '검색',
      'Search(search dialog)': '검색',
      'No results found(search dialog)': '결과가 없습니다',
      'On this page(table of contents)': '이 페이지의 내용',
      'Next Page(pagination)': '다음 페이지',
      'Previous Page(pagination)': '이전 페이지',
    },
    en: {
      displayName: 'English',
    },
  });

// 旧サイトのフッターにあった外部リンク（Notebook にはフッターが無いのでナビに置く）
// External links from the old footer (Notebook has no footer, so they live in the nav)
const externalLinks: BaseLayoutProps['links'] = [
  { text: 'Booth', url: 'https://andcreate.booth.pm/', external: true },
  { text: 'VR Portfolio', url: 'https://virtual.andcre.com/', external: true },
  { text: 'X', url: 'https://x.com/ROGIX_VR', external: true },
  { text: '#andCreate', url: 'https://andcreate.github.io/', external: true },
];

export function baseOptions(locale: string): BaseLayoutProps {
  return {
    nav: {
      title: (
        <>
          <img src={`${basePath}/img/svg-dog.svg`} alt="#StudioLouie Logo" width={24} height={24} />
          {appName}
        </>
      ),
      url: `/${locale}`,
    },
    // ダーク固定なので切替ボタンは出さない
    // Dark mode is forced, so hide the theme switch
    themeSwitch: { enabled: false },
    links: externalLinks,
  };
}
