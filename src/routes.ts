import { BASE, type Lang } from './site';

/** ページの種類。トップ・ヘルプ・プライバシーポリシー(日本語だけ) */
export type PageKind = 'home' | 'help' | 'privacy';

export type Route = {
	/** サイトの中のパス(サブパスは含めない)。ビルドでは dist/{path}index.html に書き出す */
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

/**
 * ブラウザの location.pathname からページを決める。先頭のサブパス(BASE)は外して比べる。
 * 末尾の / や index.html の違いは同じページとみなす。知らないパスはトップ
 */
export const findRoute = (pathname: string, base: string = BASE): Route => {
	const prefix = base.replace(/\/$/, '');
	const inSite = prefix && (pathname === prefix || pathname.startsWith(`${prefix}/`)) ? pathname.slice(prefix.length) : pathname;
	const path = inSite.replace(/index\.html$/, '').replace(/\/?$/, '/');
	return routes.find((r) => r.path === path) ?? routes[0];
};
