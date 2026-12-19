import { dicts } from './i18n';
import type { Route } from './routes';
import { SITE_URL } from './site';

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

/** <body> の class(CSS の .help-page など)。プライバシーポリシーもヘルプと同じ紙の見た目 */
export const bodyClass = (route: Route) => (route.page === 'home' ? '' : 'help-page');

/**
 * ページごとの <head> の中身(タイトル・説明・正規 URL・OGP)。
 * ビルド時に scripts/prerender.js が index.html の <!--app-head--> に入れる
 */
export const headTags = (route: Route) => {
	const meta = dicts[route.lang].meta[route.page];
	// route.path はサイトの中のパス。サブパスは SITE_URL に入っている
	const url = SITE_URL + route.path;
	const tags = [
		`<title>${esc(meta.title)}</title>`,
		`<meta name="description" content="${esc(meta.description)}">`,
		`<link rel="canonical" href="${url}">`,
		'<meta property="og:type" content="website">',
		`<meta property="og:title" content="${esc(meta.title)}">`,
		`<meta property="og:description" content="${esc(meta.description)}">`,
		`<meta property="og:url" content="${url}">`,
		`<meta property="og:image" content="${SITE_URL}/assets/icon-512.png">`,
		'<meta name="twitter:card" content="summary">',
		// トップは最初の画面の青緑、ヘルプ・プライバシーポリシーは紙の色
		`<meta name="theme-color" content="${route.page === 'home' ? '#2a7379' : '#f3f7f7'}">`,
		// ヘルプとプライバシーポリシーは、開いてすぐ API を読む
		...(route.page !== 'home' ? ['<link rel="preconnect" href="https://api.hasethblog.com" crossorigin>'] : []),
	];
	return tags.join('\n');
};
