import type { Lang } from './site';

/** ページの種類。トップ・ヘルプ・プライバシーポリシー(日本語だけ) */
export type PageKind = 'home' | 'help' | 'privacy';

export type Route = {
	/** 書き出すパス(GitHub Pages では {path}index.html になる) */
	path: string;
	lang: Lang;
	page: PageKind;
};

/**
 * サイトの全ページ。ビルドではここにあるものだけを HTML に書き出す(scripts/prerender.js)。
 * ページを足すときは、ここと App.tsx と i18n/types.ts の meta を直す
 */
export const routes: Route[] = [
	{ path: '/', lang: 'ja', page: 'home' },
	{ path: '/help/', lang: 'ja', page: 'help' },
	{ path: '/privacy/', lang: 'ja', page: 'privacy' },
];

/** 末尾の / や index.html の違いは同じページとみなす。知らないパスはトップ */
export const findRoute = (pathname: string): Route => {
	const path = pathname.replace(/index\.html$/, '').replace(/\/?$/, '/');
	return routes.find((r) => r.path === path) ?? routes[0];
};
