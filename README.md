# #StudioLouie Documents

#StudioLouie のアセットの使い方をまとめたドキュメントサイトです。[Fumadocs](https://fumadocs.dev/)（Next.js の静的書き出し）で作り、GitHub Pages で公開しています。

公開先：https://andcreate.github.io/vdc/

## 使い方

Node.js 20.9 以上が必要です。

```bash
npm install
npm run dev     # http://localhost:3000/vdc/ja
npm run build   # out/ に静的ファイルを書き出す
```

`main` に push すると、`.github/workflows/deploy.yml` が `out/` を GitHub Pages にデプロイします。

## ページを書く

ページは `content/docs/` に MDX で置きます。

- 日本語が既定です。韓国語と英語は、同じ場所に `ファイル名.ko.mdx`、`ファイル名.en.mdx` を置きます。訳が無いページは日本語で表示されます。
- サイドバーのフォルダ名と並び順は、各フォルダの `meta.json`（言語別は `meta.ko.json` など）で決めます。
- 書き方は [Markdown](https://fumadocs.dev/docs/next/markdown) と [Page Conventions](https://fumadocs.dev/docs/next/page-conventions) を見てください。

## 構成

| 場所 | 中身 |
| --- | --- |
| `app/[lang]/` | トップページと docs のルート（`/ja`、`/ko`、`/en`） |
| `lib/i18n.ts` | 言語の設定 |
| `lib/layout.shared.tsx` | ナビの項目と UI の訳語 |
| `public/` | 画像などの静的ファイル。`public/index.html` は `/vdc/` から `/vdc/ja` へ転送する |
| `archive/docusaurus/` | 移行前の Docusaurus 一式（ビルドには含まれない） |

`/vdc` 配下で配信するため、`next.config.mjs` に `basePath` を入れています。`<img>` のように `next/link` を通らない URL には、`lib/shared.ts` の `basePath` を付けてください。
