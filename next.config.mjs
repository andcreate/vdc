import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

// GitHub Pages のプロジェクトページは /vdc 配下で配信される
// GitHub Pages serves this project page under /vdc
const basePath = '/vdc';

/** @type {import('next').NextConfig} */
const config = {
  output: 'export',
  basePath,
  // <img> や検索インデックスの URL に basePath を付けるために公開する
  // Exposed so <img> and the search index URL can prefix basePath
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default withMDX(config);
