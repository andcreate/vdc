import { source } from '@/lib/source';
import { createFromSource } from 'fumadocs-core/search/server';

export const revalidate = false;

// 既定の multilingual モードで日本語・韓国語も検索できる
// The default multilingual mode handles Japanese and Korean
export const { staticGET: GET } = createFromSource(source);
