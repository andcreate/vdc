import { defineI18n } from 'fumadocs-core/i18n';

// 静的書き出しでは proxy が動かないので hideLocale は使わず、全言語の URL に prefix を付ける
// Static export has no proxy, so every locale keeps its URL prefix (no hideLocale)
export const i18n = defineI18n({
  defaultLanguage: 'ja',
  languages: ['ja', 'ko', 'en'],
});
