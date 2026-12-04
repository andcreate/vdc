export const appName = '#StudioLouie';
export const docsRoute = '/docs';

// next/link 以外（<img> など）には basePath が自動で付かない
// basePath is not added automatically outside next/link (e.g. <img>)
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
