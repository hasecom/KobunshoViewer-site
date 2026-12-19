import { describe, expect, it } from 'vitest';
import { findRoute, routes } from './routes';
import { headTags } from './head';
import { dicts } from './i18n';
import { apiBase, appStoreUrl } from './site';

describe('findRoute', () => {
	it('末尾の / と index.html の違いは同じページ', () => {
		expect(findRoute('/help')).toMatchObject({ page: 'help' });
		expect(findRoute('/privacy/index.html')).toMatchObject({ page: 'privacy' });
		expect(findRoute('/nothing/')).toMatchObject({ page: 'home' });
	});
});

describe('headTags', () => {
	it.each(routes)('$path にタイトル・説明・正規 URL・OGP が入る', (route) => {
		const head = headTags(route);
		const meta = dicts[route.lang].meta[route.page];
		expect(head).toContain(`<title>${meta.title}</title>`);
		expect(head).toContain(`<meta name="description" content="${meta.description}">`);
		expect(head).toContain(`<link rel="canonical" href="https://kobunshoviewer.hasethblog.com${route.path}">`);
		expect(head).toContain(`<meta property="og:url" content="https://kobunshoviewer.hasethblog.com${route.path}">`);
		expect(head).toContain('<meta property="og:image" content="https://kobunshoviewer.hasethblog.com/assets/icon-512.png">');
		// 日本語だけのサイトなので、言語の別版は出さない
		expect(head).not.toContain('hreflang');
	});
});

describe('site', () => {
	it('手元で開いたときは同じホストの :8091、それ以外は本番の API を読む', () => {
		expect(apiBase('localhost')).toBe('http://localhost:8091');
		expect(apiBase('192.168.1.20')).toBe('http://192.168.1.20:8091');
		expect(apiBase('kobunshoviewer.hasethblog.com')).toBe('https://api.hasethblog.com');
	});

	it('App Store の ID が無いあいだは、ストアの URL も無い', () => {
		expect(appStoreUrl()).toBeNull();
	});
});
